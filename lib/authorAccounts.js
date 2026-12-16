// Tài khoản tác giả đăng nhập bằng email. Alpha Books cấp, lưu Blob (mã băm scrypt, bản ghi mới nhất cho mỗi email thắng).
import { scryptSync, randomBytes, timingSafeEqual } from 'node:crypto';
import { listRecords, saveRecord, newId } from './store';
import { getPerson } from './people';

export const normEmail = (e) => String(e || '').trim().toLowerCase();
export const isEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normEmail(e));
export function newPassword() {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
  return [...randomBytes(10)].map((b) => abc[b % abc.length]).join('');
}
const hashOf = (pw, salt) => scryptSync(String(pw), salt, 32).toString('hex');

export async function listAuthorAccounts() {
  let recs = [];
  try { recs = await listRecords('authacct'); } catch (e) { console.error(e); }
  const seen = new Map();
  for (const r of recs) if (!seen.has(r.email)) seen.set(r.email, r);
  return [...seen.values()];
}

export async function findAuthorAccount(email) {
  const e = normEmail(email);
  if (!isEmail(e)) return null;
  const all = await listAuthorAccounts();
  return all.find((a) => a.email === e) || null;
}

// Ghi một bản mới cho email (cấp, cấp lại mật khẩu, khoá, đổi mật khẩu).
export async function writeAuthorAccount({ email, slug, active = true, password, by, prev, name }) {
  const salt = randomBytes(16).toString('hex');
  const rec = {
    id: newId(), createdAt: new Date().toISOString(), email: normEmail(email), slug, name: name || getPerson(slug)?.name || prev?.name || slug,
    active, by, salt: password ? salt : prev?.salt, hash: password ? hashOf(password, salt) : prev?.hash,
    firstAt: prev?.firstAt || new Date().toISOString(),
  };
  await saveRecord('authacct', rec);
  return rec;
}

export async function verifyAuthor(email, password) {
  const a = await findAuthorAccount(email);
  if (!a || !a.active || !password || !a.hash) return null;
  const h = Buffer.from(hashOf(password, a.salt), 'hex');
  const exp = Buffer.from(a.hash, 'hex');
  return h.length === exp.length && timingSafeEqual(h, exp) ? a : null;
}

// Dạng tài khoản dùng chung với lib/accounts.js
export const asUser = (a) => ({ u: a.email, name: a.name, role: 'tac-gia', slug: a.slug, email: a.email });
