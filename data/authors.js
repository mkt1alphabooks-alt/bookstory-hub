// Mỗi tác giả = 1 mục ở đây → tự có trang bán sách /<slug> và báo cáo /<slug>/bao-cao.
// Mã truy cập báo cáo đặt trong biến môi trường tên reportKeyEnv (không ghi vào code).
// price = null nghĩa là chưa công bố giá; khi có giá, điền số (VND) để báo cáo tính doanh thu.
export const authors = [
  {
    slug: 'le-quoc-vinh',
    reportKeyEnv: 'REPORT_KEY_LE_QUOC_VINH',
    name: 'Lê Quốc Vinh',
    honorific: 'Ông',
    roles: [
      'Chủ tịch HĐQT kiêm Tổng Giám đốc Le Group of Companies',
      'Chủ tịch HĐQT Le Bros',
    ],
    bio: [
      'Nhà báo, doanh nhân truyền thông với gần 30 năm trong nghề.',
      'Đồng sáng lập Elite PR School; Industry Chair ngành Marketing, Trường Kinh doanh và Quản trị, Đại học VinUni.',
      'Tác giả cuốn sách đầu tay “Khủng hoảng không bắt đầu từ truyền thông” (2024).',
    ],
    photo: '/img/le-quoc-vinh.jpg',
    podcastPhoto: '/img/le-quoc-vinh-podcast.jpg',
    book: {
      title: 'Hỏi – đáp về Công nghiệp văn hóa và Kinh tế sáng tạo',
      shortTitle: 'Công nghiệp văn hóa',
      publisher: 'Alpha Books – NXB\u00A0Dân\u00A0Trí',
      imprint: 'Alpha Books',
      launch: 'Tháng 1/2027',
      intro:
        'Công nghiệp văn hóa và kinh tế sáng tạo đang được nhắc đến ở khắp nơi, nhưng không phải ai cũng hiểu rõ chúng là gì và vận hành ra sao. Cuốn sách được viết dưới dạng hỏi – đáp, đi thẳng vào những câu hỏi mà người làm nghề, doanh nghiệp và người trẻ thường đặt ra.',
      threshold: 200,
      cover: '/img/bia-le-quoc-vinh.jpg',
    },
    // Chất liệu từ Book Story Podcast Tập 4 (bản ghi 12/2026). Trích dẫn đã làm sạch lỗi bóc băng, giữ nguyên ý.
    story: {
      numbers: [
        { n: '132', t: 'câu hỏi dự kiến được giải đáp' },
        { n: '18 năm', t: 'tác giả nghiên cứu công nghiệp sáng tạo (từ 2008)' },
        { n: 'Index', t: 'tra cứu từng khái niệm, không cần đọc từ đầu' },
        { n: 'Mở', t: 'cập nhật mỗi lần tái bản theo chính sách mới' },
      ],
      inside: [
        { t: 'Khái niệm chuẩn', d: 'Những khái niệm căn bản nhất về công nghiệp văn hóa của thế giới và của Việt Nam, giải thích dễ hiểu.' },
        { t: 'Con đường của Việt Nam', d: 'Nghiên cứu riêng của tác giả qua nhiều năm làm việc với cơ quan, địa phương và doanh nghiệp.' },
        { t: 'Hiểu đúng về IP', d: 'Sở hữu trí tuệ là gì, khai thác và phát triển quyền của mình thế nào để tạo giá trị kinh tế.' },
        { t: 'Học qua tình huống', d: 'Các vấn đề được đặt ra và giải mã thông qua tình huống thực tế (case study).' },
      ],
      myth: {
        wrong: 'Cứ tổ chức một hoạt động có tính văn hóa, như một lễ hội, là đang làm công nghiệp văn hóa.',
        right: 'Công nghiệp văn hóa phải có kế hoạch, có định hướng thị trường, tạo ra giá trị kinh tế cao, bằng cách đưa hàm lượng sáng tạo vào sản phẩm và biến nó thành tài sản trí tuệ (IP).',
      },
      quotes: [
        { q: 'Công nghiệp văn hóa không phải chỉ là thể hiện những giá trị văn hóa chúng ta đang có. Đấy là hiểu nhầm lớn nhất.', at: '10:19' },
        { q: 'Cuốn sách của anh là một IP, nhưng ý tưởng về một nhân vật trong cuốn sách ấy cũng là một IP.', at: '17:58' },
        { q: 'Không có cuốn sách nào là chân lý tuyệt đối. Nó có thể được phản biện, được đóng góp thêm để hoàn thiện hệ thống tri thức về công nghiệp văn hóa cho Việt Nam.', at: '41:27' },
      ],
      readers: [
        { t: 'Cán bộ văn hóa địa phương', d: 'Người đang cần biến vốn văn hóa của tỉnh, xã, phường thành sản phẩm có giá trị.' },
        { t: 'Nhà tư vấn, người làm chính sách', d: 'Để cùng “nói chung một ngôn ngữ” khi bàn về công nghiệp văn hóa.' },
        { t: 'Giảng viên, sinh viên', d: 'Tra cứu theo từng vấn đề như một cuốn cẩm nang gối đầu giường.' },
        { t: 'Doanh nghiệp, người sáng tạo', d: 'Những người then chốt của công nghiệp văn hóa, cần hiểu cách phát triển và khai thác IP.' },
      ],
      journey: [
        { when: '2008', t: 'Bắt đầu nghiên cứu công nghiệp sáng tạo' },
        { when: '2010', t: 'Ý tưởng đầu tiên: cuốn sách 88 câu hỏi cho câu lạc bộ doanh nhân sáng tạo' },
        { when: '2025', t: 'Viết lại từ đầu, mở rộng thành 132 câu hỏi' },
        { when: '12/2026', t: 'Biên tập gần xong, đang thiết kế cùng Alpha Books' },
        { when: '01/2027', t: 'Ra mắt sách' },
      ],
      chapters: [
        { at: '03:40', t: 'Cuốn sách ra đời từ đâu' },
        { at: '06:32', t: 'Khác gì những cuốn sách khác' },
        { at: '10:19', t: 'Hiểu nhầm lớn nhất về công nghiệp văn hóa' },
        { at: '13:15', t: 'Từ 88 lên 132 câu hỏi' },
        { at: '17:18', t: 'IP là gì, khai thác thế nào' },
        { at: '18:28', t: 'Ai nên đọc cuốn sách này' },
        { at: '40:41', t: 'Kỳ vọng của tác giả' },
      ],
    },
    // Talk & sự kiện của tác giả. date: null = chưa chốt lịch (hiện "Sẽ công bố").
    talks: {
      intro: 'Ông Lê Quốc Vinh có nhiều năm chia sẻ về công nghiệp văn hóa, kinh tế sáng tạo, thương hiệu và bản quyền trên báo chí và các diễn đàn ngành. Các buổi talk quanh cuốn sách sẽ đi sâu vào những câu hỏi mà doanh nghiệp, nhà sáng tạo và người làm chính sách đang đặt ra.',
      topics: [
        { title: 'Công nghiệp văn hóa và kinh tế sáng tạo: hỏi – đáp', desc: 'Những khái niệm, cơ hội và vướng mắc chính, đi theo mạch hỏi – đáp của cuốn sách.' },
        { title: 'Bản quyền là tài sản, không chỉ để bảo vệ', desc: 'Quản trị bản quyền như một chuỗi cung ứng quyền để tái sử dụng và khai thác nội dung.' },
        { title: 'Kể câu chuyện Việt Nam một cách liền mạch', desc: 'Vì sao Việt Nam có nhiều câu chuyện hay nhưng chưa có cách kể kết nối.' },
      ],
      events: [
        { kind: 'Ra mắt sách', title: 'Ra mắt “Hỏi – đáp về Công nghiệp văn hóa và Kinh tế sáng tạo”', when: 'Tháng 1/2027', where: 'Thời gian, địa điểm sẽ công bố', status: 'sap-cong-bo' },
        { kind: 'Book Story Podcast', title: 'Tập 4: trò chuyện cùng ông Nguyễn Cảnh Bình', when: 'Đã ghi hình', where: 'Phát trên các kênh Book Story', status: 'da-ghi-hinh', href: '#podcast' },
      ],
    },
    // Báo chí: chỉ đưa bài có thật, đã kiểm tra link. type: 'Phỏng vấn' | 'Bài viết' | 'Trích dẫn'
    press: [
      { outlet: 'Tuổi Trẻ', date: '02/12/2025', type: 'Trích dẫn', title: 'Ngành công nghiệp văn hóa sáng tạo còn khiêm tốn, làm sao kể câu chuyện Việt Nam hấp dẫn hơn?', url: 'https://tuoitre.vn/nganh-cong-nghiep-van-hoa-sang-tao-con-khiem-ton-lam-sao-ke-cau-chuyen-viet-nam-hap-dan-hon-20251202172205527.htm' },
      { outlet: 'TheLeader', date: '03/08/2026', type: 'Bài viết', title: 'Bản quyền không chỉ để bảo vệ', url: 'https://theleader.vn/ban-quyen-khong-chi-de-bao-ve-d47147.html' },
      { outlet: 'TheLeader', date: '23/02/2026', type: 'Bài viết', title: 'Bước ngoặt của niềm tin, công nghệ và trải nghiệm', url: 'https://theleader.vn/buoc-ngoat-cua-niem-tin-cong-nghe-va-trai-nghiem-d44450.html' },
      { outlet: 'TheLeader', date: '30/01/2026', type: 'Bài viết', title: 'Khi văn hoá doanh nghiệp và thương hiệu lệch pha: Bài toán niềm tin', url: 'https://theleader.vn/khi-van-hoa-doanh-nghiep-va-thuong-hieu-lech-pha-bai-toan-niem-tin-d44159.html' },
      { outlet: 'VietTimes', date: '25/06/2025', type: 'Phỏng vấn', title: 'Xuất bản số: Không thể tiếp tục dựa vào lượng lớn người dùng miễn phí', url: 'https://viettimes.vn/xuat-ban-so-khong-the-tiep-tuc-dua-vao-luong-lon-nguoi-dung-mien-phi-post186867.html' },
      { outlet: 'Brands Vietnam', date: '17/09/2013', type: 'Phỏng vấn', title: 'Định danh cho công nghiệp sáng tạo', url: 'https://www.brandsvietnam.com/2734-dinh-danh-cho-cong-nghiep-sang-tao' },
    ],
    // mode: 'preorder' (chưa in, nhận đặt trước) | 'buy' (đã phát hành, mua ngay với giá listPrice)
    mode: 'preorder',
    listPrice: null,
    // Gói doanh nghiệp: giá theo số lượng (VND/bản). null = báo giá theo yêu cầu.
    b2b: {
      minQty: 50,
      perks: ['In logo doanh nghiệp hoặc lời đề tặng ở trang đầu', 'Chữ ký tác giả', 'Hộp quà, thiệp theo nhận diện doanh nghiệp', 'Hoá đơn VAT, giao tận nơi'],
      priceBreaks: [
        { from: 50, price: null },
        { from: 100, price: null },
        { from: 300, price: null },
      ],
      talk: true,
    },
    // Tài trợ / Đồng hành xuất bản: quyền lợi, KHÔNG chia lợi nhuận. amount null = liên hệ.
    sponsor: [
      { id: 'dong-hanh', name: 'Nhà đồng hành', amount: null, perks: ['Tên trong trang cảm ơn của sách', 'Sách có chữ ký tác giả'] },
      { id: 'tai-tro', name: 'Nhà tài trợ', amount: null, perks: ['Logo trong trang cảm ơn của sách', 'Vé dự buổi ra mắt sách', 'Số lượng sách tặng theo thoả thuận'] },
      { id: 'tai-tro-chinh', name: 'Nhà tài trợ chính', amount: null, perks: ['Logo trên bìa sau (theo thoả thuận với NXB)', 'Phát biểu tại buổi ra mắt', 'Talk riêng của tác giả tại doanh nghiệp'] },
    ],
    tiers: [
      { id: 'tieu-chuan', name: 'Gói Tiêu chuẩn', desc: 'Sách + bookmark.', perks: ['Sách in lần đầu', 'Bookmark Book Story'], price: null },
      { id: 'tri-ky', name: 'Gói Tri kỷ', desc: 'Sách có chữ ký tác giả, đánh số, in tên người đặt trước ở trang cuối.', perks: ['Chữ ký tác giả, sách được đánh số', 'In tên bạn ở trang cuối sách', 'Bookmark Book Story'], hot: true, price: null },
      { id: 'dong-hanh', name: 'Gói Đồng hành', desc: 'Gói Tri kỷ + vé dự buổi trò chuyện riêng với tác giả dịp ra mắt sách.', perks: ['Toàn bộ quyền lợi Gói Tri kỷ', 'Vé dự buổi trò chuyện riêng với tác giả dịp ra mắt sách'], price: null },
      { id: 'dac-biet', name: 'Gói Đặc biệt', desc: 'Cho cá nhân hoặc doanh nghiệp đặt số lượng lớn làm quà tặng, kèm talk riêng với tác giả.', perks: ['Từ 50 bản, giá theo số lượng', 'In logo hoặc lời đề tặng riêng trên sách', 'Tên hoặc logo ở trang tri ân của sách', 'Talk riêng 45–60 phút với tác giả', 'Sách có chữ ký tác giả'], price: null, special: true },
    ],
    // Tiến độ làm sách: status = 'xong' | 'dang-lam' | 'chua'. Alpha Books cập nhật ở đây.
    // Bản demo chưa có dữ liệu thật nên để 'chua' (hiển thị "Chờ cập nhật").
    production: [
      { step: 'Nhận bản thảo', status: 'xong' },
      { step: 'Biên tập', status: 'dang-lam' },
      { step: 'Thiết kế bìa & dàn trang', status: 'dang-lam' },
      { step: 'Duyệt morat', status: 'chua' },
      { step: 'In', status: 'chua' },
      { step: 'Ra mắt (dự kiến tháng 1/2027)', status: 'chua' },
    ],
    pickup: [
      { id: 'giao-tan-nha', name: 'Giao tận nhà' },
      { id: 'cua-hang-hn', name: 'Nhận tại cửa hàng Alpha Books – Hà Nội' },
      { id: 'cua-hang-hcm', name: 'Nhận tại cửa hàng Alpha Books – TP.HCM' },
    ],
  },
];

export function getAuthor(slug) {
  return authors.find((a) => a.slug === slug) || null;
}
