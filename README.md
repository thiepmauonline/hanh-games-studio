# Hanh Games Studio

Website tĩnh Anh – Việt của Hạnh với bản chơi thử Pearl Drift. Không cần npm hoặc bước biên dịch. Mở qua HTTP để Unity tải được WebAssembly.

## Chạy thử

Trong thư mục dự án chạy `python3 -m http.server 8000 --bind 127.0.0.1` rồi mở http://127.0.0.1:8000/?lang=vi.

## Đưa lên GitHub Pages

1. Tạo repository trống public tên `hanh-games-studio`. Kiểm tra email công khai, quyền phân phối game, nội dung chính sách và thông tin studio trước khi đăng.
2. Trong thư mục này chạy các lệnh sau sau khi thay YOUR_USERNAME bằng tên GitHub của bạn.

```bash
git add .
git commit -m "Launch Hanh Games Studio website"
git remote add origin https://github.com/YOUR_USERNAME/hanh-games-studio.git
git push -u origin main
```

3. Mở Settings → Pages → Deploy from a branch → main → / (root) → Save. Giữ tệp .nojekyll. Các lần cập nhật sau chỉ cần commit và push lên main.
4. Kiểm tra đường dẫn GitHub cung cấp trong cửa sổ riêng tư. Ví dụ https://YOUR_USERNAME.github.io/hanh-games-studio/ . Mở game, thử bắn bóng và kiểm tra liên hệ.

## Các đường dẫn

- index.html và index.html?lang=vi — trang chủ. Dùng #studio và #contact cho giới thiệu và hỗ trợ.
- play.html — bản thử Unity bằng tiếng Anh. Trang này tải game riêng, không sử dụng đăng nhập Facebook.
- privacy.html — quyền riêng tư của bản web
- terms.html — điều khoản
- delete-data.html — hướng dẫn xóa dữ liệu

Trước khi dùng các URL trong hồ sơ Meta, hãy đảm bảo thông tin khớp thực tế và bổ sung nội dung liên quan đến phiên bản Facebook nếu có xử lý dữ liệu khác. Website không thay thế xác minh doanh nghiệp.

## Cập nhật

Nội dung tiếng Anh nằm trong HTML. Bản dịch dùng data-vi và data-alt. Tìm email trên tất cả trang nếu đổi địa chỉ. Logo và ảnh ở assets, phông chữ kèm giấy phép OFL. CSS dùng chung tại css/style.css.

Khi game thay đổi, xuất bản WebGL tương thích với máy chủ tĩnh, không phụ thuộc SDK Facebook. Thay đồng bộ bốn tệp trong game/Build, giữ tên PearlDrift.loader.js, PearlDrift.framework.js, PearlDrift.data, PearlDrift.wasm hoặc cập nhật js/play.js cho khớp. Dùng tệp không nén như bản hiện tại nếu máy chủ không đặt Content-Encoding. Kiểm tra lại game trước khi đẩy lên GitHub.
