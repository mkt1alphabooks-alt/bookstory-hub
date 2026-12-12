// 4 tập Book Story Podcast gần nhất (mới nhất trước).
// videoUrl: điền link YouTube khi tập lên sóng; để null thì hiện "Sắp lên sóng".
// Nội dung tóm tắt lấy từ kịch bản và bản bóc băng; cần ê-kíp duyệt trước khi công khai.
export const podcasts = [
  {
    ep: 4,
    guest: 'Lê Quốc Vinh',
    role: 'Chủ tịch Le Group of Companies, Le Bros',
    title: 'Công nghiệp văn hóa: hiểu đúng để làm được',
    summary:
      'Vì sao một người làm truyền thông gần 30 năm viết hẳn một cuốn sách hỏi – đáp về công nghiệp văn hóa và kinh tế sáng tạo, và cuốn sách khác gì giữa lúc ai cũng nói về đề tài này.',
    book: 'Hỏi – đáp về Công nghiệp văn hóa và Kinh tế sáng tạo (ra mắt tháng 1/2027)',
    bookTitle: 'Hỏi – đáp về Công nghiệp văn hóa và Kinh tế sáng tạo',
    photo: '/img/le-quoc-vinh-podcast.jpg',
    authorPage: '/le-quoc-vinh',
    videoUrl: null,
  },
  {
    ep: 3,
    guest: 'Nguyễn Xuân Bách',
    role: 'Nhà sáng lập Gitiho',
    title: 'Biến việc học trong doanh nghiệp thành hiệu suất',
    summary:
      'Hành trình hơn 10 năm theo đuổi việc học tập cho người đi làm, và cuốn sách về nghề L&D (đào tạo và phát triển) anh Bách đang viết theo lối kể chuyện.',
    book: 'Tên tạm: Quản trị hiệu suất thông qua L&D (đang viết)',
    bookTitle: 'Quản trị hiệu suất thông qua L&D',
    bookStatus: 'Tên tạm · Đang viết',
    photo: '/img/tap3-nguyen-xuan-bach.jpg',
    authorPage: null,
    notify: 'nguyen-xuan-bach',
    cover: '/img/bia-nguyen-xuan-bach.jpg',
    coverMockup: true,
    videoUrl: null,
  },
  {
    ep: 2,
    guest: 'Diễm Hằng',
    role: 'Diễn viên, họa sĩ',
    title: 'Vẽ lại chính mình',
    summary:
      'Từ vai diễn quen thuộc với khán giả đến người kể chuyện bằng sắc màu với dự án Malena’s Dream Canvas, và cuốn sách Hằng đang ấp ủ.',
    book: 'Cuốn sách Diễm Hằng đang ấp ủ',
    bookTitle: 'Vẽ lại chính mình',
    bookStatus: 'Tên minh hoạ · Đang ấp ủ',
    photo: '/img/tap2-diem-hang.jpg',
    authorPage: null,
    notify: 'diem-hang',
    cover: '/img/bia-diem-hang.jpg',
    coverMockup: true,
    videoUrl: null,
  },
  {
    ep: 1,
    guest: 'Phan Ngọc Minh',
    role: 'Doanh nhân, nhà sáng lập Nhật Minh và Secret Gallery',
    title: 'Quyết liệt và lãng mạn',
    summary:
      'Từ ngành thư viện, những năm sống ở Nhật đến hơn 20 năm khởi nghiệp và một gallery ở Hội An: chất liệu cho cuốn sách đầu tay chị Minh đang chuẩn bị.',
    book: 'Tên tạm: Quyết liệt và lãng mạn (đang chuẩn bị)',
    bookTitle: 'Quyết liệt và lãng mạn',
    bookStatus: 'Tên tạm · Đang chuẩn bị',
    photo: '/img/tap1-phan-ngoc-minh.jpg',
    authorPage: null,
    notify: 'phan-ngoc-minh',
    cover: '/img/bia-phan-ngoc-minh.jpg',
    coverMockup: true,
    videoUrl: null,
  },
];

export function getUpcoming(slug) { return podcasts.find((p) => p.notify === slug) || null; }
