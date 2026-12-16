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
  { q: 'Nhờ sự phối hợp chặt chẽ của Alpha Books, buổi ra mắt sách của tôi đã thành công rực rỡ.', who: 'Tôn Nữ Xuân Quyên', role: 'Tác giả “Chinh Phục Cá Mập”', src: 'bookstory.alphabooks.vn', photo: '/img/bs/v-xuan-quyen.webp' },
  { q: 'Khi làm việc với Alpha Books, tôi không chỉ thấy họ là một đối tác, mà còn là người bạn đồng hành.', who: 'Hoàng Trung Dũng', role: 'Tác giả “31 ngày bán hàng thực chiến”', src: 'bookstory.alphabooks.vn', photo: '/img/bs/v-trung-dung.webp' },
  { q: 'Ở Alpha Books có một điều mà tôi rất ấn tượng, đó là tốc độ & sự chuyên nghiệp.', who: 'Đặng Thúy Hà', role: 'Tác giả “Thấu hiểu khách hàng cho chiến lược kinh doanh và thực thi hiệu quả”', src: 'bookstory.alphabooks.vn', photo: '/img/bs/v-thuy-ha.webp' },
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

// Dự án sách nổi bật kèm ảnh: lấy nguyên từ mục "Dự án nổi bật" trên bookstory.alphabooks.vn (12/2026).
export const projects = [
  { img: 'sinh-nam-1972', tag: 'Hồi ký', pub: 'Sống · Alpha Books', title: 'Sinh năm 1972 – Khát vọng sống của kẻ đi ngược chiều', who: 'Nguyễn Cảnh Bình', role: 'Sáng lập & Chủ tịch Alpha Books', award: 'Giải Sách Quốc gia 2024', book: 'sinh-nam-1972-khat-vong-song', desc: 'Người sáng lập Alpha Books và Omega Việt Nam. Hồi ký kể về tuổi thơ thiếu thốn, tuổi trẻ thời Đổi mới, những lựa chọn và thất bại đi ngược chiều; đoạt Giải thưởng Sách quốc gia 2024, có bản tiếng Anh trên Amazon.' },
  { img: 'gia-dinh-ban-be', tag: 'Hồi ký', pub: 'Omega+', title: 'Gia đình, bạn bè và đất nước', who: 'Nguyễn Thị Bình', role: 'Nguyên Phó Chủ tịch nước, nữ Bộ trưởng Ngoại giao đầu tiên của Việt Nam', desc: 'Bà từng là Trưởng đoàn đàm phán của Chính phủ Cách mạng lâm thời tại Hội nghị Paris. Hồi ký viết từ năm 2007, kể cuộc đời gắn với các bước ngoặt của cuộc đấu tranh giành độc lập. Omega+ ra mắt bản mới tháng 4/2025.' },
  { img: 'dam-duong-toi-di', tag: 'Hồi ký', pub: 'Alpha Books', title: 'Dặm đường tôi đi', who: 'Võ Quang Huệ', role: 'Nguyên Phó Tổng Giám đốc Tập đoàn VinFast', desc: 'Sinh năm 1952 tại Quảng Nam, tốt nghiệp kỹ sư tại Đức năm 1982, làm việc hơn 20 năm tại BMW, điều hành Bosch Việt Nam rồi về VinFast. Cuốn tự truyện (2024) kể tuổi thơ, hành trình du học và trở về.' },
  { img: 'song-ben-hai', tag: 'Hồi ký chiến trường', pub: 'Alpha Books', title: 'Từ sông Bến Hải đến Dinh Độc Lập', who: 'Hoàng Đan', role: 'Thiếu tướng, nguyên Tư lệnh Sư đoàn 304', desc: 'Nhật ký chiến trường viết trên đường hành quân và giữa các trận đánh: Khe Sanh, Đường 9 – Nam Lào, Quảng Trị, Thượng Đức và Chiến dịch Hồ Chí Minh. Bản song ngữ Việt – Anh ra mắt dịp 50 năm thống nhất đất nước.' },
  { img: 'the-gioi-trong-mat-toi', tag: 'Tự truyện', pub: 'Alpha Books', title: 'Thế giới trong mắt tôi', who: 'TS.LS Đoàn Văn Bình', role: 'Chủ tịch CEO Group', desc: 'Cuốn cẩm nang du lịch hơn 500 trang đúc kết các chuyến đi qua hơn 110 quốc gia, giới thiệu 50 quốc gia, vùng lãnh thổ cùng những bài tổng kết về rượu vang, đô thị, du lịch.' },
  { img: 'su-song-tro-lai', tag: 'Nhật ký – Trải nghiệm', pub: 'Sống · Alpha Books', title: 'Sự sống trở lại – Nhật ký từ một ca ghép phổi', who: 'Đặng Thái Mạnh', role: 'Chàng trai Nghệ An được ghép phổi ngày 27/11/2024', desc: 'Cuốn sách ghi lại hành trình giành lại sự sống, lan tỏa lòng biết ơn, tình yêu thương và nghĩa cử hiến tạng.' },
  { img: 'van-y-nguyen', tag: 'Nghệ thuật – Tự sự', pub: 'Sống', title: 'Vẫn Y Nguyên – ORIGINE', who: 'Van Guillemin', role: 'Họa sĩ, tác giả Pháp gốc Việt, sinh năm 1994', desc: 'Cuốn sách đầu tay kết hợp tự sự và hội họa về ký ức, gia đình, cội nguồn và bản thể.' },
  { img: 'han-quoc', tag: 'Sổ tay kinh nghiệm', pub: 'Alpha Books', title: 'Hàn Quốc – Một hành trình rực rỡ', who: 'Hana Phạm', role: 'Thạc sĩ Đại học Yonsei, Giám đốc điều hành một công ty công nghệ thông tin', book: 'han-quoc-mot-hanh-trinh-ruc-ro', desc: 'Cuốn sổ tay (2025) dành cho người Việt sống, học, làm việc tại Hàn Quốc: thuê nhà, việc làm hợp pháp, thị thực, học bổng, thuế.' },
  { img: 'bong-sen', tag: 'Thơ ca', pub: 'Alpha Books', title: 'Bông sen trong tuyết trắng', who: 'Lương Anh Mỹ Linh (Miley Luong)', role: 'Tác giả 13 tuổi', book: 'bong-sen-trong-tuyet-trang', desc: 'Tập thơ song ngữ Việt – Anh, cho thấy ai cũng có thể bắt đầu viết và xuất bản từ rất sớm, miễn là có điều muốn nói và được đồng hành đúng cách.' },
  { img: 'buoc-ra-anh-sang', tag: 'Kỹ năng thuyết trình', pub: 'Sống · Alpha Books', title: 'Bước ra ánh sáng – Cẩm nang thuyết trình thực chiến chinh phục mọi sân khấu', who: 'Nguyễn Tiến Danh – Nguyễn Thanh Huyền', role: 'Nhà báo; ThS, nhà báo, BTV/MC VTV8', desc: 'Kết hợp nền tảng nghiên cứu, giảng dạy kỹ năng mềm và gần 20 năm làm báo, dẫn chương trình, đào tạo MC.' },
  { img: '13-bai-giang', tag: 'Quản trị – Lãnh đạo', pub: 'Alpha Books', title: '13 bài giảng của Giáo Tiến về quản trị và lãnh đạo', who: 'Hoàng Nam Tiến (Giáo Tiến)', role: 'Phó Chủ tịch Hội đồng Quản trị Trường Đại học FPT', desc: 'Hơn hai năm giảng gần 400 buổi cho hơn 13.000 học viên và nhà quản lý. Sách (2025) viết theo lối trò chuyện, gồm 4 phần.' },
  { img: 'to-chuc-dam-dong', tag: 'Kinh doanh', pub: 'Alpha Books', title: 'Tổ chức và đám đông', who: 'Mai Xuân Đạt', role: 'Chủ tịch HĐQT CTCP Đầu tư MRD, Chủ tịch SEONGON', desc: 'Gồm 10 chương, bàn về cách biến tập thể rời rạc thành tổ chức hiệu quả: mục tiêu chung, niềm tin cốt lõi, văn hóa doanh nghiệp.' },
  { img: 'thau-hieu-khach-hang', tag: 'Kinh doanh', pub: 'Alpha Books', title: 'Thấu hiểu khách hàng cho chiến lược kinh doanh và thực thi hiệu quả', who: 'ThS Đặng Thúy Hà', role: 'Giám đốc Nielsen IQ Việt Nam', desc: 'Cuốn nhập môn về customer insight cho thị trường Việt, kèm mô hình hành trình, trải nghiệm khách hàng và tình huống thực tế.' },
  { img: 'quan-tri-chien-luoc', tag: 'Kinh doanh', pub: 'Alpha Books', title: 'Quản trị chiến lược thực chiến', who: 'TS Trần Quốc Việt', role: 'Viện trưởng Viện nghiên cứu và Ứng dụng quản trị doanh nghiệp (IBS)', book: 'quan-tri-chien-luoc-thuc-chien', desc: '27 năm điều hành, dẫn dắt các công ty như Biti’s, Kinh Đô, Mondelez Việt Nam và Ecopark. Sách (2024) đi từ tầm nhìn đến công cụ xây dựng và thực thi chiến lược.' },
  { img: 'duoc-nhin-thay', tag: 'Truyền thông – Quảng cáo', pub: 'Omega+', title: 'Được nhìn thấy lặp lại', who: 'Guo Zhi Feng', role: 'Chủ tịch HĐQT kiêm CEO Chicilon Media', desc: 'Cuốn sách lý thuyết quảng cáo đầu tiên của ông, giới thiệu khung đánh giá CRA: thương hiệu được nhìn thấy lặp lại và in sâu vào trí nhớ người tiêu dùng.' },
  { img: 'doi-dau-hoa-hop', tag: 'Sức khỏe', pub: 'Omega+', title: 'Từ đối đầu sang hòa hợp – Bệnh thận mạn: Ăn đúng thay vì ăn kiêng', who: 'TS.BS Đặng Ngọc Hùng', role: 'Viện trưởng Viện Nghiên cứu và Tư vấn dinh dưỡng NERCI', desc: 'Sách (2025) hướng dẫn ăn đủ đạm, kiểm soát kali, phốt pho và lượng nước theo từng giai đoạn bệnh thận mạn.' },
  { img: 'ngoa-van', tag: 'Văn hóa – Phật giáo', pub: 'Omega+', title: 'Ngọa Vân – Miền đất Phật hoàng', who: 'CTCP Du lịch Văn hóa Ngọa Vân Yên Tử', role: 'Dự án sách của đơn vị tác giả', desc: 'Ấn phẩm của đơn vị quản lý khu di tích quốc gia đặc biệt Ngọa Vân Yên Tử, nơi Phật hoàng Trần Nhân Tông sống những năm cuối đời.' },
  { img: 'dalai-lama', tag: 'Phật học', pub: 'Omega+', title: 'Tầm nhìn của Đức Đạt Lai Lạt Ma về thế giới', who: 'Daniel Goleman', role: 'Tiến sĩ Tâm lý Đại học Harvard. Dự án hợp tác Phật học tinh hoa Thế giới và Omega+', desc: 'Kết hợp tư tưởng của Đức Đạt Lai Lạt Ma, bằng chứng khoa học và câu chuyện thực tế về lòng trắc ẩn.' },
  { img: 'trang-tri-mau', tag: 'Mỹ thuật – Thiết kế', pub: 'Omega+', title: 'Trang trí màu: from A to Z', who: 'Zest Art', role: 'Đơn vị đào tạo mỹ thuật tại TP.HCM, 14 năm giảng dạy', desc: '206 trang, hơn 350 minh họa: cuốn chuyên sâu đầu tiên ở Việt Nam về trang trí màu.' },
];

// Lãnh đạo đọc và tư vấn dự án sách (theo bookstory.alphabooks.vn, mục Chuyên gia tư vấn).
export const experts = [
  { name: 'Ngô Thị Ly', role: 'Giám đốc Alpha Books', d: 'Hơn 20 năm kinh nghiệm trong lĩnh vực xuất bản. Phụ trách thương hiệu Alpha Books: sách quản trị – kinh doanh, kỹ năng và tạp chí HBR.', photo: '/img/bs/ngo-thi-ly.webp' },
  { name: 'Trần Thị Hoài Phương', role: 'Giám đốc Omega+', d: 'Gần 20 năm kinh nghiệm trong lĩnh vực xuất bản. Omega+ xuất bản sách kinh điển, chính trị, xã hội, lịch sử Việt Nam.', photo: '/img/bs/hoai-phuong.webp' },
  { name: 'Đào Quế Anh', role: 'Giám đốc thương hiệu Sống', d: 'Gần 30 năm trong lĩnh vực giáo dục, tư vấn hợp tác xuất bản và văn hóa ẩm thực. Sống xuất bản sách của tác giả Việt về trải nghiệm và truyền cảm hứng.', photo: '/img/bs/que-anh.webp' },
];
