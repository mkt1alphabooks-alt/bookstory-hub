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

## Trợ lý tư vấn khách (Fanpage)
Khách nhắn tin hoặc bình luận trên Fanpage, Claude soạn câu trả lời từ `data/tro-ly/faq.json` (99 câu) và `SU_THAT` trong `lib/tro-ly/nhacViec.js`. Trang duyệt: `/quan-tri/tro-ly`.

Biến `TRO_LY_CHE_DO`: để trống là tắt; `nhap` là soạn sẵn, chờ người bấm Gửi; `tu_dong` là tự gửi câu chắc chắn, câu khó vẫn chờ người.

Cách bật:
1. Tạo ứng dụng tại developers.facebook.com, nối Fanpage. Cần quyền `pages_messaging`, `pages_manage_metadata`, `pages_read_engagement`, `pages_read_user_content`, `pages_manage_engagement` ở mức Advanced Access (Meta duyệt ứng dụng) thì mới nhận được tin của khách ngoài nhóm quản trị ứng dụng.
2. Đặt biến môi trường: `ANTHROPIC_API_KEY`, `META_APP_ID`, `META_APP_SECRET`, `META_PAGE_ID`, `META_PAGE_TOKEN`, `META_VERIFY_TOKEN` (tự đặt), `TRO_LY_CHE_DO=nhap`. Tùy chọn: `TRO_LY_MODEL`, `META_GRAPH_VERSION`.
3. Webhook: `https://<tên miền>/api/meta/webhook`, chọn các trường `messages`, `message_echoes`, `feed`, rồi đăng ký Fanpage vào ứng dụng.
4. Nhắn thử bằng tài khoản có vai trò trong ứng dụng, xem câu soạn ở `/quan-tri/tro-ly`. Chỉ chuyển sang `tu_dong` khi đã được duyệt.

Kiểm thử: `npm run build && node tests/tro-ly.mjs`. Dựng lại trang dùng thử: `node scripts/tao-trang-thu.mjs <file.html>`.
