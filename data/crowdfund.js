// Dự án sách gây quỹ từ lúc chưa triển khai. Câu chuyện, tác giả lấy từ Book Story Podcast.
// Mục tiêu, mức ủng hộ, mốc mở rộng là SỐ MINH HOẠ, chờ Alpha Books chốt trước khi nhận tiền thật.
import { podcasts } from './podcasts';

export const rewards = [
  { id: 'tu-do', name: 'Ủng hộ tự do', price: 50000, free: true, perks: ['Tên bạn trong danh sách người ủng hộ trên trang dự án', 'Cập nhật tiến độ viết sách qua email'] },
  { id: 'ban-doc-som', name: 'Bạn đọc sớm', price: 199000, perks: ['1 cuốn sách in lần đầu', 'Đọc trước 1 chương bản thảo', 'Tên bạn trong danh sách người ủng hộ'] },
  { id: 'tri-ky', name: 'Tri kỷ', price: 450000, hot: true, perks: ['1 cuốn sách có chữ ký tác giả, đánh số', 'In tên bạn ở trang tri ân', 'Bookmark Book Story'] },
  { id: 'dong-hanh', name: 'Đồng hành', price: 1500000, perks: ['Toàn bộ quyền lợi gói Tri kỷ', 'Gặp tác giả trong buổi trò chuyện riêng dịp ra mắt', '3 cuốn sách tặng người thân'] },
  { id: 'dac-biet', name: 'Đặc biệt', price: 15000000, special: true, perks: ['50 cuốn sách in logo hoặc lời đề tặng riêng', 'Tên hoặc logo ở trang tri ân', 'Talk riêng 45–60 phút với tác giả', 'Dành cho cá nhân hoặc doanh nghiệp'] },
];

export const stretch = [
  { pc: 100, t: 'Sách được viết, biên tập và in lần đầu' },
  { pc: 150, t: 'Thêm bản sách nói do chính tác giả đọc' },
  { pc: 200, t: 'In thêm phiên bản bìa cứng giới hạn' },
];

const extra = {
  'nguyen-xuan-bach': { goal: 150000000, days: 45, pitch: 'Cuốn sách kể chuyện về nghề L&D: làm sao để việc học trong doanh nghiệp tạo ra hiệu suất thật.' },
  'diem-hang': { goal: 120000000, days: 45, pitch: 'Hành trình từ vai diễn quen thuộc đến người kể chuyện bằng sắc màu cùng trẻ em.' },
  'phan-ngoc-minh': { goal: 120000000, days: 45, pitch: 'Từ ngành thư viện, những năm ở Nhật đến hơn 20 năm khởi nghiệp và một gallery ở Hội An.' },
};

export const projects = podcasts.filter((p) => p.notify).map((p) => ({
  slug: p.notify,
  ...extra[p.notify],
  title: p.bookTitle,
  status: p.bookStatus,
  author: p.guest,
  role: p.role,
  summary: p.summary,
  ep: p.ep,
  epTitle: p.title,
  photo: `/img/g-${p.photo.split('/').pop()}`,
  hero: p.photo,
  cover: p.cover,
}));

export const getProject = (slug) => projects.find((x) => x.slug === slug) || null;
export const getReward = (id) => rewards.find((r) => r.id === id) || null;
