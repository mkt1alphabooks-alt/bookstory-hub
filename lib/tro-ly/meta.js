import { createHmac, timingSafeEqual } from 'node:crypto';

const BASE = () => `https://graph.facebook.com/${process.env.META_GRAPH_VERSION || 'v25.0'}`;

export function chuKyDung(raw, header) {
  const s = process.env.META_APP_SECRET;
  if (!s || !header) return false;
  const a = Buffer.from(header);
  const b = Buffer.from(`sha256=${createHmac('sha256', s).update(raw).digest('hex')}`);
  return a.length === b.length && timingSafeEqual(a, b);
}

async function goi(path, body) {
  const r = await fetch(`${BASE()}/${path}`, {
    method: body ? 'POST' : 'GET',
    headers: { authorization: `Bearer ${process.env.META_PAGE_TOKEN}`, ...(body ? { 'content-type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(15_000),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error(`Facebook từ chối (${r.status}): ${j.error?.message || 'không rõ lý do'}`);
  return j;
}

export const guiTin = (psid, text) => goi(`${process.env.META_PAGE_ID}/messages`, { recipient: { id: psid }, messaging_type: 'RESPONSE', message: { text } });
// Mỗi bình luận chỉ được nhắn riêng một lần, trong 7 ngày.
export const nhanRieng = (commentId, text) => goi(`${process.env.META_PAGE_ID}/messages`, { recipient: { comment_id: commentId }, message: { text } });
export const traLoiBinhLuan = (commentId, text) => goi(`${commentId}/comments`, { message: text });
export const noiDungBai = async (postId) => (await goi(`${postId}?fields=message`)).message || '';

// Đổi gói webhook của Meta thành danh sách sự kiện gọn.
export function docSuKien(body) {
  const PAGE = process.env.META_PAGE_ID, APP = process.env.META_APP_ID;
  const out = [];
  if (body?.object !== 'page') return out;
  for (const e of body.entry || []) {
    if (String(e.id) !== PAGE) continue;
    for (const m of e.messaging || []) {
      const msg = m.message;
      if (!msg?.mid) continue;
      const t = new Date(m.timestamp || Date.now()).toISOString();
      if (msg.is_echo) {
        // Tin do chính công cụ gửi thì bỏ; tin do người trong nhóm gửi thì ghi lại để công cụ nhường.
        if (APP && String(msg.app_id) === APP) continue;
        out.push({ loai: 'nguoi', id: msg.mid, khach: m.recipient?.id, text: msg.text || '[tệp đính kèm]', t });
      } else {
        out.push({ loai: 'tin_nhan', id: msg.mid, khach: m.sender?.id, text: msg.text || '', dinhKem: !!msg.attachments?.length, t });
      }
    }
    for (const c of e.changes || []) {
      const v = c.value || {};
      if (c.field !== 'feed' || v.item !== 'comment' || v.verb !== 'add' || !v.comment_id) continue;
      if (String(v.from?.id) === PAGE) continue;
      out.push({ loai: 'binh_luan', id: v.comment_id, khach: v.from?.id || v.comment_id, ten: v.from?.name || '', baiViet: v.post_id, text: v.message || '', dinhKem: !v.message, t: new Date((v.created_time || Date.now() / 1000) * 1000).toISOString() });
    }
  }
  return out.filter((x) => x.khach);
}
