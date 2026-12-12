import { put, list, get } from '@vercel/blob';
import { randomBytes } from 'node:crypto';

export function newId() { return randomBytes(4).toString('hex'); }

export async function saveRecord(prefix, rec) {
  const path = `${prefix}/${rec.createdAt.replace(/[:.]/g, '-')}-${rec.id}.json`;
  await put(path, JSON.stringify(rec), { access: 'private', contentType: 'application/json', addRandomSuffix: false });
  return rec;
}

export async function listRecords(prefix) {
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
