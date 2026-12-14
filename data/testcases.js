// Bộ ca kiểm thử BookStory Hub. Sửa, thêm ca ở đây; trang /kiem-thu tự cập nhật.
export const groups = {
  A: 'A. Trang công khai (ai cũng xem được)',
  B: 'B. Đặt trước sách (đóng vai độc giả)',
  C: 'C. Doanh nghiệp & tác giả gửi yêu cầu',
  D: 'D. Báo cáo riêng của tác giả',
  E: 'E. Trang quản trị Alpha Books',
  F: 'F. Báo lỗi / Đề xuất và khu kiểm thử',
};

export const testcases = [
  { id: 'TC-01', g: 'A', title: 'Trang chủ', role: 'Khách', url: '/', steps: ['Mở trang chủ trên máy tính.', 'Cuộn từ trên xuống cuối trang.', 'Rê chuột qua các thẻ, bấm thử các nút chính.'], expect: 'Mọi phần hiện đủ, không rơi chữ, không ô trống lớn; ảnh rõ, logo đúng; nút bấm dẫn đúng trang.' },
  { id: 'TC-02', g: 'A', title: 'Menu và chân trang', role: 'Khách', url: '/', steps: ['Bấm lần lượt từng mục trên menu.', 'Bấm từng link ở chân trang.'], expect: 'Mỗi link mở đúng trang, không có link hỏng.' },
  { id: 'TC-03', g: 'A', title: 'Trang Sách đặt trước', role: 'Khách', url: '/sach', steps: ['Mở trang Sách đặt trước.', 'So sánh 4 thẻ sách.'], expect: 'Các thẻ cao bằng nhau, nút thẳng hàng; bìa, tên sách, tên tác giả đúng.' },
  { id: 'TC-04', g: 'A', title: 'Trang sách của tác giả Lê Quốc Vinh', role: 'Khách', url: '/le-quoc-vinh', steps: ['Mở trang sách anh Vinh.', 'Bấm từng mục trên thanh điều hướng nhỏ (Về cuốn sách, Tác giả, Podcast…).', 'Bấm 2–3 bài trong phần Báo chí.'], expect: 'Thanh điều hướng cuộn đúng mục; thông tin tác giả, trích dẫn, mốc thời gian đúng; bài báo mở tab mới, đúng bài.' },
  { id: 'TC-05', g: 'A', title: 'Trang Podcast', role: 'Khách', url: '/podcast', steps: ['Mở trang Podcast.', 'Kiểm tra tên, chức danh khách mời và tên sách của 4 tập.'], expect: 'Tên, chức danh, tên sách đúng; ảnh khách mời rõ mặt, không bị che.' },
  { id: 'TC-06', g: 'A', title: 'Trang Trạm BookStory', role: 'Khách', url: '/tram-bookstory', steps: ['Mở trang Trạm BookStory.', 'Xem 4 hoạt động, 4 cửa hàng, sự kiện sắp tới.'], expect: 'Không có thông tin sai; địa chỉ chưa có thì ghi "đang cập nhật".' },
  { id: 'TC-07', g: 'A', title: 'Trang Doanh nghiệp', role: 'Khách', url: '/doanh-nghiep', steps: ['Mở trang Doanh nghiệp.', 'Xem 3 giải pháp và phần minh hoạ.'], expect: 'Minh hoạ không che người trong ảnh; nội dung talk ghi 45–60 phút.' },
  { id: 'TC-08', g: 'A', title: 'Trang Gửi bản thảo – chọn gói', role: 'Khách', url: '/gui-ban-thao', steps: ['Mở trang Gửi bản thảo.', 'Bấm lần lượt 3 gói dịch vụ.', 'Bấm "Chọn gói … và gửi bản thảo".'], expect: 'Bấm gói nào hiện quyền lợi gói đó; nút chọn gói cuộn xuống form và điền sẵn gói.' },
  { id: 'TC-09', g: 'A', title: 'Xem toàn bộ trang trên điện thoại', role: 'Khách', url: '/', steps: ['Mở trang chủ trên điện thoại.', 'Mở thêm trang sách anh Vinh, Podcast, Doanh nghiệp.'], expect: 'Không phải kéo ngang; chữ không bị cắt, không rơi chữ; nút đủ to để bấm.' },

  { id: 'TC-10', g: 'B', title: 'Gửi đơn đặt trước còn trống', role: 'Độc giả', url: '/le-quoc-vinh#dat-truoc', steps: ['Ở phần Đặt trước, để trống họ tên và số điện thoại.', 'Bấm gửi đơn.'], expect: 'Không gửi được; báo rõ ô nào còn thiếu.' },
  { id: 'TC-11', g: 'B', title: 'Gửi đơn đặt trước đầy đủ', role: 'Độc giả', url: '/le-quoc-vinh#dat-truoc', steps: ['Chọn Gói Tri kỷ.', 'Điền họ tên, số điện thoại, email, số lượng 2, chọn nhận sách.', 'Bấm gửi đơn và ghi lại mã đơn.'], expect: 'Hiện mã đơn (BS-…); đơn xuất hiện trong báo cáo của tác giả (ca TC-19).' },
  { id: 'TC-12', g: 'B', title: 'Đặt trước trên điện thoại', role: 'Độc giả', url: '/le-quoc-vinh#dat-truoc', steps: ['Làm lại ca TC-11 trên điện thoại.'], expect: 'Form dễ điền, 3 thẻ gói xếp dọc, gửi được.' },
  { id: 'TC-13', g: 'B', title: 'Đăng ký nhận thông báo talk và ra mắt sách', role: 'Độc giả', url: '/tram-bookstory#su-kien', steps: ['Ở thẻ Sự kiện sắp tới, nhập email/số điện thoại.', 'Bấm "Báo tôi khi có lịch".'], expect: 'Hiện lời cảm ơn; đăng ký có trong báo cáo tác giả (phần đăng ký talk).' },

  { id: 'TC-14', g: 'C', title: 'Gửi yêu cầu báo giá doanh nghiệp', role: 'Doanh nghiệp', url: '/doanh-nghiep#bao-gia', steps: ['Chọn Quà tặng và Talk.', 'Điền tên doanh nghiệp, người liên hệ, số lượng.', 'Bấm gửi.'], expect: 'Hiện lời xác nhận; yêu cầu có trong trang Quản trị và báo cáo tác giả.' },
  { id: 'TC-15', g: 'C', title: 'Gửi bản thảo', role: 'Tác giả', url: '/gui-ban-thao#form', steps: ['Điền thông tin, chọn thể loại và gói.', 'Bấm gửi, ghi lại mã bản thảo.'], expect: 'Hiện mã BT-…; bản thảo có trong trang Quản trị.' },
  { id: 'TC-16', g: 'C', title: 'Nhận thông báo sách sắp mở đặt trước', role: 'Độc giả', url: '/sach', steps: ['Ở một cuốn sách chưa mở, nhập liên hệ, bấm nhận thông báo.'], expect: 'Hiện lời cảm ơn; đăng ký có trong trang Quản trị.' },

  { id: 'TC-17', g: 'D', title: 'Xem báo cáo demo', role: 'Tác giả', url: '/le-quoc-vinh/bao-cao?demo=1', steps: ['Mở link báo cáo demo.'], expect: 'Hiện báo cáo với dữ liệu mẫu, có dòng ghi rõ đây là dữ liệu mẫu.' },
  { id: 'TC-18', g: 'D', title: 'Vào báo cáo bằng link riêng', role: 'Tác giả', url: '/le-quoc-vinh/bao-cao', steps: ['Mở link riêng của tác giả do Alpha Books gửi.'], expect: 'Vào thẳng báo cáo thật, không cần nhập mã.' },
  { id: 'TC-19', g: 'D', title: 'Thấy đơn vừa đặt trong báo cáo', role: 'Tác giả', url: '/le-quoc-vinh/bao-cao', steps: ['Sau ca TC-11, mở báo cáo tác giả.', 'Tìm mã đơn vừa đặt.'], expect: 'Đơn có đúng gói, số lượng, cách nhận; tổng số bản và % tiến độ tăng tương ứng.' },
  { id: 'TC-20', g: 'D', title: 'Tải danh sách đơn ra Excel', role: 'Tác giả', url: '/le-quoc-vinh/bao-cao', steps: ['Bấm tải CSV.', 'Mở file bằng Excel.'], expect: 'Tiếng Việt hiển thị đúng dấu, đủ cột.' },
  { id: 'TC-21', g: 'D', title: 'Nhập sai mã báo cáo', role: 'Khách', url: '/le-quoc-vinh/bao-cao', steps: ['Mở trang báo cáo ở trình duyệt ẩn danh.', 'Nhập một mã sai.'], expect: 'Báo mã không đúng, không lộ dữ liệu.' },

  { id: 'TC-22', g: 'E', title: 'Đăng nhập quản trị', role: 'Quản trị', url: '/quan-tri', steps: ['Mở link quản trị riêng.'], expect: 'Vào được trang quản trị.' },
  { id: 'TC-23', g: 'E', title: 'Xem tổng hợp các chiến dịch', role: 'Quản trị', url: '/quan-tri', steps: ['Xem bảng chiến dịch, số bản đặt, tiến độ.'], expect: 'Số liệu khớp với báo cáo từng tác giả.' },
  { id: 'TC-24', g: 'E', title: 'Xem bản thảo và yêu cầu doanh nghiệp', role: 'Quản trị', url: '/quan-tri', steps: ['Kéo xuống phần Bản thảo và Doanh nghiệp.'], expect: 'Thấy bản thảo (TC-15) và yêu cầu báo giá (TC-14) vừa gửi.' },

  { id: 'TC-25', g: 'F', title: 'Báo lỗi có ảnh tự chụp', role: 'Người thử', url: '/', steps: ['Bấm nút "Báo lỗi / Đề xuất" ở góc phải dưới.', 'Chọn Lỗi, điền mô tả, giữ ảnh tự chụp.', 'Bấm gửi, ghi lại mã L-….'], expect: 'Nhận mã L-…; ảnh chụp đúng màn hình đang xem; mục có trong thẻ Lỗi & đề xuất.' },
  { id: 'TC-26', g: 'F', title: 'Gửi đề xuất kèm ảnh tải lên', role: 'Người thử', url: '/', steps: ['Mở form, chọn Đề xuất.', 'Điền Kết quả mong đợi, Hiện tại, Lý do.', 'Tải lên 1 ảnh từ máy, bấm gửi.'], expect: 'Nhận mã L-…; ảnh tải lên hiện trong khu kiểm thử.' },
  { id: 'TC-27', g: 'F', title: 'Cập nhật trạng thái và phản hồi', role: 'Quản trị', url: '/kiem-thu', steps: ['Mở thẻ Lỗi & đề xuất.', 'Đổi trạng thái một mục, viết phản hồi, bấm Lưu.'], expect: 'Trạng thái và phản hồi được lưu; thẻ Tổng hợp đếm lại đúng.' },
];
