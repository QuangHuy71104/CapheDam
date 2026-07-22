# Tư liệu trang Hoạt động

Chép file vào đúng thư mục trước khi yêu cầu upload lên Supabase:

- `images/`: hình ảnh hoạt động (`.jpg`, `.webp`, `.png`)
- `videos/`: video hoạt động (`.mp4`, ưu tiên H.264)
- `posters/`: ảnh đại diện cho video (`.jpg`, `.webp`)

## Quy tắc đặt tên

Dùng chữ thường không dấu, nối từ bằng dấu gạch ngang và thêm ngày nếu cần.

Ví dụ:

- `da-banh-chi-nhanh-1-2026-07-20.webp`
- `da-banh-chi-nhanh-1-2026-07-20.mp4`
- `da-banh-chi-nhanh-1-2026-07-20-poster.webp`

Không đưa secret key, tài liệu nội bộ hoặc file chứa thông tin khách hàng vào các thư mục này.

Các file tư liệu được Git bỏ qua để repository không tăng dung lượng. Sau khi chép file, hãy cung cấp mô tả ngắn cho từng ảnh/video để nhập vào bảng `activity_media`.
