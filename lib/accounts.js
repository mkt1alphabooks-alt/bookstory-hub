// Tài khoản LMS bản demo. Chỉ lưu mã băm scrypt, không lưu mật khẩu.
import { scryptSync, timingSafeEqual } from 'node:crypto';

export const ROLES = {
  'quan-tri': { label: 'Quản trị Alpha Books', short: 'Quản trị', desc: 'Xem và quản lý toàn bộ: đơn hàng mọi tác giả, yêu cầu doanh nghiệp, bản thảo, kiểm thử, tài khoản.' },
  'kinh-doanh': { label: 'Kinh doanh & biên tập', short: 'Kinh doanh', desc: 'Theo dõi đơn đặt trước, yêu cầu doanh nghiệp, bản thảo gửi về và báo cáo của từng tác giả.' },
  'tac-gia': { label: 'Tác giả', short: 'Tác giả', desc: 'Đăng nhập bằng email. Sửa hồ sơ, đăng bài, mở đặt trước hoặc đặt trước tái bản, xem đơn và thư độc giả của mình.' },
  'kiem-thu': { label: 'Kiểm thử viên', short: 'Kiểm thử', desc: 'Làm các ca kiểm thử, ghi kết quả, báo lỗi và đề xuất, xem tiến độ xử lý.' },
  'ky-thuat': { label: 'Kỹ thuật', short: 'Kỹ thuật', desc: 'Nhận lỗi, cập nhật trạng thái và phản hồi kỹ thuật, xem kết quả kiểm thử.' },
};

export const accounts = [
  { u: "admin", name: "Quản trị Alpha Books", role: "quan-tri", slug: null, salt: '51f2a9355dc4ba60c3622dc7019a0b10', hash: '205452e803f3da9a3b1c41e782b1f0bb53da224bbd127fe19895f4ec8c2b3f43' },
  { u: "kinhdoanh", name: "Phòng Kinh doanh", role: "kinh-doanh", slug: null, salt: '8e65dcc8f3caceaedd4e40dcbcd3db59', hash: 'b0bfd3b383340e62dcb73cc165aa2e56d5ac7cbd16e6d417e13cd1e53e15c2b8' },
  { u: "vinh", name: "Lê Quốc Vinh", role: "tac-gia", slug: "le-quoc-vinh", salt: '0abebff8b8f696e08d270f71d87278eb', hash: '2c702df2e445900d515b918c3d12ddc09163c110b21236037bb0f3682356fba9' },
  { u: "kiemthu", name: "Kiểm thử viên", role: "kiem-thu", slug: null, salt: '907bb9a6da4ed535abe8ed45f4526cb6', hash: '2a868b82929169d752142d0044e8390a10d3a90a676e65c163583e25e2d74913' },
  { u: "kythuat", name: "Đội kỹ thuật", role: "ky-thuat", slug: null, salt: '0b35130564001ae5d9a2a23831a66613', hash: 'd84839b5e70ab777236c94d20fe2b45942deab9654de3398b13d7204f5673f8b' },
];

export function findAccount(u) { return accounts.find((a) => a.u === String(u || '').trim().toLowerCase()) || null; }

export function verify(u, password) {
  const a = findAccount(u);
  if (!a || !password) return null;
  const h = scryptSync(String(password), a.salt, 32);
  const exp = Buffer.from(a.hash, 'hex');
  return h.length === exp.length && timingSafeEqual(h, exp) ? a : null;
}
