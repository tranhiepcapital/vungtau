# Bản đồ 3D Vũng Tàu — Mô phỏng không gian đô thị & lái xe trên trình duyệt

## Cách mở nhanh (không cần cài thêm thư viện nếu đã có thư mục `dist/`)
1. **Cách 1 (khuyên dùng trên Mac):** Nhấp đúp tệp `chay-ung-dung.command` — máy chủ cục bộ sẽ tự khởi chạy và mở trình duyệt tại `http://localhost:4173`.
2. **Cách 2 (chạy bằng lệnh dòng lệnh trong thư mục dự án):**
   ```bash
   python3 -m http.server 4173 --directory dist
   ```
   Sau đó mở trình duyệt tới địa chỉ `http://localhost:4173`.
3. **Cách 3 (chế độ phát triển để chỉnh sửa mã nguồn):**
   ```bash
   npm install
   npm run dev
   ```

## Tính năng chính
- **Góc nhìn toàn cảnh trên cao:** Quan sát toàn bộ bán đảo Vũng Tàu cùng các địa danh nổi bật (Tượng Chúa Kitô, Hải đăng, Bãi Trước, Tháp Tam Thắng, Bãi Sau, Hòn Bà, Bạch Dinh, Khu 5 tầng...).
- **Chế độ lái xe máy 3D:** Bấm bất kỳ con đường nào hoặc nút **Đi xe** để chuyển sang góc nhìn thứ nhất (tay lái + đồng hồ điện tử) hoặc góc nhìn thứ ba (theo sau xe).
- **Bản đồ 2D toàn bán đảo (`M`):** Thu phóng, chọn tuyến đường và đặt xe tại bất kỳ vị trí nào.
- **Tìm phố và địa điểm (`F`):** Hỗ trợ gõ tiếng Việt có dấu hoặc không dấu (đã chuẩn hóa `Đ/đ` sang `d`), chia sẻ liên kết giữ nguyên tọa độ và giờ trong ngày.
- **Mô phỏng ánh sáng 24 giờ:** Kéo thanh trượt **Giờ** để chuyển đổi mượt giữa bình minh, ban ngày, hoàng hôn và ban đêm có đèn đường, đèn pha.
- **Tương thích 3 thiết bị:** Máy tính (chuột + bàn phím), máy tính bảng (iPad) và điện thoại (iPhone) với cụm nút cảm ứng Ga/Phanh/Rẽ trái/Rẽ phải tự động bật trên màn hình chạm.
