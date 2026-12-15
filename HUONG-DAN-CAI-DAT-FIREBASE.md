# 🔥 Hướng Dẫn Cài Đặt Firebase Firestore Từng Bước (Miễn Phí 100%)

> **Tin vui:** Thầy/cô **CHỈ CẦN TẠO 1 PROJECT FIREBASE DUY NHẤT** để dùng chung cho **CẢ 2 ỨNG DỤNG**:
> 1. **Sự kì diệu của Vương quốc Toán học Lớp 1** (`vuongquoctoanhoc1.vercel.app`)
> 2. **Nhà Du Hành Vũ Trụ – Chinh Phục Không Gian** (`nhaduhanhvutru.vercel.app`)
>
> Khi tạo Lớp và nhập Danh sách học sinh ở một app, app còn lại **tự động dùng chung danh sách lớp đó** và Bảng Thống Kê Giáo Viên có thể xem riêng từng app hoặc xem gộp cả 2 app!

---

## Bước 1: Tạo Project Firebase (Gói Spark miễn phí, không cần thẻ ngân hàng)

1. Mở trình duyệt vào trang: **https://console.firebase.google.com/** và đăng nhập bằng Gmail của thầy/cô.
2. Bấm nút **Create a Firebase project** (hoặc **Add project** / **Thêm dự án**).
3. Đặt tên dự án, ví dụ: `toan-lop-1-thong-ke` → bấm **Continue**.
4. Ở bước **Google Analytics**, **tắt** công tắc (*Disable Google Analytics* — không cần dùng) → bấm **Create project** → đợi khoảng 20 giây rồi bấm **Continue**.

---

## Bước 2: Bật Đăng nhập (Authentication)

Ở thanh menu bên trái của Firebase Console, chọn **Build → Authentication** → bấm **Get started**.

### 2.1. Bật 3 phương thức đăng nhập (tab **Sign-in method**)
1. **Anonymous (Ẩn danh)** — *BẮT BUỘC để học sinh lớp 1 vào chơi không cần tài khoản Gmail*:
   - Bấm **Anonymous** → gạt bật **Enable** → bấm **Save**.
2. **Email/Password** — *dành cho Giáo viên đăng nhập tạo lớp & xem thống kê*:
   - Bấm **Add new provider** → chọn **Email/Password** → gạt bật **Enable** (dòng đầu tiên) → bấm **Save**.
3. **Google** — *tùy chọn, giúp Giáo viên bấm 1 chạm đăng nhập bằng Gmail*:
   - Bấm **Add new provider** → chọn **Google** → gạt bật **Enable** → chọn **Support email** là Gmail của thầy/cô → bấm **Save**.

### 2.2. Thêm tên miền Vercel vào danh sách cho phép
1. Chuyển sang tab **Settings → Authorized domains** (trong mục Authentication).
2. Bấm **Add domain** lần lượt thêm 2 tên miền (chỉ nhập tên miền, KHÔNG nhập `https://`):
   - `vuongquoctoanhoc1.vercel.app`
   - `nhaduhanhvutru.vercel.app`
   *(Nếu có tên miền riêng khác của thầy/cô thì thêm tương tự).*

---

## Bước 3: Tạo Cơ sở dữ liệu Firestore & Dán Quy tắc Bảo mật (`firestore.rules`)

1. Ở menu bên trái, chọn **Build → Firestore Database** → bấm **Create database**.
2. Chọn **Standard edition** (mặc định) → chọn vị trí gần Việt Nam: **`asia-southeast1` (Singapore)** → bấm **Next**.
3. Chọn **Start in production mode** → bấm **Create** → đợi khoảng 30 giây.
4. Khi cơ sở dữ liệu mở ra, bấm sang tab **Rules** (ở thanh trên cùng).
5. **Xóa toàn bộ nội dung mặc định** trong khung Rules, dán toàn bộ nội dung của file [`firestore.rules`](./firestore.rules) (hoặc bấm nút **📋 Copy firestore.rules** ngay trong tab *Cài đặt Firebase* bên trong app).
6. Bấm nút **Publish** (Xuất bản) để áp dụng!

> **Kiểm tra an toàn:** Bộ rules này bảo vệ dữ liệu theo nguyên tắc:
> - Chỉ **Giáo viên đăng nhập Google / Email-Mật khẩu** mới tạo được lớp, sửa danh sách lớp, xem thống kê cả lớp và xóa bài thử nghiệm.
> - **Học sinh** chỉ cần mở link lớp (xác thực ẩn danh ngầm), gửi điểm của mình lên, **không xem được điểm của bạn khác và không thể tự sửa điểm sau khi nộp**.
> - Không yêu cầu tạo thêm Composite Index nào.

---

## Bước 4: Lấy đoạn mã kết nối `firebaseConfig`

1. Ở góc trên bên trái Firebase Console, bấm biểu tượng **⚙️ Bánh răng → Project settings**.
2. Kéo xuống mục **Your apps**, bấm biểu tượng Web **`</>`**.
3. Đặt nickname (ví dụ: `ToanLop1Web`) → **KHÔNG** cần tích Firebase Hosting → bấm **Register app**.
4. Màn hình sẽ hiện đoạn mã có dạng:
   ```js
   const firebaseConfig = {
     apiKey: "AIzaSy...",
     authDomain: "toan-lop-1-thong-ke.firebaseapp.com",
     projectId: "toan-lop-1-thong-ke",
     storageBucket: "toan-lop-1-thong-ke.firebasestorage.app",
     messagingSenderId: "1234567890",
     appId: "1:1234567890:web:abcdef..."
   };
   ```
5. Bấm **Copy** toàn bộ đoạn `const firebaseConfig = { ... };` này!

---

## Bước 5: Gắn `firebaseConfig` vào 2 Ứng dụng (Chọn 1 trong 2 cách)

### Cách A — Dán trực tiếp trong trình duyệt (Nhanh nhất — 30 giây, không cần chạm code!)
1. Mở **Cổng Giáo viên** bằng 1 trong các cách sau *(học sinh sẽ KHÔNG nhìn thấy nút hay Trung tâm Giáo viên)*:
   - Mở thẳng Link Cổng Giáo viên: `https://nhaduhanhvutru.vercel.app/?gv=1` hoặc `https://vuongquoctoanhoc1.vercel.app/?gv=1`.
   - Hoặc bấm nút nhỏ **`🔐 GV`** ở góc dưới bên phải màn hình, nhấn phím tắt **`Ctrl + Shift + G`**, hoặc bấm **5 lần liên tiếp vào Logo** ở góc trên bên trái.
2. Lần đầu chưa kết nối Firebase, nhập **Mã PIN Giáo viên mặc định: `2026`** → mở **TRUNG TÂM GIÁO VIÊN** → vào tab **`🔥 Cài đặt Firebase & Bảo mật GV`** (thầy/cô có thể đổi Mã PIN mới ngay tại đây).
3. Dán đoạn `firebaseConfig` vừa copy vào ô cấu hình → bấm **`💾 Lưu & Kết nối Firebase`** → bấm **`🧪 Kiểm tra kết nối`** (thấy báo xanh là thành công).
4. Bấm **`🔐 Đăng nhập GV Firebase ngay`** (bằng Google hoặc Email/Mật khẩu) → từ lúc này trở đi **chỉ tài khoản Giáo viên đăng nhập mới mở được Trung tâm Giáo viên**.
5. Chuyển sang tab **`🏫 Lớp học & Link Zalo`** → tạo lớp (VD: `Lớp 1A1`), dán danh sách học sinh (1 em một dòng) → bấm **Copy Link Mời Lớp** gửi vào nhóm Zalo phụ huynh!
   - *Đặc biệt:* Link mời lớp đã **tự động đính kèm mã kết nối Firebase của thầy/cô** và bật chế độ **Học sinh thuần khiết (ẩn hoàn toàn cả nút 🔐 GV)**, nên phụ huynh/học sinh chỉ cần bấm link là vào thẳng lớp chọn tên chơi ngay!
   - Khi cô muốn giao máy của cô cho học sinh chơi trên lớp, bấm nút **`🔒 Về chế độ HS`** trên thanh tiêu đề Trung tâm Giáo viên để đăng xuất và ẩn ngay mọi nút Giáo viên.

### Cách B — Gắn cố định vào hệ thống (Link web chính ngắn gọn, mở trực tiếp cũng tự kết nối!)
- **Với `nhaduhanhvutru` (Nhà Du Hành Vũ Trụ):** Mở file [`lib/firebase-config.js`](./lib/firebase-config.js), điền 6 giá trị `apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId` rồi push lên GitHub.
- **Với `toanhocvuilop1` (Vương quốc Toán học Lớp 1):** Vào **Vercel Dashboard → Project `toanhocvuilop1` → Settings → Environment Variables**, thêm 6 biến:
  - `VITE_FIREBASE_API_KEY`
  - `VITE_FIREBASE_AUTH_DOMAIN`
  - `VITE_FIREBASE_PROJECT_ID`
  - `VITE_FIREBASE_STORAGE_BUCKET`
  - `VITE_FIREBASE_MESSAGING_SENDER_ID`
  - `VITE_FIREBASE_APP_ID`
  Sau đó bấm **Redeploy** (hoặc điền thẳng vào `src/firebase-config.js` rồi push lên GitHub).

---

## Bước 6: Quy trình dạy học thực tế cho Cô giáo & Học sinh Lớp 1

1. **Ở lớp (dạy học cá nhân hoặc hoạt động nhóm):**
   - Giáo viên mở **Link Thực hành Tại lớp** hoặc **Link Hoạt động Nhóm** (hoặc mở trên máy chiếu/máy tính bảng của nhóm).
   - Chọn **🏫 Tại lớp** → chọn **👤 Cá nhân** hoặc **👥 Nhóm** (chạm chọn Tổ 1/2/3/4 và tích tên thành viên nhóm, hoặc tự gõ tên).
   - Hoàn thành trò chơi → màn hình hiện **Bảng điểm thang 100 + danh hiệu + Phiếu thành tích** và tự gửi realtime về thống kê của cô!
2. **Ở nhà (học sinh tự ôn luyện online cùng phụ huynh):**
   - Cô giáo copy **`🏠 Link Bài tập Ở nhà (Cá nhân)`** gửi vào nhóm Zalo lớp.
   - Phụ huynh bấm link → danh sách lớp hiện sẵn các nút tên chữ to → bé chạm đúng tên mình (hoặc gõ tên nếu chưa có trong danh sách) rồi làm bài!
   - Làm xong mỗi thử thách/game → điểm số và trạng thái **✅ Đã gửi điểm về cô giáo** hiện ngay trên màn hình.
3. **Xem thống kê & xuất Excel báo cáo:**
   - Giáo viên bấm **`📊 Giáo viên & Thống kê`** → lọc theo **Lớp**, **App**, **🏠 Ở nhà / 🏫 Tại lớp**, **👤 Cá nhân / 👥 Nhóm**, **Trò chơi**, xem ngay **Học sinh nào chưa làm bài**, **Game nào lớp hay nhầm nhất**, và bấm **`📥 Xuất Excel (.csv)`** để lưu hồ sơ!
