import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');

const ACTIVE_STUDENT_FILES = [
  'main.js',
  'games/game1-shapes.js',
  'games/game2-cube.js',
  'games/game3-robot.js',
  'games/game4-measure.js',
  'games/game5-clock.js',
  'games/game7-cube3d.js',
  'games/game8-tangram.js'
];

function stripComments(src) {
  return src
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/(^|\s)\/\/.*$/gm, '$1');
}

const FORBIDDEN_PATTERNS = [
  { label: 'cạnh', re: /(^|[^\p{L}])cạnh($|[^\p{L}])/iu },
  { label: 'góc', re: /(^|[^\p{L}])góc($|[^\p{L}])/iu },
  { label: 'tam giác đều', re: /tam\s+giác\s+đều/iu },
  { label: 'tam giác cân', re: /tam\s+giác\s+cân/iu },
  { label: 'tam giác nhọn', re: /tam\s+giác\s+nhọn/iu },
  { label: 'tam giác vuông', re: /tam\s+giác\s+vuông/iu },
  { label: 'tam giác tù', re: /tam\s+giác\s+tù/iu },
  { label: 'đoạn thẳng', re: /đoạn\s+thẳng/iu },
  { label: 'đường bao cong', re: /đường\s+bao\s+cong/iu },
  { label: 'kiểm chứng', re: /kiểm\s+chứng/iu }
];

test('Ngôn ngữ chuẩn Toán Lớp 1: không còn chữ cạnh, góc hay phân loại tam giác vượt cấp trong mã nguồn học sinh', () => {
  for (const rel of ACTIVE_STUDENT_FILES) {
    const raw = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    const content = stripComments(raw);
    for (const { label, re } of FORBIDDEN_PATTERNS) {
      const m = content.match(re);
      assert.equal(m, null, `Phát hiện thuật ngữ vượt chuẩn Lớp 1 ("${label}") trong ${rel}`);
    }
  }
});

test('Game 1 Khu vườn hình học: đáp án giải thích hình tam giác, vuông, chữ nhật, tròn dùng đúng cách diễn đạt đoạn khép kín', () => {
  const g1 = fs.readFileSync(path.join(ROOT, 'games/game1-shapes.js'), 'utf8');
  assert.ok(g1.includes('Vì nó có 3 đoạn khép kín tạo thành hình tam giác'));
  assert.ok(g1.includes('Vì nó có 4 đoạn khép kín'));
  assert.ok(g1.includes('Vì nó có 4 đoạn bằng nhau khép kín tạo thành hình vuông'));
  assert.ok(g1.includes('Vì nó có 2 đoạn dài bằng nhau và 2 đoạn ngắn bằng nhau khép kín tạo thành hình chữ nhật'));
  assert.ok(g1.includes('Vì nó chỉ có 3 đoạn khép kín'));
  assert.ok(g1.includes('Vì nó tròn xoe, không có đoạn nào'));
});

test('Game 2 Phép màu hình khối: câu hỏi xoay khối 3D nêu rõ màu sắc mặt cần xoay và khóa xoay tối đa 1 mặt', () => {
  const g2 = fs.readFileSync(path.join(ROOT, 'games/game2-cube.js'), 'utf8');
  assert.ok(!g2.includes('Xoay mặt trái sang phải'), 'Không được dùng cách hỏi mơ hồ "Xoay mặt trái sang phải"');
  assert.ok(g2.includes('Khi kéo xoay mặt màu đỏ sang bên trái, mặt mới hiện ra trước mắt em có màu gì?'));
  assert.ok(g2.includes('Khi kéo xoay mặt màu xanh lá sang bên phải, mặt mới hiện ra trước mắt em có màu gì?'));
  assert.ok(g2.includes('controls.minAzimuthAngle = -Math.PI / 2'));
  assert.ok(g2.includes('controls.maxAzimuthAngle = Math.PI / 2'));
  assert.ok(g2.includes('lockOneFaceHorizontal: true'));
});

test('Nút Tiếp tục / Hoàn thành ở tất cả 7 trò chơi không bao giờ bị khóa mờ ở vòng cuối', () => {
  const gameFiles = [
    'games/game1-shapes.js',
    'games/game2-cube.js',
    'games/game3-robot.js',
    'games/game4-measure.js',
    'games/game5-clock.js',
    'games/game7-cube3d.js',
    'games/game8-tangram.js'
  ];
  for (const rel of gameFiles) {
    const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    assert.ok(!/canNext:\s*false\b/.test(src), `${rel} không được khóa nút Tiếp tục (canNext: false)`);
    assert.ok(!/canNext:\s*g\d+\.(round|stage)\s*</.test(src), `${rel} không được vô hiệu hóa nút Tiếp tục ở vòng cuối`);
  }
});

test('Chọn nhóm trong classroom-sync.js dùng Nhóm 1, 2, 3, 4 và bỏ chữ Tổ', () => {
  const cs = fs.readFileSync(path.join(ROOT, 'public/lib/classroom-sync.js'), 'utf8');
  assert.ok(cs.includes('["Nhóm 1", "Nhóm 2", "Nhóm 3", "Nhóm 4"]'));
  assert.ok(cs.includes('Chọn Nhóm của các em'));
  assert.ok(!cs.includes('Chọn Nhóm / Tổ'));
  assert.ok(!cs.includes('Danh sách Nhóm / Tổ'));
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  assert.ok(!/kiểm\s+chứng/iu.test(html), 'index.html không được còn chữ "kiểm chứng"');
});
