# BookStory Hub (demo)

Trang đặt trước sách riêng cho từng tác giả, kèm báo cáo đặt hàng riêng.

- `/` – danh sách sách đang đặt trước
- `/<slug>` – trang bán sách của tác giả (ví dụ `/le-quoc-vinh`)
- `/<slug>/bao-cao` – báo cáo đặt hàng riêng, cần mã truy cập; có nút tải CSV
- `/<slug>/bao-cao/vao?key=…` – đường link riêng gửi tác giả qua Zalo/email
- `/sach` – mọi chiến dịch + đăng ký nhận thông báo sách sắp mở
- `/podcast` – Book Story Podcast (dữ liệu ở `data/podcasts.js`)
- `/gui-ban-thao` – lộ trình, 3 gói, form gửi bản thảo (lưu thật)
- `/tram-bookstory` – 4 cửa hàng, sự kiện
- `/khu-vuc-tac-gia` – hướng dẫn tác giả vào báo cáo
- `/quan-tri` – tổng hợp cho Alpha Books (biến `ADMIN_KEY`; link `/quan-tri/vao?key=…`)

## Thêm tác giả mới
1. Thêm một mục vào `data/authors.js` (slug, thông tin sách, gói, nơi nhận, `reportKeyEnv`).
2. Đặt ảnh vào `public/img/`.
3. Trên Vercel, thêm biến môi trường tên đúng `reportKeyEnv` (loại Sensitive) chứa mã truy cập báo cáo.

## Lưu đơn
Đơn hàng lưu dạng JSON trong Vercel Blob (store **private**), đường dẫn `orders/<slug>/...`.
Cần biến `BLOB_READ_WRITE_TOKEN` (Vercel tự thêm khi nối Blob store vào project).

## Chạy thử
```
npm install
npm run dev
```
