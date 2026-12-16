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
  awards: ['Giải B Giải thưởng Sách Quốc gia lần thứ VII (2024): Sinh năm 1972 – Khát vọng sống của kẻ đi ngược chiều (Nguyễn Cảnh Bình)', 'Giải B Giải thưởng Sách Quốc gia lần thứ V: FDI – Nhiệm vụ kép (Phan Hữu Thắng)', 'Giải C Giải thưởng Sách Quốc gia 2023: Chơi Jazz ở Việt Nam (Omega+)', 'Giải Sách Hay 2020 – Quản trị', 'Giải Sách Hay 2019 – Quản trị', 'Giải Sách Hay 2018 – Quản trị', 'Giải Sách Hay 2017 – Quản trị', 'Giải Sách Hay 2014 – Quản trị', 'Giải Sách Hay 2013 – Quản trị'],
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

// Dự án nổi bật: lấy từ bookstory.alphabooks.vn (mục Dự án nổi bật) và profile Dịch vụ xuất bản. group: ca-nhan | chuyen-gia | to-chuc
export const highlightGroups = { 'ca-nhan': 'Cá nhân, gia đình', 'chuyen-gia': 'Chuyên gia, doanh nhân', 'to-chuc': 'Doanh nghiệp, tổ chức' };
export const highlights = [
  { group: 'ca-nhan', who: 'Nguyễn Thị Bình', role: 'Nguyên Phó Chủ tịch nước, nữ Bộ trưởng Ngoại giao đầu tiên', title: 'Gia đình, bạn bè và đất nước', note: 'Hồi ký, Omega+. Bản mới phát hành tháng 4/2025.' },
  { group: 'ca-nhan', who: 'Thiếu tướng Hoàng Đan', role: 'Nhật ký chiến trường', title: 'Từ sông Bến Hải đến Dinh Độc Lập', note: 'Song ngữ Việt – Anh. Khe Sanh, Quảng Trị, Chiến dịch Hồ Chí Minh.' },
  { group: 'ca-nhan', who: 'Đặng Thái Mạnh', role: 'Nhật ký từ một ca ghép phổi', title: 'Sự sống trở lại', note: 'Sống. Ca ghép phổi ngày 27/11/2024.' },
  { group: 'ca-nhan', who: 'Van Guillemin', role: 'Họa sĩ Pháp gốc Việt, sinh năm 1994', title: 'Vẫn Y Nguyên – ORIGINE', note: 'Hồi ký nghệ thuật, Sống.' },
  { group: 'ca-nhan', who: 'Lương Anh Mỹ Linh', role: 'Tác giả 13 tuổi', title: 'Bông sen trong tuyết trắng', note: 'Tập thơ song ngữ Việt – Anh.', book: 'bong-sen-trong-tuyet-trang' },
  { group: 'ca-nhan', who: 'Hana Phạm', role: 'CEO công ty công nghệ', title: 'Hàn Quốc – Một hành trình rực rỡ', note: 'Cẩm nang thị thực, việc làm, thuế, học bổng.', book: 'han-quoc-mot-hanh-trinh-ruc-ro' },
  { group: 'chuyen-gia', who: 'Võ Quang Huệ', role: 'Nguyên Phó Tổng Giám đốc VinFast', title: 'Dặm đường tôi đi', copies: '7.000 bản' },
  { group: 'chuyen-gia', who: 'ThS Đặng Thúy Hà', role: 'Giám đốc Nielsen IQ Việt Nam', title: 'Thấu hiểu khách hàng cho chiến lược kinh doanh', copies: '8.000 bản' },
  { group: 'chuyen-gia', who: 'Mai Xuân Đạt', role: 'Chủ tịch HĐQT MRD, Chủ tịch SEONGON', title: 'Tổ chức và đám đông', copies: '8.000+ bản' },
  { group: 'chuyen-gia', who: 'TS Trần Quốc Việt', role: 'Viện trưởng IBS, 27 năm điều hành doanh nghiệp', title: 'Quản trị chiến lược thực chiến', copies: '4.000 bản', book: 'quan-tri-chien-luoc-thuc-chien' },
  { group: 'chuyen-gia', who: 'TS.LS Đoàn Văn Bình', role: 'Chủ tịch CEO Group', title: 'Thế giới trong mắt tôi', note: 'Hơn 500 trang, đúc kết chuyến đi qua hơn 110 quốc gia.' },
  { group: 'chuyen-gia', who: 'Hoàng Nam Tiến', role: 'Phó Chủ tịch HĐQT Trường Đại học FPT', title: '13 bài giảng của Giáo Tiến', note: 'Gần 400 buổi giảng cho hơn 13.000 học viên.' },
  { group: 'to-chuc', who: 'CTCP Du lịch Văn hóa Ngọa Vân Yên Tử', role: 'Doanh nghiệp', title: 'Ngọa Vân – Miền đất Phật hoàng', note: 'Omega+.' },
  { group: 'to-chuc', who: 'Zest Art', role: 'Tổ chức đào tạo mỹ thuật, TP.HCM', title: 'Trang trí màu: from A to Z', note: '206 trang, hơn 350 minh họa. Omega+.' },
];

// Lời tác giả trên Book Story Podcast (trích từ bản bóc băng, đã lược bớt từ đệm).
export const voices = [
  { q: 'Nhờ sự phối hợp chặt chẽ của Alpha Books, buổi ra mắt sách của tôi đã thành công rực rỡ.', who: 'Tôn Nữ Xuân Quyên', role: 'Tác giả “Chinh Phục Cá Mập”', src: 'bookstory.alphabooks.vn' },
  { q: 'Khi làm việc với Alpha Books, tôi không chỉ thấy họ là một đối tác, mà còn là người bạn đồng hành.', who: 'Hoàng Trung Dũng', role: 'Tác giả “31 ngày bán hàng thực chiến”', src: 'bookstory.alphabooks.vn' },
  { q: 'Ở Alpha Books có một điều mà tôi rất ấn tượng, đó là tốc độ & sự chuyên nghiệp.', who: 'Đặng Thúy Hà', role: 'Tác giả “Thấu hiểu khách hàng cho chiến lược kinh doanh và thực thi hiệu quả”', src: 'bookstory.alphabooks.vn' },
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

// Đăng ký Book Story (theo bookstory.alphabooks.vn).
export const register = {
  url: 'https://bookstory.alphabooks.vn/',
  fee: '500.000 đ / dự án',
  items: ['Tư vấn 1:1 với chuyên viên Alpha Books', 'Bản đánh giá dự án bằng văn bản: ý tưởng, độc giả, thị trường, tính khả thi', 'Gửi trong 7 ngày làm việc (không tính cuối tuần, ngày lễ)', 'Dự án phù hợp có thể được mời lên talkshow Book Story'],
  note: 'Phí dùng cho việc đọc và đánh giá dự án, không mua quyền lên sóng, không bảo đảm xuất bản.',
};
