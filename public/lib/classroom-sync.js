/* ============================================================================
 * lib/classroom-sync.js — Hệ Thống Kết Quả, Hồ Sơ Học Sinh/Nhóm & Thống Kê GV
 * Dùng chung Firebase Firestore (1 Project cho cả 2 App Toán Lớp 1):
 *   - Nhà Du Hành Vũ Trụ – Chinh Phục Không Gian (nhaduhanhvutru)
 *   - Sự kì diệu của Vương quốc Toán học Lớp 1 (toanhocvuilop1)
 *
 * Tính năng chính:
 *  - Hỗ trợ Ở nhà (online) & Tại lớp · Cá nhân & Làm nhóm (chọn danh sách / gõ tên)
 *  - Tự động nộp điểm realtime lên Firestore + hàng đợi offline tự gửi lại khi có mạng
 *  - Bảng Thống Kê Giáo Viên realtime: lọc theo Lớp, App, Nơi học, Cá nhân/Nhóm, Trò chơi
 *  - Đối chiếu danh sách lớp biết ngay HS nào chưa làm bài, xuất Excel (.csv), in báo cáo
 *  - Tạo Link Mời Lớp 1 chạm gửi Zalo (tự điền sẵn cấu hình, mã lớp và chế độ học)
 *  - Tạo ảnh Phiếu Thành Tích (.png) cho HS/Phụ huynh ngay trên trình duyệt (100% offline)
 * ============================================================================ */
(function (global) {
  "use strict";

  const FIREBASE_CDN_VER = "10.14.1";
  const STORAGE_FB_CFG = "gvai_toan1_firebase_config_v1";
  const STORAGE_PROFILE_PREFIX = "gvai_toan1_profile_v1_";
  const STORAGE_LOCAL_RESULTS = "gvai_toan1_local_results_v1";
  const STORAGE_QUEUE = "gvai_toan1_pending_queue_v1";
  const STORAGE_PIN_HASH = "gvai_toan1_teacher_pin_hash_v1";
  const SESSION_TEACHER_UNLOCK = "gvai_toan1_teacher_pin_unlocked_v1";
  const SESSION_STUDENT_INVITE = "gvai_toan1_student_invite_v1";
  const DEFAULT_TEACHER_PIN = "2026";
  const PIN_SALT = "gvai_toan1_pin_salt_v1::";

  const DEFAULT_GROUPS = ["Nhóm 1", "Nhóm 2", "Nhóm 3", "Nhóm 4"];

  function normalizeGroupName(g) {
    const s = String(g || "").trim();
    const m = s.match(/^tổ\s*(\d+)$/i);
    return m ? `Nhóm ${m[1]}` : s;
  }

  function normalizeGroupsList(arr) {
    if (!Array.isArray(arr) || !arr.length) return DEFAULT_GROUPS.slice();
    const out = arr.map(normalizeGroupName).filter(Boolean);
    return out.length ? out : DEFAULT_GROUPS.slice();
  }

  // ==================== FIRESTORE RULES CHUẨN (CHO NÚT COPY TRONG APP) ====================
  const FIRESTORE_RULES_TEXT = `rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    function isAuthenticated() {
      return request.auth != null;
    }

    function isTeacherAccount() {
      return isAuthenticated()
        && request.auth.token.firebase.sign_in_provider != 'anonymous';
    }

    function hasOnlyAllowedFields(data, fields) {
      return data.keys().hasOnly(fields);
    }

    function hasRequiredFields(data, fields) {
      return data.keys().hasAll(fields);
    }

    function validString(val, minLen, maxLen) {
      return val is string && val.size() >= minLen && val.size() <= maxLen;
    }

    function validOptionalString(data, field, minLen, maxLen) {
      return !(field in data) || validString(data[field], minLen, maxLen);
    }

    function validNumberRange(val, minVal, maxVal) {
      return (val is int || val is float) && val >= minVal && val <= maxVal;
    }

    function classPath(classId) {
      return /databases/$(database)/documents/classes/$(classId);
    }

    function classExists(classId) {
      return exists(classPath(classId));
    }

    function classDoc(classId) {
      return get(classPath(classId)).data;
    }

    function isClassOwner(classId) {
      return isTeacherAccount()
        && classExists(classId)
        && classDoc(classId).teacherId == request.auth.uid;
    }

    function isValidTeacher(data, uid) {
      return hasOnlyAllowedFields(data, ['uid', 'email', 'displayName', 'schoolName', 'role', 'createdAt', 'updatedAt'])
        && hasRequiredFields(data, ['uid', 'email', 'displayName', 'role', 'updatedAt'])
        && data.uid == uid
        && data.role == 'teacher'
        && validString(data.email, 3, 200)
        && validString(data.displayName, 1, 100)
        && validOptionalString(data, 'schoolName', 0, 120)
        && data.updatedAt is timestamp
        && (!('createdAt' in data) || data.createdAt is timestamp);
    }

    function isValidClass(data) {
      return hasOnlyAllowedFields(data, [
          'className', 'schoolName', 'grade', 'classCode', 'teacherId',
          'teacherName', 'roster', 'groups', 'allowFreeName', 'active',
          'createdAt', 'updatedAt'
        ])
        && hasRequiredFields(data, [
          'className', 'classCode', 'teacherId', 'roster', 'groups',
          'allowFreeName', 'active', 'updatedAt'
        ])
        && validString(data.className, 1, 80)
        && validOptionalString(data, 'schoolName', 0, 120)
        && validOptionalString(data, 'grade', 0, 30)
        && validString(data.classCode, 4, 10)
        && data.classCode.matches('^[A-Z0-9]{4,10}$')
        && validString(data.teacherId, 1, 128)
        && validOptionalString(data, 'teacherName', 0, 80)
        && data.roster is list && data.roster.size() <= 80
        && data.groups is list && data.groups.size() <= 24
        && data.allowFreeName is bool
        && data.active is bool
        && data.updatedAt is timestamp
        && (!('createdAt' in data) || data.createdAt is timestamp);
    }

    function isValidClassCode(data, code) {
      return code.matches('^[A-Z0-9]{4,10}$')
        && hasOnlyAllowedFields(data, [
          'code', 'classId', 'className', 'schoolName',
          'teacherId', 'teacherName', 'active', 'updatedAt'
        ])
        && hasRequiredFields(data, [
          'code', 'classId', 'className', 'teacherId', 'active', 'updatedAt'
        ])
        && data.code == code
        && validString(data.classId, 1, 80)
        && validString(data.className, 1, 80)
        && validOptionalString(data, 'schoolName', 0, 120)
        && validString(data.teacherId, 1, 128)
        && validOptionalString(data, 'teacherName', 0, 80)
        && data.active is bool
        && data.updatedAt is timestamp;
    }

    function isValidResult(data, classId) {
      return hasOnlyAllowedFields(data, [
          'appId', 'appName', 'classId', 'className', 'teacherId', 'submitterUid',
          'location', 'playMode', 'studentName', 'groupName', 'members',
          'activityId', 'activityName', 'score', 'maxScore', 'percent', 'stars',
          'correctCount', 'totalCount', 'wrongAttempts', 'durationSec', 'aiChecks',
          'rankLabel', 'teamBreakdown', 'details', 'sessionTag',
          'submittedAt', 'clientTimeIso'
        ])
        && hasRequiredFields(data, [
          'appId', 'appName', 'classId', 'className', 'teacherId', 'submitterUid',
          'location', 'playMode', 'studentName', 'activityId', 'activityName',
          'score', 'maxScore', 'percent', 'stars', 'correctCount', 'totalCount',
          'wrongAttempts', 'durationSec', 'submittedAt'
        ])
        && data.appId in ['toanhocvuilop1', 'nhaduhanhvutru']
        && validString(data.appName, 1, 100)
        && data.classId == classId
        && validString(data.className, 1, 80)
        && data.submitterUid == request.auth.uid
        && data.location in ['home', 'class']
        && data.playMode in ['individual', 'group']
        && validString(data.studentName, 1, 80)
        && validOptionalString(data, 'groupName', 0, 80)
        && (!('members' in data) || (data.members is list && data.members.size() <= 15))
        && validString(data.activityId, 1, 40)
        && validString(data.activityName, 1, 120)
        && validNumberRange(data.maxScore, 1, 700)
        && validNumberRange(data.score, 0, data.maxScore)
        && validNumberRange(data.percent, 0, 100)
        && validNumberRange(data.stars, 0, 50)
        && validNumberRange(data.totalCount, 1, 200)
        && validNumberRange(data.correctCount, 0, 200)
        && validNumberRange(data.wrongAttempts, 0, 500)
        && validNumberRange(data.durationSec, 0, 14400)
        && (!('aiChecks' in data) || validNumberRange(data.aiChecks, 0, 500))
        && validOptionalString(data, 'rankLabel', 0, 100)
        && (!('teamBreakdown' in data) || (data.teamBreakdown is list && data.teamBreakdown.size() <= 8))
        && (!('details' in data) || (data.details is list && data.details.size() <= 60))
        && validOptionalString(data, 'sessionTag', 0, 80)
        && data.submittedAt == request.time
        && validOptionalString(data, 'clientTimeIso', 0, 40);
    }

    match /teachers/{uid} {
      allow get: if isTeacherAccount() && request.auth.uid == uid;
      allow list: if false;
      allow create: if isTeacherAccount()
        && request.auth.uid == uid
        && isValidTeacher(request.resource.data, uid);
      allow update: if isTeacherAccount()
        && request.auth.uid == uid
        && isValidTeacher(request.resource.data, uid)
        && request.resource.data.uid == resource.data.uid
        && request.resource.data.role == resource.data.role;
      allow delete: if false;
    }

    match /classCodes/{code} {
      allow get: if isAuthenticated();
      allow list: if false;
      allow create: if isTeacherAccount()
        && isValidClassCode(request.resource.data, code)
        && request.resource.data.teacherId == request.auth.uid
        && isClassOwner(request.resource.data.classId);
      allow update: if isTeacherAccount()
        && resource.data.teacherId == request.auth.uid
        && isValidClassCode(request.resource.data, code)
        && request.resource.data.teacherId == resource.data.teacherId
        && request.resource.data.classId == resource.data.classId;
      allow delete: if isTeacherAccount()
        && resource.data.teacherId == request.auth.uid;
    }

    match /classes/{classId} {
      allow get: if isAuthenticated();
      allow list: if isTeacherAccount()
        && resource.data.teacherId == request.auth.uid;
      allow create: if isTeacherAccount()
        && isValidClass(request.resource.data)
        && request.resource.data.teacherId == request.auth.uid;
      allow update: if isTeacherAccount()
        && resource.data.teacherId == request.auth.uid
        && isValidClass(request.resource.data)
        && request.resource.data.teacherId == resource.data.teacherId;
      allow delete: if isTeacherAccount()
        && resource.data.teacherId == request.auth.uid;

      match /results/{resultId} {
        allow get: if isAuthenticated()
          && (resource.data.submitterUid == request.auth.uid
              || isClassOwner(classId));
        allow list: if isClassOwner(classId)
          || (isAuthenticated() && resource.data.submitterUid == request.auth.uid);
        allow create: if isAuthenticated()
          && classExists(classId)
          && classDoc(classId).active == true
          && request.resource.data.teacherId == classDoc(classId).teacherId
          && isValidResult(request.resource.data, classId);
        allow update: if false;
        allow delete: if isClassOwner(classId);
      }
    }

    match /{document=**} {
      allow read, write: if false;
    }
  }
}`;

  // ==================== TIỆN ÍCH THUẦN (PURE HELPERS — TESTABLE) ====================
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }

  function trimStr(s, maxLen) {
    const t = String(s == null ? "" : s).trim();
    return maxLen ? t.slice(0, maxLen) : t;
  }

  function clampNum(v, minV, maxV, fallback = 0) {
    const n = Number(v);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(maxV, Math.max(minV, n));
  }

  function normalizeClassCode(code) {
    return String(code || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10);
  }

  function generateClassCode(className) {
    const clean = String(className || "L1")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .toUpperCase().replace(/[^A-Z0-9]/g, "");
    const prefix = (clean.slice(0, 3) || "L1A").replace(/[OI01]/g, (c) => ({ O: "8", I: "7", "0": "8", "1": "1" }[c] || c));
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = prefix;
    while (code.length < 6) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    return code.slice(0, 6);
  }

  function parseRosterText(raw) {
    const lines = String(raw || "").split(/\r?\n/);
    const seen = new Set();
    const out = [];
    for (const ln of lines) {
      // Gỡ số thứ tự đầu dòng kiểu "1. ", "02) ", "- ", "• "
      const cleaned = ln.replace(/^\s*(?:\d+[.):\-\s]+|[-•*]+\s*)/, "").replace(/\t.*/g, "").trim().slice(0, 60);
      if (!cleaned) continue;
      const key = cleaned.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(cleaned);
      if (out.length >= 80) break;
    }
    return out;
  }

  function parseGroupsText(raw) {
    const items = String(raw || "").split(/[\r\n,;]+/).map((s) => s.trim().slice(0, 50)).filter(Boolean);
    const uniq = Array.from(new Set(items)).slice(0, 24);
    return uniq.length ? uniq : DEFAULT_GROUPS.slice();
  }

  function parseFirebaseConfigInput(raw) {
    if (!raw) return null;
    if (typeof raw === "object") {
      return validateFirebaseConfig(raw);
    }
    const text = String(raw).trim();
    if (!text) return null;
    // Thử parse JSON trực tiếp trước
    try {
      const parsed = JSON.parse(text);
      const valid = validateFirebaseConfig(parsed);
      if (valid) return valid;
    } catch (_) {}

    // Trích xuất từng khóa bằng regex từ đoạn JS `const firebaseConfig = { apiKey: "...", ... }`
    const keys = ["apiKey", "authDomain", "projectId", "storageBucket", "messagingSenderId", "appId"];
    const out = {};
    for (const k of keys) {
      const re = new RegExp(`["']?${k}["']?\\s*:\\s*["']([^"']+)["']`);
      const m = text.match(re);
      if (m && m[1]) out[k] = m[1].trim();
    }
    return validateFirebaseConfig(out);
  }

  function validateFirebaseConfig(obj) {
    if (!obj || typeof obj !== "object") return null;
    const cfg = {
      apiKey: trimStr(obj.apiKey, 120),
      authDomain: trimStr(obj.authDomain, 160),
      projectId: trimStr(obj.projectId, 120),
      storageBucket: trimStr(obj.storageBucket, 160),
      messagingSenderId: trimStr(obj.messagingSenderId, 80),
      appId: trimStr(obj.appId, 140)
    };
    if (!cfg.apiKey || !cfg.authDomain || !cfg.projectId || !cfg.appId) return null;
    return cfg;
  }

  function toBase64Url(str) {
    if (typeof TextEncoder !== "undefined" && typeof btoa === "function") {
      const bytes = new TextEncoder().encode(str);
      let bin = "";
      for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
      return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
    }
    if (typeof Buffer !== "undefined") {
      return Buffer.from(str, "utf8").toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
    }
    return "";
  }

  function fromBase64Url(b64) {
    const norm = String(b64 || "").replace(/-/g, "+").replace(/_/g, "/");
    const pad = norm.length % 4 ? norm + "=".repeat(4 - (norm.length % 4)) : norm;
    if (typeof TextDecoder !== "undefined" && typeof atob === "function") {
      const bin = atob(pad);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new TextDecoder().decode(bytes);
    }
    if (typeof Buffer !== "undefined") {
      return Buffer.from(pad, "base64").toString("utf8");
    }
    return "";
  }

  function encodeInvitePayload(payload) {
    try {
      return toBase64Url(JSON.stringify(payload));
    } catch (_) {
      return "";
    }
  }

  function decodeInvitePayload(token) {
    try {
      const json = fromBase64Url(token);
      if (!json) return null;
      return JSON.parse(json);
    } catch (_) {
      return null;
    }
  }

  function buildInviteUrl(baseUrl, { classCode, location, playMode, sessionTag, firebaseConfig }) {
    const cleanBase = String(baseUrl || "").split("#")[0].split("?")[0];
    const payload = {
      c: normalizeClassCode(classCode),
      l: location === "class" ? "class" : (location === "home" ? "home" : ""),
      m: playMode === "group" ? "group" : (playMode === "individual" ? "individual" : ""),
      t: trimStr(sessionTag, 60)
    };
    const validCfg = validateFirebaseConfig(firebaseConfig);
    if (validCfg) {
      payload.f = {
        k: validCfg.apiKey,
        d: validCfg.authDomain,
        p: validCfg.projectId,
        s: validCfg.storageBucket,
        m: validCfg.messagingSenderId,
        a: validCfg.appId
      };
    }
    const token = encodeInvitePayload(payload);
    return `${cleanBase}#join=${token}`;
  }

  function parseInviteFromLocation(href) {
    try {
      const str = String(href || "");
      const hashMatch = str.match(/[#&?]join=([A-Za-z0-9\-_]+)/);
      if (!hashMatch) return null;
      const raw = decodeInvitePayload(hashMatch[1]);
      if (!raw || typeof raw !== "object") return null;
      const out = {
        classCode: normalizeClassCode(raw.c || raw.classCode || ""),
        location: raw.l === "class" || raw.l === "home" ? raw.l : "",
        playMode: raw.m === "group" || raw.m === "individual" ? raw.m : "",
        sessionTag: trimStr(raw.t || "", 60),
        firebaseConfig: null
      };
      if (raw.f && typeof raw.f === "object") {
        out.firebaseConfig = validateFirebaseConfig({
          apiKey: raw.f.k || raw.f.apiKey,
          authDomain: raw.f.d || raw.f.authDomain,
          projectId: raw.f.p || raw.f.projectId,
          storageBucket: raw.f.s || raw.f.storageBucket,
          messagingSenderId: raw.f.m || raw.f.messagingSenderId,
          appId: raw.f.a || raw.f.appId
        });
      }
      return out;
    } catch (_) {
      return null;
    }
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.round(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    if (m === 0) return `${r} giây`;
    return `${m} phút ${r < 10 ? "0" + r : r} giây`;
  }

  function formatDateTime(ts) {
    let d = null;
    if (!ts) return "—";
    if (ts instanceof Date) d = ts;
    else if (typeof ts === "object" && typeof ts.toDate === "function") d = ts.toDate();
    else if (typeof ts === "object" && typeof ts.seconds === "number") d = new Date(ts.seconds * 1000);
    else d = new Date(ts);
    if (!d || Number.isNaN(d.getTime())) return "—";
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const yy = d.getFullYear();
    const hh = String(d.getHours()).padStart(2, "0");
    const mi = String(d.getMinutes()).padStart(2, "0");
    return `${dd}/${mm}/${yy} ${hh}:${mi}`;
  }

  function getTimestampMs(row) {
    if (!row) return 0;
    const t = row.submittedAt || row.clientTimeIso;
    if (!t) return 0;
    if (typeof t === "number") return t;
    if (t instanceof Date) return t.getTime();
    if (typeof t === "object" && typeof t.toMillis === "function") return t.toMillis();
    if (typeof t === "object" && typeof t.seconds === "number") return t.seconds * 1000;
    const ms = Date.parse(t);
    return Number.isFinite(ms) ? ms : 0;
  }

  function sanitizeResultRecord(raw, appMeta, profile) {
    const maxScore = clampNum(raw.maxScore, 1, 700, 100);
    const score = Math.round(clampNum(raw.score, 0, maxScore, 0));
    const totalCount = Math.max(1, Math.round(clampNum(raw.totalCount, 1, 200, 1)));
    const correctCount = Math.round(clampNum(raw.correctCount, 0, 200, 0));
    const percent = raw.percent != null
      ? Math.round(clampNum(raw.percent, 0, 100, 0))
      : Math.round((score / maxScore) * 100);
    const location = (raw.location || profile.location) === "class" ? "class" : "home";
    const playMode = (raw.playMode || profile.playMode) === "group" ? "group" : "individual";
    const groupName = playMode === "group"
      ? trimStr(raw.groupName || profile.groupName || profile.studentName || "Nhóm 1", 80)
      : "";
    const studentName = playMode === "group"
      ? trimStr(raw.studentName || groupName || "Nhóm lớp 1", 80)
      : trimStr(raw.studentName || profile.studentName || "Học sinh lớp 1", 80);
    const members = Array.isArray(raw.members || profile.members)
      ? (raw.members || profile.members).map((m) => trimStr(m, 60)).filter(Boolean).slice(0, 15)
      : [];
    const teamBreakdown = Array.isArray(raw.teamBreakdown)
      ? raw.teamBreakdown.slice(0, 8).map((t) => ({
          name: trimStr(t.name, 50),
          score: Math.round(clampNum(t.score, 0, 1000, 0)),
          correct: Math.round(clampNum(t.correct, 0, 200, 0))
        }))
      : [];
    const details = Array.isArray(raw.details)
      ? raw.details.slice(0, 50).map((d) => ({
          label: trimStr(d.label || d.badge || "", 60),
          correct: !!d.correct,
          earned: Math.round(clampNum(d.earned, 0, 100, 0)),
          maxPts: Math.round(clampNum(d.maxPts, 0, 100, 0)),
          attempts: Math.round(clampNum(d.attempts, 0, 50, 1))
        }))
      : [];

    return {
      appId: appMeta.appId,
      appName: trimStr(appMeta.appName, 100),
      classId: trimStr(profile.classId || "local", 80),
      className: trimStr(profile.className || "Chưa gắn lớp", 80),
      teacherId: trimStr(profile.teacherId || "", 128),
      location,
      playMode,
      studentName,
      groupName,
      members,
      activityId: trimStr(raw.activityId || "game", 40),
      activityName: trimStr(raw.activityName || "Hoạt động Toán Lớp 1", 120),
      score,
      maxScore,
      percent,
      stars: Math.round(clampNum(raw.stars, 0, 50, 0)),
      correctCount,
      totalCount,
      wrongAttempts: Math.round(clampNum(raw.wrongAttempts, 0, 500, 0)),
      durationSec: Math.round(clampNum(raw.durationSec, 0, 14400, 0)),
      aiChecks: Math.round(clampNum(raw.aiChecks, 0, 500, 0)),
      rankLabel: trimStr(raw.rankLabel || "", 100),
      teamBreakdown,
      details,
      sessionTag: trimStr(raw.sessionTag || profile.sessionTag || "", 80),
      clientTimeIso: raw.clientTimeIso || new Date().toISOString()
    };
  }

  function computeAnalytics(results, filters, roster, activities) {
    const f = filters || {};
    const now = Date.now();
    const search = trimStr(f.search, 80).toLowerCase();

    const filtered = (results || []).filter((r) => {
      if (f.appId && f.appId !== "all" && r.appId !== f.appId) return false;
      if (f.location && f.location !== "all" && r.location !== f.location) return false;
      if (f.playMode && f.playMode !== "all" && r.playMode !== f.playMode) return false;
      if (f.activityId && f.activityId !== "all" && r.activityId !== f.activityId) return false;
      if (f.days && f.days !== "all") {
        const days = Number(f.days);
        const ms = getTimestampMs(r);
        if (days === 1) {
          const d0 = new Date(); d0.setHours(0, 0, 0, 0);
          if (ms < d0.getTime()) return false;
        } else if (Number.isFinite(days) && ms < now - days * 86400000) {
          return false;
        }
      }
      if (search) {
        const hay = [
          r.studentName, r.groupName, (r.members || []).join(" "),
          r.activityName, r.sessionTag
        ].join(" ").toLowerCase();
        if (!hay.includes(search)) return false;
      }
      return true;
    }).sort((a, b) => getTimestampMs(b) - getTimestampMs(a));

    const totalAttempts = filtered.length;
    const avgPercent = totalAttempts
      ? Math.round(filtered.reduce((s, r) => s + (Number(r.percent) || 0), 0) / totalAttempts)
      : 0;
    const homeCount = filtered.filter((r) => r.location === "home").length;
    const classCount = filtered.filter((r) => r.location === "class").length;
    const indivCount = filtered.filter((r) => r.playMode === "individual").length;
    const groupCount = filtered.filter((r) => r.playMode === "group").length;

    // Gom theo HS / Nhóm
    const byParticipant = new Map();
    const participatedNames = new Set();

    for (const r of filtered) {
      const key = `${r.playMode}::${(r.studentName || "").toLowerCase()}`;
      participatedNames.add((r.studentName || "").toLowerCase());
      for (const mem of (r.members || [])) {
        participatedNames.add(String(mem).toLowerCase());
      }
      if (!byParticipant.has(key)) {
        byParticipant.set(key, {
          name: r.studentName,
          playMode: r.playMode,
          members: new Set(r.members || []),
          attempts: 0,
          homeAttempts: 0,
          classAttempts: 0,
          bestByActivity: {},
          lastTime: 0,
          totalPercentSum: 0
        });
      }
      const p = byParticipant.get(key);
      p.attempts++;
      if (r.location === "home") p.homeAttempts++; else p.classAttempts++;
      for (const mem of (r.members || [])) p.members.add(mem);
      p.totalPercentSum += (Number(r.percent) || 0);
      const ms = getTimestampMs(r);
      if (ms > p.lastTime) p.lastTime = ms;

      const actKey = `${r.appId}:${r.activityId}`;
      const prevBest = p.bestByActivity[actKey];
      if (!prevBest || r.score > prevBest.score) {
        p.bestByActivity[actKey] = {
          activityId: r.activityId,
          activityName: r.activityName,
          score: r.score,
          maxScore: r.maxScore,
          percent: r.percent
        };
      }
    }

    const participants = Array.from(byParticipant.values()).map((p) => {
      const acts = Object.values(p.bestByActivity);
      const bestTotal = acts.reduce((s, a) => s + a.score, 0);
      const bestMax = acts.reduce((s, a) => s + a.maxScore, 0);
      return {
        name: p.name,
        playMode: p.playMode,
        members: Array.from(p.members),
        attempts: p.attempts,
        homeAttempts: p.homeAttempts,
        classAttempts: p.classAttempts,
        completedActivities: acts.length,
        bestByActivity: p.bestByActivity,
        bestTotal,
        bestMax,
        avgPercent: p.attempts ? Math.round(p.totalPercentSum / p.attempts) : 0,
        lastTime: p.lastTime
      };
    }).sort((a, b) => b.bestTotal - a.bestTotal || b.avgPercent - a.avgPercent);

    // Học sinh trong danh sách lớp chưa làm bài
    const missingStudents = (roster || []).filter((nm) => !participatedNames.has(String(nm).toLowerCase()));

    // Thống kê theo từng trò chơi / hoạt động
    const actMap = new Map();
    for (const act of (activities || [])) {
      actMap.set(act.id, {
        id: act.id, name: act.name, count: 0, sumPct: 0, sumScore: 0, maxScore: act.maxScore || 100, wrongSum: 0
      });
    }
    for (const r of filtered) {
      const k = r.activityId;
      if (!actMap.has(k)) {
        actMap.set(k, { id: k, name: r.activityName, count: 0, sumPct: 0, sumScore: 0, maxScore: r.maxScore || 100, wrongSum: 0 });
      }
      const a = actMap.get(k);
      a.count++;
      a.sumPct += (Number(r.percent) || 0);
      a.sumScore += (Number(r.score) || 0);
      a.wrongSum += (Number(r.wrongAttempts) || 0);
    }
    const byActivity = Array.from(actMap.values()).map((a) => ({
      id: a.id,
      name: a.name,
      count: a.count,
      avgPercent: a.count ? Math.round(a.sumPct / a.count) : 0,
      avgScore: a.count ? Math.round(a.sumScore / a.count) : 0,
      maxScore: a.maxScore,
      avgWrong: a.count ? +(a.wrongSum / a.count).toFixed(1) : 0
    }));

    return {
      filtered,
      totalAttempts,
      uniqueParticipants: participants.length,
      avgPercent,
      homeCount,
      classCount,
      indivCount,
      groupCount,
      participants,
      missingStudents,
      byActivity
    };
  }

  function buildCsvExport(rows) {
    const headers = [
      "Thời gian", "Ứng dụng", "Lớp", "Nơi học", "Hình thức",
      "Học sinh / Nhóm", "Thành viên nhóm", "Trò chơi / Thử thách",
      "Điểm", "Điểm tối đa", "Tỉ lệ (%)", "Số sao",
      "Đúng / Tổng", "Số lần nhầm", "Thời gian (giây)", "Xếp loại", "Đợt học / Ghi chú"
    ];
    const q = (v) => `"${String(v == null ? "" : v).replace(/"/g, '""')}"`;
    const lines = [headers.map(q).join(",")];
    for (const r of rows) {
      lines.push([
        formatDateTime(r.submittedAt || r.clientTimeIso),
        r.appName,
        r.className,
        r.location === "class" ? "Tại lớp" : "Ở nhà",
        r.playMode === "group" ? "Làm nhóm" : "Cá nhân",
        r.studentName,
        (r.members || []).join("; "),
        r.activityName,
        r.score,
        r.maxScore,
        r.percent,
        r.stars,
        `${r.correctCount}/${r.totalCount}`,
        r.wrongAttempts,
        r.durationSec,
        r.rankLabel,
        r.sessionTag
      ].map(q).join(","));
    }
    return "\uFEFF" + lines.join("\r\n");
  }

  function isTeacherUrlIntent(href) {
    const str = String(href || "");
    return /[?&](?:gv=1|role=teacher)(?:&|#|$)/i.test(str) || /#teacher(?:$|&|\?)/i.test(str);
  }

  function buildTeacherPortalUrl(baseUrl) {
    const cleanBase = String(baseUrl || "").split("#")[0].split("?")[0];
    return `${cleanBase}?gv=1`;
  }

  function hashPinFallback(pin) {
    // Deterministic 64-bit FNV-1a double hash (chỉ làm fallback khi crypto.subtle không có trên file://)
    const str = PIN_SALT + String(pin || "").trim();
    let h1 = 0x811c9dc5;
    let h2 = 0x9e3779b9;
    for (let i = 0; i < str.length; i++) {
      const ch = str.charCodeAt(i);
      h1 ^= ch;
      h1 = Math.imul(h1, 0x01000193);
      h2 ^= (ch + i);
      h2 = Math.imul(h2, 0x85ebca6b);
    }
    return "fnv_" + (h1 >>> 0).toString(16).padStart(8, "0") + (h2 >>> 0).toString(16).padStart(8, "0");
  }

  async function hashTeacherPin(pin) {
    const clean = String(pin || "").trim();
    if (typeof crypto !== "undefined" && crypto.subtle && typeof TextEncoder !== "undefined") {
      try {
        const bytes = new TextEncoder().encode(PIN_SALT + clean);
        const buf = await crypto.subtle.digest("SHA-256", bytes);
        return "sha256_" + Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
      } catch (_) {}
    }
    return hashPinFallback(clean);
  }

  function canAccessTeacherDashboard({ hasFirebase, firebaseTeacherVerified, pinUnlocked, requestedTab }) {
    if (hasFirebase) {
      if (firebaseTeacherVerified) return true;
      // Chỉ cho phép mở bằng PIN khi chưa đăng nhập Firebase để sửa cấu hình Firebase bị sai
      return !!(pinUnlocked && requestedTab === "firebase");
    }
    return !!pinUnlocked;
  }

  // Cho phép Node unit test kiểm tra các pure helper mà không cần DOM
  const PURE_EXPORTS = {
    parseFirebaseConfigInput,
    validateFirebaseConfig,
    parseRosterText,
    parseGroupsText,
    normalizeClassCode,
    generateClassCode,
    buildInviteUrl,
    parseInviteFromLocation,
    isTeacherUrlIntent,
    buildTeacherPortalUrl,
    hashTeacherPin,
    canAccessTeacherDashboard,
    sanitizeResultRecord,
    computeAnalytics,
    buildCsvExport,
    formatDuration,
    FIRESTORE_RULES_TEXT
  };
  global.__CLASSROOM_SYNC_HELPERS__ = PURE_EXPORTS;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = PURE_EXPORTS;
  }
  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }

  // ==================== BỘ QUẢN LÝ TRẠNG THÁI TRÊN TRÌNH DUYỆT ====================
  let APP_META = {
    appId: "nhaduhanhvutru",
    appName: "Nhà Du Hành Vũ Trụ – Toán Lớp 1",
    schoolDefault: "Trường Tiểu học Lý Thường Kiệt",
    activities: [],
    logoSelector: "",
    onProfileChange: null,
    onRoleChange: null
  };

  let FB = {
    sdk: null,
    app: null,
    auth: null,
    db: null,
    configKey: "",
    teacherUser: null,
    teacherRoleVerified: false,
    unsubAuth: null,
    unsubResults: null
  };

  let LAST_DASH_OPTS = null;
  let SECRET_TRIGGERS_BOUND = false;

  function isPinSessionUnlocked() {
    try { return sessionStorage.getItem(SESSION_TEACHER_UNLOCK) === "1"; } catch (_) { return false; }
  }
  function setPinSessionUnlocked(val) {
    try {
      if (val) sessionStorage.setItem(SESSION_TEACHER_UNLOCK, "1");
      else sessionStorage.removeItem(SESSION_TEACHER_UNLOCK);
    } catch (_) {}
  }
  function isStudentInviteSession() {
    try { return sessionStorage.getItem(SESSION_STUDENT_INVITE) === "1"; } catch (_) { return false; }
  }
  function setStudentInviteSession(val) {
    try {
      if (val) sessionStorage.setItem(SESSION_STUDENT_INVITE, "1");
      else sessionStorage.removeItem(SESSION_STUDENT_INVITE);
    } catch (_) {}
  }

  async function verifyTeacherPin(pinInput) {
    const clean = String(pinInput || "").trim();
    if (!clean) return false;
    let stored = "";
    try { stored = localStorage.getItem(STORAGE_PIN_HASH) || ""; } catch (_) {}
    if (!stored) {
      // Lần đầu chưa đổi PIN: so khớp với PIN mặc định 2026
      const defHash = await hashTeacherPin(DEFAULT_TEACHER_PIN);
      const inpHash = await hashTeacherPin(clean);
      return inpHash === defHash;
    }
    if (stored.startsWith("fnv_")) {
      return hashPinFallback(clean) === stored;
    }
    const inpHash = await hashTeacherPin(clean);
    return inpHash === stored;
  }

  async function updateTeacherPin(newPin) {
    const clean = String(newPin || "").trim();
    if (clean.length < 4 || clean.length > 16) {
      throw new Error("Mã PIN Giáo viên cần dài từ 4 đến 16 ký tự.");
    }
    const h = await hashTeacherPin(clean);
    try { localStorage.setItem(STORAGE_PIN_HASH, h); } catch (_) {}
    return true;
  }

  function isTeacherRoleActive() {
    const hasFb = !!getFirebaseConfig();
    if (hasFb) {
      return !!(isTeacherSignedIn() && FB.teacherRoleVerified);
    }
    return isPinSessionUnlocked();
  }

  function applyRoleVisibility() {
    if (typeof document === "undefined" || !document.body) return;
    const active = isTeacherRoleActive();
    document.body.classList.toggle("cs-role-teacher", active);
    document.body.classList.toggle("cs-student-invite", !active && isStudentInviteSession());
    if (!active) {
      const ov = document.getElementById("csDashOv");
      if (ov && !ov.classList.contains("cs-hidden")) {
        // Chỉ cho giữ mở nếu đang ở chế độ PIN sửa Firebase config
        const allowCfgFix = !!getFirebaseConfig() && isPinSessionUnlocked() && DASH_STATE.tab === "firebase";
        if (!allowCfgFix) closeTeacherDashboard();
      }
    }
    if (typeof APP_META.onRoleChange === "function") {
      try { APP_META.onRoleChange(active); } catch (_) {}
    }
  }

  let DASH_STATE = {
    tab: "stats",
    subView: "summary",
    selectedClassId: "",
    source: "cloud", // "cloud" | "local"
    realtime: true,
    classes: [],
    cloudResults: [],
    editingClassId: "",
    filters: {
      appId: "", // sẽ đặt mặc định bằng APP_META.appId
      location: "all",
      playMode: "all",
      activityId: "all",
      days: "all",
      search: ""
    },
    extraTab: null
  };

  function readJsonLS(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return fallback;
  }
  function writeJsonLS(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) {}
  }

  function getFirebaseConfig() {
    const saved = validateFirebaseConfig(readJsonLS(STORAGE_FB_CFG, null));
    if (saved) return saved;
    const embedded = validateFirebaseConfig(global.APP_FIREBASE_CONFIG || null);
    if (embedded) return embedded;
    return null;
  }

  function saveFirebaseConfig(cfg) {
    const valid = validateFirebaseConfig(cfg);
    if (!valid) {
      try { localStorage.removeItem(STORAGE_FB_CFG); } catch (_) {}
      resetFirebaseRuntime();
      return null;
    }
    writeJsonLS(STORAGE_FB_CFG, valid);
    resetFirebaseRuntime();
    return valid;
  }

  function resetFirebaseRuntime() {
    if (FB.unsubResults) { try { FB.unsubResults(); } catch (_) {} FB.unsubResults = null; }
    if (FB.unsubAuth) { try { FB.unsubAuth(); } catch (_) {} FB.unsubAuth = null; }
    FB.app = null; FB.auth = null; FB.db = null; FB.configKey = ""; FB.teacherUser = null;
  }

  function getProfileKey() {
    return STORAGE_PROFILE_PREFIX + APP_META.appId;
  }

  function getDefaultProfile() {
    return {
      classCode: "",
      classId: "",
      className: "",
      schoolName: APP_META.schoolDefault || "",
      teacherId: "",
      teacherName: "",
      roster: [],
      groups: DEFAULT_GROUPS.slice(),
      allowFreeName: true,
      location: "home",
      playMode: "individual",
      studentName: "",
      groupName: "",
      members: [],
      sessionTag: "",
      configured: false
    };
  }

  let PROFILE = getDefaultProfile();

  function loadProfile() {
    const saved = readJsonLS(getProfileKey(), null);
    PROFILE = Object.assign(getDefaultProfile(), saved || {});
    if (!Array.isArray(PROFILE.roster)) PROFILE.roster = [];
    PROFILE.groups = normalizeGroupsList(PROFILE.groups);
    if (PROFILE.groupName) PROFILE.groupName = normalizeGroupName(PROFILE.groupName);
    if (!Array.isArray(PROFILE.members)) PROFILE.members = [];
    return PROFILE;
  }

  function saveProfile(patch) {
    if (patch && typeof patch === "object") Object.assign(PROFILE, patch);
    writeJsonLS(getProfileKey(), PROFILE);
    if (typeof APP_META.onProfileChange === "function") {
      try { APP_META.onProfileChange(Object.assign({}, PROFILE)); } catch (_) {}
    }
    return PROFILE;
  }

  function getLocalResults() {
    const arr = readJsonLS(STORAGE_LOCAL_RESULTS, []);
    return Array.isArray(arr) ? arr : [];
  }

  function pushLocalResult(rec) {
    const arr = getLocalResults();
    arr.unshift(rec);
    writeJsonLS(STORAGE_LOCAL_RESULTS, arr.slice(0, 300));
  }

  function getPendingQueue() {
    const arr = readJsonLS(STORAGE_QUEUE, []);
    return Array.isArray(arr) ? arr : [];
  }

  function savePendingQueue(q) {
    writeJsonLS(STORAGE_QUEUE, (q || []).slice(0, 100));
  }

  // ==================== FIREBASE SDK DYNAMIC LOADER (ESM CDN) ====================
  async function loadFirebaseSdk() {
    if (FB.sdk) return FB.sdk;
    const base = `https://www.gstatic.com/firebasejs/${FIREBASE_CDN_VER}`;
    const [appMod, authMod, fsMod] = await Promise.all([
      import(`${base}/firebase-app.js`),
      import(`${base}/firebase-auth.js`),
      import(`${base}/firebase-firestore.js`)
    ]);
    FB.sdk = { appMod, authMod, fsMod };
    return FB.sdk;
  }

  async function ensureFirebase() {
    const cfg = getFirebaseConfig();
    if (!cfg) throw new Error("NO_FIREBASE_CONFIG");
    const cfgKey = `${cfg.projectId}:${cfg.apiKey}`;
    if (FB.app && FB.db && FB.auth && FB.configKey === cfgKey) {
      return FB;
    }
    const { appMod, authMod, fsMod } = await loadFirebaseSdk();
    const appName = `toan1_${cfg.projectId}_${cfg.apiKey.slice(-6)}`;
    let app = null;
    try { app = appMod.getApp(appName); } catch (_) { app = appMod.initializeApp(cfg, appName); }
    FB.app = app;
    FB.auth = authMod.getAuth(app);
    FB.db = fsMod.getFirestore(app);
    FB.configKey = cfgKey;

    if (!FB.unsubAuth) {
      FB.unsubAuth = authMod.onAuthStateChanged(FB.auth, async (user) => {
        if (user && !user.isAnonymous) {
          FB.teacherUser = user;
          FB.teacherRoleVerified = true;
          try {
            const { doc, getDoc } = fsMod;
            const snap = await getDoc(doc(FB.db, "teachers", user.uid));
            if (snap.exists() && snap.data().role && snap.data().role !== "teacher") {
              FB.teacherRoleVerified = false;
            }
          } catch (_) {
            // Giữ xác thực theo provider không phải anonymous nếu mạng tạm chậm
          }
        } else {
          FB.teacherUser = null;
          FB.teacherRoleVerified = false;
        }
        applyRoleVisibility();
        const dashEl = document.getElementById("csDashOv");
        if (dashEl && !dashEl.classList.contains("cs-hidden")) {
          refreshDashboardHeader();
        }
      });
    }
    return FB;
  }

  async function ensureStudentAuth() {
    const fb = await ensureFirebase();
    if (fb.auth.currentUser) return fb.auth.currentUser;
    const cred = await fb.sdk.authMod.signInAnonymously(fb.auth);
    return cred.user;
  }

  function isTeacherSignedIn() {
    return !!(FB.auth && FB.auth.currentUser && !FB.auth.currentUser.isAnonymous);
  }

  async function ensureTeacherProfileDoc(user, displayName, schoolName) {
    const fb = await ensureFirebase();
    const { doc, setDoc, serverTimestamp } = fb.sdk.fsMod;
    const ref = doc(fb.db, "teachers", user.uid);
    const payload = {
      uid: user.uid,
      email: trimStr(user.email || `${user.uid}@teacher.local`, 200),
      displayName: trimStr(displayName || user.displayName || (user.email ? user.email.split("@")[0] : "Giáo viên"), 100),
      schoolName: trimStr(schoolName || APP_META.schoolDefault || "", 120),
      role: "teacher",
      updatedAt: serverTimestamp()
    };
    await setDoc(ref, payload, { merge: true });
    return payload;
  }

  // ==================== NGHIỆP VỤ LỚP HỌC & NỘP ĐIỂM ====================
  async function joinClassByCode(rawCode) {
    const code = normalizeClassCode(rawCode);
    if (!code || code.length < 4) {
      throw new Error("Mã lớp cần có ít nhất 4 ký tự chữ hoặc số (VD: 1A1K8M).");
    }
    const fb = await ensureFirebase();
    await ensureStudentAuth();
    const { doc, getDoc } = fb.sdk.fsMod;
    const codeSnap = await getDoc(doc(fb.db, "classCodes", code));
    if (!codeSnap.exists()) {
      throw new Error(`Không tìm thấy mã lớp "${code}". Em kiểm tra lại mã cô giáo gửi nhé!`);
    }
    const codeData = codeSnap.data();
    if (!codeData.active) {
      throw new Error(`Lớp "${codeData.className}" hiện đang tạm đóng nhận bài.`);
    }
    const clsSnap = await getDoc(doc(fb.db, "classes", codeData.classId));
    if (!clsSnap.exists()) {
      throw new Error("Không tải được thông tin danh sách lớp.");
    }
    const cls = clsSnap.data();
    saveProfile({
      classCode: code,
      classId: codeData.classId,
      className: cls.className || codeData.className || "",
      schoolName: cls.schoolName || codeData.schoolName || "",
      teacherId: cls.teacherId || codeData.teacherId || "",
      teacherName: cls.teacherName || codeData.teacherName || "",
      roster: Array.isArray(cls.roster) ? cls.roster : [],
      groups: normalizeGroupsList(cls.groups),
      allowFreeName: cls.allowFreeName !== false
    });
    return PROFILE;
  }

  async function submitResult(rawPayload) {
    const rec = sanitizeResultRecord(rawPayload, APP_META, PROFILE);
    const localId = `loc_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const localRec = Object.assign({ _localId: localId, _synced: false }, rec);
    pushLocalResult(localRec);

    const hasCfg = !!getFirebaseConfig();
    if (!hasCfg || !PROFILE.classId || !PROFILE.teacherId) {
      return {
        synced: false,
        reason: !hasCfg ? "no_firebase" : "no_class",
        localId,
        record: localRec
      };
    }

    try {
      const resId = await pushSingleResultToFirestore(rec);
      markLocalResultSynced(localId, resId);
      // Tiện thể đẩy nốt hàng đợi cũ nếu có
      flushPendingQueue().catch(() => {});
      return { synced: true, id: resId, localId, record: Object.assign(localRec, { _synced: true, id: resId }) };
    } catch (err) {
      const q = getPendingQueue();
      q.push({ localId, record: rec, failedAt: Date.now(), error: String(err && err.message || err) });
      savePendingQueue(q);
      return { synced: false, reason: "network_error", error: String(err && err.message || err), localId, record: localRec };
    }
  }

  async function pushSingleResultToFirestore(rec) {
    const fb = await ensureFirebase();
    const user = await ensureStudentAuth();
    const { collection, addDoc, serverTimestamp } = fb.sdk.fsMod;
    const docPayload = Object.assign({}, rec, {
      submitterUid: user.uid,
      submittedAt: serverTimestamp()
    });
    const ref = await addDoc(collection(fb.db, "classes", rec.classId, "results"), docPayload);
    return ref.id;
  }

  function markLocalResultSynced(localId, cloudId) {
    const arr = getLocalResults();
    let changed = false;
    for (const item of arr) {
      if (item._localId === localId) {
        item._synced = true;
        item.id = cloudId;
        changed = true;
      }
    }
    if (changed) writeJsonLS(STORAGE_LOCAL_RESULTS, arr);
  }

  async function flushPendingQueue() {
    const q = getPendingQueue();
    if (!q.length || !getFirebaseConfig()) return { sent: 0, remaining: q.length };
    const remain = [];
    let sent = 0;
    for (const item of q) {
      if (!item.record || !item.record.classId || !item.record.teacherId) continue;
      try {
        const resId = await pushSingleResultToFirestore(item.record);
        markLocalResultSynced(item.localId, resId);
        sent++;
      } catch (_) {
        remain.push(item);
      }
    }
    savePendingQueue(remain);
    return { sent, remaining: remain.length };
  }

  async function loadTeacherClasses() {
    const fb = await ensureFirebase();
    if (!isTeacherSignedIn()) return [];
    const { collection, query, where, getDocs } = fb.sdk.fsMod;
    const snap = await getDocs(query(collection(fb.db, "classes"), where("teacherId", "==", fb.auth.currentUser.uid)));
    const list = [];
    snap.forEach((d) => list.push(Object.assign({ id: d.id }, d.data())));
    list.sort((a, b) => (a.className || "").localeCompare(b.className || "", "vi"));
    DASH_STATE.classes = list;
    return list;
  }

  async function saveTeacherClass({ id, className, schoolName, teacherName, classCode, roster, groups, allowFreeName, active }) {
    const fb = await ensureFirebase();
    if (!isTeacherSignedIn()) throw new Error("Vui lòng đăng nhập tài khoản Giáo viên trước.");
    const { doc, collection, setDoc, getDoc, deleteDoc, serverTimestamp } = fb.sdk.fsMod;
    const uid = fb.auth.currentUser.uid;
    const cleanName = trimStr(className, 80);
    if (!cleanName) throw new Error("Vui lòng nhập tên lớp (VD: Lớp 1A1).");

    let code = normalizeClassCode(classCode) || generateClassCode(cleanName);
    if (code.length < 4) code = generateClassCode(cleanName);

    const existingClass = id ? DASH_STATE.classes.find((c) => c.id === id) : null;
    const oldCode = existingClass ? existingClass.classCode : "";

    // Kiểm tra mã lớp mới có bị trùng với lớp của GV khác không
    if (!existingClass || oldCode !== code) {
      const codeSnap = await getDoc(doc(fb.db, "classCodes", code));
      if (codeSnap.exists() && codeSnap.data().teacherId !== uid) {
        throw new Error(`Mã lớp "${code}" đã được sử dụng. Hãy bấm tạo mã mới hoặc chọn mã khác!`);
      }
    }

    const classRef = id ? doc(fb.db, "classes", id) : doc(collection(fb.db, "classes"));
    const payload = {
      className: cleanName,
      schoolName: trimStr(schoolName || APP_META.schoolDefault || "", 120),
      grade: "Lớp 1",
      classCode: code,
      teacherId: uid,
      teacherName: trimStr(teacherName || fb.auth.currentUser.displayName || fb.auth.currentUser.email || "Giáo viên", 80),
      roster: Array.isArray(roster) ? roster.slice(0, 80) : [],
      groups: Array.isArray(groups) && groups.length ? groups.slice(0, 24) : DEFAULT_GROUPS.slice(),
      allowFreeName: allowFreeName !== false,
      active: active !== false,
      updatedAt: serverTimestamp()
    };
    if (!existingClass) payload.createdAt = serverTimestamp();

    await setDoc(classRef, payload, { merge: !!existingClass });

    // Ghi bảng tra cứu mã lớp classCodes/{code}
    await setDoc(doc(fb.db, "classCodes", code), {
      code,
      classId: classRef.id,
      className: payload.className,
      schoolName: payload.schoolName,
      teacherId: uid,
      teacherName: payload.teacherName,
      active: payload.active,
      updatedAt: serverTimestamp()
    });

    if (oldCode && oldCode !== code) {
      try { await deleteDoc(doc(fb.db, "classCodes", oldCode)); } catch (_) {}
    }

    await loadTeacherClasses();
    return { id: classRef.id, code };
  }

  async function deleteTeacherResult(classId, resultId) {
    const fb = await ensureFirebase();
    if (!isTeacherSignedIn()) throw new Error("Cần đăng nhập Giáo viên.");
    const { doc, deleteDoc } = fb.sdk.fsMod;
    await deleteDoc(doc(fb.db, "classes", classId, "results", resultId));
  }

  async function subscribeClassResults(classId, onData, onError) {
    if (FB.unsubResults) { try { FB.unsubResults(); } catch (_) {} FB.unsubResults = null; }
    if (!classId) { onData([]); return; }
    const fb = await ensureFirebase();
    if (!isTeacherSignedIn()) { onData([]); return; }
    const { collection, query, orderBy, limit, onSnapshot, getDocs } = fb.sdk.fsMod;
    const q = query(collection(fb.db, "classes", classId, "results"), orderBy("submittedAt", "desc"), limit(500));

    if (DASH_STATE.realtime) {
      FB.unsubResults = onSnapshot(q, (snap) => {
        const list = [];
        snap.forEach((d) => list.push(Object.assign({ id: d.id }, d.data())));
        onData(list);
      }, (err) => {
        if (onError) onError(err);
      });
    } else {
      try {
        const snap = await getDocs(q);
        const list = [];
        snap.forEach((d) => list.push(Object.assign({ id: d.id }, d.data())));
        onData(list);
      } catch (err) {
        if (onError) onError(err);
      }
    }
  }

  // ==================== TẠO ẢNH PHIẾU THÀNH TÍCH (.PNG) ====================
  function downloadCertificatePng(opts) {
    const d = opts || {};
    const cv = document.createElement("canvas");
    cv.width = 1080;
    cv.height = 720;
    const ctx = cv.getContext("2d");

    // Nền gradient tươi sáng
    const grad = ctx.createLinearGradient(0, 0, 1080, 720);
    grad.addColorStop(0, "#0f172a");
    grad.addColorStop(0.5, "#1e3a8a");
    grad.addColorStop(1, "#4c1d95");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 720);

    // Khung viền vàng giấy khen
    ctx.strokeStyle = "#fde047";
    ctx.lineWidth = 10;
    roundRect(ctx, 26, 26, 1028, 668, 30);
    ctx.stroke();

    ctx.fillStyle = "rgba(255,255,255,0.96)";
    roundRect(ctx, 46, 46, 988, 628, 22);
    ctx.fill();

    // Header
    ctx.fillStyle = "#1d4ed8";
    ctx.font = "bold 24px 'Segoe UI', Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText((d.schoolName || PROFILE.schoolName || "PHIẾU THÀNH TÍCH HỌC TẬP TOÁN LỚP 1").toUpperCase(), 540, 98);

    ctx.fillStyle = "#b45309";
    ctx.font = "900 42px 'Segoe UI', Arial, sans-serif";
    ctx.fillText("🏆 PHIẾU THÀNH TÍCH TOÁN LỚP 1 🏆", 540, 152);

    ctx.fillStyle = "#475569";
    ctx.font = "bold 22px 'Segoe UI', Arial, sans-serif";
    ctx.fillText(d.appName || APP_META.appName, 540, 190);

    // Vòng điểm lớn bên trái
    ctx.beginPath();
    ctx.arc(215, 360, 108, 0, Math.PI * 2);
    const ringGrad = ctx.createLinearGradient(110, 250, 320, 470);
    ringGrad.addColorStop(0, "#f59e0b");
    ringGrad.addColorStop(1, "#eab308");
    ctx.fillStyle = ringGrad;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(215, 360, 92, 0, Math.PI * 2);
    ctx.fillStyle = "#0f172a";
    ctx.fill();

    ctx.fillStyle = "#fde047";
    ctx.font = "900 66px 'Segoe UI', Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`${d.score != null ? d.score : 100}`, 215, 376);
    ctx.fillStyle = "#bae6fd";
    ctx.font = "bold 22px 'Segoe UI', Arial, sans-serif";
    ctx.fillText(`/ ${d.maxScore || 100} điểm`, 215, 412);

    // Thông tin HS bên phải
    ctx.textAlign = "left";
    const x0 = 365;
    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 22px 'Segoe UI', Arial, sans-serif";
    const modeLbl = (d.playMode || PROFILE.playMode) === "group" ? "👥 Nhóm thực hiện:" : "👤 Học sinh:";
    ctx.fillText(modeLbl, x0, 265);
    ctx.fillStyle = "#0369a1";
    ctx.font = "900 34px 'Segoe UI', Arial, sans-serif";
    ctx.fillText(trimStr(d.studentName || PROFILE.studentName || "Chiến binh Toán lớp 1", 34), x0, 306);

    if ((d.playMode || PROFILE.playMode) === "group" && (d.members || PROFILE.members || []).length) {
      ctx.fillStyle = "#475569";
      ctx.font = "600 18px 'Segoe UI', Arial, sans-serif";
      ctx.fillText("Thành viên: " + (d.members || PROFILE.members).join(", ").slice(0, 62), x0, 336);
    }

    const locTxt = (d.location || PROFILE.location) === "class" ? "🏫 Tại lớp" : "🏠 Online tại nhà";
    const clsTxt = d.className || PROFILE.className || "Lớp 1";
    ctx.fillStyle = "#334155";
    ctx.font = "bold 22px 'Segoe UI', Arial, sans-serif";
    ctx.fillText(`📚 ${clsTxt}   •   ${locTxt}`, x0, 374);

    ctx.fillStyle = "#7c3aed";
    ctx.font = "bold 24px 'Segoe UI', Arial, sans-serif";
    ctx.fillText(`🎯 ${trimStr(d.activityName || "Hoàn thành thử thách", 44)}`, x0, 416);

    ctx.fillStyle = "#15803d";
    ctx.font = "bold 22px 'Segoe UI', Arial, sans-serif";
    const starsStr = d.stars ? `⭐ ${d.stars} sao  •  ` : "";
    ctx.fillText(`${starsStr}Chính xác: ${d.percent != null ? d.percent : 100}%  •  ⏱ ${formatDuration(d.durationSec || 0)}`, x0, 456);

    // Hộp danh hiệu & nhận xét
    ctx.fillStyle = "#fefce8";
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 3;
    roundRect(ctx, 84, 505, 912, 115, 18);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.fillStyle = "#b45309";
    ctx.font = "900 26px 'Segoe UI', Arial, sans-serif";
    ctx.fillText(d.rankLabel || "🌟 Hoàn thành xuất sắc nhiệm vụ Toán Lớp 1!", 540, 548);

    ctx.fillStyle = "#334155";
    ctx.font = "600 20px 'Segoe UI', Arial, sans-serif";
    ctx.fillText(trimStr(d.note || "Thầy cô và ba mẹ rất tự hào về tinh thần học tập chăm chỉ của con!", 88), 540, 590);

    ctx.fillStyle = "#64748b";
    ctx.font = "600 17px 'Segoe UI', Arial, sans-serif";
    ctx.fillText(`Ngày hoàn thành: ${formatDateTime(new Date())}`, 540, 652);

    const a = document.createElement("a");
    const safeName = (d.studentName || PROFILE.studentName || "hoc-sinh").replace(/[^a-zA-Z0-9\u00C0-\u1EF9]+/g, "_").slice(0, 30);
    a.download = `Phieu_Thanh_Tich_${safeName}.png`;
    a.href = cv.toDataURL("image/png");
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  // ==================== TIÊM CSS SCOPED (.cs-*) ====================
  function injectStyles() {
    if (document.getElementById("cs-sync-styles")) return;
    const style = document.createElement("style");
    style.id = "cs-sync-styles";
    style.textContent = `
.cs-hidden{display:none!important}
/* CHỈ VAI TRÒ GIÁO VIÊN MỚI HIỆN CÁC NÚT & TRUNG TÂM GIÁO VIÊN */
body:not(.cs-role-teacher) .cs-teacher-only{display:none!important}
body.cs-role-teacher .cs-gate-trigger{display:none!important}
body.cs-student-invite .cs-gate-trigger{display:none!important}
.cs-gate-trigger{
  position:fixed;bottom:10px;right:12px;z-index:160;
  border:1.5px solid rgba(148,163,184,.45);border-radius:999px;
  background:rgba(15,23,42,.55);backdrop-filter:blur(6px);
  color:rgba(226,232,240,.82);padding:5px 10px;font-size:11.5px;font-weight:700;
  cursor:pointer;opacity:.58;transition:all .18s;
  display:inline-flex;align-items:center;gap:4px;
}
.cs-gate-trigger:hover{opacity:1;background:rgba(15,23,42,.9);border-color:#fde047;color:#fef08a}
.cs-ov{
  position:fixed;inset:0;z-index:1200;
  background:rgba(15,23,42,.74);backdrop-filter:blur(7px);
  display:flex;align-items:center;justify-content:center;padding:12px;
  font-family:"Segoe UI","Roboto","Helvetica Neue",Arial,sans-serif;
  color:#0f172a;
}
.cs-modal{
  width:min(1040px,97vw);max-height:93vh;overflow:hidden;
  background:#ffffff;border-radius:24px;border:3px solid #38bdf8;
  box-shadow:0 28px 70px rgba(0,0,0,.45);
  display:flex;flex-direction:column;
}
.cs-modal.cs-sm{width:min(700px,96vw)}
.cs-head{
  display:flex;align-items:center;justify-content:space-between;gap:10px;
  padding:14px 18px;background:linear-gradient(135deg,#0f172a,#1e3a8a);color:#fff;
}
.cs-head-title{font-size:clamp(15px,1.7vw,20px);font-weight:800;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.cs-close{
  width:38px;height:38px;border-radius:12px;border:2px solid rgba(255,255,255,.35);
  background:rgba(255,255,255,.15);color:#fff;font-size:18px;font-weight:800;cursor:pointer;flex-shrink:0;
}
.cs-close:hover{background:#ef4444;border-color:#fca5a5}
.cs-body{padding:16px 18px 20px;overflow-y:auto;display:flex;flex-direction:column;gap:14px;flex:1}
.cs-tabs{
  display:flex;gap:6px;flex-wrap:wrap;padding:10px 18px 0;background:#f1f5f9;border-bottom:2px solid #cbd5e1;
}
.cs-tab{
  border:2px solid transparent;border-bottom:0;background:transparent;color:#475569;
  padding:9px 14px;border-radius:14px 14px 0 0;font-size:13.5px;font-weight:800;cursor:pointer;
}
.cs-tab.active{background:#fff;color:#0369a1;border-color:#cbd5e1;margin-bottom:-2px;padding-bottom:11px}
.cs-card{
  background:#f8fafc;border:2px solid #e2e8f0;border-radius:16px;padding:13px 15px;
  display:flex;flex-direction:column;gap:10px;
}
.cs-card.blue{background:#eff6ff;border-color:#93c5fd}
.cs-card.green{background:#f0fdf4;border-color:#86efac}
.cs-card.amber{background:#fffbeb;border-color:#fcd34d}
.cs-card.purple{background:#f5f3ff;border-color:#c4b5fd}
.cs-row{display:flex;flex-wrap:wrap;gap:9px;align-items:center}
.cs-grid-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.cs-grid-4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px}
.cs-grid-5{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:9px}
@media(max-width:780px){.cs-grid-2,.cs-grid-4,.cs-grid-5{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:500px){.cs-grid-2{grid-template-columns:1fr}}

.cs-btn{
  border:2px solid #cbd5e1;background:#fff;color:#0f172a;
  border-radius:12px;padding:9px 14px;font-size:13.5px;font-weight:700;cursor:pointer;
  display:inline-flex;align-items:center;justify-content:center;gap:6px;transition:all .14s;
  min-height:42px;
}
.cs-btn:hover{border-color:#0284c7;background:#eff6ff;color:#0369a1}
.cs-btn.primary{background:linear-gradient(135deg,#0284c7,#2563eb);color:#fff;border-color:#7dd3fc}
.cs-btn.primary:hover{filter:brightness(1.07)}
.cs-btn.success{background:linear-gradient(135deg,#16a34a,#059669);color:#fff;border-color:#86efac}
.cs-btn.amber{background:linear-gradient(135deg,#f59e0b,#ea580c);color:#fff;border-color:#fde68a}
.cs-btn.purple{background:linear-gradient(135deg,#7c3aed,#9333ea);color:#fff;border-color:#d8b4fe}
.cs-btn.danger{background:#fee2e2;color:#b91c1c;border-color:#fca5a5}
.cs-btn.danger:hover{background:#ef4444;color:#fff}
.cs-btn.sm{padding:5px 10px;font-size:12.5px;min-height:34px;border-radius:10px}
.cs-btn.big-choice{
  flex:1;min-width:150px;padding:13px 14px;font-size:15px;border-radius:16px;
  border:2.5px solid #cbd5e1;background:#fff;color:#334155;
}
.cs-btn.big-choice.active{
  background:linear-gradient(135deg,#0284c7,#2563eb);color:#fff;border-color:#38bdf8;
  box-shadow:0 8px 20px rgba(2,132,199,.28);transform:translateY(-1px);
}
.cs-btn.big-choice.active.warm{
  background:linear-gradient(135deg,#ec4899,#8b5cf6);border-color:#f9a8d4;
}

.cs-inp,.cs-sel,.cs-ta{
  width:100%;border:2px solid #cbd5e1;border-radius:12px;padding:9px 12px;
  font-size:14px;font-weight:600;color:#0f172a;background:#fff;outline:none;
}
.cs-inp:focus,.cs-sel:focus,.cs-ta:focus{border-color:#0284c7;box-shadow:0 0 0 3px rgba(56,189,248,.22)}
.cs-lbl{display:block;font-size:13px;font-weight:800;color:#334155;margin-bottom:5px}

/* Lưới chọn tên to rõ cho trẻ lớp 1 */
.cs-roster-grid{
  display:grid;grid-template-columns:repeat(auto-fill,minmax(145px,1fr));
  gap:8px;max-height:210px;overflow-y:auto;padding:4px;
}
.cs-name-chip{
  border:2.5px solid #cbd5e1;background:#fff;color:#0f172a;
  border-radius:14px;padding:10px 10px;font-size:14.5px;font-weight:800;
  text-align:center;cursor:pointer;transition:all .14s;min-height:46px;
  display:flex;align-items:center;justify-content:center;gap:5px;
}
.cs-name-chip:hover{border-color:#38bdf8;background:#f0f9ff;transform:translateY(-1px)}
.cs-name-chip.selected{
  background:linear-gradient(135deg,#22c55e,#16a34a);color:#fff;border-color:#86efac;
  box-shadow:0 5px 14px rgba(22,163,74,.32);
}

.cs-kpi{
  background:#fff;border:2px solid #e2e8f0;border-radius:14px;padding:11px 10px;text-align:center;
}
.cs-kpi strong{display:block;font-size:21px;font-weight:900;color:#0284c7;line-height:1.15}
.cs-kpi span{font-size:12px;font-weight:700;color:#475569}

.cs-tbl-wrap{overflow:auto;max-height:360px;border:2px solid #cbd5e1;border-radius:14px;background:#fff}
.cs-tbl{width:100%;border-collapse:collapse;font-size:13px}
.cs-tbl th{
  background:#f1f5f9;color:#0f172a;padding:9px 10px;text-align:left;
  font-weight:800;position:sticky;top:0;z-index:2;border-bottom:2px solid #cbd5e1;white-space:nowrap;
}
.cs-tbl td{padding:8px 10px;border-top:1px solid #e2e8f0;vertical-align:middle}
.cs-tbl tr:hover td{background:#f8fafc}

.cs-badge{
  display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:999px;
  font-size:11.5px;font-weight:800;white-space:nowrap;
}
.cs-badge.home{background:#dbeafe;color:#1d4ed8}
.cs-badge.cls{background:#fef3c7;color:#b45309}
.cs-badge.indiv{background:#f3e8ff;color:#7e22ce}
.cs-badge.grp{background:#dcfce7;color:#15803d}
.cs-badge.good{background:#dcfce7;color:#15803d}
.cs-badge.warn{background:#ffedd5;color:#c2410c}
.cs-badge.miss{background:#fee2e2;color:#b91c1c}

.cs-bar-row{display:flex;align-items:center;gap:10px;margin:6px 0}
.cs-bar-track{flex:1;height:14px;background:#e2e8f0;border-radius:999px;overflow:hidden}
.cs-bar-fill{height:100%;border-radius:999px;background:linear-gradient(90deg,#0284c7,#22c55e);transition:width .35s}

.cs-toast{
  position:fixed;bottom:18px;right:18px;z-index:1500;
  background:#0f172a;color:#fff;border:2px solid #38bdf8;
  padding:10px 16px;border-radius:14px;font-size:13.5px;font-weight:700;
  box-shadow:0 12px 30px rgba(0,0,0,.35);animation:csFadeIn .2s ease;
}
@keyframes csFadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}

.cs-sync-banner{
  display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;
  border-radius:14px;padding:10px 14px;font-size:13.5px;font-weight:700;
}
.cs-sync-banner.ok{background:#dcfce7;border:2px solid #22c55e;color:#166534}
.cs-sync-banner.local{background:#fef9c3;border:2px solid #facc15;color:#854d0e}
.cs-sync-banner.err{background:#fee2e2;border:2px solid #f87171;color:#991b1b}

.cs-code-pill{
  font-family:Consolas,monospace;font-size:20px;font-weight:900;letter-spacing:2px;
  background:#0f172a;color:#fde047;padding:6px 14px;border-radius:12px;border:2px solid #facc15;
}
.cs-step-box{
  background:#fff;border:1.5px solid #cbd5e1;border-left:5px solid #0284c7;
  border-radius:12px;padding:10px 13px;font-size:13.5px;line-height:1.55;
}
.cs-step-box strong{color:#0369a1}
.cs-step-box code{background:#f1f5f9;padding:1px 6px;border-radius:6px;font-size:12.5px;color:#b91c1c}
`;
    document.head.appendChild(style);
  }

  function toast(msg, ms = 3000) {
    const old = document.getElementById("csToast");
    if (old) old.remove();
    const d = document.createElement("div");
    d.id = "csToast";
    d.className = "cs-toast";
    d.textContent = msg;
    document.body.appendChild(d);
    setTimeout(() => { if (d.parentNode) d.remove(); }, ms);
  }

  function copyText(text, okMsg = "Đã copy!") {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => toast(okMsg)).catch(() => fallbackCopy(text, okMsg));
    } else {
      fallbackCopy(text, okMsg);
    }
  }
  function fallbackCopy(text, okMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); toast(okMsg); } catch (_) { toast("Không thể copy tự động, hãy bôi đen copy thủ công."); }
    ta.remove();
  }

  // ==================== MODAL 1: HỒ SƠ HỌC SINH / NHÓM (LỚP 1 SIÊU DỄ) ====================
  function ensureModalsDom() {
    injectStyles();
    if (!document.getElementById("csProfileOv")) {
      const ov = document.createElement("div");
      ov.id = "csProfileOv";
      ov.className = "cs-ov cs-hidden";
      ov.innerHTML = `
        <div class="cs-modal cs-sm" role="dialog" aria-modal="true" aria-label="Thông tin học sinh và nhóm">
          <div class="cs-head">
            <div class="cs-head-title">🎒 Em tên là gì? — Chọn Hồ Sơ Học Tập</div>
            <button class="cs-close" id="csCloseProfile" title="Đóng">✕</button>
          </div>
          <div class="cs-body" id="csProfileBody"></div>
        </div>
      `;
      document.body.appendChild(ov);
    }
    if (!document.getElementById("csGateOv")) {
      const ov = document.createElement("div");
      ov.id = "csGateOv";
      ov.className = "cs-ov cs-hidden";
      ov.innerHTML = `
        <div class="cs-modal cs-sm" role="dialog" aria-modal="true" aria-label="Xác thực vai trò Giáo viên">
          <div class="cs-head">
            <div class="cs-head-title">🔐 Cổng Xác Thực Vai Trò Giáo Viên</div>
            <button class="cs-close" id="csCloseGate" title="Đóng">✕</button>
          </div>
          <div class="cs-body" id="csGateBody"></div>
        </div>
      `;
      document.body.appendChild(ov);
      document.getElementById("csCloseGate").onclick = () => ov.classList.add("cs-hidden");
    }
    if (!document.getElementById("csDashOv")) {
      const ov = document.createElement("div");
      ov.id = "csDashOv";
      ov.className = "cs-ov cs-hidden";
      ov.innerHTML = `
        <div class="cs-modal" role="dialog" aria-modal="true" aria-label="Bảng thống kê và quản lý Giáo viên">
          <div class="cs-head">
            <div class="cs-head-title" id="csDashHeadTitle">📊 TRUNG TÂM GIÁO VIÊN — THỐNG KÊ &amp; QUẢN LÝ LỚP</div>
            <div class="cs-row" style="gap:6px">
              <span id="csDashAuthBadge" style="font-size:12px;font-weight:700;background:rgba(255,255,255,.16);padding:4px 10px;border-radius:999px"></span>
              <button class="cs-btn sm danger" id="csSwitchStudentBtn" title="Đăng xuất vai trò Giáo viên và ẩn Trung tâm Giáo viên" style="min-height:34px">🔒 Về chế độ HS</button>
              <button class="cs-close" id="csCloseDash" title="Đóng">✕</button>
            </div>
          </div>
          <div class="cs-tabs" id="csDashTabs"></div>
          <div class="cs-body" id="csDashBody"></div>
        </div>
      `;
      document.body.appendChild(ov);
      document.getElementById("csCloseDash").onclick = closeTeacherDashboard;
      document.getElementById("csSwitchStudentBtn").onclick = logoutTeacherRole;
    }
  }

  function openProfileModal(opts) {
    ensureModalsDom();
    const onConfirm = opts && opts.onConfirm;
    const ov = document.getElementById("csProfileOv");
    const body = document.getElementById("csProfileBody");
    ov.classList.remove("cs-hidden");

    const draft = {
      location: PROFILE.location || "home",
      playMode: PROFILE.playMode || "individual",
      studentName: PROFILE.studentName || "",
      groupName: normalizeGroupName(PROFILE.groupName) || (normalizeGroupsList(PROFILE.groups)[0] || "Nhóm 1"),
      members: (PROFILE.members || []).slice(),
      sessionTag: PROFILE.sessionTag || "",
      searchRoster: ""
    };

    document.getElementById("csCloseProfile").onclick = () => ov.classList.add("cs-hidden");

    function render() {
      const hasCfg = !!getFirebaseConfig();
      const connectedClass = !!(PROFILE.classId && PROFILE.classCode);
      const roster = PROFILE.roster || [];
      const filteredRoster = draft.searchRoster
        ? roster.filter((n) => n.toLowerCase().includes(draft.searchRoster.toLowerCase()))
        : roster;
      const groups = normalizeGroupsList(PROFILE.groups);

      body.innerHTML = `
        <!-- Kết nối lớp -->
        <div class="cs-card ${connectedClass ? "green" : "blue"}">
          <div class="cs-row" style="justify-content:space-between">
            <div>
              <strong style="font-size:14px">${connectedClass ? `✅ Đã kết nối: ${esc(PROFILE.className)} (Mã: ${esc(PROFILE.classCode)})` : "🔗 Kết nối Lớp của Cô giáo (để tự gửi điểm online)"}</strong>
              <div style="font-size:12px;color:#475569;margin-top:2px">
                ${connectedClass
                  ? `${roster.length ? `Có sẵn danh sách ${roster.length} học sinh — em bấm chọn tên hoặc gõ trực tiếp bên dưới.` : "Lớp chưa nhập danh sách — em gõ trực tiếp tên của mình bên dưới."}`
                  : (hasCfg ? "Nhập Mã lớp 6 ký tự cô giáo gửi (hoặc bỏ trống nếu chỉ luyện tập trên máy này)." : "Đang ở chế độ luyện tập trên máy này — em chọn nơi học và nhập tên để bắt đầu nhé!")}
              </div>
            </div>
            ${connectedClass ? `<button class="cs-btn sm" id="csLeaveClass">Đổi lớp</button>` : ""}
          </div>
          ${!connectedClass && hasCfg ? `
            <div class="cs-row">
              <input class="cs-inp" id="csCodeInp" style="max-width:210px;text-transform:uppercase;letter-spacing:1.5px;font-weight:800" placeholder="Nhập Mã lớp (VD: 1A1K8M)" value="${esc(PROFILE.classCode || "")}">
              <button class="cs-btn primary" id="csJoinBtn">🔗 Vào lớp</button>
              <span id="csJoinMsg" style="font-size:12.5px;font-weight:700"></span>
            </div>
          ` : ""}
        </div>

        <!-- Bước 1: Nơi học -->
        <div>
          <span class="cs-lbl">1️⃣ Em đang học ở đâu?</span>
          <div class="cs-row">
            <button class="cs-btn big-choice ${draft.location === "home" ? "active" : ""}" data-loc="home">🏠 Online tại nhà</button>
            <button class="cs-btn big-choice ${draft.location === "class" ? "active" : ""}" data-loc="class">🏫 Thực hành tại lớp</button>
          </div>
        </div>

        <!-- Bước 2: Cá nhân / Nhóm -->
        <div>
          <span class="cs-lbl">2️⃣ Hình thức hoạt động?</span>
          <div class="cs-row">
            <button class="cs-btn big-choice warm ${draft.playMode === "individual" ? "active" : ""}" data-pm="individual">👤 Làm cá nhân</button>
            <button class="cs-btn big-choice warm ${draft.playMode === "group" ? "active" : ""}" data-pm="group">👥 Làm nhóm</button>
          </div>
        </div>

        <!-- Bước 3: Chọn tên hoặc gõ tên -->
        ${draft.playMode === "individual" ? `
          <div class="cs-card purple">
            <span class="cs-lbl">3️⃣ Chọn tên của em ${roster.length ? "(chạm 1 lần vào tên mình)" : ""}</span>
            ${roster.length ? `
              <input class="cs-inp" id="csRosterSearch" placeholder="🔍 Gõ vài chữ để tìm nhanh tên em..." value="${esc(draft.searchRoster)}">
              <div class="cs-roster-grid" id="csRosterGrid">
                ${filteredRoster.map((nm) => `
                  <button class="cs-name-chip ${draft.studentName === nm ? "selected" : ""}" data-pick-name="${esc(nm)}">
                    ${draft.studentName === nm ? "✓ " : "🧒 "}${esc(nm)}
                  </button>
                `).join("") || `<div style="grid-column:1/-1;font-size:13px;color:#64748b;padding:8px">Không thấy tên trùng khớp — em có thể gõ trực tiếp ở ô bên dưới nhé!</div>`}
              </div>
            ` : ""}
            ${(PROFILE.allowFreeName !== false || !roster.length) ? `
              <div>
                <label class="cs-lbl" for="csFreeNameInp">${roster.length ? "Hoặc tự gõ Họ và tên của em:" : "Nhập Họ và tên của em:"}</label>
                <input class="cs-inp" id="csFreeNameInp" placeholder="Ví dụ: Nguyễn Minh An" value="${esc(draft.studentName)}">
              </div>
            ` : ""}
          </div>
        ` : `
          <div class="cs-card amber">
            <span class="cs-lbl">3️⃣ Chọn Nhóm của các em</span>
            <div class="cs-row">
              ${groups.map((gn) => `
                <button class="cs-name-chip ${draft.groupName === gn ? "selected" : ""}" style="min-width:105px" data-pick-group="${esc(gn)}">
                  ${draft.groupName === gn ? "✓ " : "🚩 "}${esc(gn)}
                </button>
              `).join("")}
            </div>
            <div>
              <label class="cs-lbl" for="csGroupNameInp">Hoặc gõ tên Nhóm riêng:</label>
              <input class="cs-inp" id="csGroupNameInp" placeholder="Ví dụ: Nhóm Mặt Trời, Nhóm 1" value="${esc(draft.groupName)}">
            </div>
            ${roster.length ? `
              <div>
                <span class="cs-lbl">Chạm chọn các bạn thành viên trong nhóm (${draft.members.length} bạn):</span>
                <div class="cs-roster-grid" style="max-height:150px">
                  ${roster.map((nm) => {
                    const picked = draft.members.includes(nm);
                    return `<button class="cs-name-chip ${picked ? "selected" : ""}" data-toggle-member="${esc(nm)}">${picked ? "✓ " : ""}${esc(nm)}</button>`;
                  }).join("")}
                </div>
              </div>
            ` : `
              <div>
                <label class="cs-lbl" for="csMembersInp">Tên các bạn trong nhóm (cách nhau dấu phẩy — không bắt buộc):</label>
                <input class="cs-inp" id="csMembersInp" placeholder="Ví dụ: An, Bình, Chi, Dũng" value="${esc(draft.members.join(", "))}">
              </div>
            `}
          </div>
        `}

        <div class="cs-row" style="justify-content:space-between;padding-top:4px">
          <div style="flex:1;min-width:180px">
            <input class="cs-inp" id="csTagInp" placeholder="Ghi chú buổi học (VD: Tuần 12 — không bắt buộc)" value="${esc(draft.sessionTag)}" style="font-size:13px;padding:7px 11px">
          </div>
          <button class="cs-btn success" id="csConfirmProfile" style="padding:12px 22px;font-size:15.5px">✅ Xác nhận &amp; Bắt đầu chơi ▶</button>
        </div>
      `;

      // Bind events
      body.querySelectorAll("[data-loc]").forEach((b) => {
        b.onclick = () => { draft.location = b.dataset.loc; render(); };
      });
      body.querySelectorAll("[data-pm]").forEach((b) => {
        b.onclick = () => { draft.playMode = b.dataset.pm; render(); };
      });

      const leaveBtn = body.querySelector("#csLeaveClass");
      if (leaveBtn) {
        leaveBtn.onclick = () => {
          saveProfile({ classCode: "", classId: "", className: "", teacherId: "", roster: [], groups: DEFAULT_GROUPS.slice(), allowFreeName: true });
          render();
        };
      }
      const joinBtn = body.querySelector("#csJoinBtn");
      if (joinBtn) {
        joinBtn.onclick = async () => {
          const inp = body.querySelector("#csCodeInp");
          const msg = body.querySelector("#csJoinMsg");
          joinBtn.disabled = true;
          msg.style.color = "#0369a1";
          msg.textContent = "Đang tìm lớp...";
          try {
            await joinClassByCode(inp.value);
            toast(`✅ Đã vào ${PROFILE.className}!`);
            render();
          } catch (e) {
            msg.style.color = "#dc2626";
            msg.textContent = e.message || "Không kết nối được lớp.";
            joinBtn.disabled = false;
          }
        };
      }

      const searchInp = body.querySelector("#csRosterSearch");
      if (searchInp) {
        searchInp.oninput = () => {
          draft.searchRoster = searchInp.value;
          const grid = body.querySelector("#csRosterGrid");
          if (grid) {
            const list = roster.filter((n) => n.toLowerCase().includes(draft.searchRoster.toLowerCase()));
            grid.innerHTML = list.map((nm) => `
              <button class="cs-name-chip ${draft.studentName === nm ? "selected" : ""}" data-pick-name="${esc(nm)}">
                ${draft.studentName === nm ? "✓ " : "🧒 "}${esc(nm)}
              </button>
            `).join("") || `<div style="grid-column:1/-1;font-size:13px;color:#64748b;padding:8px">Không thấy tên trùng khớp — gõ trực tiếp bên dưới!</div>`;
            bindRosterClicks();
          }
        };
      }

      function bindRosterClicks() {
        body.querySelectorAll("[data-pick-name]").forEach((b) => {
          b.onclick = () => {
            draft.studentName = b.dataset.pickName;
            const free = body.querySelector("#csFreeNameInp");
            if (free) free.value = draft.studentName;
            body.querySelectorAll("[data-pick-name]").forEach((x) => {
              const sel = x.dataset.pickName === draft.studentName;
              x.classList.toggle("selected", sel);
              x.textContent = (sel ? "✓ " : "🧒 ") + x.dataset.pickName;
            });
          };
        });
      }
      bindRosterClicks();

      const freeInp = body.querySelector("#csFreeNameInp");
      if (freeInp) freeInp.oninput = () => { draft.studentName = freeInp.value; };

      body.querySelectorAll("[data-pick-group]").forEach((b) => {
        b.onclick = () => {
          draft.groupName = b.dataset.pickGroup;
          render();
        };
      });
      const gInp = body.querySelector("#csGroupNameInp");
      if (gInp) gInp.oninput = () => { draft.groupName = gInp.value; };

      body.querySelectorAll("[data-toggle-member]").forEach((b) => {
        b.onclick = () => {
          const nm = b.dataset.toggleMember;
          const idx = draft.members.indexOf(nm);
          if (idx >= 0) draft.members.splice(idx, 1);
          else if (draft.members.length < 12) draft.members.push(nm);
          render();
        };
      });
      const memInp = body.querySelector("#csMembersInp");
      if (memInp) {
        memInp.oninput = () => {
          draft.members = memInp.value.split(/[,;]+/).map((s) => s.trim()).filter(Boolean).slice(0, 12);
        };
      }

      const tagInp = body.querySelector("#csTagInp");
      if (tagInp) tagInp.oninput = () => { draft.sessionTag = tagInp.value; };

      body.querySelector("#csConfirmProfile").onclick = () => {
        const finalName = draft.playMode === "group"
          ? trimStr(draft.groupName, 80)
          : trimStr(draft.studentName, 80);
        if (!finalName) {
          toast(draft.playMode === "group" ? "⚠️ Hãy chọn hoặc nhập tên Nhóm trước nhé!" : "⚠️ Em hãy chạm chọn tên mình hoặc gõ tên vào ô trống nhé!");
          return;
        }
        saveProfile({
          location: draft.location,
          playMode: draft.playMode,
          studentName: finalName,
          groupName: draft.playMode === "group" ? finalName : "",
          members: draft.playMode === "group" ? draft.members : [],
          sessionTag: trimStr(draft.sessionTag, 80),
          configured: true
        });
        ov.classList.add("cs-hidden");
        toast(`🎒 Đã lưu hồ sơ: ${finalName} (${draft.location === "class" ? "Tại lớp" : "Ở nhà"})`);
        if (typeof onConfirm === "function") onConfirm(Object.assign({}, PROFILE));
      };
    }

    render();
  }

  // ==================== CỔNG XÁC THỰC VAI TRÒ GIÁO VIÊN (#csGateOv) ====================
  async function logoutTeacherRole() {
    try {
      if (FB.auth && isTeacherSignedIn()) {
        await FB.sdk.authMod.signOut(FB.auth);
      }
    } catch (_) {}
    FB.teacherUser = null;
    FB.teacherRoleVerified = false;
    setPinSessionUnlocked(false);
    DASH_STATE.classes = [];
    DASH_STATE.cloudResults = [];
    DASH_STATE.source = "local";
    closeTeacherDashboard();
    applyRoleVisibility();
    toast("🔒 Đã thoát vai trò Giáo viên và ẩn Trung tâm Giáo viên.");
  }

  function openTeacherAuthGate(pendingDashOpts) {
    ensureModalsDom();
    if (pendingDashOpts) LAST_DASH_OPTS = pendingDashOpts;
    const ov = document.getElementById("csGateOv");
    const body = document.getElementById("csGateBody");
    const hasCfg = !!getFirebaseConfig();
    ov.classList.remove("cs-hidden");

    if (hasCfg) {
      body.innerHTML = `
        <div class="cs-card blue">
          <strong style="font-size:15.5px;color:#0369a1">👩‍🏫 Đăng nhập Tài khoản Giáo viên</strong>
          <p style="font-size:13px;color:#475569">Khu vực <b>TRUNG TÂM GIÁO VIÊN — THỐNG KÊ &amp; QUẢN LÝ LỚP</b> chỉ hiển thị sau khi xác thực đúng tài khoản Giáo viên. Học sinh vui lòng bấm nút <b>✕</b> để quay lại chơi bài nhé!</p>
          <button class="cs-btn primary" id="csGateGoogle" style="width:100%">🇬 Đăng nhập Giáo viên bằng Google (Gmail)</button>
          <div style="text-align:center;font-size:12px;color:#64748b;font-weight:700">— HOẶC EMAIL &amp; MẬT KHẨU GIÁO VIÊN —</div>
          <div>
            <label class="cs-lbl">Email Giáo viên</label>
            <input class="cs-inp" id="csGateEmail" type="email" placeholder="co.giaovien@gmail.com">
          </div>
          <div>
            <label class="cs-lbl">Mật khẩu (tối thiểu 6 ký tự)</label>
            <input class="cs-inp" id="csGatePass" type="password" placeholder="••••••">
          </div>
          <div>
            <label class="cs-lbl">Tên hiển thị của thầy/cô (nếu đăng ký lần đầu)</label>
            <input class="cs-inp" id="csGateName" placeholder="Ví dụ: Cô Trà My">
          </div>
          <div class="cs-row">
            <button class="cs-btn success" id="csGateSignIn" style="flex:1">🔓 Đăng nhập GV</button>
            <button class="cs-btn purple" id="csGateRegister" style="flex:1">✨ Đăng ký GV mới</button>
          </div>
          <div id="csGateErr" style="font-size:13px;font-weight:700;color:#dc2626"></div>
        </div>

        <details style="font-size:12.5px;color:#475569;background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:12px;padding:9px 12px">
          <summary style="cursor:pointer;font-weight:700">🛠️ Dành cho GV: Mở nhanh tab sửa cấu hình Firebase bằng Mã PIN</summary>
          <div class="cs-row" style="margin-top:8px">
            <input class="cs-inp" id="csGateFixPin" type="password" placeholder="Nhập Mã PIN Giáo viên" style="max-width:220px">
            <button class="cs-btn sm amber" id="csGateFixBtn">Mở Cài đặt Firebase</button>
          </div>
          <div id="csGateFixErr" style="font-size:12px;font-weight:700;color:#dc2626;margin-top:4px"></div>
        </details>
      `;

      const errEl = body.querySelector("#csGateErr");
      async function afterFirebaseTeacherLogin(user, displayName) {
        await ensureTeacherProfileDoc(user, displayName);
        FB.teacherUser = user;
        FB.teacherRoleVerified = true;
        applyRoleVisibility();
        ov.classList.add("cs-hidden");
        toast("✅ Đã xác thực vai trò Giáo viên!");
        openTeacherDashboard(LAST_DASH_OPTS || { defaultTab: "stats" });
      }

      body.querySelector("#csGateGoogle").onclick = async () => {
        errEl.textContent = "";
        try {
          const fb = await ensureFirebase();
          const provider = new fb.sdk.authMod.GoogleAuthProvider();
          const cred = await fb.sdk.authMod.signInWithPopup(fb.auth, provider);
          await afterFirebaseTeacherLogin(cred.user);
        } catch (e) {
          errEl.textContent = friendlyFirebaseErr(e);
        }
      };
      body.querySelector("#csGateSignIn").onclick = async () => {
        errEl.textContent = "";
        const email = body.querySelector("#csGateEmail").value.trim();
        const pass = body.querySelector("#csGatePass").value;
        if (!email || !pass) { errEl.textContent = "Vui lòng nhập đầy đủ Email và Mật khẩu."; return; }
        try {
          const fb = await ensureFirebase();
          const cred = await fb.sdk.authMod.signInWithEmailAndPassword(fb.auth, email, pass);
          await afterFirebaseTeacherLogin(cred.user);
        } catch (e) {
          errEl.textContent = friendlyFirebaseErr(e);
        }
      };
      body.querySelector("#csGateRegister").onclick = async () => {
        errEl.textContent = "";
        const email = body.querySelector("#csGateEmail").value.trim();
        const pass = body.querySelector("#csGatePass").value;
        const nm = body.querySelector("#csGateName").value.trim();
        if (!email || pass.length < 6) { errEl.textContent = "Nhập Email hợp lệ và mật khẩu từ 6 ký tự trở lên."; return; }
        try {
          const fb = await ensureFirebase();
          const cred = await fb.sdk.authMod.createUserWithEmailAndPassword(fb.auth, email, pass);
          if (nm && fb.sdk.authMod.updateProfile) {
            await fb.sdk.authMod.updateProfile(cred.user, { displayName: nm }).catch(() => {});
          }
          await afterFirebaseTeacherLogin(cred.user, nm || email.split("@")[0]);
        } catch (e) {
          errEl.textContent = friendlyFirebaseErr(e);
        }
      };
      body.querySelector("#csGateFixBtn").onclick = async () => {
        const pin = body.querySelector("#csGateFixPin").value;
        const fixErr = body.querySelector("#csGateFixErr");
        if (await verifyTeacherPin(pin)) {
          setPinSessionUnlocked(true);
          ov.classList.add("cs-hidden");
          openTeacherDashboard(Object.assign({}, LAST_DASH_OPTS || {}, { defaultTab: "firebase" }));
        } else {
          fixErr.textContent = "❌ Mã PIN Giáo viên chưa đúng.";
        }
      };
    } else {
      body.innerHTML = `
        <div class="cs-card amber">
          <strong style="font-size:15.5px;color:#b45309">🔑 Nhập Mã PIN Giáo Viên để mở Trung tâm Giáo viên</strong>
          <p style="font-size:13px;color:#334155">Khu vực này được khóa để học sinh không bấm nhầm. Sau khi vào trong, thầy/cô có thể gắn <b>Firebase Firestore</b> (để đăng nhập bằng Gmail/Mật khẩu) và đổi Mã PIN riêng của mình.</p>
          <div>
            <label class="cs-lbl" for="csGatePinInp">Mã PIN Giáo viên</label>
            <input class="cs-inp" id="csGatePinInp" type="password" placeholder="Nhập Mã PIN (mặc định lần đầu: 2026)" autocomplete="off">
          </div>
          <div class="cs-row" style="justify-content:space-between">
            <span id="csGatePinErr" style="font-size:13px;font-weight:700;color:#dc2626"></span>
            <button class="cs-btn success" id="csGatePinSubmit">🔓 Xác thực Vai trò Giáo viên</button>
          </div>
        </div>
      `;
      const pinInp = body.querySelector("#csGatePinInp");
      const pinErr = body.querySelector("#csGatePinErr");
      const doUnlock = async () => {
        pinErr.textContent = "";
        if (await verifyTeacherPin(pinInp.value)) {
          setPinSessionUnlocked(true);
          applyRoleVisibility();
          ov.classList.add("cs-hidden");
          toast("✅ Đã mở vai trò Giáo viên!");
          openTeacherDashboard(LAST_DASH_OPTS || { defaultTab: "firebase" });
        } else {
          pinErr.textContent = "❌ Mã PIN Giáo viên chưa đúng! (Mặc định lần đầu: 2026)";
        }
      };
      body.querySelector("#csGatePinSubmit").onclick = doUnlock;
      pinInp.onkeydown = (e) => { if (e.key === "Enter") doUnlock(); };
      setTimeout(() => pinInp.focus(), 60);
    }
  }

  // ==================== MODAL 2: TRUNG TÂM GIÁO VIÊN & THỐNG KÊ ====================
  function closeTeacherDashboard() {
    if (FB.unsubResults) { try { FB.unsubResults(); } catch (_) {} FB.unsubResults = null; }
    const ov = document.getElementById("csDashOv");
    if (ov) ov.classList.add("cs-hidden");
  }

  function refreshDashboardHeader() {
    const b = document.getElementById("csDashAuthBadge");
    if (!b) return;
    if (!getFirebaseConfig()) {
      b.textContent = "👩‍🏫 Vai trò GV (chế độ máy này)";
    } else if (isTeacherSignedIn()) {
      b.textContent = `🟢 GV: ${FB.auth.currentUser.displayName || FB.auth.currentUser.email}`;
    } else {
      b.textContent = "🛠️ Chế độ sửa cấu hình Firebase";
    }
  }

  async function openTeacherDashboard(opts) {
    ensureModalsDom();
    const o = opts || {};
    LAST_DASH_OPTS = o;
    const requestedTab = o.defaultTab || DASH_STATE.tab || "stats";
    const hasCfg = !!getFirebaseConfig();

    if (hasCfg && !FB.auth) {
      try { await ensureFirebase(); } catch (_) {}
    }

    const allowed = canAccessTeacherDashboard({
      hasFirebase: hasCfg,
      firebaseTeacherVerified: !!(isTeacherSignedIn() && FB.teacherRoleVerified),
      pinUnlocked: isPinSessionUnlocked(),
      requestedTab
    });

    if (!allowed) {
      openTeacherAuthGate(o);
      return false;
    }

    DASH_STATE.extraTab = o.extraTab || null;
    if (!DASH_STATE.filters.appId) DASH_STATE.filters.appId = APP_META.appId;
    if (o.defaultTab) DASH_STATE.tab = o.defaultTab;
    if (hasCfg && !(isTeacherSignedIn() && FB.teacherRoleVerified)) {
      DASH_STATE.tab = "firebase";
    }

    const ov = document.getElementById("csDashOv");
    ov.classList.remove("cs-hidden");

    if (hasCfg) {
      try {
        await ensureFirebase();
        if (isTeacherSignedIn()) {
          await loadTeacherClasses();
          if (!DASH_STATE.selectedClassId && DASH_STATE.classes.length) {
            DASH_STATE.selectedClassId = DASH_STATE.classes[0].id;
            DASH_STATE.source = "cloud";
          }
        } else {
          DASH_STATE.source = "local";
        }
      } catch (_) {
        DASH_STATE.source = "local";
      }
    } else {
      DASH_STATE.source = "local";
    }

    refreshDashboardHeader();
    renderDashTabs();
    renderDashBody();
    return true;
  }

  function renderDashTabs() {
    const hasCfg = !!getFirebaseConfig();
    const fbTeacherOk = !!(isTeacherSignedIn() && FB.teacherRoleVerified);
    const tabs = [];
    if (!hasCfg || fbTeacherOk) {
      tabs.push({ id: "stats", label: "📈 Thống kê & Bảng điểm" });
      tabs.push({ id: "classes", label: "🏫 Lớp học & Link Zalo" });
    }
    tabs.push({ id: "firebase", label: "🔥 Cài đặt Firebase & Bảo mật GV" });
    if ((!hasCfg || fbTeacherOk) && DASH_STATE.extraTab) {
      tabs.push({ id: "extra", label: DASH_STATE.extraTab.label || "⚙️ Tiện ích mở rộng" });
    }
    const bar = document.getElementById("csDashTabs");
    bar.innerHTML = tabs.map((t) => `
      <button class="cs-tab ${DASH_STATE.tab === t.id ? "active" : ""}" data-cs-tab="${t.id}">${t.label}</button>
    `).join("");
    bar.querySelectorAll("[data-cs-tab]").forEach((btn) => {
      btn.onclick = () => {
        DASH_STATE.tab = btn.dataset.csTab;
        if (DASH_STATE.tab !== "stats" && FB.unsubResults) {
          try { FB.unsubResults(); } catch (_) {}
          FB.unsubResults = null;
        }
        renderDashTabs();
        renderDashBody();
      };
    });
  }

  function renderDashBody() {
    refreshDashboardHeader();
    if (DASH_STATE.tab === "stats") renderStatsTab();
    else if (DASH_STATE.tab === "classes") renderClassesTab();
    else if (DASH_STATE.tab === "firebase") renderFirebaseTab();
    else if (DASH_STATE.tab === "extra" && DASH_STATE.extraTab) {
      const body = document.getElementById("csDashBody");
      body.innerHTML = DASH_STATE.extraTab.html || "";
      if (typeof DASH_STATE.extraTab.onMount === "function") DASH_STATE.extraTab.onMount(body);
    }
  }

  // ---------- TAB 1: THỐNG KÊ & BẢNG ĐIỂM ----------
  function renderStatsTab() {
    const body = document.getElementById("csDashBody");
    const hasCfg = !!getFirebaseConfig();
    const signedIn = isTeacherSignedIn();

    // Nếu đang ở chế độ cloud mà có lớp được chọn -> đăng ký listener realtime
    if (DASH_STATE.source === "cloud" && signedIn && DASH_STATE.selectedClassId) {
      subscribeClassResults(DASH_STATE.selectedClassId, (rows) => {
        DASH_STATE.cloudResults = rows;
        paintStatsContent();
      }, (err) => {
        toast("⚠️ Lỗi đọc dữ liệu Firestore: " + (err && err.message || err), 4500);
      });
    } else if (FB.unsubResults) {
      try { FB.unsubResults(); } catch (_) {}
      FB.unsubResults = null;
    }

    body.innerHTML = `
      ${!hasCfg ? `
        <div class="cs-sync-banner local">
          <span>💡 Hiện đang xem <b>kết quả lưu trên máy này</b>. Để tự động nhận điểm học sinh làm online từ nhà, thầy/cô vào tab <b>🔥 Cài đặt Firebase</b> (chỉ mất 3 phút, miễn phí 100%).</span>
          <button class="cs-btn sm primary" id="csGoFbBtn">🔥 Cài đặt Firebase ngay</button>
        </div>
      ` : (!signedIn ? `
        <div class="cs-sync-banner local">
          <span>🔐 Đã kết nối Firebase! Hãy đăng nhập tài khoản Giáo viên để xem bảng thống kê realtime của tất cả học sinh làm online tại nhà &amp; tại lớp.</span>
          <button class="cs-btn sm primary" id="csGoLoginBtn">🔐 Đăng nhập Giáo viên</button>
        </div>
      ` : "")}

      <!-- Thanh nguồn dữ liệu & xuất báo cáo -->
      <div class="cs-card blue">
        <div class="cs-row" style="justify-content:space-between">
          <div class="cs-row" style="flex:1">
            <select class="cs-sel" id="csSourceSel" style="max-width:300px">
              ${signedIn && DASH_STATE.classes.length ? DASH_STATE.classes.map((c) => `
                <option value="cloud:${esc(c.id)}" ${DASH_STATE.source === "cloud" && DASH_STATE.selectedClassId === c.id ? "selected" : ""}>
                  ☁️ Lớp ${esc(c.className)} (Mã ${esc(c.classCode)}) — Realtime
                </option>
              `).join("") : ""}
              <option value="local" ${DASH_STATE.source === "local" ? "selected" : ""}>💾 Dữ liệu lưu trên máy này (${getLocalResults().length} lượt)</option>
            </select>
            ${DASH_STATE.source === "cloud" && signedIn ? `
              <button class="cs-btn sm" id="csRefreshStats">🔄 Tải lại</button>
              <label style="display:inline-flex;align-items:center;gap:5px;font-size:12.5px;font-weight:700;cursor:pointer">
                <input type="checkbox" id="csRealtimeChk" ${DASH_STATE.realtime ? "checked" : ""}> 🟢 Tự cập nhật Realtime
              </label>
            ` : `
              ${getPendingQueue().length ? `<button class="cs-btn sm amber" id="csFlushQBtn">📤 Đẩy ${getPendingQueue().length} bài chờ đồng bộ</button>` : ""}
            `}
          </div>
          <div class="cs-row">
            <button class="cs-btn sm success" id="csExportCsvBtn">📥 Xuất Excel (.csv)</button>
            <button class="cs-btn sm primary" id="csPrintStatsBtn">🖨️ In báo cáo</button>
          </div>
        </div>

        <!-- Hàng bộ lọc đa chiều -->
        <div class="cs-row" style="gap:7px">
          <select class="cs-sel" id="csFApp" style="max-width:210px;font-size:13px;padding:7px 10px">
            <option value="${esc(APP_META.appId)}" ${DASH_STATE.filters.appId === APP_META.appId ? "selected" : ""}>📱 App này (${esc(APP_META.appId === "nhaduhanhvutru" ? "Nhà Du Hành" : "Vương Quốc Toán")})</option>
            <option value="all" ${DASH_STATE.filters.appId === "all" ? "selected" : ""}>🌐 Cả 2 App Toán Lớp 1</option>
          </select>
          <select class="cs-sel" id="csFLoc" style="max-width:155px;font-size:13px;padding:7px 10px">
            <option value="all" ${DASH_STATE.filters.location === "all" ? "selected" : ""}>📍 Mọi nơi học</option>
            <option value="home" ${DASH_STATE.filters.location === "home" ? "selected" : ""}>🏠 Ở nhà</option>
            <option value="class" ${DASH_STATE.filters.location === "class" ? "selected" : ""}>🏫 Tại lớp</option>
          </select>
          <select class="cs-sel" id="csFMode" style="max-width:155px;font-size:13px;padding:7px 10px">
            <option value="all" ${DASH_STATE.filters.playMode === "all" ? "selected" : ""}>👥 Mọi hình thức</option>
            <option value="individual" ${DASH_STATE.filters.playMode === "individual" ? "selected" : ""}>👤 Cá nhân</option>
            <option value="group" ${DASH_STATE.filters.playMode === "group" ? "selected" : ""}>👥 Làm nhóm</option>
          </select>
          <select class="cs-sel" id="csFAct" style="max-width:205px;font-size:13px;padding:7px 10px">
            <option value="all">🎯 Mọi trò chơi</option>
            ${(APP_META.activities || []).map((a) => `
              <option value="${esc(a.id)}" ${DASH_STATE.filters.activityId === a.id ? "selected" : ""}>${esc(a.name)}</option>
            `).join("")}
          </select>
          <select class="cs-sel" id="csFDays" style="max-width:130px;font-size:13px;padding:7px 10px">
            <option value="all" ${DASH_STATE.filters.days === "all" ? "selected" : ""}>📅 Tất cả ngày</option>
            <option value="1" ${DASH_STATE.filters.days === "1" ? "selected" : ""}>Hôm nay</option>
            <option value="7" ${DASH_STATE.filters.days === "7" ? "selected" : ""}>7 ngày qua</option>
            <option value="30" ${DASH_STATE.filters.days === "30" ? "selected" : ""}>30 ngày qua</option>
          </select>
          <input class="cs-inp" id="csFSearch" style="flex:1;min-width:150px;font-size:13px;padding:7px 10px" placeholder="🔍 Tìm tên HS / Nhóm..." value="${esc(DASH_STATE.filters.search)}">
        </div>
      </div>

      <div id="csStatsContent" style="display:flex;flex-direction:column;gap:12px"></div>
    `;

    const goFb = body.querySelector("#csGoFbBtn");
    if (goFb) goFb.onclick = () => { DASH_STATE.tab = "firebase"; renderDashTabs(); renderDashBody(); };
    const goLg = body.querySelector("#csGoLoginBtn");
    if (goLg) goLg.onclick = () => { DASH_STATE.tab = "classes"; renderDashTabs(); renderDashBody(); };

    body.querySelector("#csSourceSel").onchange = (e) => {
      const v = e.target.value;
      if (v === "local") {
        DASH_STATE.source = "local";
      } else if (v.startsWith("cloud:")) {
        DASH_STATE.source = "cloud";
        DASH_STATE.selectedClassId = v.slice(6);
      }
      renderStatsTab();
    };
    const rfBtn = body.querySelector("#csRefreshStats");
    if (rfBtn) rfBtn.onclick = () => renderStatsTab();
    const rtChk = body.querySelector("#csRealtimeChk");
    if (rtChk) rtChk.onchange = () => { DASH_STATE.realtime = rtChk.checked; renderStatsTab(); };
    const flBtn = body.querySelector("#csFlushQBtn");
    if (flBtn) flBtn.onclick = async () => {
      const r = await flushPendingQueue();
      toast(`Đã đồng bộ ${r.sent} bài, còn lại ${r.remaining} bài.`);
      renderStatsTab();
    };

    body.querySelector("#csFApp").onchange = (e) => { DASH_STATE.filters.appId = e.target.value; paintStatsContent(); };
    body.querySelector("#csFLoc").onchange = (e) => { DASH_STATE.filters.location = e.target.value; paintStatsContent(); };
    body.querySelector("#csFMode").onchange = (e) => { DASH_STATE.filters.playMode = e.target.value; paintStatsContent(); };
    body.querySelector("#csFAct").onchange = (e) => { DASH_STATE.filters.activityId = e.target.value; paintStatsContent(); };
    body.querySelector("#csFDays").onchange = (e) => { DASH_STATE.filters.days = e.target.value; paintStatsContent(); };
    body.querySelector("#csFSearch").oninput = (e) => { DASH_STATE.filters.search = e.target.value; paintStatsContent(); };

    body.querySelector("#csExportCsvBtn").onclick = () => {
      const { analytics } = getCurrentStatsBundle();
      if (!analytics.filtered.length) { toast("Chưa có dữ liệu nào theo bộ lọc để xuất Excel."); return; }
      const csv = buildCsvExport(analytics.filtered);
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `ThongKe_ToanLop1_${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      toast("📥 Đã tải file Excel (.csv) chuẩn tiếng Việt!");
    };
    body.querySelector("#csPrintStatsBtn").onclick = () => {
      const { analytics, activeClass } = getCurrentStatsBundle();
      openPrintReport(analytics, activeClass);
    };

    paintStatsContent();
  }

  function getCurrentStatsBundle() {
    const activeClass = DASH_STATE.source === "cloud"
      ? DASH_STATE.classes.find((c) => c.id === DASH_STATE.selectedClassId)
      : null;
    const rawRows = DASH_STATE.source === "cloud" ? DASH_STATE.cloudResults : getLocalResults();
    const roster = activeClass ? (activeClass.roster || []) : (PROFILE.roster || []);
    const analytics = computeAnalytics(rawRows, DASH_STATE.filters, roster, APP_META.activities);
    return { activeClass, rawRows, roster, analytics };
  }

  function paintStatsContent() {
    const box = document.getElementById("csStatsContent");
    if (!box) return;
    const { activeClass, roster, analytics } = getCurrentStatsBundle();
    const acts = APP_META.activities || [];

    box.innerHTML = `
      <div class="cs-grid-5">
        <div class="cs-kpi"><strong>${analytics.totalAttempts}</strong><span>Tổng lượt hoàn thành</span></div>
        <div class="cs-kpi"><strong style="color:#16a34a">${analytics.uniqueParticipants}${roster.length ? ` / ${roster.length}` : ""}</strong><span>HS / Nhóm đã làm</span></div>
        <div class="cs-kpi"><strong style="color:#7c3aed">${analytics.avgPercent}%</strong><span>Điểm TB (thang 100)</span></div>
        <div class="cs-kpi"><strong style="color:#0284c7">${analytics.homeCount} / ${analytics.classCount}</strong><span>🏠 Ở nhà / 🏫 Tại lớp</span></div>
        <div class="cs-kpi"><strong style="color:#ea580c">${analytics.indivCount} / ${analytics.groupCount}</strong><span>👤 Cá nhân / 👥 Nhóm</span></div>
      </div>

      <div class="cs-row" style="justify-content:space-between">
        <div class="cs-row">
          <button class="cs-btn sm ${DASH_STATE.subView === "summary" ? "primary" : ""}" data-sub="summary">🏆 Tổng hợp HS &amp; Nhóm</button>
          <button class="cs-btn sm ${DASH_STATE.subView === "log" ? "primary" : ""}" data-sub="log">📋 Chi tiết từng lượt (${analytics.totalAttempts})</button>
          <button class="cs-btn sm ${DASH_STATE.subView === "chart" ? "primary" : ""}" data-sub="chart">📊 Theo từng Trò chơi</button>
        </div>
        ${roster.length && analytics.missingStudents.length ? `
          <span class="cs-badge miss">⚠️ Chưa làm bài: ${analytics.missingStudents.length} HS</span>
        ` : (roster.length ? `<span class="cs-badge good">🎉 100% lớp đã tham gia!</span>` : "")}
      </div>

      ${DASH_STATE.subView === "summary" ? renderSummarySubView(analytics, acts, roster) : ""}
      ${DASH_STATE.subView === "log" ? renderLogSubView(analytics, activeClass) : ""}
      ${DASH_STATE.subView === "chart" ? renderChartSubView(analytics) : ""}
    `;

    box.querySelectorAll("[data-sub]").forEach((b) => {
      b.onclick = () => { DASH_STATE.subView = b.dataset.sub; paintStatsContent(); };
    });

    // Nút xem chi tiết từng lượt
    box.querySelectorAll("[data-view-detail]").forEach((b) => {
      b.onclick = () => {
        const idx = Number(b.dataset.viewDetail);
        const r = analytics.filtered[idx];
        if (!r) return;
        let msg = `📌 ${r.studentName} (${r.location === "class" ? "Tại lớp" : "Ở nhà"} · ${r.playMode === "group" ? "Nhóm" : "Cá nhân"})\n`;
        msg += `🎯 ${r.activityName}: ${r.score}/${r.maxScore}đ (${r.percent}%) · ⏱ ${formatDuration(r.durationSec)}\n`;
        if (r.members && r.members.length) msg += `👥 Thành viên: ${r.members.join(", ")}\n`;
        if (r.teamBreakdown && r.teamBreakdown.length) {
          msg += `\n🏆 Bảng điểm các đội:\n` + r.teamBreakdown.map((t, i) => `  ${i + 1}. ${t.name}: ${t.score}đ (${t.correct} câu đúng)`).join("\n") + "\n";
        }
        if (r.details && r.details.length) {
          msg += `\n📋 Chi tiết từng bài:\n` + r.details.map((d) => `  - ${d.label}: ${d.correct ? "✅" : "⚠️"} ${d.earned}/${d.maxPts}đ (${d.attempts} lần thử)`).join("\n");
        }
        alert(msg);
      };
    });

    // Nút xóa bản ghi (chỉ khi xem cloud của lớp mình hoặc local)
    box.querySelectorAll("[data-del-res]").forEach((b) => {
      b.onclick = async () => {
        const rid = b.dataset.delRes;
        if (!confirm("Xóa bản ghi kết quả này?")) return;
        if (DASH_STATE.source === "cloud" && activeClass) {
          try {
            await deleteTeacherResult(activeClass.id, rid);
            toast("🗑️ Đã xóa bản ghi trên Firestore.");
            if (!DASH_STATE.realtime) renderStatsTab();
          } catch (e) {
            toast("⚠️ Lỗi xóa: " + (e.message || e));
          }
        } else {
          const left = getLocalResults().filter((x) => (x._localId || x.id) !== rid);
          writeJsonLS(STORAGE_LOCAL_RESULTS, left);
          toast("🗑️ Đã xóa bản ghi trên máy này.");
          paintStatsContent();
        }
      };
    });
  }

  function renderSummarySubView(analytics, acts, roster) {
    const showMatrix = DASH_STATE.filters.appId === APP_META.appId && acts.length > 0;
    return `
      <div class="cs-tbl-wrap">
        <table class="cs-tbl">
          <thead>
            <tr>
              <th>#</th>
              <th>Học sinh / Nhóm</th>
              <th>Hình thức</th>
              <th>🏠 / 🏫</th>
              ${showMatrix ? acts.map((a) => `<th style="text-align:center" title="${esc(a.name)}">${esc(a.short || a.id.toUpperCase())}</th>`).join("") : `<th>Số bài xong</th>`}
              <th style="text-align:right">Tổng điểm tốt nhất</th>
              <th style="text-align:right">TB (%)</th>
              <th>Gần nhất</th>
            </tr>
          </thead>
          <tbody>
            ${analytics.participants.length ? analytics.participants.map((p, i) => `
              <tr>
                <td><strong>${i === 0 ? "🥇" : (i === 1 ? "🥈" : (i === 2 ? "🥉" : i + 1))}</strong></td>
                <td>
                  <strong>${esc(p.name)}</strong>
                  ${p.members.length ? `<div style="font-size:11.5px;color:#475569">👥 ${esc(p.members.join(", "))}</div>` : ""}
                </td>
                <td><span class="cs-badge ${p.playMode === "group" ? "grp" : "indiv"}">${p.playMode === "group" ? "👥 Nhóm" : "👤 Cá nhân"}</span></td>
                <td style="white-space:nowrap">${p.homeAttempts} / ${p.classAttempts}</td>
                ${showMatrix ? acts.map((a) => {
                  const hit = p.bestByActivity[`${APP_META.appId}:${a.id}`];
                  if (!hit) return `<td style="text-align:center;color:#94a3b8">—</td>`;
                  return `<td style="text-align:center;font-weight:800;color:${hit.percent >= 85 ? "#16a34a" : "#ea580c"}">${hit.score}</td>`;
                }).join("") : `<td style="text-align:center">${p.completedActivities}</td>`}
                <td style="text-align:right;font-weight:900;color:#0369a1">${p.bestTotal}đ</td>
                <td style="text-align:right;font-weight:800;color:${p.avgPercent >= 85 ? "#16a34a" : "#d97706"}">${p.avgPercent}%</td>
                <td style="font-size:12px;color:#475569;white-space:nowrap">${formatDateTime(p.lastTime)}</td>
              </tr>
            `).join("") : `<tr><td colspan="${showMatrix ? acts.length + 7 : 8}" style="text-align:center;padding:24px;color:#64748b">Chưa có lượt hoàn thành nào khớp bộ lọc. Hãy cho học sinh chơi thử 1 game rồi mở lại bảng này!</td></tr>`}
          </tbody>
        </table>
      </div>

      ${roster.length && analytics.missingStudents.length ? `
        <div class="cs-card amber">
          <strong style="font-size:13.5px;color:#b45309">📋 Học sinh trong danh sách lớp chưa có kết quả (${analytics.missingStudents.length} em):</strong>
          <div class="cs-row" style="gap:6px">
            ${analytics.missingStudents.map((nm) => `<span class="cs-badge miss">${esc(nm)}</span>`).join("")}
          </div>
        </div>
      ` : ""}
    `;
  }

  function renderLogSubView(analytics, activeClass) {
    return `
      <div class="cs-tbl-wrap">
        <table class="cs-tbl">
          <thead>
            <tr>
              <th>Thời gian</th>
              <th>Học sinh / Nhóm</th>
              <th>Hoạt động</th>
              <th>Trò chơi / Thử thách</th>
              <th style="text-align:right">Điểm</th>
              <th style="text-align:center">Đúng</th>
              <th>Thời lượng</th>
              <th style="text-align:right">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            ${analytics.filtered.length ? analytics.filtered.map((r, idx) => `
              <tr>
                <td style="font-size:12px;color:#475569;white-space:nowrap">${formatDateTime(r.submittedAt || r.clientTimeIso)}</td>
                <td>
                  <strong>${esc(r.studentName)}</strong>
                  ${r.members && r.members.length ? `<div style="font-size:11px;color:#475569">${esc(r.members.join(", "))}</div>` : ""}
                </td>
                <td>
                  <span class="cs-badge ${r.location === "class" ? "cls" : "home"}">${r.location === "class" ? "🏫 Tại lớp" : "🏠 Ở nhà"}</span>
                  <span class="cs-badge ${r.playMode === "group" ? "grp" : "indiv"}">${r.playMode === "group" ? "👥 Nhóm" : "👤 Cá nhân"}</span>
                </td>
                <td>
                  <div style="font-weight:700">${esc(r.activityName)}</div>
                  <div style="font-size:11px;color:#64748b">${esc(r.appName)}${r.sessionTag ? ` · ${esc(r.sessionTag)}` : ""}</div>
                </td>
                <td style="text-align:right;font-weight:900;color:${r.percent >= 85 ? "#16a34a" : "#ea580c"}">${r.score}/${r.maxScore}đ</td>
                <td style="text-align:center">${r.correctCount}/${r.totalCount}${r.wrongAttempts ? `<div style="font-size:11px;color:#dc2626">Nhầm ${r.wrongAttempts}</div>` : ""}</td>
                <td style="font-size:12px;white-space:nowrap">${formatDuration(r.durationSec)}</td>
                <td style="text-align:right;white-space:nowrap">
                  <button class="cs-btn sm" data-view-detail="${idx}">👁️ Xem</button>
                  <button class="cs-btn sm danger" data-del-res="${esc(activeClass ? r.id : (r._localId || r.id || ""))}">🗑️</button>
                </td>
              </tr>
            `).join("") : `<tr><td colspan="8" style="text-align:center;padding:24px;color:#64748b">Chưa có lượt nộp bài nào.</td></tr>`}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderChartSubView(analytics) {
    return `
      <div class="cs-card">
        <strong style="font-size:14px">📊 Điểm trung bình &amp; mức độ hoàn thành theo từng Trò chơi / Năng lực</strong>
        ${analytics.byActivity.length ? analytics.byActivity.map((a) => `
          <div style="padding:8px 0;border-top:1px dashed #cbd5e1">
            <div class="cs-row" style="justify-content:space-between;font-size:13.5px">
              <strong>${esc(a.name)}</strong>
              <span><strong>${a.avgPercent}%</strong> (${a.avgScore}/${a.maxScore}đ) · ${a.count} lượt · TB nhầm: ${a.avgWrong}</span>
            </div>
            <div class="cs-bar-row">
              <div class="cs-bar-track"><div class="cs-bar-fill" style="width:${a.avgPercent}%"></div></div>
            </div>
          </div>
        `).join("") : `<div style="color:#64748b;font-size:13.5px">Chưa có dữ liệu thống kê.</div>`}
      </div>
    `;
  }

  function openPrintReport(analytics, activeClass) {
    const w = window.open("", "_blank");
    if (!w) { toast("Trình duyệt đang chặn cửa sổ in popup."); return; }
    const title = activeClass ? `BÁO CÁO THỐNG KÊ KẾT QUẢ — ${activeClass.className}` : "BÁO CÁO THỐNG KÊ KẾT QUẢ TOÁN LỚP 1";
    w.document.write(`<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"><title>${esc(title)}</title>
      <style>body{font-family:Arial,sans-serif;padding:22px;color:#0f172a}h1{font-size:20px;margin:0 0 6px}
      .meta{font-size:13px;color:#475569;margin-bottom:16px}
      table{width:100%;border-collapse:collapse;font-size:12.5px;margin-top:12px}
      th,td{border:1px solid #cbd5e1;padding:6px 8px;text-align:left}th{background:#f1f5f9}</style></head><body>
      <h1>${esc(title)}</h1>
      <div class="meta">${esc(APP_META.appName)} · Ngày xuất: ${formatDateTime(new Date())} · Tổng lượt: ${analytics.totalAttempts} · Điểm TB: ${analytics.avgPercent}% · Ở nhà: ${analytics.homeCount} · Tại lớp: ${analytics.classCount}</div>
      <h3>1. Tổng hợp theo Học sinh / Nhóm</h3>
      <table><thead><tr><th>STT</th><th>Học sinh / Nhóm</th><th>Hình thức</th><th>Thành viên</th><th>Ở nhà / Tại lớp</th><th>Tổng điểm tốt nhất</th><th>Điểm TB (%)</th></tr></thead><tbody>
      ${analytics.participants.map((p, i) => `<tr><td>${i + 1}</td><td>${esc(p.name)}</td><td>${p.playMode === "group" ? "Nhóm" : "Cá nhân"}</td><td>${esc(p.members.join(", "))}</td><td>${p.homeAttempts} / ${p.classAttempts}</td><td><b>${p.bestTotal}đ</b></td><td>${p.avgPercent}%</td></tr>`).join("")}
      </tbody></table>
      ${analytics.missingStudents.length ? `<p style="margin-top:14px"><b>Học sinh chưa có kết quả (${analytics.missingStudents.length}):</b> ${esc(analytics.missingStudents.join(", "))}</p>` : ""}
      <script>window.onload=function(){window.print();}</script></body></html>`);
    w.document.close();
  }

  // ---------- TAB 2: QUẢN LÝ LỚP, DANH SÁCH HS & LINK MỜI ZALO ----------
  function renderClassesTab() {
    const body = document.getElementById("csDashBody");
    const hasCfg = !!getFirebaseConfig();
    if (!hasCfg) {
      body.innerHTML = `
        <div class="cs-card amber">
          <strong>🔥 Cần kết nối Firebase trước khi tạo Lớp học online</strong>
          <p style="font-size:13.5px;color:#334155">Thầy/cô chỉ cần dán đoạn mã <code>firebaseConfig</code> 1 lần ở tab <b>Cài đặt Firebase &amp; Hướng dẫn</b> là có thể tạo lớp, nhập danh sách học sinh và tạo Link gửi Zalo ngay!</p>
          <div><button class="cs-btn primary" id="csClsGoFb">🔥 Mở tab Cài đặt Firebase</button></div>
        </div>
      `;
      body.querySelector("#csClsGoFb").onclick = () => { DASH_STATE.tab = "firebase"; renderDashTabs(); renderDashBody(); };
      return;
    }

    if (!isTeacherSignedIn()) {
      body.innerHTML = `
        <div class="cs-card blue" style="max-width:560px;margin:0 auto">
          <strong style="font-size:16px;color:#0369a1">🔐 Đăng nhập Tài khoản Giáo viên</strong>
          <p style="font-size:13px;color:#475569">Chỉ giáo viên đăng nhập mới có quyền tạo lớp, nhập danh sách học sinh và xem thống kê điểm của cả lớp. Học sinh lớp 1 KHÔNG cần đăng nhập!</p>
          <button class="cs-btn primary" id="csGoogleSignIn" style="width:100%">🇬 Đăng nhập nhanh bằng Google (Gmail)</button>
          <div style="text-align:center;font-size:12px;color:#64748b;font-weight:700">— HOẶC DÙNG EMAIL &amp; MẬT KHẨU —</div>
          <div>
            <label class="cs-lbl">Email Giáo viên</label>
            <input class="cs-inp" id="csAuthEmail" type="email" placeholder="co.giaovien@gmail.com">
          </div>
          <div>
            <label class="cs-lbl">Mật khẩu (tối thiểu 6 ký tự)</label>
            <input class="cs-inp" id="csAuthPass" type="password" placeholder="••••••">
          </div>
          <div>
            <label class="cs-lbl">Tên hiển thị của thầy/cô (khi đăng ký mới)</label>
            <input class="cs-inp" id="csAuthName" placeholder="Ví dụ: Cô Trà My">
          </div>
          <div class="cs-row">
            <button class="cs-btn success" id="csEmailSignIn" style="flex:1">🔓 Đăng nhập</button>
            <button class="cs-btn purple" id="csEmailRegister" style="flex:1">✨ Đăng ký GV mới</button>
          </div>
          <div id="csAuthErr" style="font-size:13px;font-weight:700;color:#dc2626"></div>
        </div>
      `;

      const errEl = body.querySelector("#csAuthErr");
      body.querySelector("#csGoogleSignIn").onclick = async () => {
        errEl.textContent = "";
        try {
          const fb = await ensureFirebase();
          const provider = new fb.sdk.authMod.GoogleAuthProvider();
          const cred = await fb.sdk.authMod.signInWithPopup(fb.auth, provider);
          await ensureTeacherProfileDoc(cred.user);
          await loadTeacherClasses();
          if (DASH_STATE.classes.length) {
            DASH_STATE.selectedClassId = DASH_STATE.classes[0].id;
            DASH_STATE.source = "cloud";
          }
          toast("✅ Đăng nhập Giáo viên thành công!");
          renderDashBody();
        } catch (e) {
          errEl.textContent = friendlyFirebaseErr(e);
        }
      };

      body.querySelector("#csEmailSignIn").onclick = async () => {
        errEl.textContent = "";
        const email = body.querySelector("#csAuthEmail").value.trim();
        const pass = body.querySelector("#csAuthPass").value;
        if (!email || !pass) { errEl.textContent = "Vui lòng nhập Email và Mật khẩu."; return; }
        try {
          const fb = await ensureFirebase();
          const cred = await fb.sdk.authMod.signInWithEmailAndPassword(fb.auth, email, pass);
          await ensureTeacherProfileDoc(cred.user);
          await loadTeacherClasses();
          if (DASH_STATE.classes.length) {
            DASH_STATE.selectedClassId = DASH_STATE.classes[0].id;
            DASH_STATE.source = "cloud";
          }
          toast("✅ Đăng nhập thành công!");
          renderDashBody();
        } catch (e) {
          errEl.textContent = friendlyFirebaseErr(e);
        }
      };

      body.querySelector("#csEmailRegister").onclick = async () => {
        errEl.textContent = "";
        const email = body.querySelector("#csAuthEmail").value.trim();
        const pass = body.querySelector("#csAuthPass").value;
        const nm = body.querySelector("#csAuthName").value.trim();
        if (!email || pass.length < 6) { errEl.textContent = "Nhập Email hợp lệ và mật khẩu từ 6 ký tự trở lên."; return; }
        try {
          const fb = await ensureFirebase();
          const cred = await fb.sdk.authMod.createUserWithEmailAndPassword(fb.auth, email, pass);
          if (nm && fb.sdk.authMod.updateProfile) {
            await fb.sdk.authMod.updateProfile(cred.user, { displayName: nm }).catch(() => {});
          }
          await ensureTeacherProfileDoc(cred.user, nm || email.split("@")[0]);
          await loadTeacherClasses();
          toast("🎉 Tạo tài khoản Giáo viên thành công!");
          renderDashBody();
        } catch (e) {
          errEl.textContent = friendlyFirebaseErr(e);
        }
      };
      return;
    }

    // Đã đăng nhập GV -> hiển thị danh sách lớp + form tạo/sửa + link Zalo
    const editCls = DASH_STATE.editingClassId
      ? DASH_STATE.classes.find((c) => c.id === DASH_STATE.editingClassId)
      : null;
    const cfg = getFirebaseConfig();
    const baseUrl = window.location.href.split("#")[0].split("?")[0];

    body.innerHTML = `
      <div class="cs-row" style="justify-content:space-between">
        <div style="font-size:13.5px;font-weight:700">👩‍🏫 Đang đăng nhập: <span style="color:#0369a1">${esc(FB.auth.currentUser.displayName || FB.auth.currentUser.email)}</span></div>
        <div class="cs-row">
          <button class="cs-btn sm primary" id="csNewClsBtn">➕ Tạo lớp mới</button>
          <button class="cs-btn sm danger" id="csSignOutBtn">🚪 Đăng xuất</button>
        </div>
      </div>

      ${DASH_STATE.classes.length ? `
        <div class="cs-grid-2">
          ${DASH_STATE.classes.map((c) => `
            <div class="cs-card ${DASH_STATE.selectedClassId === c.id ? "green" : ""}">
              <div class="cs-row" style="justify-content:space-between">
                <div>
                  <strong style="font-size:16px">${esc(c.className)}</strong>
                  <div style="font-size:12px;color:#475569">${esc(c.schoolName || "")} · ${(c.roster || []).length} HS · ${(c.groups || []).length} nhóm</div>
                </div>
                <span class="cs-code-pill">${esc(c.classCode)}</span>
              </div>
              <div class="cs-row" style="gap:6px">
                <button class="cs-btn sm primary" data-open-stats="${esc(c.id)}">📈 Xem thống kê</button>
                <button class="cs-btn sm" data-edit-cls="${esc(c.id)}">✏️ Sửa danh sách</button>
                <button class="cs-btn sm success" data-use-here="${esc(c.id)}">🔗 Dùng lớp này trên máy này</button>
              </div>
              <div style="border-top:1.5px dashed #cbd5e1;padding-top:8px">
                <div style="font-size:12px;font-weight:800;color:#0369a1;margin-bottom:5px">📲 Copy Link Mời Lớp gửi Zalo (tự nối lớp + Firebase):</div>
                <div class="cs-row" style="gap:6px">
                  <button class="cs-btn sm" data-copy-link="${esc(c.classCode)}" data-l="home" data-m="individual">🏠 Bài ở nhà (Cá nhân)</button>
                  <button class="cs-btn sm" data-copy-link="${esc(c.classCode)}" data-l="class" data-m="individual">🏫 Tại lớp (Cá nhân)</button>
                  <button class="cs-btn sm" data-copy-link="${esc(c.classCode)}" data-l="class" data-m="group">👥 Nhóm tại lớp</button>
                  <button class="cs-btn sm" data-copy-link="${esc(c.classCode)}" data-l="" data-m="">🌐 Link chung</button>
                </div>
              </div>
            </div>
          `).join("")}
        </div>
      ` : `<div class="cs-card amber"><strong>📌 Thầy/cô chưa có lớp nào!</strong> Hãy tạo lớp đầu tiên (VD: Lớp 1A1) ở khung bên dưới để nhận Mã lớp &amp; Link gửi Zalo nhé.</div>`}

      <!-- Form tạo / chỉnh sửa lớp -->
      <div class="cs-card blue">
        <strong style="font-size:15px;color:#0369a1">${editCls ? `✏️ Chỉnh sửa lớp: ${esc(editCls.className)}` : "➕ Tạo Lớp học mới (dùng chung cho cả 2 App Toán Lớp 1)"}</strong>
        <div class="cs-grid-2">
          <div>
            <label class="cs-lbl">Tên lớp *</label>
            <input class="cs-inp" id="csFrmName" placeholder="Ví dụ: Lớp 1A1" value="${esc(editCls ? editCls.className : "")}">
          </div>
          <div>
            <label class="cs-lbl">Mã lớp (4–10 ký tự, tự tạo nếu để trống)</label>
            <div class="cs-row" style="flex-wrap:nowrap">
              <input class="cs-inp" id="csFrmCode" style="text-transform:uppercase;letter-spacing:1.5px;font-weight:800" placeholder="VD: 1A1K8M" value="${esc(editCls ? editCls.classCode : "")}">
              <button class="cs-btn sm" id="csGenCodeBtn" title="Sinh mã ngẫu nhiên">🎲</button>
            </div>
          </div>
          <div>
            <label class="cs-lbl">Tên trường</label>
            <input class="cs-inp" id="csFrmSchool" placeholder="Trường Tiểu học..." value="${esc(editCls ? editCls.schoolName : APP_META.schoolDefault)}">
          </div>
          <div>
            <label class="cs-lbl">Danh sách Nhóm mặc định (cách nhau dấu phẩy)</label>
            <input class="cs-inp" id="csFrmGroups" value="${esc(editCls ? normalizeGroupsList(editCls.groups).join(", ") : DEFAULT_GROUPS.join(", "))}">
          </div>
        </div>
        <div>
          <label class="cs-lbl">Danh sách Học sinh (dán mỗi học sinh 1 dòng — copy thẳng từ Excel/Word, tự bỏ số thứ tự; tối đa 80 em)</label>
          <textarea class="cs-ta" id="csFrmRoster" rows="6" placeholder="Nguyễn Minh An&#10;Trần Bảo Châu&#10;Lê Gia Huy&#10;Phạm Ngọc Linh">${esc(editCls ? (editCls.roster || []).join("\n") : "")}</textarea>
        </div>
        <div class="cs-row" style="justify-content:space-between">
          <label style="display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:700;cursor:pointer">
            <input type="checkbox" id="csFrmAllowFree" ${(!editCls || editCls.allowFreeName !== false) ? "checked" : ""}>
            Cho phép HS không có trong danh sách vẫn tự gõ tên trực tiếp
          </label>
          <div class="cs-row">
            ${editCls ? `<button class="cs-btn" id="csCancelEdit">Hủy sửa</button>` : ""}
            <button class="cs-btn success" id="csSaveClsBtn">💾 ${editCls ? "Cập nhật lớp" : "Tạo lớp &amp; Sinh Link Zalo"}</button>
          </div>
        </div>
      </div>
    `;

    body.querySelector("#csSignOutBtn").onclick = async () => {
      await logoutTeacherRole();
    };
    body.querySelector("#csNewClsBtn").onclick = () => {
      DASH_STATE.editingClassId = "";
      renderClassesTab();
      body.querySelector("#csFrmName")?.focus();
    };
    body.querySelector("#csGenCodeBtn").onclick = () => {
      body.querySelector("#csFrmCode").value = generateClassCode(body.querySelector("#csFrmName").value);
    };
    const cancelEdit = body.querySelector("#csCancelEdit");
    if (cancelEdit) cancelEdit.onclick = () => { DASH_STATE.editingClassId = ""; renderClassesTab(); };

    body.querySelectorAll("[data-open-stats]").forEach((b) => {
      b.onclick = () => {
        DASH_STATE.selectedClassId = b.dataset.openStats;
        DASH_STATE.source = "cloud";
        DASH_STATE.tab = "stats";
        renderDashTabs();
        renderDashBody();
      };
    });
    body.querySelectorAll("[data-edit-cls]").forEach((b) => {
      b.onclick = () => { DASH_STATE.editingClassId = b.dataset.editCls; renderClassesTab(); };
    });
    body.querySelectorAll("[data-use-here]").forEach((b) => {
      b.onclick = () => {
        const c = DASH_STATE.classes.find((x) => x.id === b.dataset.useHere);
        if (!c) return;
        saveProfile({
          classCode: c.classCode, classId: c.id, className: c.className,
          schoolName: c.schoolName || "", teacherId: c.teacherId, teacherName: c.teacherName || "",
          roster: c.roster || [], groups: normalizeGroupsList(c.groups),
          allowFreeName: c.allowFreeName !== false
        });
        toast(`✅ Đã gắn máy này vào ${c.className}!`);
      };
    });
    body.querySelectorAll("[data-copy-link]").forEach((b) => {
      b.onclick = () => {
        const embedded = validateFirebaseConfig(global.APP_FIREBASE_CONFIG || null);
        const sameAsEmbedded = !!(embedded && cfg && embedded.projectId === cfg.projectId && embedded.apiKey === cfg.apiKey);
        const url = buildInviteUrl(baseUrl, {
          classCode: b.dataset.copyLink,
          location: b.dataset.l,
          playMode: b.dataset.m,
          firebaseConfig: sameAsEmbedded ? null : cfg
        });
        copyText(url, "📲 Đã copy Link Mời Lớp siêu gọn! Dán gửi thẳng vào nhóm Zalo là HS dùng được ngay.");
      };
    });

    body.querySelector("#csSaveClsBtn").onclick = async () => {
      const btn = body.querySelector("#csSaveClsBtn");
      btn.disabled = true;
      try {
        const res = await saveTeacherClass({
          id: editCls ? editCls.id : "",
          className: body.querySelector("#csFrmName").value,
          classCode: body.querySelector("#csFrmCode").value,
          schoolName: body.querySelector("#csFrmSchool").value,
          roster: parseRosterText(body.querySelector("#csFrmRoster").value),
          groups: parseGroupsText(body.querySelector("#csFrmGroups").value),
          allowFreeName: body.querySelector("#csFrmAllowFree").checked,
          active: true
        });
        DASH_STATE.editingClassId = "";
        DASH_STATE.selectedClassId = res.id;
        DASH_STATE.source = "cloud";
        toast(`🎉 Đã lưu lớp thành công! Mã lớp: ${res.code}`);
        renderClassesTab();
      } catch (e) {
        toast("⚠️ " + friendlyFirebaseErr(e), 4500);
        btn.disabled = false;
      }
    };
  }

  // ---------- TAB 3: CÀI ĐẶT FIREBASE & HƯỚNG DẪN TỪNG BƯỚC ----------
  function renderFirebaseTab() {
    const body = document.getElementById("csDashBody");
    const cfg = getFirebaseConfig();

    body.innerHTML = `
      <div class="cs-card ${cfg ? "green" : "amber"}">
        <strong style="font-size:15px">🔥 Kết nối Project Firebase Firestore (dùng chung cho cả 2 App Toán Lớp 1)</strong>
        <div style="font-size:13px;color:#334155">
          ${cfg
            ? `✅ Đang kết nối tới Project: <b>${esc(cfg.projectId)}</b> (Auth Domain: <code>${esc(cfg.authDomain)}</code>)`
            : "⚠️ Chưa có cấu hình Firebase. Thầy/cô làm theo 5 bước ngắn bên dưới rồi dán đoạn <code>firebaseConfig</code> vào ô này."}
        </div>
        <textarea class="cs-ta" id="csFbCfgInp" rows="7" style="font-family:Consolas,monospace;font-size:12.5px" placeholder='Dán nguyên đoạn const firebaseConfig = {&#10;  apiKey: "AIzaSy...",&#10;  authDomain: "...",&#10;  projectId: "...",&#10;  storageBucket: "...",&#10;  messagingSenderId: "...",&#10;  appId: "..."&#10;};'>${cfg ? esc(JSON.stringify(cfg, null, 2)) : ""}</textarea>
        <div class="cs-row">
          <button class="cs-btn success" id="csSaveFbCfg">💾 Lưu &amp; Kết nối Firebase</button>
          <button class="cs-btn primary" id="csTestFbCfg">🧪 Kiểm tra kết nối</button>
          <button class="cs-btn purple" id="csCopyRulesBtn">📋 Copy firestore.rules</button>
          ${cfg && !isTeacherSignedIn() ? `<button class="cs-btn amber" id="csFbLoginNow">🔐 Đăng nhập GV Firebase ngay</button>` : ""}
          ${cfg ? `<button class="cs-btn danger" id="csClearFbCfg">🗑️ Ngắt kết nối</button>` : ""}
        </div>
        <div id="csFbTestMsg" style="font-size:13px;font-weight:700"></div>
      </div>

      <div class="cs-card purple">
        <strong style="font-size:15px;color:#6d28d9">🔐 Bảo mật Vai trò Giáo viên &amp; Lối vào riêng cho Cô giáo</strong>
        <div style="font-size:13px;color:#334155;line-height:1.5">
          • <b>Học sinh không nhìn thấy</b> nút hay bảng Trung tâm Giáo viên (đặc biệt ẩn hoàn toàn khi HS mở Link Zalo cô gửi).<br>
          • <b>3 cách mở Cổng Giáo viên:</b> Mở Link Cổng GV bên dưới · nhấn phím tắt <code>Ctrl + Shift + G</code> · hoặc bấm <b>5 lần liên tiếp vào Logo</b>.
        </div>
        <div class="cs-row">
          <button class="cs-btn sm purple" id="csCopyTeacherUrlBtn">🔗 Copy Link Cổng Giáo Viên (?gv=1)</button>
        </div>
        <div class="cs-row" style="padding-top:4px;border-top:1px dashed #c4b5fd">
          <input class="cs-inp" id="csNewPinInp" type="password" style="max-width:240px" placeholder="Đổi Mã PIN GV mới (4–16 ký tự)">
          <button class="cs-btn sm success" id="csSavePinBtn">🔑 Lưu Mã PIN mới</button>
          <span id="csPinMsg" style="font-size:12.5px;font-weight:700"></span>
        </div>
      </div>

      <div class="cs-card">
        <strong style="font-size:15px;color:#0369a1">📖 Hướng dẫn từng bước cài đặt Firebase (Miễn phí gói Spark — làm 1 lần dùng cho cả 2 app!)</strong>
        <div class="cs-step-box">
          <strong>Bước 1 — Tạo Project Firebase:</strong> Vào <a href="https://console.firebase.google.com/" target="_blank" rel="noopener">console.firebase.google.com</a> → bấm <b>Create a Firebase project</b> → đặt tên (VD: <code>toan-lop-1-thong-ke</code>) → tắt Google Analytics → bấm <b>Create project</b>.
        </div>
        <div class="cs-step-box">
          <strong>Bước 2 — Bật Authentication (Đăng nhập):</strong> Menu trái chọn <b>Build → Authentication → Get started</b> → tab <b>Sign-in method</b> bật 3 mục:<br>
          • <b>Anonymous</b> (BẮT BUỘC — để HS lớp 1 nộp điểm không cần tài khoản).<br>
          • <b>Email/Password</b> (để Giáo viên đăng nhập tạo lớp &amp; xem điểm).<br>
          • <b>Google</b> (tùy chọn — giúp Giáo viên bấm 1 chạm đăng nhập Gmail).<br>
          Sau đó vào tab <b>Settings → Authorized domains</b> → bấm <b>Add domain</b> thêm 2 tên miền: <code>vuongquoctoanhoc1.vercel.app</code> và <code>nhaduhanhvutru.vercel.app</code>.
        </div>
        <div class="cs-step-box">
          <strong>Bước 3 — Tạo Firestore &amp; Dán Rules bảo mật:</strong> Menu trái chọn <b>Build → Firestore Database → Create database</b> → chọn vùng <code>asia-southeast1</code> (Singapore) → <b>Start in production mode → Create</b>.<br>
          Sau đó mở tab <b>Rules</b> → bấm nút <b>📋 Copy firestore.rules</b> ở trên → dán đè toàn bộ vào khung Rules → bấm <b>Publish</b>.
        </div>
        <div class="cs-step-box">
          <strong>Bước 4 — Lấy đoạn <code>firebaseConfig</code>:</strong> Bấm ⚙️ góc trên trái → <b>Project settings</b> → kéo xuống mục <b>Your apps</b> → bấm biểu tượng Web <code>&lt;/&gt;</code> → đặt tên → <b>Register app</b> → copy đoạn <code>const firebaseConfig = { ... };</code> dán vào ô phía trên và bấm <b>💾 Lưu &amp; Kết nối Firebase</b>.
        </div>
        <div class="cs-step-box">
          <strong>Bước 5 — Tạo Lớp &amp; Gửi Link Zalo:</strong> Sang tab <b>🏫 Lớp học &amp; Link Zalo</b> → đăng nhập Giáo viên → tạo Lớp (VD: <code>1A1</code>) &amp; dán danh sách học sinh → bấm <b>Copy Link Mời Lớp</b> gửi vào nhóm Zalo phụ huynh/máy lớp (link đã mang sẵn cấu hình Firebase và mã lớp nên phụ huynh mở lên là chơi &amp; gửi điểm ngay!).
        </div>
      </div>
    `;

    const msgEl = body.querySelector("#csFbTestMsg");
    body.querySelector("#csSaveFbCfg").onclick = () => {
      const parsed = parseFirebaseConfigInput(body.querySelector("#csFbCfgInp").value);
      if (!parsed) {
        msgEl.style.color = "#dc2626";
        msgEl.textContent = "❌ Không đọc được cấu hình hợp lệ (cần có đủ apiKey, authDomain, projectId, appId).";
        return;
      }
      saveFirebaseConfig(parsed);
      applyRoleVisibility();
      toast(`✅ Đã lưu cấu hình Project ${parsed.projectId}! Bấm "Đăng nhập Giáo viên" để mở đầy đủ Trung tâm Giáo viên.`);
      renderDashTabs();
      renderFirebaseTab();
      const loginNow = document.getElementById("csFbLoginNow");
      if (loginNow) loginNow.classList.remove("cs-hidden");
    };
    body.querySelector("#csCopyRulesBtn").onclick = () => copyText(FIRESTORE_RULES_TEXT, "📋 Đã copy toàn bộ firestore.rules! Dán vào tab Rules của Firestore rồi bấm Publish.");
    const fbLoginNow = body.querySelector("#csFbLoginNow");
    if (fbLoginNow) {
      fbLoginNow.onclick = () => {
        closeTeacherDashboard();
        openTeacherAuthGate(LAST_DASH_OPTS || { defaultTab: "classes" });
      };
    }
    const clrBtn = body.querySelector("#csClearFbCfg");
    if (clrBtn) clrBtn.onclick = () => {
      if (!confirm("Ngắt kết nối Firebase trên trình duyệt này?")) return;
      saveFirebaseConfig(null);
      toast("Đã xóa cấu hình Firebase cục bộ.");
      renderFirebaseTab();
    };
    body.querySelector("#csCopyTeacherUrlBtn").onclick = () => {
      copyText(buildTeacherPortalUrl(window.location.href), "🔗 Đã copy Link Cổng Giáo Viên (?gv=1)! Cô hãy lưu bookmark hoặc ghim lên Zalo cá nhân nhé.");
    };
    body.querySelector("#csSavePinBtn").onclick = async () => {
      const msg = body.querySelector("#csPinMsg");
      try {
        await updateTeacherPin(body.querySelector("#csNewPinInp").value);
        body.querySelector("#csNewPinInp").value = "";
        msg.style.color = "#15803d";
        msg.textContent = "✅ Đã cập nhật Mã PIN Giáo viên mới (lưu mã hóa SHA-256)!";
      } catch (e) {
        msg.style.color = "#dc2626";
        msg.textContent = "❌ " + (e.message || e);
      }
    };
    body.querySelector("#csTestFbCfg").onclick = async () => {
      msgEl.style.color = "#0369a1";
      msgEl.textContent = "⏳ Đang kiểm tra kết nối Firebase Auth & Firestore...";
      try {
        const parsed = parseFirebaseConfigInput(body.querySelector("#csFbCfgInp").value);
        if (parsed) saveFirebaseConfig(parsed);
        const user = await ensureStudentAuth();
        msgEl.style.color = "#15803d";
        msgEl.textContent = `✅ Kết nối thành công tới Project "${getFirebaseConfig().projectId}"! (Auth hoạt động bình thường · UID: ${user.uid.slice(0, 8)}...)`;
      } catch (e) {
        msgEl.style.color = "#dc2626";
        msgEl.textContent = "❌ " + friendlyFirebaseErr(e);
      }
    };
  }

  function friendlyFirebaseErr(e) {
    const code = (e && e.code) || "";
    const msg = (e && e.message) || String(e);
    if (code === "auth/operation-not-allowed" || msg.includes("operation-not-allowed")) {
      return "Bạn chưa bật phương thức đăng nhập này (Anonymous / Email / Google) trong Firebase Console → Authentication → Sign-in method!";
    }
    if (code === "auth/unauthorized-domain") {
      return `Tên miền "${window.location.hostname}" chưa được thêm vào Authentication → Settings → Authorized domains trên Firebase Console!`;
    }
    if (code === "auth/invalid-credential" || code === "auth/wrong-password" || code === "auth/user-not-found") {
      return "Email hoặc mật khẩu chưa đúng (nếu chưa có tài khoản GV, hãy bấm nút 'Đăng ký GV mới').";
    }
    if (code === "auth/email-already-in-use") {
      return "Email này đã đăng ký rồi — thầy/cô bấm nút 'Đăng nhập' nhé!";
    }
    if (code === "permission-denied" || msg.includes("Missing or insufficient permissions")) {
      return "Thiếu quyền Firestore! Hãy kiểm tra đã dán đúng file firestore.rules và bấm Publish trong Firebase Console chưa.";
    }
    return msg;
  }

  function bindSecretTeacherTriggers() {
    if (SECRET_TRIGGERS_BOUND) return;
    SECRET_TRIGGERS_BOUND = true;

    // 1. Nút nhỏ kín đáo ở góc dưới bên phải (tự ẩn khi HS mở từ Link Zalo hoặc khi GV đã đăng nhập)
    if (!document.getElementById("csTeacherGateTrigger")) {
      const btn = document.createElement("button");
      btn.id = "csTeacherGateTrigger";
      btn.className = "cs-gate-trigger";
      btn.title = "Đăng nhập Vai trò Giáo viên (Ctrl+Shift+G)";
      btn.textContent = "🔐 GV";
      btn.onclick = (e) => {
        e.stopPropagation();
        if (typeof APP_META.onOpenTeacher === "function") APP_META.onOpenTeacher();
        else openTeacherDashboard({ defaultTab: "stats" });
      };
      document.body.appendChild(btn);
    }

    // 2. Phím tắt Ctrl + Shift + G
    window.addEventListener("keydown", (e) => {
      if (e.ctrlKey && e.shiftKey && (e.key === "G" || e.key === "g")) {
        e.preventDefault();
        if (typeof APP_META.onOpenTeacher === "function") APP_META.onOpenTeacher();
        else openTeacherDashboard({ defaultTab: "stats" });
      }
    });

    // 3. Chạm / bấm 5 lần liên tiếp vào Logo trong 2.5 giây
    if (APP_META.logoSelector) {
      let taps = 0;
      let timer = null;
      document.querySelectorAll(APP_META.logoSelector).forEach((el) => {
        el.addEventListener("click", () => {
          taps++;
          clearTimeout(timer);
          if (taps >= 5) {
            taps = 0;
            if (typeof APP_META.onOpenTeacher === "function") APP_META.onOpenTeacher();
            else openTeacherDashboard({ defaultTab: "stats" });
          } else {
            timer = setTimeout(() => { taps = 0; }, 2500);
          }
        });
      });
    }
  }

  // ==================== KHỞI TẠO & XỬ LÝ LINK MỜI TỰ ĐỘNG ====================
  async function init(options) {
    APP_META = Object.assign(APP_META, options || {});
    DASH_STATE.filters.appId = APP_META.appId;
    loadProfile();
    injectStyles();
    bindSecretTeacherTriggers();

    // Kiểm tra xem có mở từ Link Mời Lớp (#join=...) không
    const invite = parseInviteFromLocation(window.location.href);
    const teacherIntent = isTeacherUrlIntent(window.location.href);

    if (invite) {
      setStudentInviteSession(true);
      if (invite.firebaseConfig) {
        saveFirebaseConfig(invite.firebaseConfig);
      }
      if (invite.location) saveProfile({ location: invite.location });
      if (invite.playMode) saveProfile({ playMode: invite.playMode });
      if (invite.sessionTag) saveProfile({ sessionTag: invite.sessionTag });
      if (invite.classCode) {
        saveProfile({ classCode: invite.classCode });
        try {
          await joinClassByCode(invite.classCode);
          toast(`🎒 Đã tự động kết nối ${PROFILE.className}! Em chạm chọn tên mình để bắt đầu nhé.`, 4500);
        } catch (e) {
          toast(`⚠️ Không tải được lớp ${invite.classCode}: ${e.message || e}`, 4500);
        }
      }
    } else if (PROFILE.classCode && getFirebaseConfig()) {
      // Âm thầm làm mới danh sách lớp & đẩy hàng đợi bài cũ nếu có mạng
      joinClassByCode(PROFILE.classCode).catch(() => {});
      flushPendingQueue().catch(() => {});
    }

    // Nếu đã có Firebase, khởi động lắng nghe Auth để khôi phục phiên Giáo viên (nếu GV đã đăng nhập trước đó)
    if (getFirebaseConfig()) {
      ensureFirebase().catch(() => {});
    }

    applyRoleVisibility();

    // Nếu mở đúng Link Cổng Giáo Viên (?gv=1 hoặc #teacher) -> tự mở cổng xác thực/bảng GV
    if (teacherIntent) {
      setStudentInviteSession(false);
      applyRoleVisibility();
      setTimeout(() => {
        if (typeof APP_META.onOpenTeacher === "function") APP_META.onOpenTeacher();
        else openTeacherDashboard({ defaultTab: "stats" });
      }, 250);
    }

    window.addEventListener("online", () => {
      flushPendingQueue().then((r) => {
        if (r && r.sent > 0) toast(`☁️ Đã tự động gửi bù ${r.sent} kết quả lên bảng thống kê của cô!`);
      }).catch(() => {});
    });

    if (typeof APP_META.onProfileChange === "function") {
      try { APP_META.onProfileChange(Object.assign({}, PROFILE)); } catch (_) {}
    }
    return PROFILE;
  }

  function getProfileLabel() {
    const p = PROFILE;
    const loc = p.location === "class" ? "🏫 Tại lớp" : "🏠 Ở nhà";
    const who = p.studentName
      ? (p.playMode === "group" ? `👥 ${p.studentName}` : `👤 ${p.studentName}`)
      : "🎒 Chọn tên em";
    const cls = p.className ? ` · ${p.className}` : "";
    return `${who}${cls} · ${loc}`;
  }

  function renderSyncStatusHtml(syncResult) {
    if (!syncResult) return "";
    if (syncResult.synced) {
      return `<div class="cs-sync-banner ok"><span>✅ Đã gửi điểm thành công về Bảng Thống Kê của Giáo viên (${esc(PROFILE.className)})!</span><span style="font-size:12px">${esc(getProfileLabel())}</span></div>`;
    }
    if (syncResult.reason === "no_firebase") {
      return `<div class="cs-sync-banner local"><span>💾 Đã lưu kết quả thành công trên máy này!</span><span style="font-size:12px">${esc(getProfileLabel())}</span></div>`;
    }
    if (syncResult.reason === "no_class") {
      return `<div class="cs-sync-banner local"><span>💾 Đã lưu trên máy này. Nhập <b>Mã lớp</b> của cô giáo (hoặc mở Link Zalo cô gửi) để gửi điểm trực tiếp về bảng thống kê lớp!</span></div>`;
    }
    return `<div class="cs-sync-banner err"><span>⏳ Mạng chập chờn — điểm đã được lưu an toàn trên máy và sẽ tự gửi lại cho cô ngay khi có mạng!</span></div>`;
  }

  // ==================== EXPORT API TOÀN CỤC ====================
  global.CLASSROOM_SYNC = {
    init,
    getProfile: () => Object.assign({}, PROFILE),
    saveProfile,
    getProfileLabel,
    hasFirebaseConfig: () => !!getFirebaseConfig(),
    isTeacherRoleActive,
    openTeacherAuthGate,
    logoutTeacherRole,
    openProfileModal,
    openTeacherDashboard,
    closeTeacherDashboard,
    submitResult,
    flushPendingQueue,
    downloadCertificatePng,
    renderSyncStatusHtml,
    formatDuration,
    formatDateTime,
    FIRESTORE_RULES_TEXT
  };
})(typeof window !== "undefined" ? window : globalThis);
