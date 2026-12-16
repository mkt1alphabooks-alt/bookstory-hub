import { isAuthorSlug } from '@/lib/profile';
import { getImage } from '@/lib/profile';

export async function GET(req) {
  const sp = new URL(req.url).searchParams;
  const slug = sp.get('tg') || '', k = sp.get('k');
  if (!(await isAuthorSlug(slug)) || !['avatar', 'cover'].includes(k)) return new Response('Not found', { status: 404 });
  const d = await getImage(slug, k);
  const m = d && /^data:(image\/[a-z]+);base64,(.+)$/.exec(d);
  if (!m) return new Response('Not found', { status: 404 });
  return new Response(Buffer.from(m[2], 'base64'), { headers: { 'content-type': m[1], 'cache-control': 'public, max-age=31536000, immutable' } });
}
