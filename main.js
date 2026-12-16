/* ================================================================
   SỰ KÌ DIỆU CỦA VƯƠNG QUỐC TOÁN HỌC — LỚP 1
   Main Application Engine — Thần Rùa Kim Quy (AI Mentor)
   ================================================================ */
import './style.css';
import { calculateChallengeScore, summarizeJourney } from './src/scoring.js';
import { initG1 } from './games/game1-shapes.js';
import { initG2 } from './games/game2-cube.js';
import { initG3 } from './games/game3-robot.js';
import { initG4 } from './games/game4-measure.js';
import { initG5 } from './games/game5-clock.js';
import { initG6 } from './games/game8-tangram.js';
import { initG7 } from './games/game7-cube3d.js';

/* Đọc cấu hình Firebase từ Vercel Environment Variables (nếu thầy/cô thiết lập VITE_FIREBASE_*) */
const envFb = {
  apiKey: import.meta.env?.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env?.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env?.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env?.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env?.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env?.VITE_FIREBASE_APP_ID || ''
};
if (envFb.apiKey && envFb.projectId && envFb.appId) {
  window.APP_FIREBASE_CONFIG = envFb;
}

const CS = window.CLASSROOM_SYNC;
const QB = window.QB;

const SAMPLE_WORD_TOAN1 = `PHẦN I. TRẮC NGHIỆM (Toán Lớp 1 — Hình học & Đo lường)

Câu 1: Hình nào sau đây có 3 đoạn khép kín tạo thành?
A. Hình tròn
*B. Hình tam giác
C. Hình vuông
D. Hình chữ nhật
Lời giải: Hình tam giác có 3 đoạn khép kín tạo thành.

Câu 2: Hình nào tròn xoe, không có đoạn nào?
*A. Hình tròn
B. Hình vuông
C. Hình tam giác
D. Hình chữ nhật
Lời giải: Hình tròn có dáng tròn xoe, không có đoạn nào.

Câu 3: Khối lập phương (như khối ru-bích) có tất cả bao nhiêu mặt hình vuông?
A. 4 mặt
B. 5 mặt
*C. 6 mặt
D. 8 mặt
Lời giải: Khối lập phương có 6 mặt đều là hình vuông bằng nhau.

Câu 4: Khi đo độ dài bút chì bằng thước xăng-ti-mét ($\\text{cm}$), một đầu bút chì cần đặt trùng với vạch số mấy?
*A. Vạch số 0
B. Vạch số 1
C. Vạch số 5
D. Vạch số 10
Lời giải: Khi đo bằng thước kẻ, luôn đặt một đầu đồ vật sát trùng vạch số 0.

Câu 5: Khi kim ngắn chỉ số 7 và kim dài chỉ số 12, đồng hồ chỉ mấy giờ?
A. 12 giờ
*B. 7 giờ
C. 6 giờ
D. 8 giờ
Lời giải: Kim dài chỉ số 12 là giờ đúng, kim ngắn chỉ số 7 nên là 7 giờ.
`;

/* ============ STATE & STORAGE ============ */
const STORAGE_KEY = 'toan1_kydieu_kimquy_state';
export const state = {
  sound: true,
  stars: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 },
  scores: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 }
};

let activeAttempt = {
  gid: null,
  startedAt: 0,
  correctCount: 0,
  wrongAttempts: 0
};

let lastResultCertPayload = null;

export function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
}

function loadState() {
  try {
    const d = localStorage.getItem(STORAGE_KEY);
    if (d) {
      const parsed = JSON.parse(d);
      Object.assign(state, parsed);
      if (!state.stars) state.stars = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 };
      if (!state.scores) state.scores = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 };
      // Di trú dữ liệu cũ: nếu trước đây đã có sao mà chưa có điểm thang 100
      for (let i = 1; i <= 7; i++) {
        if ((state.stars[i] || 0) > 0 && !(state.scores[i] > 0)) {
          state.scores[i] = 100;
        }
      }
    }
  } catch (e) { /* ignore */ }
}

export function totalStars() {
  return Object.values(state.stars).reduce((a, b) => a + b, 0);
}

export function completed(n) {
  return (state.scores[n] || 0) > 0 || (state.stars[n] || 0) > 0;
}

export function refreshStars() {
  const el = document.getElementById('totalStars');
  if (el) el.textContent = totalStars();
  const sum = summarizeJourney(state.scores, 7);
  const hdrScore = document.getElementById('hdrTotalScore');
  if (hdrScore) hdrScore.textContent = sum.totalScore;
  const homeTxt = document.getElementById('homeTotalScoreTxt');
  if (homeTxt) {
    homeTxt.innerHTML = `Tổng hành trình 7 thử thách: <b>${sum.totalScore} / ${sum.maxTotal} điểm</b> (${sum.completedCount}/7 đã hoàn thành)`;
  }
  const fill = document.getElementById('homeProgFill');
  if (fill) fill.style.width = `${sum.percent}%`;
}

function syncProfileUi() {
  if (!CS) return;
  const lbl = CS.getProfileLabel();
  const hdrBtn = document.getElementById('btnProfileHeader');
  if (hdrBtn) hdrBtn.textContent = lbl.length > 28 ? lbl.slice(0, 27) + '…' : lbl;
  const homeTxt = document.getElementById('homeProfileText');
  if (homeTxt) homeTxt.textContent = lbl;
}

/* ============ AUDIO & BGM (WebAudio API) ============ */
let actx = null;
function audioCtx() {
  if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { /* */ } }
  if (actx && actx.state === 'suspended') actx.resume();
  return actx;
}

window.addEventListener('pointerdown', () => {
  if (actx && actx.state === 'suspended') actx.resume();
  if (!currentGame && state.sound && !bgmInterval) {
    startBGM('home');
  }
}, { once: true });

function tone(freq, dur, type, when, vol) {
  const c = audioCtx();
  if (!c) return;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type || 'sine'; o.frequency.value = freq;
  const t = c.currentTime + (when || 0);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol || 0.2, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(c.destination);
  o.start(t); o.stop(t + dur);
}

export function snd(type) {
  // Luôn ghi nhận lượt đúng/nhầm ngay cả khi tắt loa
  if (currentGame != null && activeAttempt.gid === currentGame) {
    if (type === 'correct') activeAttempt.correctCount += 1;
    else if (type === 'wrong') activeAttempt.wrongAttempts += 1;
  }
  if (!state.sound) return;
  if (type === 'correct') {
    tone(523, 0.12, 'triangle'); tone(659, 0.12, 'triangle', 0.1);
    tone(784, 0.18, 'triangle', 0.22); tone(1046, 0.28, 'triangle', 0.38);
  } else if (type === 'wrong') {
    tone(200, 0.18, 'sine'); tone(160, 0.22, 'sine', 0.16);
  } else if (type === 'click') {
    tone(600, 0.06, 'square', 0, 0.06);
  } else if (type === 'step') {
    tone(400, 0.06, 'square', 0, 0.08);
  } else if (type === 'win') {
    tone(523, 0.1, 'triangle'); tone(659, 0.1, 'triangle', 0.1);
    tone(784, 0.1, 'triangle', 0.2); tone(1046, 0.35, 'triangle', 0.3);
  }
}

/* ------------ NHẠC NỀN (BACKGROUND MUSIC - WEBAUDIO SYNTH) ------------ */
let bgmInterval = null;
let bgmStep = 0;

const BGM_PATTERNS = {
  home: { // Màn hình chính — tươi vui, hoàng tráng
    tempo: 240,
    notes: [
      { n: 523.25, d: 0.15, type: 'sine' }, { n: 659.25, d: 0.15, type: 'sine' },
      { n: 783.99, d: 0.15, type: 'sine' }, { n: 880.00, d: 0.22, type: 'sine' },
      { n: 1046.50, d: 0.25, type: 'sine' }, { n: 880.00, d: 0.15, type: 'sine' },
      { n: 783.99, d: 0.22, type: 'sine' }, { n: 0, d: 0.12, type: 'sine' }
    ]
  },
  1: { // Game 1: Khu vườn hình học
    tempo: 280,
    notes: [
      { n: 523.25, d: 0.18, type: 'sine' }, { n: 659.25, d: 0.18, type: 'sine' },
      { n: 783.99, d: 0.18, type: 'sine' }, { n: 1046.50, d: 0.28, type: 'sine' },
      { n: 880.00, d: 0.18, type: 'sine' }, { n: 783.99, d: 0.18, type: 'sine' },
      { n: 659.25, d: 0.3, type: 'sine' }, { n: 0, d: 0.15, type: 'sine' }
    ]
  },
  2: { // Game 2: Phép màu hình khối
    tempo: 320,
    notes: [
      { n: 392.00, d: 0.2, type: 'triangle' }, { n: 493.88, d: 0.2, type: 'triangle' },
      { n: 587.33, d: 0.2, type: 'triangle' }, { n: 659.25, d: 0.3, type: 'triangle' },
      { n: 587.33, d: 0.2, type: 'triangle' }, { n: 493.88, d: 0.2, type: 'triangle' },
      { n: 392.00, d: 0.35, type: 'triangle' }, { n: 0, d: 0.15, type: 'triangle' }
    ]
  },
  3: { // Game 3: Robot dẫn đường
    tempo: 220,
    notes: [
      { n: 440.00, d: 0.12, type: 'square' }, { n: 0, d: 0.08, type: 'square' },
      { n: 554.37, d: 0.12, type: 'square' }, { n: 0, d: 0.08, type: 'square' },
      { n: 659.25, d: 0.15, type: 'square' }, { n: 880.00, d: 0.22, type: 'square' },
      { n: 659.25, d: 0.15, type: 'square' }, { n: 0, d: 0.1, type: 'square' }
    ]
  },
  4: { // Game 4: Trạm đo lường kì diệu
    tempo: 300,
    notes: [
      { n: 440.00, d: 0.18, type: 'triangle' }, { n: 493.88, d: 0.18, type: 'triangle' },
      { n: 523.25, d: 0.18, type: 'triangle' }, { n: 587.33, d: 0.25, type: 'triangle' },
      { n: 523.25, d: 0.18, type: 'triangle' }, { n: 493.88, d: 0.18, type: 'triangle' },
      { n: 440.00, d: 0.3, type: 'triangle' }, { n: 0, d: 0.15, type: 'triangle' }
    ]
  },
  5: { // Game 5: Cuộc dạo chơi đồng hồ
    tempo: 350,
    notes: [
      { n: 523.25, d: 0.15, type: 'sine' }, { n: 392.00, d: 0.15, type: 'sine' },
      { n: 659.25, d: 0.15, type: 'sine' }, { n: 392.00, d: 0.15, type: 'sine' },
      { n: 783.99, d: 0.22, type: 'sine' }, { n: 659.25, d: 0.18, type: 'sine' },
      { n: 523.25, d: 0.3, type: 'sine' }, { n: 0, d: 0.15, type: 'sine' }
    ]
  },
  6: { // Game 6: Ghép mảnh phép màu
    tempo: 360,
    notes: [
      { n: 392.00, d: 0.22, type: 'triangle' }, { n: 440.00, d: 0.22, type: 'triangle' },
      { n: 523.25, d: 0.22, type: 'triangle' }, { n: 659.25, d: 0.32, type: 'triangle' },
      { n: 523.25, d: 0.22, type: 'triangle' }, { n: 440.00, d: 0.22, type: 'triangle' },
      { n: 392.00, d: 0.4, type: 'triangle' }, { n: 0, d: 0.2, type: 'triangle' }
    ]
  },
  7: { // Game 7: Chinh phục đỉnh cao
    tempo: 210,
    notes: [
      { n: 523.25, d: 0.14, type: 'triangle' }, { n: 659.25, d: 0.14, type: 'triangle' },
      { n: 783.99, d: 0.14, type: 'triangle' }, { n: 1046.50, d: 0.22, type: 'triangle' },
      { n: 880.00, d: 0.14, type: 'triangle' }, { n: 1046.50, d: 0.28, type: 'triangle' },
      { n: 1174.66, d: 0.35, type: 'triangle' }, { n: 0, d: 0.12, type: 'triangle' }
    ]
  }
};

export function startBGM(trackId = 'home') {
  stopBGM();
  if (!state.sound) return;

  const c = audioCtx();
  if (!c) return;

  const track = BGM_PATTERNS[trackId] || BGM_PATTERNS.home;
  bgmStep = 0;

  bgmInterval = setInterval(() => {
    if (!state.sound) {
      stopBGM();
      return;
    }
    const note = track.notes[bgmStep % track.notes.length];
    bgmStep++;

    if (note.n > 0) {
      const o = c.createOscillator();
      const g = c.createGain();

      o.type = note.type || 'sine';
      o.frequency.value = note.n;

      const t = c.currentTime;
      const vol = (note.type === 'square') ? 0.012 : 0.022;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + note.d);

      o.connect(g);
      g.connect(c.destination);

      o.start(t);
      o.stop(t + note.d);
    }
  }, track.tempo);
}

export function stopBGM() {
  if (bgmInterval) {
    clearInterval(bgmInterval);
    bgmInterval = null;
  }
}

/* ============ AUDIO & VOICE PLAYBACK ENGINE ============ */
let currentAudio = null;
let viVoice = null;
let speechGen = 0;
let speechFallbackTimer = null;

function loadVoices() {
  if (!window.speechSynthesis) return;
  const vs = speechSynthesis.getVoices();
  if (!vs.length) return;

  const viVoices = vs.filter(v => v.lang && v.lang.toLowerCase().replace('_', '-').startsWith('vi'));
  if (viVoices.length > 0) {
    // Ưu tiên giọng nữ truyền cảm
    const female = viVoices.find(v => {
      const n = v.name.toLowerCase();
      return ['hoaimy', 'linh', 'female', 'nữ', 'chi', 'mai', 'lan', 'google'].some(kw => n.includes(kw));
    });
    viVoice = female || viVoices[0];
  } else {
    viVoice = null;
  }
}

if ('speechSynthesis' in window) {
  loadVoices();
  speechSynthesis.onvoiceschanged = loadVoices;
}

export function stopSpeech() {
  speechGen += 1;
  if (speechFallbackTimer) {
    clearTimeout(speechFallbackTimer);
    speechFallbackTimer = null;
  }
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch (e) {}
    currentAudio = null;
  }
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch (e) {}
  }
}

/* Phát trực tiếp tệp âm thanh MP3 thu âm (chuẩn studio tiếng Việt) */
export function playAudioFile(url, onEnd = null) {
  stopSpeech();
  if (!state.sound) {
    if (onEnd) setTimeout(onEnd, 500);
    return;
  }

  const audio = new Audio(url);
  currentAudio = audio;

  audio.onended = () => {
    currentAudio = null;
    if (onEnd) onEnd();
  };
  audio.onerror = () => {
    currentAudio = null;
    if (onEnd) onEnd();
  };

  const p = audio.play();
  if (p && p.catch) {
    p.catch(() => {
      currentAudio = null;
      if (onEnd) onEnd();
    });
  }
}

function splitTextChunks(text) {
  if (!text) return [];
  const sentences = text.match(/[^.!?:]+[.!?:]*/g) || [text];
  const res = [];
  for (let s of sentences) {
    s = s.trim();
    if (s) res.push(s);
  }
  return res.length ? res : [text];
}

function playGoogleTTS(cleanText, gen, onEnd, onError) {
  const chunks = splitTextChunks(cleanText);
  let idx = 0;

  function playNextChunk() {
    if (gen !== speechGen) return;
    if (idx >= chunks.length) {
      currentAudio = null;
      if (onEnd) {
        speechFallbackTimer = setTimeout(() => {
          if (gen === speechGen) onEnd();
        }, 300);
      }
      return;
    }
    const chunk = chunks[idx++];
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(chunk)}&tl=vi&client=tw-ob`;
    const audio = new Audio(url);
    currentAudio = audio;

    let timer = setTimeout(() => {
      if (gen !== speechGen) return;
      if (audio === currentAudio) {
        audio.pause();
        currentAudio = null;
        onError();
      }
    }, 3500);

    audio.onended = () => {
      clearTimeout(timer);
      if (gen !== speechGen) return;
      speechFallbackTimer = setTimeout(playNextChunk, 300);
    };

    audio.onerror = () => {
      clearTimeout(timer);
      if (gen !== speechGen) return;
      currentAudio = null;
      onError();
    };

    const promise = audio.play();
    if (promise && promise.catch) {
      promise.catch(() => {
        clearTimeout(timer);
        if (gen !== speechGen) return;
        currentAudio = null;
        onError();
      });
    }
  }

  playNextChunk();
}

/* SỬA LỖI PHÁT ÂM TIẾNG ANH: Nếu không có voice tiếng Việt chuẩn thì KHÔNG ĐỌC BẰNG GIỌNG ANH */
export function speak(text, onEnd = null) {
  const cleanText = String(text)
    .replace(/<[^>]*>/g, '')
    .replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F600}-\u{1F64F}\u{1F680}-\u{1F6FF}\u{1F1E6}-\u{1F1FF}\u{200D}\u{FE0F}]/gu, '')
    .trim();

  stopSpeech();
  const myGen = speechGen;

  let finished = false;
  const finishOnce = () => {
    if (finished || myGen !== speechGen) return;
    finished = true;
    if (speechFallbackTimer) {
      clearTimeout(speechFallbackTimer);
      speechFallbackTimer = null;
    }
    if (onEnd) onEnd();
  };

  if (!cleanText) {
    finishOnce();
    return;
  }

  const estimatedMs = Math.max(2200, Math.ceil(cleanText.length * 85));

  if (!state.sound) {
    speechFallbackTimer = setTimeout(finishOnce, Math.min(estimatedMs, 2500));
    return;
  }

  // Thử Google TTS tiếng Việt trước
  playGoogleTTS(cleanText, myGen, finishOnce, () => {
    if (myGen !== speechGen) return;
    // Fallback: WebSpeech chỉ dùng khi CÓ VOICE TIẾNG VIỆT (kèm timeout dự phòng chống kẹt onend của Chrome/Edge)
    if ('speechSynthesis' in window && viVoice) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
      const u = new SpeechSynthesisUtterance(cleanText);
      u.voice = viVoice;
      u.lang = 'vi-VN';
      u.rate = 1.0;
      speechFallbackTimer = setTimeout(finishOnce, Math.min(estimatedMs + 1500, 6000));
      u.onend = () => {
        if (myGen !== speechGen) return;
        if (speechFallbackTimer) clearTimeout(speechFallbackTimer);
        speechFallbackTimer = setTimeout(finishOnce, 300);
      };
      u.onerror = finishOnce;
      window.speechSynthesis.speak(u);
    } else {
      // TUYỆT ĐỐI KHÔNG DÙNG GIỌNG ANH ĐỂ ĐỌC TIẾNG VIỆT
      // Kết thúc êm đẹp sau thời gian đọc ước lượng
      speechFallbackTimer = setTimeout(finishOnce, Math.min(estimatedMs, 3200));
    }
  });
}

/* ============ CHAT BUBBLE ============ */
const chatBubble = document.getElementById('chatBubble');
const chatTextEl = document.getElementById('chatText');

export function setChat(txt, doSpeak = true, onEnd = null) {
  const cleanText = String(txt)
    .replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F600}-\u{1F64F}\u{1F680}-\u{1F6FF}\u{1F1E6}-\u{1F1FF}\u{200D}\u{FE0F}]+$/gu, '')
    .trim();
  if (chatTextEl) chatTextEl.textContent = cleanText;
  if (chatBubble) chatBubble.classList.add('show');

  if (doSpeak) {
    speak(cleanText, onEnd);
  } else if (onEnd) {
    onEnd();
  }
}

export function hideChat() {
  if (chatBubble) chatBubble.classList.remove('show');
}

document.getElementById('chatReplay')?.addEventListener('click', () => {
  if (chatTextEl) speak(chatTextEl.textContent);
});

/* ============ SOUND TOGGLE ============ */
document.getElementById('soundToggle')?.addEventListener('click', function () {
  state.sound = !state.sound;
  this.textContent = state.sound ? '🔊' : '🔇';
  saveState();
  if (!state.sound) {
    stopSpeech();
    stopBGM();
  } else if (currentGame) {
    startBGM(currentGame);
  }
});

/* ============ CONFETTI ============ */
export function confetti(n = 80) {
  const box = document.getElementById('confetti');
  if (!box) return;
  const colors = ['#ff6b6b', '#ffd166', '#06d6a0', '#118ab2', '#c76bf0', '#ff9f5a', '#f472b6', '#60a5fa'];
  for (let i = 0; i < n; i++) {
    const d = document.createElement('div');
    d.className = 'cf';
    d.style.left = (Math.random() * 100) + '%';
    d.style.background = colors[Math.floor(Math.random() * colors.length)];
    d.style.width = d.style.height = (7 + Math.random() * 10) + 'px';
    d.style.borderRadius = Math.random() > 0.5 ? '50%' : '3px';
    d.style.animationDuration = (1.5 + Math.random() * 1.5) + 's';
    d.style.animationDelay = (Math.random() * 0.4) + 's';
    box.appendChild(d);
    setTimeout(() => d.remove(), 4000);
  }
}

/* ============ SUB-NAV HELPER (Nút Quay lại & Tiếp tục) ============ */
export function renderSubNav(containerId, { onBack, onNext, canBack = true, canNext = true, nextLabel = 'Tiếp tục ➡', backLabel = '⬅ Quay lại' }) {
  const c = document.getElementById(containerId);
  if (!c) return;
  c.innerHTML = `
    <button class="nav-subbtn nav-btn-back" id="${containerId}-back" ${!canBack ? 'disabled' : ''}>${backLabel}</button>
    <button class="nav-subbtn nav-btn-next" id="${containerId}-next" ${!canNext ? 'disabled' : ''}>${nextLabel}</button>
  `;

  if (canBack && onBack) {
    document.getElementById(`${containerId}-back`)?.addEventListener('click', () => {
      stopSpeech();
      snd('click');
      onBack();
    });
  }
  if (canNext && onNext) {
    document.getElementById(`${containerId}-next`)?.addEventListener('click', () => {
      stopSpeech();
      snd('click');
      onNext();
    });
  }
}

/* ============ SCREEN NAVIGATION ============ */
let currentGame = null;
const gameInits = {
  1: initG1,
  2: initG2,
  3: initG3,
  4: initG4,
  5: initG5,
  6: initG6,
  7: initG7
};

export function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(id);
  if (target) target.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function goHome() {
  stopSpeech();
  currentGame = null;
  hideChat();
  showScreen('screen-home');
  renderCards();
  setChat('Các dũng sĩ nhí muốn tiếp tục chinh phục thử thách nào tiếp theo?');
  startBGM('home');
}

export function startGame(n) {
  stopSpeech();
  currentGame = n;
  activeAttempt = {
    gid: n,
    startedAt: Date.now(),
    correctCount: 0,
    wrongAttempts: 0
  };
  showScreen('screen-g' + n);
  if (gameInits[n]) gameInits[n]();
  startBGM(n);
}

/* ============ ROUND PILLS ============ */
export function makePills(elId, total, current, doneArr = []) {
  const el = document.getElementById(elId);
  if (!el) return;
  el.innerHTML = '';
  for (let i = 1; i <= total; i++) {
    const p = document.createElement('div');
    p.className = 'pill';
    p.textContent = i;
    if (doneArr.indexOf(i) >= 0) p.className += ' done';
    if (i === current) p.className += ' now';
    el.appendChild(p);
  }
}

/* ============ RESULT SCREEN (ĐIỂM THANG 100 + GỬI THỐNG KÊ GIÁO VIÊN) ============ */
export function showResult(gid, stars, message) {
  const durationSec = activeAttempt.gid === gid && activeAttempt.startedAt
    ? Math.max(1, Math.round((Date.now() - activeAttempt.startedAt) / 1000))
    : 15;
  const calc = calculateChallengeScore({
    correctCount: activeAttempt.gid === gid ? activeAttempt.correctCount : stars,
    wrongAttempts: activeAttempt.gid === gid ? activeAttempt.wrongAttempts : 0,
    baseStars: stars,
    durationSec
  });

  state.scores[gid] = Math.max(state.scores[gid] || 0, calc.score);
  state.stars[gid] = Math.max(state.stars[gid] || 0, calc.stars);
  saveState();
  refreshStars();

  const meta = GAME_META.find((m) => m.n === gid) || { n: gid, name: `Thử thách ${gid}`, sub: '' };
  const sum = summarizeJourney(state.scores, 7);
  const prof = CS ? CS.getProfile() : {};
  const whoLabel = CS ? CS.getProfileLabel() : 'Dũng sĩ lớp 1';

  lastResultCertPayload = {
    studentName: prof.studentName || 'Dũng sĩ Toán lớp 1',
    playMode: prof.playMode || 'individual',
    location: prof.location || 'home',
    members: prof.members || [],
    className: prof.className || 'Lớp 1',
    schoolName: prof.schoolName || 'Trường Tiểu học Lý Thường Kiệt',
    activityName: meta.name,
    score: calc.score,
    maxScore: 100,
    percent: calc.score,
    stars: calc.stars,
    durationSec: calc.durationSec,
    rankLabel: calc.rankLabel,
    note: calc.advice
  };

  const box = document.getElementById('resultBox');
  let starsHtml = '';
  for (let i = 0; i < calc.stars; i++) starsHtml += '⭐';

  box.innerHTML = `
    <div id="vqSyncBanner" class="cs-sync-banner local" style="margin-bottom:10px;text-align:left">
      <span>⏳ Đang lưu &amp; gửi điểm của <b>${whoLabel}</b> về bảng thống kê Giáo viên...</span>
    </div>

    <div class="big-stars">${starsHtml}</div>
    <h2>🎉 Hoàn thành ${meta.name}!</h2>

    <div class="res-hero">
      <div class="res-ring">
        <strong>${calc.score}</strong>
        <span>/ 100 điểm</span>
      </div>
      <div class="res-meta">
        <div class="res-rank">${calc.rankLabel}</div>
        <div class="res-sub">🎒 ${whoLabel}</div>
        <div class="res-sub">📊 Tổng hành trình 7 thử thách: <b>${sum.totalScore} / ${sum.maxTotal} điểm</b> (${sum.completedCount}/7 thử thách)</div>
      </div>
    </div>

    <div class="res-kpi-grid">
      <div class="res-kpi"><strong>${calc.score} / 100</strong><span>Điểm số</span></div>
      <div class="res-kpi"><strong style="color:#16a34a">${calc.accuracy}%</strong><span>Độ chính xác</span></div>
      <div class="res-kpi"><strong style="color:#d97706">${calc.stars} ⭐</strong><span>Số sao nhận được</span></div>
      <div class="res-kpi"><strong style="color:#7c3aed">${CS ? CS.formatDuration(calc.durationSec) : `${calc.durationSec} giây`}</strong><span>Thời gian · Nhầm ${calc.wrongAttempts}</span></div>
    </div>

    <div class="result-msg">${message}<br><span style="color:#0369a1;font-weight:700">🐢 Thần Kim Quy: ${calc.advice}</span></div>
    <div class="action-row" style="flex-wrap:wrap;gap:10px">
      <button class="big-btn btn-green" id="resultHome">🏠 Về bản đồ</button>
      <button class="big-btn btn-orange" id="resultReplay">🔄 Chơi lại</button>
      <button class="big-btn btn-blue" id="resultCert" style="background:linear-gradient(135deg,#0284c7,#2563eb);color:#fff">🖼️ Tải Phiếu Thành Tích</button>
      <button class="big-btn btn-purple" id="resultSummary">🏆 Bảng điểm 7 thử thách</button>
      ${gid < 7 ? `<button class="big-btn btn-purple" id="resultNext">▶ Thử thách tiếp (${gid + 1})</button>` : `<button class="big-btn btn-orange" id="resultOutro">👑 Khám phá Lời kết Hồ Gươm</button>`}
    </div>
  `;
  showScreen('screen-result');
  confetti(120);
  snd('win');
  setChat(`Chúc mừng dũng sĩ đạt ${calc.score} trên 100 điểm ở ${meta.name}! Thần Rùa Kim Quy rất tự hào về con!`);
  stopBGM();

  document.getElementById('resultHome')?.addEventListener('click', goHome);
  document.getElementById('resultReplay')?.addEventListener('click', () => startGame(gid));
  document.getElementById('resultCert')?.addEventListener('click', () => {
    if (CS && lastResultCertPayload) CS.downloadCertificatePng(lastResultCertPayload);
  });
  document.getElementById('resultSummary')?.addEventListener('click', openSummaryModal);
  const nextBtn = document.getElementById('resultNext');
  if (nextBtn) nextBtn.addEventListener('click', () => startGame(gid + 1));
  const outroBtn = document.getElementById('resultOutro');
  if (outroBtn) outroBtn.addEventListener('click', openOutroModal);

  // Gửi điểm realtime lên Firebase Firestore (hoặc lưu cục bộ dự phòng)
  if (CS) {
    CS.submitResult({
      activityId: `g${gid}`,
      activityName: meta.name,
      score: calc.score,
      maxScore: 100,
      percent: calc.score,
      stars: calc.stars,
      correctCount: calc.correctCount,
      totalCount: calc.totalCount,
      wrongAttempts: calc.wrongAttempts,
      durationSec: calc.durationSec,
      rankLabel: calc.rankLabel
    }).then((syncRes) => {
      const bn = document.getElementById('vqSyncBanner');
      if (bn) bn.outerHTML = CS.renderSyncStatusHtml(syncRes);
    }).catch(() => {});
  }
}

/* ============ MODAL BẢNG TỔNG KẾT 7 THỬ THÁCH (700 ĐIỂM) ============ */
export function openSummaryModal() {
  const modal = document.getElementById('modalSummary');
  const body = document.getElementById('summaryBody');
  if (!modal || !body) return;
  const sum = summarizeJourney(state.scores, 7);
  const whoLabel = CS ? CS.getProfileLabel() : 'Dũng sĩ lớp 1';

  body.innerHTML = `
    <div class="res-hero" style="margin:0">
      <div class="res-ring">
        <strong>${sum.totalScore}</strong>
        <span>/ ${sum.maxTotal}đ</span>
      </div>
      <div class="res-meta">
        <div class="res-rank">${sum.completedCount === 7 ? '👑 CHINH PHỤC TRỌN VẸN VƯƠNG QUỐC TOÁN HỌC!' : `🌟 ĐÃ HOÀN THÀNH ${sum.completedCount} / 7 THỬ THÁCH`}</div>
        <div class="res-sub">🎒 ${whoLabel} · ⭐ Tổng ${totalStars()} sao · Đạt ${sum.percent}% hành trình</div>
      </div>
    </div>

    <div class="sum-table-wrap">
      <table class="sum-table">
        <thead>
          <tr><th>Thử thách</th><th>Chủ đề kiến thức</th><th style="text-align:center">Sao</th><th style="text-align:right">Điểm cao nhất</th></tr>
        </thead>
        <tbody>
          ${GAME_META.map((m) => {
            const sc = state.scores[m.n] || 0;
            const st = state.stars[m.n] || 0;
            return `
              <tr>
                <td><b>${m.ico} ${m.name}</b></td>
                <td>${m.sub}</td>
                <td style="text-align:center">${st > 0 ? '⭐'.repeat(Math.min(st, 5)) : '—'}</td>
                <td style="text-align:right;font-weight:800;color:${sc >= 90 ? '#16a34a' : (sc > 0 ? '#ea580c' : '#94a3b8')}">${sc > 0 ? `${sc} / 100đ` : 'Chưa làm'}</td>
              </tr>
            `;
          }).join('')}
          <tr style="background:#fefce8;font-weight:800">
            <td colspan="2">🏆 TỔNG ĐIỂM TOÀN HÀNH TRÌNH 7 THỬ THÁCH</td>
            <td style="text-align:center">⭐ ${totalStars()}</td>
            <td style="text-align:right;color:#b45309">${sum.totalScore} / ${sum.maxTotal}đ</td>
          </tr>
        </tbody>
      </table>
    </div>
  `;
  modal.classList.add('show');
}

function closeSummaryModal() {
  document.getElementById('modalSummary')?.classList.remove('show');
}

/* ============ CHẾ ĐỘ ĐỀ WORD (.DOCX) MỞ RỘNG (CHUẨN DOCX-KATEX-EDU-GAME) ============ */
let qbState = { rounds: [], idx: 0, correct: 0, wrong: 0, startedAt: 0 };

async function startQbankPractice() {
  if (!QB) return;
  if (QB.imagesReady) await QB.imagesReady;
  const parsed = QB.parse(QB.getText());
  const rounds = QB.buildRounds(parsed.questions, { shuffleQ: false, shuffleA: false });
  if (!rounds.length) {
    alert('Chưa có câu hỏi nào trong ngân hàng đề Word!');
    return;
  }
  stopSpeech();
  stopBGM();
  currentGame = null;
  qbState = { rounds, idx: 0, correct: 0, wrong: 0, startedAt: Date.now() };
  showScreen('screen-qbank');
  renderQbankRound(0);
}

function renderQbankRound(i) {
  if (i >= qbState.rounds.length) {
    const total = Math.max(1, qbState.rounds.length);
    const score = Math.round((qbState.correct / total) * 100);
    const durationSec = Math.max(1, Math.round((Date.now() - qbState.startedAt) / 1000));
    const stars = score >= 90 ? 5 : (score >= 70 ? 4 : 3);
    const rankLabel = score >= 90 ? '🏆 Xuất sắc Bộ Đề Ôn Tập Word!' : '🌟 Hoàn thành Bộ Đề Ôn Tập Word!';
    const prof = CS ? CS.getProfile() : {};
    lastResultCertPayload = {
      studentName: prof.studentName || 'Dũng sĩ Toán lớp 1',
      activityName: 'Bộ đề ôn tập Word (.docx) của Giáo viên',
      score, maxScore: 100, percent: score, stars, durationSec, rankLabel
    };
    const box = document.getElementById('resultBox');
    box.innerHTML = `
      <div id="vqSyncBanner" class="cs-sync-banner local" style="margin-bottom:10px;text-align:left"><span>⏳ Đang gửi điểm Đề Word về Giáo viên...</span></div>
      <div class="big-stars">${'⭐'.repeat(stars)}</div>
      <h2>📝 Hoàn thành Bộ Đề Ôn Tập Word!</h2>
      <div class="res-hero">
        <div class="res-ring"><strong>${score}</strong><span>/ 100 điểm</span></div>
        <div class="res-meta">
          <div class="res-rank">${rankLabel}</div>
          <div class="res-sub">Đúng ${qbState.correct} / ${total} câu · ⏱ ${CS ? CS.formatDuration(durationSec) : durationSec + 's'}</div>
        </div>
      </div>
      <div class="action-row">
        <button class="big-btn btn-green" id="qbDoneHome">🏠 Về bản đồ</button>
        <button class="big-btn btn-orange" id="qbDoneReplay">🔄 Làm lại đề Word</button>
        <button class="big-btn btn-purple" id="qbDoneCert">🖼️ Tải Phiếu Thành Tích</button>
      </div>
    `;
    showScreen('screen-result');
    confetti(90);
    snd('win');
    document.getElementById('qbDoneHome')?.addEventListener('click', goHome);
    document.getElementById('qbDoneReplay')?.addEventListener('click', startQbankPractice);
    document.getElementById('qbDoneCert')?.addEventListener('click', () => {
      if (CS && lastResultCertPayload) CS.downloadCertificatePng(lastResultCertPayload);
    });
    if (CS) {
      CS.submitResult({
        activityId: 'qbank',
        activityName: 'Đề ôn tập Word (.docx) của Giáo viên',
        score, maxScore: 100, percent: score, stars,
        correctCount: qbState.correct, totalCount: total,
        wrongAttempts: qbState.wrong, durationSec, rankLabel
      }).then((syncRes) => {
        const bn = document.getElementById('vqSyncBanner');
        if (bn) bn.outerHTML = CS.renderSyncStatusHtml(syncRes);
      }).catch(() => {});
    }
    return;
  }

  qbState.idx = i;
  makePills('qbankPills', qbState.rounds.length, i + 1, Array.from({ length: i }, (_, k) => k + 1));
  const r = qbState.rounds[i];
  const area = document.getElementById('qbankArea');
  if (!area) return;

  const qHtml = r.kind === 'tf'
    ? QB.rich(r.q) + `<br><span style="background:#fef3c7;padding:2px 8px;border-radius:8px">${r.letter})</span> ` + QB.rich(r.stmt)
    : QB.rich(r.q);

  if (r.kind === 'short') {
    area.innerHTML = `
      <div class="qbank-q"><b>${r.label || `Câu ${i + 1}`}:</b> ${qHtml}</div>
      <div style="padding:12px 16px;background:#f0fdf4;border:2px solid #86efac;border-radius:14px;font-weight:700;margin-bottom:14px">
        <div id="qbShortAns" style="display:none;margin-bottom:8px">✅ Đáp án: ${QB.rich(r.answer || '')}</div>
        <button class="big-btn btn-orange" id="qbRevealShort">👁️ Xem đáp án</button>
        <button class="big-btn btn-green" id="qbShortOk" style="display:none;margin-left:8px">✅ Em làm đúng</button>
        <button class="big-btn btn-purple" id="qbShortNext" style="display:none;margin-left:8px">Câu tiếp ▶</button>
      </div>
    `;
    document.getElementById('qbRevealShort')?.addEventListener('click', (e) => {
      e.target.style.display = 'none';
      document.getElementById('qbShortAns').style.display = 'block';
      document.getElementById('qbShortOk').style.display = 'inline-block';
      document.getElementById('qbShortNext').style.display = 'inline-block';
      QB.renderMath(area);
    });
    document.getElementById('qbShortOk')?.addEventListener('click', () => { qbState.correct++; snd('correct'); renderQbankRound(i + 1); });
    document.getElementById('qbShortNext')?.addEventListener('click', () => { qbState.wrong++; renderQbankRound(i + 1); });
  } else {
    const L = ['A', 'B', 'C', 'D', 'E', 'F'];
    area.innerHTML = `
      <div class="qbank-q"><b>${r.label || `Câu ${i + 1}`}:</b> ${qHtml}</div>
      <div class="qbank-opts">
        ${r.opts.map((o, k) => `<button class="qbank-opt-btn" data-k="${k}"><span class="qbank-opt-key">${L[k] || k + 1}</span><span>${QB.rich(o)}</span></button>`).join('')}
      </div>
      <div id="qbFb" style="display:none;margin-top:14px;padding:12px 16px;border-radius:14px;background:#eff6ff;border:2px solid #93c5fd">
        <div id="qbFbTitle" style="font-weight:800;font-size:1.05rem"></div>
        <div id="qbFbExp" style="margin:6px 0 10px"></div>
        <button class="big-btn btn-green" id="qbNextBtn">Câu tiếp theo ▶</button>
      </div>
    `;
    area.querySelectorAll('.qbank-opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = Number(btn.dataset.k);
        const ok = k === r.ans;
        area.querySelectorAll('.qbank-opt-btn').forEach((b, idx) => {
          b.disabled = true;
          if (idx === r.ans) b.classList.add('ok');
          else if (idx === k && !ok) b.classList.add('bad');
        });
        if (ok) { qbState.correct++; snd('correct'); confetti(35); }
        else { qbState.wrong++; snd('wrong'); }
        const fb = document.getElementById('qbFb');
        fb.style.display = 'block';
        document.getElementById('qbFbTitle').textContent = ok ? '🎉 Chính xác! Dũng sĩ giỏi lắm!' : '💡 Chưa đúng rồi, xem giải thích nhé!';
        document.getElementById('qbFbExp').innerHTML = QB.rich(r.exp || 'Cùng sang câu tiếp theo nào!');
        document.getElementById('qbNextBtn').onclick = () => renderQbankRound(i + 1);
        QB.renderMath(fb);
      });
    });
  }
  QB.renderMath(area);
}

function openTeacherCenter(defaultTab = 'stats') {
  if (!CS) return;
  CS.openTeacherDashboard({
    defaultTab,
    extraTab: {
      label: '📝 Đề Word (.docx) Mở Rộng',
      html: `
        <div class="cs-card green">
          <strong style="font-size:15px">📚 Tải đề bài tập Word (.docx) / Excel chuẩn docx-katex-edu-game</strong>
          <p style="font-size:13.5px;color:#334155">Thầy/cô có thể nhập trực tiếp file Word (<code>.docx</code> hỗ trợ MathType, Equation, hình ảnh, gạch chân/tô đỏ đáp án) để mở rộng bài luyện tập ngoài 7 thử thách chính. Điểm hoàn thành sẽ tự động gửi vào bảng thống kê!</p>
          <div class="cs-row">
            <button class="cs-btn success" id="vqOpenQbankEditor">📝 Soạn / Nhập File Word (.docx)</button>
            <button class="cs-btn primary" id="vqPlayQbankBtn">▶ Chơi Bộ Đề Word Đã Nhập</button>
          </div>
        </div>
      `,
      onMount(root) {
        root.querySelector('#vqOpenQbankEditor')?.addEventListener('click', () => {
          if (!QB || !QB.openEditor) return;
          CS.closeTeacherDashboard();
          QB.openEditor({
            title: '📝 Soạn & Nhập File Word (.docx) — Vương Quốc Toán Học Lớp 1',
            settingsHtml: '<div style="font-size:13px;color:#334155">Sau khi lưu đề, bấm <b>▶ Chơi Bộ Đề Word Đã Nhập</b> trong mục Giáo viên để học sinh làm bài và ghi điểm vào thống kê.</div>',
            fill() {}, read() { return {}; }, reset() {}, onSave() {}, onClose() {}
          });
        });
        root.querySelector('#vqPlayQbankBtn')?.addEventListener('click', () => {
          CS.closeTeacherDashboard();
          startQbankPractice();
        });
      }
    }
  });
}

/* ============ 7 GAME METADATA (KHỚP BẢN ĐỒ) ============ */
const GAME_META = [
  { n: 1, ico: '🌲', name: '1. Khu vườn hình học', sub: 'Hình tròn, vuông, tam giác, chữ nhật', c: 'gc-1' },
  { n: 2, ico: '🧊', name: '2. Phép màu hình khối', sub: 'Khối lập phương & hộp chữ nhật 3D', c: 'gc-2' },
  { n: 3, ico: '🤖', name: '3. Robot dẫn đường', sub: 'Trên, dưới, trái, phải, giữa', c: 'gc-3' },
  { n: 4, ico: '📏', name: '4. Trạm đo lường kì diệu', sub: 'Đo độ dài bằng xăng-ti-mét (cm)', c: 'gc-4' },
  { n: 5, ico: '🕐', name: '5. Cuộc dạo chơi đồng hồ', sub: 'Xem giờ & các ngày trong tuần', c: 'gc-5' },
  { n: 6, ico: '🧩', name: '6. Ghép mảnh phép màu', sub: 'Sáng tạo ghép hình trên giấy trắng', c: 'gc-7' },
  { n: 7, ico: '🏆', name: '7. Chinh phục đỉnh cao', sub: 'Xếp tháp gạch 5 tầng & đếm lâu đài', c: 'gc-8' },
];

function renderCards() {
  const g = document.getElementById('gameGrid');
  if (!g) return;
  g.innerHTML = '';
  GAME_META.forEach((m) => {
    const d = document.createElement('div');
    d.className = 'game-card ' + m.c;

    const bestScore = state.scores[m.n] || 0;
    let starsText = '';
    if (completed(m.n)) {
      const s = Math.min(state.stars[m.n] || 3, 5);
      for (let i = 0; i < s; i++) starsText += '⭐';
    } else {
      starsText = '✨ Bắt đầu!';
    }
    const badgeCls = bestScore >= 95 ? 'perfect' : (bestScore > 0 ? 'done' : '');
    const badgeTxt = bestScore > 0 ? `🏆 ${bestScore} / 100đ` : '🎯 Thang 100 điểm';

    d.innerHTML = `
      <div class="card-emoji">${m.ico}</div>
      <div class="card-name">${m.name}</div>
      <div class="card-desc">${m.sub}</div>
      <div class="card-stars">${starsText}</div>
      <div class="card-score-badge ${badgeCls}">${badgeTxt}</div>
    `;
    d.addEventListener('click', () => {
      snd('click');
      if (CS && !CS.getProfile().configured) {
        CS.openProfileModal({ onConfirm: () => { syncProfileUi(); startGame(m.n); } });
      } else {
        startGame(m.n);
      }
    });
    g.appendChild(d);
  });
}

/* ============ MODAL MỞ ĐẦU & KẾT THÚC ============ */
const modalIntro = document.getElementById('modalIntro');
const modalOutro = document.getElementById('modalOutro');

export function openIntroModal() {
  if (modalIntro) modalIntro.classList.add('show');
  playAudioFile('/audio/intro.mp3');
}

export function closeIntroModal() {
  if (modalIntro) modalIntro.classList.remove('show');
  stopSpeech();
}

export function openOutroModal() {
  if (modalOutro) modalOutro.classList.add('show');
  confetti(100);
  playAudioFile('/audio/outro.mp3');
}

export function closeOutroModal() {
  if (modalOutro) modalOutro.classList.remove('show');
  stopSpeech();
}

// Gắn sự kiện modal mở đầu
document.getElementById('btnOpenIntro')?.addEventListener('click', openIntroModal);
document.getElementById('heroIntroBtn')?.addEventListener('click', openIntroModal);
document.getElementById('closeIntroBtn')?.addEventListener('click', closeIntroModal);
document.getElementById('playIntroAudioBtn')?.addEventListener('click', () => playAudioFile('/audio/intro.mp3'));
document.getElementById('startJourneyBtn')?.addEventListener('click', () => {
  closeIntroModal();
  setChat('Hành trình đã bắt đầu! Con hãy chọn một trong 7 thử thách kì diệu nhé!');
});

// Gắn sự kiện modal kết thúc
document.getElementById('btnOpenOutro')?.addEventListener('click', openOutroModal);
document.getElementById('closeOutroBtn')?.addEventListener('click', closeOutroModal);
document.getElementById('playOutroAudioBtn')?.addEventListener('click', () => playAudioFile('/audio/outro.mp3'));
document.getElementById('outroHomeBtn')?.addEventListener('click', () => {
  closeOutroModal();
  goHome();
});

// Quay về trang chủ từ Brand
document.getElementById('brandHome')?.addEventListener('click', goHome);

// Nút quay lại từ các Game screen
for (let i = 1; i <= 7; i++) {
  document.getElementById('backBtn' + i)?.addEventListener('click', goHome);
  // Gắn sự kiện Gợi ý cách chơi
  const guideBtn = document.getElementById('guideBtn' + i);
  if (guideBtn) {
    guideBtn.addEventListener('click', () => {
      snd('click');
      playAudioFile(`/audio/guide-g${i}.mp3`);
    });
  }
}
document.getElementById('backBtnResult')?.addEventListener('click', goHome);
document.getElementById('backBtnQbank')?.addEventListener('click', goHome);

// Nút Hồ sơ HS/Nhóm, Tổng kết 7 thử thách & Trung tâm Giáo viên
document.getElementById('btnProfileHeader')?.addEventListener('click', () => {
  snd('click');
  if (CS) CS.openProfileModal({ onConfirm: syncProfileUi });
});
document.getElementById('btnHomeProfile')?.addEventListener('click', () => {
  snd('click');
  if (CS) CS.openProfileModal({ onConfirm: syncProfileUi });
});
document.getElementById('btnOpenSummary')?.addEventListener('click', () => { snd('click'); openSummaryModal(); });
document.getElementById('btnHomeSummary')?.addEventListener('click', () => { snd('click'); openSummaryModal(); });
document.getElementById('closeSummaryBtn')?.addEventListener('click', closeSummaryModal);
document.getElementById('summaryCloseAction')?.addEventListener('click', closeSummaryModal);
document.getElementById('summaryCertBtn')?.addEventListener('click', () => {
  if (!CS) return;
  const sum = summarizeJourney(state.scores, 7);
  const prof = CS.getProfile();
  CS.downloadCertificatePng({
    studentName: prof.studentName || 'Dũng sĩ Toán lớp 1',
    activityName: `Tổng kết ${sum.completedCount}/7 Thử thách Vương Quốc Toán Học`,
    score: sum.totalScore,
    maxScore: sum.maxTotal,
    percent: sum.percent,
    stars: totalStars(),
    rankLabel: sum.completedCount === 7 ? '👑 DŨNG SĨ TOÀN NĂNG VƯƠNG QUỐC TOÁN HỌC' : `🌟 ĐÃ CHINH PHỤC ${sum.completedCount}/7 THỬ THÁCH`,
    note: 'Thần Rùa Kim Quy và Cô giáo chúc mừng hành trình tuyệt vời của con!'
  });
});
document.getElementById('summaryResetBtn')?.addEventListener('click', () => {
  if (!confirm('Xóa toàn bộ điểm đã lưu trên máy này để bắt đầu hành trình mới?')) return;
  state.stars = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 };
  state.scores = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 };
  saveState();
  refreshStars();
  renderCards();
  openSummaryModal();
});
document.getElementById('btnOpenTeacher')?.addEventListener('click', () => { snd('click'); openTeacherCenter('stats'); });
document.getElementById('btnHomeTeacher')?.addEventListener('click', () => { snd('click'); openTeacherCenter('stats'); });

/* ============ NOTE TOGGLE ============ */
document.getElementById('noteToggle')?.addEventListener('click', () => {
  document.getElementById('notePanel')?.classList.toggle('show');
});

/* ============ FLOATING PARTICLES ============ */
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const colors = ['#ffd166', '#a855f7', '#60a5fa', '#4ade80', '#f472b6', '#fb923c'];
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = (Math.random() * 100) + '%';
    p.style.width = p.style.height = (4 + Math.random() * 8) + 'px';
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.animationDuration = (15 + Math.random() * 25) + 's';
    p.style.animationDelay = (Math.random() * 20) + 's';
    container.appendChild(p);
  }
}

/* ============ INIT ============ */
if (QB && QB.setDefaultText) {
  QB.setDefaultText(SAMPLE_WORD_TOAN1);
}
loadState();
renderCards();
refreshStars();
createParticles();

if (CS) {
  CS.init({
    appId: 'toanhocvuilop1',
    appName: 'Sự kì diệu của Vương quốc Toán học – Lớp 1',
    schoolDefault: 'Trường Tiểu học Lý Thường Kiệt',
    activities: GAME_META.map((m) => ({
      id: `g${m.n}`,
      short: `TT${m.n}`,
      name: m.name,
      maxScore: 100
    })).concat([{ id: 'qbank', short: 'Word', name: 'Đề ôn tập Word (.docx)', maxScore: 100 }]),
    logoSelector: '#brandHome',
    onOpenTeacher: () => openTeacherCenter('stats'),
    onProfileChange: syncProfileUi
  }).then(() => syncProfileUi()).catch(() => syncProfileUi());
}

// Chào mừng khi mở ứng dụng
setTimeout(() => {
  if (state.sound) {
    setChat('Chào các dũng sĩ nhí! Thần Rùa Kim Quy đã sẵn sàng cùng con khám phá Vương quốc Toán học!');
  }
}, 800);
