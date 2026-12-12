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
      publisher: 'Alpha Books – NXB Dân Trí',
      imprint: 'Alpha Books',
      launch: 'Tháng 1/2027',
      intro:
        'Công nghiệp văn hóa và kinh tế sáng tạo đang được nhắc đến ở khắp nơi, nhưng không phải ai cũng hiểu rõ chúng là gì và vận hành ra sao. Cuốn sách được viết dưới dạng hỏi – đáp, đi thẳng vào những câu hỏi mà người làm nghề, doanh nghiệp và người trẻ thường đặt ra.',
      threshold: 200,
      cover: '/img/bia-le-quoc-vinh.jpg',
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
      { id: 'tieu-chuan', name: 'Gói Tiêu chuẩn', desc: 'Sách + bookmark.', price: null },
      { id: 'tri-ky', name: 'Gói Tri kỷ', desc: 'Sách có chữ ký tác giả, đánh số, in tên người đặt trước ở trang cuối.', price: null },
      { id: 'dong-hanh', name: 'Gói Đồng hành', desc: 'Gói Tri kỷ + vé dự buổi trò chuyện riêng với tác giả dịp ra mắt sách.', price: null },
    ],
    // Tiến độ làm sách: status = 'xong' | 'dang-lam' | 'chua'. Alpha Books cập nhật ở đây.
    // Bản demo chưa có dữ liệu thật nên để 'chua' (hiển thị "Chờ cập nhật").
    production: [
      { step: 'Nhận bản thảo', status: 'chua' },
      { step: 'Biên tập', status: 'chua' },
      { step: 'Thiết kế bìa & dàn trang', status: 'chua' },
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
