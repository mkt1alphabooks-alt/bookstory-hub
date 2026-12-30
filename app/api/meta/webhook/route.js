import { after } from 'next/server';
import { chuKyDung, docSuKien } from '@/lib/tro-ly/meta';
import { ghiNhan, xuLy } from '@/lib/tro-ly/xuLy';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

// Meta gọi một lần khi nối webhook.
export async function GET(req) {
  const q = new URL(req.url).searchParams;
  const token = process.env.META_VERIFY_TOKEN;
  if (token && q.get('hub.mode') === 'subscribe' && q.get('hub.verify_token') === token) return new Response(q.get('hub.challenge') || '');
  return new Response('Sai mã xác minh', { status: 403 });
}

// Meta chờ tối đa 5 giây, nên ghi nhận xong trả 200 ngay rồi mới soạn câu trả lời.
export async function POST(req) {
  const raw = Buffer.from(await req.arrayBuffer());
  if (!chuKyDung(raw, req.headers.get('x-hub-signature-256'))) return new Response('Sai chữ ký', { status: 401 });
  let body;
  try { body = JSON.parse(raw.toString('utf8')); } catch { return new Response('Dữ liệu không hợp lệ', { status: 400 }); }
  const moi = [];
  for (const ev of docSuKien(body)) if (await ghiNhan(ev)) moi.push(ev);
  if (moi.length) after(() => Promise.all(moi.map((ev) => xuLy(ev).catch((e) => console.error('Trợ lý lỗi', e)))));
  return new Response('OK');
}
