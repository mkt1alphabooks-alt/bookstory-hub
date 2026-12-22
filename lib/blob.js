// Lớp lưu trữ chung: cùng cách gọi put/list/get như @vercel/blob.
// Đặt STORAGE=r2 khi chạy trên Cloudflare để dùng kho R2 (binding BS_STORE); mặc định vẫn là Vercel Blob.

const R2 = process.env.STORAGE === 'r2';
// Nạp @vercel/blob chỉ khi cần: thư viện này kéo theo undici (WebAssembly) không chạy được trên Cloudflare.
const vercel = () => import('@vercel/blob');

async function bucket() {
  const { getCloudflareContext } = await import('@opennextjs/cloudflare');
  const { env } = await getCloudflareContext({ async: true });
  if (!env.BS_STORE) throw new Error('Thiếu kho R2 (binding BS_STORE).');
  return env.BS_STORE;
}

export async function put(pathname, body, opts = {}) {
  if (!R2) return (await vercel()).put(pathname, body, opts);
  const b = await bucket();
  await b.put(pathname, body, { httpMetadata: { contentType: opts.contentType || 'application/octet-stream' } });
  return { pathname };
}

export async function list({ prefix, cursor, limit = 1000 } = {}) {
  if (!R2) return (await vercel()).list({ prefix, cursor, limit });
  const b = await bucket();
  const r = await b.list({ prefix, cursor, limit });
  return { blobs: r.objects.map((o) => ({ pathname: o.key, size: o.size })), hasMore: r.truncated, cursor: r.truncated ? r.cursor : undefined };
}

export async function get(pathname, opts = {}) {
  if (!R2) return (await vercel()).get(pathname, opts);
  const b = await bucket();
  const range = opts.headers?.range;
  const o = await b.get(pathname, range ? { range: new Headers({ range }) } : undefined);
  if (!o) return null;
  const h = new Headers();
  if (o.range && range) {
    const off = o.range.offset ?? 0;
    const len = o.range.length ?? o.size - off;
    h.set('content-range', `bytes ${off}-${off + len - 1}/${o.size}`);
    h.set('content-length', String(len));
  } else h.set('content-length', String(o.size));
  return { stream: o.body, blob: { contentType: o.httpMetadata?.contentType }, headers: h };
}

export const isR2 = R2;
