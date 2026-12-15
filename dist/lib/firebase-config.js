/* ============================================================================
 * lib/firebase-config.js — Cấu hình Firebase mặc định (tùy chọn)
 *
 * Thầy/cô có 2 cách kết nối Firebase cho app này:
 *  - CÁCH 1 (Nhanh nhất, không cần sửa file): Mở app -> bấm nút "📊 Giáo viên & Thống kê"
 *    -> tab "🔥 Cài đặt Firebase" -> dán đoạn firebaseConfig từ Firebase Console -> Lưu.
 *    Khi gửi Link Mời Lớp cho phụ huynh/HS, cấu hình sẽ tự đi kèm trong link!
 *  - CÁCH 2 (Gắn cố định cho link chính luôn ngắn đẹp): Dán giá trị vào object dưới đây
 *    rồi commit & push lên GitHub để Vercel tự cập nhật.
 * ============================================================================ */
window.APP_FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};
