// Các phần nội dung trong LMS và vai trò được xem.
export const MODULES = [
  { id: 'don-hang', icon: 'chart', title: 'Tổng quan & đơn đặt trước', desc: 'Số bản đã đặt của mọi chiến dịch, theo gói và theo tác giả.', href: '/quan-tri', roles: ['quan-tri', 'kinh-doanh'] },
  { id: 'doanh-nghiep', icon: 'handshake', title: 'Yêu cầu doanh nghiệp', desc: 'Quà tặng, talk riêng, tài trợ: ai hỏi, số lượng, thời điểm.', href: '/quan-tri', roles: ['quan-tri', 'kinh-doanh'] },
  { id: 'ban-thao', icon: 'pen', title: 'Bản thảo gửi về', desc: 'Ý tưởng và bản thảo tác giả gửi, chờ biên tập viên đọc.', href: '/quan-tri', roles: ['quan-tri', 'kinh-doanh'] },
  { id: 'bao-cao-all', icon: 'list', title: 'Báo cáo từng tác giả', desc: 'Mở báo cáo đặt hàng riêng của bất kỳ tác giả nào.', href: null, roles: ['quan-tri', 'kinh-doanh'] },
  { id: 'ho-so', icon: 'pen', title: 'Hồ sơ tác giả', desc: 'Tự sửa ảnh, tiểu sử, câu trích dẫn, video, kênh cá nhân. Duyệt và trả lời thư độc giả.', href: '/lms/ho-so', roles: ['tac-gia', 'quan-tri', 'kinh-doanh'] },
  { id: 'bai-viet', icon: 'list', title: 'Đăng bài', desc: 'Viết bài, chia sẻ hậu trường viết sách, trích đoạn hoặc video. Hiện trên hồ sơ công khai.', href: '/lms/bai-viet', roles: ['tac-gia', 'quan-tri', 'kinh-doanh'] },
  { id: 'dat-truoc-tg', icon: 'printer', title: 'Mở đặt trước & tái bản', desc: 'Tự mở đợt đặt trước sách mới hoặc tái bản, mốc tối thiểu 50–100 cuốn. Theo dõi đơn.', href: '/lms/dat-truoc', roles: ['tac-gia', 'quan-tri', 'kinh-doanh'] },
  { id: 'cong-dong', icon: 'users', title: 'Ghé tường tác giả khác', desc: 'Bài mới nhất của các tác giả trên BookStory Hub. Ghé thăm, thả cảm xúc, kết nối.', href: '/lms/cong-dong', roles: ['tac-gia', 'quan-tri', 'kinh-doanh'] },
  { id: 'ho-so-cong-khai', icon: 'users', title: 'Hồ sơ công khai của tôi', desc: 'Trang độc giả nhìn thấy: tiểu sử, sách, bài viết, đặt trước, hộp thư.', href: 'pub:', roles: ['tac-gia'] },
  { id: 'mat-khau', icon: 'lock', title: 'Đổi mật khẩu', desc: 'Đổi mật khẩu đăng nhập của bạn.', href: '/lms/mat-khau', roles: ['tac-gia'] },
  { id: 'tk-tac-gia', icon: 'shield', title: 'Cấp tài khoản tác giả', desc: 'Gắn email cho tác giả, tạo mật khẩu khởi tạo, khoá hoặc cấp lại. Có sẵn thư mời.', href: '/lms/tac-gia', roles: ['quan-tri', 'kinh-doanh'] },
  { id: 'trang-sach', icon: 'bookopen', title: 'Trang bán sách của tôi', desc: 'Trang đặt trước công khai của cuốn sách, để chia sẻ cho độc giả.', href: 'own:', roles: ['tac-gia'] },
  { id: 'bao-cao-own', icon: 'chart', title: 'Báo cáo đặt hàng của tôi', desc: 'Số bản đã đặt, theo gói, nơi nhận, người đặt và tiến độ làm sách.', href: 'own:/bao-cao', roles: ['tac-gia'] },
  { id: 'ca-kiem-thu', icon: 'check', title: 'Ca kiểm thử', desc: 'Làm lần lượt 27 ca, ghi Đạt / Không đạt, thiết bị và mã lỗi.', href: '/kiem-thu?the=ca', roles: ['quan-tri', 'kiem-thu', 'ky-thuat'] },
  { id: 'loi', icon: 'bug', title: 'Lỗi & đề xuất', desc: 'Danh sách lỗi và đề xuất đã gửi, kèm ảnh chụp màn hình.', href: '/kiem-thu?the=loi', roles: ['quan-tri', 'kiem-thu', 'ky-thuat'] },
  { id: 'xu-ly-loi', icon: 'pen', title: 'Xử lý lỗi', desc: 'Đổi trạng thái lỗi, ghi phản hồi của kỹ thuật và Alpha Books.', href: '/kiem-thu?the=loi&loc=mo', roles: ['quan-tri', 'ky-thuat'] },
  { id: 'tong-hop', icon: 'list', title: 'Tổng hợp kiểm thử', desc: 'Tỉ lệ đạt, lỗi theo mức độ, theo người kiểm thử. Tải ra Excel.', href: '/kiem-thu?the=tong', roles: ['quan-tri', 'kiem-thu', 'ky-thuat'] },
  { id: 'tai-lieu-kt', icon: 'bookopen', title: 'Hướng dẫn & sổ kiểm thử', desc: 'File hướng dẫn và sổ ghi kết quả kiểm thử trên Google Drive.', href: 'https://drive.google.com/drive/folders/1HVnRxkPdz_TnxZrvevD3sIrAIpqbGdkM', roles: ['quan-tri', 'kiem-thu', 'ky-thuat'] },
  { id: 'tai-khoan', icon: 'shield', title: 'Tài khoản & phân quyền', desc: 'Danh sách tài khoản và vai trò nào xem được phần nào.', href: '/lms#phan-quyen', roles: ['quan-tri'] },
];
export const modulesFor = (role) => MODULES.filter((m) => m.roles.includes(role));
