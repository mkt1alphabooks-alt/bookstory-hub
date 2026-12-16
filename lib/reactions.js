import { listRecords } from './store';

// Bộ cảm xúc kiểu Lark: chip emoji kèm số lượng, bấm lần nữa để bỏ.
export const REACTIONS = ['👍', '❤️', '👏', '😂', '😮', '😢', '🙏', '🔥', '🎉', '💯', '✅', '📚', '💡', '🌱', '🤝', '👀'];
export const QUICK = ['👍', '❤️', '👏', '🔥', '🙏'];

// Trả về { [postId]: { [emoji]: count } } từ nhật ký bật/tắt, lấy trạng thái mới nhất của mỗi người đọc.
export async function reactionCounts(slug) {
  let recs = [];
  try { recs = await listRecords(`react/${slug}`); } catch { return {}; }
  const seen = new Set(); const out = {};
  for (const r of recs) { // mới nhất trước
    const k = `${r.postId}|${r.emoji}|${r.rid}`;
    if (seen.has(k)) continue;
    seen.add(k);
    if (!r.on) continue;
    (out[r.postId] ||= {})[r.emoji] = ((out[r.postId] || {})[r.emoji] || 0) + 1;
  }
  return out;
}
