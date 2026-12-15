// Thông tin giới thiệu Book Story & dịch vụ xuất bản. Nguồn: Profile Dịch vụ xuất bản Alpha Books (Trung tâm Tư vấn & Hợp tác xuất bản), bản bóc băng Book Story Podcast.
export const alpha = {
  founded: '25/1/2005',
  intro: 'Alpha Books được thành lập ngày 25/1/2005 bởi một nhóm tri thức trẻ Hà Nội. Sau 20 năm, Alpha Books là thương hiệu hàng đầu Việt Nam về sách quản trị kinh doanh, phát triển kỹ năng, tài chính, đầu tư, khởi nghiệp của các chuyên gia, nhà sáng lập tập đoàn trong nước và thế giới.',
  stats: [
    { n: '15.000.000', t: 'bản in' },
    { n: '10.000+', t: 'đầu sách' },
    { n: '13', t: 'ngôn ngữ' },
    { n: '5.000.000+', t: 'lượt khách hàng' },
    { n: '8.000+', t: 'tác giả trong nước và quốc tế' },
    { n: '500+', t: 'doanh nghiệp đã đồng hành' },
  ],
  awards: ['Giải B Giải thưởng Sách Quốc gia lần thứ VII (2024)', 'Giải Sách Hay 2020 – Quản trị', 'Giải Sách Hay 2019 – Quản trị', 'Giải Sách Hay 2018 – Quản trị', 'Giải Sách Hay 2017 – Quản trị', 'Giải Sách Hay 2014 – Quản trị', 'Giải Sách Hay 2013 – Quản trị'],
  why: [
    { t: 'Tư vấn & xây dựng bản thảo', d: 'Chuyên gia và biên tập viên dày dạn kinh nghiệm trong từng lĩnh vực.' },
    { t: 'Đa dạng trải nghiệm tri thức', d: 'Đóng gói tri thức thành ebook, sách nói, podcast, khóa học.' },
    { t: 'In ấn chuyên nghiệp', d: 'Hợp tác với nhiều nhà in chất lượng, tiết kiệm chi phí.' },
    { t: 'Tư vấn nhanh, minh bạch', d: 'Phản hồi bản thảo tối đa 7 ngày. Đối soát doanh thu sau 3 tháng.' },
    { t: 'Marketing & truyền thông', d: 'Hệ sinh thái marketing đa kênh, dữ liệu độc giả lớn.' },
    { t: 'Hệ thống phân phối', d: '500+ nhà sách, đối tác toàn quốc; 13+ shop trên Tiki, Shopee, TikTok.' },
  ],
  contact: { email: 'htxb@alphabooks.vn', hotline: '0936 136 060', person: 'Mr. Huy', web: 'https://hoptacxuatban.alphabooks.vn/' },
};

export const services = [
  {
    id: 'san-xuat', icon: 'pen', name: 'Dịch vụ sản xuất', lead: 'Trọn gói hoặc đơn lẻ cho tổ chức, cá nhân muốn có cuốn sách của riêng mình.',
    items: ['Chắp bút: tác giả kể, biên tập viên ghi lại và viết thành sách', 'Mua bản quyền, biên dịch sách nước ngoài', 'Biên tập bản thảo', 'Dàn trang, chế bản, thiết kế bìa và minh hoạ', 'Xin giấy phép xuất bản', 'In ấn và sản xuất ấn phẩm số'],
  },
  {
    id: 'truyen-thong', icon: 'megaphone', name: 'Truyền thông & marketing', lead: 'Gói truyền thông riêng cho từng cuốn sách. Kinh nghiệm tổ chức 300+ sự kiện ra mắt sách.',
    items: ['Nội dung chuyên sâu: bài giới thiệu, trích đoạn, phỏng vấn, video ngắn, podcast', 'Chạy quảng cáo theo mục tiêu nhận biết hoặc chuyển đổi', 'Tổ chức sự kiện ra mắt sách, có thể kết hợp livestream', 'Booking báo chí theo yêu cầu', 'Sản xuất nội dung: thông điệp, bài mạng xã hội, hình ảnh, video, landing page', 'Kết nối điểm bán, sàn thương mại điện tử'],
  },
  {
    id: 'phan-phoi', icon: 'truck', name: 'Dịch vụ phân phối', lead: 'Đưa sách đến tay độc giả trên cả nước.',
    items: ['500+ nhà sách trên toàn quốc', '15+ shop online', 'Sàn Tiki, Shopee, TikTok Shop'],
  },
  {
    id: 'so-hoa', icon: 'headphones', name: 'Số hóa tri thức', lead: 'Dành cho chuyên gia muốn nhân rộng tri thức của mình.',
    items: ['Tư vấn xây dựng và thiết kế khóa học', 'Thương hiệu cá nhân cho chuyên gia', 'Sản xuất podcast, webinar, video, ebook, sách nói', 'Xây dựng cộng đồng'],
  },
];

export const journey = [
  { t: 'Mua bản quyền / Chắp bút', d: '' },
  { t: 'Biên tập, biên dịch bản thảo', d: '14–20 ngày' },
  { t: 'Dàn trang, chế bản, thiết kế minh hoạ', d: '7–10 ngày' },
  { t: 'Xin giấy phép xuất bản', d: '7–10 ngày' },
  { t: 'In ấn & sản xuất ấn phẩm số', d: '14–20 ngày' },
  { t: 'Phân phối, bán hàng', d: '10–14 ngày' },
  { t: 'Marketing, truyền thông', d: '14–30 ngày' },
];

export const highlights = [
  { who: 'Master Anh Đức', role: 'Chủ tịch HĐQT CTCP Địa ốc Palhomes', copies: '100.000 bản' },
  { who: 'ThS Đặng Thúy Hà', role: 'Giám đốc Nielsen IQ Việt Nam', copies: '8.000 bản' },
  { who: 'Võ Quang Huệ', role: 'Nguyên Phó Tổng Giám đốc Tập đoàn VinFast', copies: '7.000 bản' },
  { who: 'Mai Xuân Đạt', role: 'Chủ tịch HĐQT CTCP Đầu tư MRD, Chủ tịch SEONGON', copies: '8.000+ bản' },
  { who: 'TS Trần Quốc Việt', role: 'Viện trưởng Viện nghiên cứu & Ứng dụng quản trị doanh nghiệp (IBS)', copies: '4.000 bản', book: 'quan-tri-chien-luoc-thuc-chien' },
  { who: 'TS.LS Đoàn Văn Bình', role: 'Chủ tịch CEO Group', copies: '3.000 bản', book: 'tu-viet-nam-den-90-nam' },
];

// Lời tác giả trên Book Story Podcast (trích từ bản bóc băng, đã lược bớt từ đệm).
export const voices = [
  { q: 'Mình có ý tưởng nhưng không có thời gian, không tự tay viết được, thì tôi làm việc bằng cách trò chuyện với một biên tập viên. Cô ấy nghe, ghi chép lại từng lời của tôi, rồi hệ thống hóa lại bằng ngôn ngữ của văn viết. Sau đó tôi biên tập lại.', who: 'Lê Quốc Vinh', role: 'Tác giả “Hỏi – đáp về Công nghiệp văn hóa và Kinh tế sáng tạo”', src: 'Book Story Podcast tập 4, phút 38', photo: '/img/le-quoc-vinh.jpg' },
  { q: 'Em có theo dõi các hoạt động của Alpha Books khá lâu rồi, từ mười mấy năm trước chứ không phải gần đây.', who: 'Nguyễn Xuân Bách', role: 'Nhà sáng lập Gitiho', src: 'Book Story Podcast tập 3, phút 48', photo: '/img/g-tap3-nguyen-xuan-bach.jpg' },
];

// Đường dẫn công khai về tác giả đã kiểm tra được. Chưa tìm thấy tài khoản mạng xã hội chính chủ thì không đưa vào.
export const authorLinks = {
  'Lê Quốc Vinh': [{ t: 'Hồ sơ giảng viên VinUni', u: 'https://vinuni.edu.vn/people/le-quoc-vinh-phd/' }],
  'Nguyễn Xuân Bách': [{ t: 'Gitiho', u: 'https://gitiho.com/' }],
  'Diễm Hằng': [{ t: 'Báo Nhân Dân: Nữ diễn viên Diễm Hằng và lớp học vẽ', u: 'https://nhandan.vn/nu-dien-vien-diem-hang-va-lop-hoc-ve-truyen-cam-hung-cho-tre-em-post922930.html' }, { t: 'Báo Quốc tế: Diễm Hằng giúp trẻ em kể chuyện bằng sắc màu', u: 'https://baoquocte.vn/diem-hang-nhat-ky-vang-anh-giup-tre-em-ke-chuyen-bang-sac-mau-va-ngon-ngu-the-gioi-408285.html' }],
  'Phan Ngọc Minh': [],
};

// Book Story là gì. Mục tiêu theo định hướng chương trình của Alpha Books.
export const bookstory = {
  slogan: 'Ai cũng có thể làm tác giả.',
  what: 'Book Story là chương trình trò chuyện của Alpha Books. Ông Nguyễn Cảnh Bình, Chủ tịch Alpha Books, ngồi cùng tác giả, chuyên gia, doanh nhân, nhà nghiên cứu để nghe câu chuyện và ý tưởng đằng sau mỗi cuốn sách. BookStory Hub là nơi nối tiếp cuộc trò chuyện ấy: độc giả đặt sách, góp sức cho những cuốn sách sắp ra đời, và người có câu chuyện tìm được đường để viết thành sách.',
  goals: [
    { icon: 'mic', t: 'Kể câu chuyện đằng sau cuốn sách', d: 'Khám phá ý tưởng, trải nghiệm và hành trình viết của mỗi tác giả.' },
    { icon: 'pen', t: 'Khuyến khích viết sách', d: 'Ai có tri thức, trải nghiệm đáng chia sẻ đều có thể trở thành tác giả.' },
    { icon: 'handshake', t: 'Kết nối tác giả với Alpha Books', d: 'Tư vấn, hợp tác và xuất bản cùng đội ngũ 20 năm trong nghề.' },
    { icon: 'users', t: 'Cộng đồng tác giả và độc giả', d: 'Độc giả đặt trước, góp quỹ và đồng hành cùng cuốn sách từ ngày đầu.' },
  ],
  founder: { name: 'Nguyễn Cảnh Bình', role: 'Chủ tịch Alpha Books, người dẫn chương trình Book Story', photo: '/img/tram/studio.jpg' },
};
