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
