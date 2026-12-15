import test from 'node:test';
import assert from 'node:assert/strict';
import '../public/lib/classroom-sync.js';
import { calculateChallengeScore, summarizeJourney } from '../src/scoring.js';

const CS = globalThis.__CLASSROOM_SYNC_HELPERS__;

test('calculateChallengeScore: hoàn hảo không nhầm đạt 100đ và 5 sao', () => {
  const res = calculateChallengeScore({ correctCount: 8, wrongAttempts: 0, baseStars: 4, durationSec: 45 });
  assert.equal(res.score, 100);
  assert.equal(res.maxScore, 100);
  assert.equal(res.percent, 100);
  assert.equal(res.stars, 5);
  assert.equal(res.accuracy, 100);
});

test('calculateChallengeScore: nhầm ít được điểm cao (80-96đ) và vẫn khích lệ', () => {
  const res = calculateChallengeScore({ correctCount: 8, wrongAttempts: 2, baseStars: 4, durationSec: 70 });
  assert.ok(res.score >= 85 && res.score <= 96, `Score expected 85..96, got ${res.score}`);
  assert.equal(res.stars, 4);
  assert.equal(res.accuracy, 80);
});

test('calculateChallengeScore: nhầm nhiều nhưng kiên trì hoàn thành vẫn giữ sàn 65đ & 3 sao cho HS lớp 1', () => {
  const res = calculateChallengeScore({ correctCount: 4, wrongAttempts: 20, baseStars: 3, durationSec: 180 });
  assert.equal(res.score, 65);
  assert.equal(res.stars, 3);
  assert.ok(res.rankLabel.length > 0);
});

test('summarizeJourney: tính đúng tổng điểm 7 thử thách trên thang 700', () => {
  const sum = summarizeJourney({ 1: 100, 2: 92, 3: 88 }, 7);
  assert.equal(sum.totalScore, 280);
  assert.equal(sum.maxTotal, 700);
  assert.equal(sum.completedCount, 3);
  assert.equal(sum.percent, 40);
});

test('parseFirebaseConfigInput: đọc được cả đoạn const firebaseConfig = {...} từ Firebase Console', () => {
  const snippet = `
    const firebaseConfig = {
      apiKey: "AIzaSyTestKey123456",
      authDomain: "toan1-demo.firebaseapp.com",
      projectId: "toan1-demo",
      storageBucket: "toan1-demo.firebasestorage.app",
      messagingSenderId: "987654321",
      appId: "1:987654321:web:abcdef123456"
    };
  `;
  const cfg = CS.parseFirebaseConfigInput(snippet);
  assert.equal(cfg.projectId, 'toan1-demo');
  assert.equal(cfg.apiKey, 'AIzaSyTestKey123456');
  assert.equal(cfg.appId, '1:987654321:web:abcdef123456');
});

test('buildInviteUrl & parseInviteFromLocation: mã hóa/giải mã link mời Zalo trọn vẹn tiếng Việt', () => {
  const url = CS.buildInviteUrl('https://vuongquoctoanhoc1.vercel.app/', {
    classCode: '1a1k8m',
    location: 'home',
    playMode: 'individual',
    sessionTag: 'Tuần 12 - Ôn tập',
    firebaseConfig: {
      apiKey: 'AIzaTest',
      authDomain: 'demo.firebaseapp.com',
      projectId: 'demo',
      storageBucket: 'demo.appspot.com',
      messagingSenderId: '111',
      appId: '1:111:web:aaa'
    }
  });
  const parsed = CS.parseInviteFromLocation(url);
  assert.equal(parsed.classCode, '1A1K8M');
  assert.equal(parsed.location, 'home');
  assert.equal(parsed.playMode, 'individual');
  assert.equal(parsed.sessionTag, 'Tuần 12 - Ôn tập');
  assert.equal(parsed.firebaseConfig.projectId, 'demo');
});

test('parseRosterText: làm sạch STT đầu dòng và lọc tên trùng khi dán từ Excel/Word', () => {
  const roster = CS.parseRosterText('1. Nguyễn Minh An\n2) Trần Bảo Châu\n- Lê Gia Huy\n1. nguyễn minh an\n');
  assert.deepEqual(roster, ['Nguyễn Minh An', 'Trần Bảo Châu', 'Lê Gia Huy']);
});

test('computeAnalytics & buildCsvExport: thống kê đúng Ở nhà/Tại lớp, Cá nhân/Nhóm và HS chưa làm bài', () => {
  const roster = ['Nguyễn Minh An', 'Trần Bảo Châu', 'Lê Gia Huy', 'Phạm Ngọc Linh'];
  const rows = [
    {
      appId: 'toanhocvuilop1', appName: 'Vương quốc Toán học', className: '1A1',
      location: 'home', playMode: 'individual', studentName: 'Nguyễn Minh An', members: [],
      activityId: 'g1', activityName: '1. Khu vườn hình học',
      score: 100, maxScore: 100, percent: 100, stars: 5, correctCount: 8, totalCount: 8, wrongAttempts: 0, durationSec: 40,
      clientTimeIso: new Date().toISOString()
    },
    {
      appId: 'toanhocvuilop1', appName: 'Vương quốc Toán học', className: '1A1',
      location: 'class', playMode: 'group', studentName: 'Tổ 1', groupName: 'Tổ 1', members: ['Trần Bảo Châu', 'Lê Gia Huy'],
      activityId: 'g2', activityName: '2. Phép màu hình khối',
      score: 90, maxScore: 100, percent: 90, stars: 4, correctCount: 7, totalCount: 8, wrongAttempts: 1, durationSec: 90,
      clientTimeIso: new Date().toISOString()
    }
  ];
  const stats = CS.computeAnalytics(rows, { appId: 'toanhocvuilop1', location: 'all', playMode: 'all' }, roster, [
    { id: 'g1', name: '1. Khu vườn hình học', maxScore: 100 },
    { id: 'g2', name: '2. Phép màu hình khối', maxScore: 100 }
  ]);
  assert.equal(stats.totalAttempts, 2);
  assert.equal(stats.homeCount, 1);
  assert.equal(stats.classCount, 1);
  assert.equal(stats.indivCount, 1);
  assert.equal(stats.groupCount, 1);
  assert.equal(stats.avgPercent, 95);
  // Nguyễn Minh An, Trần Bảo Châu và Lê Gia Huy đã tham gia -> chỉ còn Phạm Ngọc Linh chưa làm!
  assert.deepEqual(stats.missingStudents, ['Phạm Ngọc Linh']);

  const csv = CS.buildCsvExport(stats.filtered);
  assert.ok(csv.startsWith('\uFEFF'), 'CSV phải có UTF-8 BOM để mở Excel tiếng Việt không lỗi font');
  assert.ok(csv.includes('Nguyễn Minh An'));
  assert.ok(csv.includes('Trần Bảo Châu; Lê Gia Huy'));
});

test('Role Gate: chỉ vai trò Giáo viên mới được mở Trung tâm Giáo viên', () => {
  // Học sinh / chưa xác thực -> luôn bị chặn ở cả 2 chế độ (có và chưa có Firebase)
  assert.equal(CS.canAccessTeacherDashboard({
    hasFirebase: false, firebaseTeacherVerified: false, pinUnlocked: false, requestedTab: 'stats'
  }), false);
  assert.equal(CS.canAccessTeacherDashboard({
    hasFirebase: true, firebaseTeacherVerified: false, pinUnlocked: false, requestedTab: 'stats'
  }), false);
  // Khi đã nối Firebase, chỉ mở khóa PIN vẫn KHÔNG xem được Thống kê hay Lớp học
  assert.equal(CS.canAccessTeacherDashboard({
    hasFirebase: true, firebaseTeacherVerified: false, pinUnlocked: true, requestedTab: 'stats'
  }), false);
  assert.equal(CS.canAccessTeacherDashboard({
    hasFirebase: true, firebaseTeacherVerified: false, pinUnlocked: true, requestedTab: 'classes'
  }), false);
  // Khi đã nối Firebase và đăng nhập đúng tài khoản Giáo viên -> cho phép đầy đủ
  assert.equal(CS.canAccessTeacherDashboard({
    hasFirebase: true, firebaseTeacherVerified: true, pinUnlocked: false, requestedTab: 'stats'
  }), true);
  // Chưa nối Firebase nhưng đã nhập đúng Mã PIN GV -> cho phép mở để cài Firebase
  assert.equal(CS.canAccessTeacherDashboard({
    hasFirebase: false, firebaseTeacherVerified: false, pinUnlocked: true, requestedTab: 'firebase'
  }), true);
});

test('isTeacherUrlIntent & hashTeacherPin: nhận diện link Cổng GV và băm PIN không lưu chữ thường', async () => {
  assert.equal(CS.isTeacherUrlIntent('https://nhaduhanhvutru.vercel.app/?gv=1'), true);
  assert.equal(CS.isTeacherUrlIntent('https://vuongquoctoanhoc1.vercel.app/#teacher'), true);
  assert.equal(CS.isTeacherUrlIntent('https://vuongquoctoanhoc1.vercel.app/#join=abc123'), false);
  assert.equal(CS.isTeacherUrlIntent('https://vuongquoctoanhoc1.vercel.app/'), false);

  const h1 = await CS.hashTeacherPin('2026');
  const h2 = await CS.hashTeacherPin('2026');
  const h3 = await CS.hashTeacherPin('9999');
  assert.equal(h1, h2);
  assert.notEqual(h1, h3);
  assert.ok(!h1.includes('2026'), 'Hash không được chứa PIN gốc dạng chữ thường');
});

