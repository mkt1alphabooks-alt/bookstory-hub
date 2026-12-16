import { get } from '@vercel/blob';
import { LOCAL } from '@/lib/media';

const TYPES = { webp: 'image/webp', jpg: 'image/jpeg', png: 'image/png', gif: 'image/gif', mp4: 'video/mp4', webm: 'video/webm', mov: 'video/quicktime' };

// Phục vụ ảnh/video bài đăng (chỉ thư mục postmedia/). Hỗ trợ Range để tua video.
export async function GET(req) {
  const p = new URL(req.url).searchParams.get('p') || '';
  if (!p.startsWith('postmedia/') || p.includes('..') || !/^[\w\-./]+$/.test(p)) return new Response('Not found', { status: 404 });
  const range = req.headers.get('range');
  const ext = p.split('.').pop().toLowerCase();
  if (LOCAL) return localServe(p, range, TYPES[ext]);
  try {
    const r = await get(p, { access: 'private', headers: range ? { range } : {} });
    if (!r || !r.stream) return new Response('Not found', { status: 404 });
    const h = new Headers({ 'content-type': r.blob.contentType || TYPES[ext] || 'application/octet-stream', 'cache-control': 'public, max-age=31536000, immutable', 'accept-ranges': 'bytes' });
    const cr = r.headers.get('content-range'); const cl = r.headers.get('content-length');
    if (cl) h.set('content-length', cl);
    if (cr) h.set('content-range', cr);
    return new Response(r.stream, { status: cr ? 206 : 200, headers: h });
  } catch (e) {
    console.error(e);
    return new Response('Error', { status: 502 });
  }
}

async function localServe(p, range, type) {
  const fs = await import('node:fs/promises');
  let buf;
  try { buf = await fs.readFile(`${LOCAL}/_media/${p}`); } catch { return new Response('Not found', { status: 404 }); }
  const h = { 'content-type': type || 'application/octet-stream', 'accept-ranges': 'bytes' };
  const m = /bytes=(\d*)-(\d*)/.exec(range || '');
  if (m) {
    const s = m[1] ? +m[1] : 0, e = m[2] ? Math.min(+m[2], buf.length - 1) : buf.length - 1;
    return new Response(buf.subarray(s, e + 1), { status: 206, headers: { ...h, 'content-range': `bytes ${s}-${e}/${buf.length}`, 'content-length': String(e - s + 1) } });
  }
  return new Response(buf, { headers: { ...h, 'content-length': String(buf.length) } });
}
