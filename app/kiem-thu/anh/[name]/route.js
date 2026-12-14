import { canQA, readImage } from '@/lib/qa';

export const dynamic = 'force-dynamic';

export async function GET(_req, { params }) {
  if (!(await canQA())) return new Response('Không có quyền', { status: 403 });
  const { name } = await params;
  const stream = await readImage(name);
  if (!stream) return new Response('Không tìm thấy', { status: 404 });
  return new Response(stream, { headers: { 'Content-Type': 'image/jpeg', 'Cache-Control': 'private, max-age=3600' } });
}
