import { getHtxb } from '@/data/htxb';

// Lấy file PDF đọc thử của một cuốn sách từ Google Drive để trình lật trang trên trang sách đọc được
// (trình duyệt không tự tải trực tiếp từ Drive được). Chỉ phục vụ đúng file đã khai báo trong dữ liệu sách.
export const runtime = 'nodejs';

export async function GET(req) {
  const slug = new URL(req.url).searchParams.get('b') || '';
  const b = getHtxb(slug);
  const id = b && /drive\.google\.com\/file\/d\/([\w-]+)/.exec(b.sample || '')?.[1];
  if (!id) return new Response('Không có bản đọc thử.', { status: 404 });
  const urls = [
    `https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t`,
    `https://drive.google.com/uc?export=download&id=${id}`,
  ];
  for (const u of urls) {
    try {
      const r = await fetch(u, { redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 BookStoryHub' } });
      if (!r.ok || !r.body) continue;
      // Đọc khúc đầu để chắc đây là file PDF (bắt đầu bằng "%PDF"), rồi chuyển tiếp dạng luồng, không giữ cả file trong bộ nhớ.
      const reader = r.body.getReader();
      const first = await reader.read();
      const h = first.value || new Uint8Array();
      if (!(h[0] === 0x25 && h[1] === 0x50 && h[2] === 0x44 && h[3] === 0x46)) { reader.cancel().catch(() => {}); continue; }
      const stream = new ReadableStream({
        start(c) { c.enqueue(h); },
        async pull(c) { const { done, value } = await reader.read(); if (done) c.close(); else c.enqueue(value); },
        cancel() { reader.cancel().catch(() => {}); },
      });
      const headers = { 'content-type': 'application/pdf', 'cache-control': 'public, max-age=3600, s-maxage=604800, stale-while-revalidate=86400' };
      return new Response(stream, { headers });
    } catch (e) { console.error('doc-thu', slug, e); }
  }
  return new Response('Chưa tải được bản đọc thử.', { status: 502 });
}
