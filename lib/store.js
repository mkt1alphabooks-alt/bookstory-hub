import { put, list, get } from '@vercel/blob';
import { randomBytes } from 'node:crypto';

export function newId() { return randomBytes(4).toString('hex'); }

// Chỉ dùng khi chạy thử trên máy: đặt LOCAL_STORE_DIR để lưu file JSON thay cho Vercel Blob.
const LOCAL = process.env.LOCAL_STORE_DIR;
async function localSave(path, rec) {
  const fs = await import('node:fs/promises');
  const full = `${LOCAL}/${path}`;
  await fs.mkdir(full.slice(0, full.lastIndexOf('/')), { recursive: true });
  await fs.writeFile(full, JSON.stringify(rec));
}
async function localList(prefix) {
  const fs = await import('node:fs/promises');
  const out = [];
  async function walk(d) {
    let es = [];
    try { es = await fs.readdir(d, { withFileTypes: true }); } catch { return; }
    for (const e of es) { const f = `${d}/${e.name}`; if (e.isDirectory()) await walk(f); else out.push(JSON.parse(await fs.readFile(f, 'utf8'))); }
  }
  await walk(`${LOCAL}/${prefix}`);
  return out.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function saveRecord(prefix, rec) {
  if (LOCAL) { await localSave(`${prefix}/${rec.createdAt.replace(/[:.]/g, '-')}-${rec.id}.json`, rec); return rec; }
  const path = `${prefix}/${rec.createdAt.replace(/[:.]/g, '-')}-${rec.id}.json`;
  await put(path, JSON.stringify(rec), { access: 'private', contentType: 'application/json', addRandomSuffix: false });
  return rec;
}

export async function listRecords(prefix) {
  if (LOCAL) return localList(prefix);
  const blobs = [];
  let cursor;
  do {
    const page = await list({ prefix: `${prefix}/`, cursor, limit: 1000 });
    blobs.push(...page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  const recs = await Promise.all(blobs.map(async (b) => {
    const r = await get(b.pathname, { access: 'private', useCache: false });
    if (!r || !r.stream) return null;
    try { return JSON.parse(await new Response(r.stream).text()); } catch { return null; }
  }));
  return recs.filter(Boolean).sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}
