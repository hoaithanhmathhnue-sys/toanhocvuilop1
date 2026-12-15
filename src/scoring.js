/* ============================================================================
 * src/scoring.js — Hệ thống tính điểm thang 100 & Tổng kết hành trình 7 thử thách
 *  Sự kì diệu của Vương quốc Toán học — Lớp 1 (Thần Rùa Kim Quy)
 * ============================================================================ */

export function calculateChallengeScore({
  correctCount = 0,
  wrongAttempts = 0,
  baseStars = 3,
  durationSec = 0
} = {}) {
  const safeBaseStars = Math.max(1, Math.min(5, Math.round(Number(baseStars) || 3)));
  const safeCorrect = Math.max(safeBaseStars, Math.round(Number(correctCount) || 0));
  const safeWrong = Math.max(0, Math.round(Number(wrongAttempts) || 0));
  const totalActions = Math.max(1, safeCorrect + safeWrong);
  const accuracy = Math.round((safeCorrect / totalActions) * 100);

  // Thang 100 điểm công bằng nhưng khích lệ học sinh lớp 1 (sàn hoàn thành = 65đ)
  let score = 100;
  if (safeWrong > 0) {
    const penalty = safeWrong * 4;
    const blended = Math.round(0.55 * (100 - penalty) + 0.45 * Math.max(65, accuracy));
    score = Math.max(65, Math.min(98, blended));
  }

  let stars = 3;
  if (score >= 95) stars = 5;
  else if (score >= 82) stars = 4;
  else stars = 3;

  let rankLabel = '💫 Dũng sĩ Kim Quy Chăm Chỉ';
  let advice = 'Con đã rất kiên trì vượt qua thử thách! Con hãy chơi lại thêm một lần để nâng điểm lên 100/100 nhé!';
  if (score >= 95) {
    rankLabel = '🏆 Dũng sĩ Kim Quy Xuất Sắc Tuyệt Đối';
    advice = 'Tuyệt vời quá! Con nắm cực kỳ chắc kiến thức và thao tác thật chính xác ngay từ đầu!';
  } else if (score >= 82) {
    rankLabel = '🌟 Dũng sĩ Vương Quốc Tài Ba';
    advice = 'Con làm rất tốt! Chỉ cần quan sát kỹ thêm một chút ở vài chi tiết nhỏ là con sẽ đạt tròn 100 điểm!';
  }

  return {
    score,
    maxScore: 100,
    percent: score,
    stars,
    accuracy,
    correctCount: safeCorrect,
    totalCount: safeCorrect,
    wrongAttempts: safeWrong,
    durationSec: Math.max(0, Math.round(Number(durationSec) || 0)),
    rankLabel,
    advice
  };
}

export function summarizeJourney(bestScoresMap = {}, totalChallenges = 7) {
  let totalScore = 0;
  let completedCount = 0;
  const maxTotal = totalChallenges * 100;
  for (let i = 1; i <= totalChallenges; i++) {
    const val = Math.max(0, Math.min(100, Math.round(Number(bestScoresMap[i] || bestScoresMap[`g${i}`] || 0))));
    if (val > 0) {
      totalScore += val;
      completedCount++;
    }
  }
  const percent = maxTotal > 0 ? Math.round((totalScore / maxTotal) * 100) : 0;
  return {
    totalScore,
    maxTotal,
    completedCount,
    totalChallenges,
    percent
  };
}
