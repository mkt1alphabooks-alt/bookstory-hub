import { put, list, get } from '@vercel/blob';
import { cookies } from 'next/headers';
import { timingSafeEqual, randomBytes } from 'node:crypto';
import { isAdmin } from './admin';
import { currentUser, hasRole } from './session';

export const QA_COOKIE = 'bs_qa';
export const TESTER_COOKIE = 'bs_tester';

export function qaKeyMatches(key) {
  const exp = process.env.QA_KEY;
  if (!exp || !key) return false;
  const a = Buffer.from(String(key)), b = Buffer.from(exp);
  return a.length === b.length && timingSafeEqual(a, b);
}
// Sửa trạng thái lỗi và phản hồi: quản trị, kỹ thuật, hoặc người vào bằng mã kiểm thử chung.
export async function canFixQA() {
  if (await isAdmin()) return true;
  if (await hasRole('ky-thuat')) return true;
  const jar = await cookies();
  return qaKeyMatches(jar.get(QA_COOKIE)?.value);
}
export async function canQA() {
  if (await isAdmin()) return true;
  if (await hasRole('ky-thuat', 'kiem-thu')) return true;
  const jar = await cookies();
  return qaKeyMatches(jar.get(QA_COOKIE)?.value);
}
export async function testerName() {
  const u = await currentUser();
  if (u && (u.role === 'kiem-thu' || u.role === 'ky-thuat')) {
    const jar0 = await cookies();
    const v0 = jar0.get(TESTER_COOKIE)?.value;
    if (v0) return decodeURIComponent(v0);
    return u.name;
  }
  const jar = await cookies();
  const v = jar.get(TESTER_COOKIE)?.value;
  return v ? decodeURIComponent(v) : '';
}

export const STATUSES = ['Mới', 'Đang xử lý', 'Đã sửa – chờ kiểm tra lại', 'Đã kiểm tra – OK', 'Chưa sửa được', 'Không sửa'];
export const OPEN = new Set(['Mới', 'Đang xử lý', 'Chưa sửa được']);
export const SEVERITY = ['Nghiêm trọng', 'Cao', 'Trung bình', 'Thấp'];
export const RESULTS = ['Chưa thử', 'Đạt', 'Không đạt', 'Bỏ qua'];

async function readJSON(pathname) {
  const r = await get(pathname, { access: 'private', useCache: false });
  if (!r || !r.stream) return null;
  try { return JSON.parse(await new Response(r.stream).text()); } catch { return null; }
}
async function writeJSON(pathname, data) {
  await put(pathname, JSON.stringify(data), { access: 'private', contentType: 'application/json', addRandomSuffix: false, allowOverwrite: true });
}
async function listAll(prefix) {
  const blobs = [];
  let cursor;
  do {
    const page = await list({ prefix, cursor, limit: 1000 });
    blobs.push(...page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return blobs;
}

/* ---------- Lỗi & đề xuất ---------- */
export async function createReport(rec, images) {
  const id = randomBytes(5).toString('hex');
  const existing = await listAll('qa/bug/');
  const n = existing.length + 1;
  const code = 'L-' + String(n).padStart(3, '0');
  const imgs = [];
  for (let i = 0; i < images.length; i++) {
    const name = `${id}-${i + 1}.jpg`;
    await put(`qa/img/${name}`, images[i], { access: 'private', contentType: 'image/jpeg', addRandomSuffix: false });
    imgs.push(name);
  }
  const full = { ...rec, id, code, n, images: imgs, status: 'Mới', techReply: '', ownerReply: '', createdAt: new Date().toISOString() };
  await writeJSON(`qa/bug/${id}.json`, full);
  return full;
}
export async function listReports() {
  const blobs = await listAll('qa/bug/');
  const recs = await Promise.all(blobs.map((b) => readJSON(b.pathname)));
  return recs.filter(Boolean).sort((a, b) => b.n - a.n);
}
export async function updateReport(id, patch) {
  if (!/^[a-f0-9]{10}$/.test(id)) throw new Error('bad id');
  const cur = await readJSON(`qa/bug/${id}.json`);
  if (!cur) throw new Error('not found');
  const next = { ...cur, ...patch, updatedAt: new Date().toISOString() };
  await writeJSON(`qa/bug/${id}.json`, next);
  return next;
}
export async function readImage(name) {
  if (!/^[a-f0-9]{10}-\d{1,2}\.jpg$/.test(name)) return null;
  const r = await get(`qa/img/${name}`, { access: 'private', useCache: false });
  return r?.stream || null;
}

/* ---------- Kết quả kiểm thử ---------- */
const slugify = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
export async function saveResult(tc, tester, data) {
  const key = `qa/result/${tc}__${slugify(tester)}.json`;
  const rec = { tc, tester, ...data, updatedAt: new Date().toISOString() };
  await writeJSON(key, rec);
  return rec;
}
export async function listResults() {
  const blobs = await listAll('qa/result/');
  return (await Promise.all(blobs.map((b) => readJSON(b.pathname)))).filter(Boolean);
}
