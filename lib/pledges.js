import { listRecords } from './store';

// Tổng ủng hộ của một dự án. Lỗi kho dữ liệu thì trả về 0 để trang vẫn hiển thị.
export async function getPledges(slug) {
  try { return await listRecords(`pledge/${slug}`); } catch { return []; }
}
export function sumPledges(list) {
  return { raised: list.reduce((s, x) => s + (x.amount || 0), 0), backers: list.length };
}
