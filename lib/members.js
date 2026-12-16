// Tác giả tự đăng ký (không cần đã in sách với Alpha Books). Lưu Blob, bản ghi mới nhất cho mỗi slug thắng.
// status: 'cho-duyet' (mới đăng ký, chưa hiện công khai), 'da-duyet' (hiện trong danh sách tác giả), 'an' (Alpha Books ẩn).
import { listRecords, saveRecord, newId } from './store';
import { getPerson, slugify } from './people';
import { getAuthor } from '@/data/authors';

export const MEMBER_LIMITS = { name: 80, title: 300, bio: 2000, book: 200 };
export const STATUS = { 'cho-duyet': 'Chờ duyệt', 'da-duyet': 'Đã duyệt', an: 'Đã ẩn' };

const safe = async (fn, fb) => { try { return await fn(); } catch (e) { console.error(e); return fb; } };

export async function listMembers() {
  const recs = await safe(() => listRecords('member'), []);
  const seen = new Map();
  for (const r of recs) if (!seen.has(r.slug)) seen.set(r.slug, r);
  return [...seen.values()];
}

export async function getMember(slug) {
  if (!slug) return null;
  return (await listMembers()).find((m) => m.slug === slug) || null;
}

export async function saveMember(prev, patch, by) {
  const rec = { ...(prev || {}), ...patch, id: newId(), createdAt: new Date().toISOString(), by, firstAt: prev?.firstAt || new Date().toISOString() };
  await saveRecord('member', rec);
  return rec;
}

// Slug chưa ai dùng: tên không dấu, trùng thì thêm số.
export async function freeSlug(name) {
  const base = slugify(name) || 'tac-gia';
  const taken = new Set((await listMembers()).map((m) => m.slug));
  for (let i = 1; i < 200; i++) {
    const s = i === 1 ? base : `${base}-${i}`;
    if (!getAuthor(s) && !getPerson(s) && !taken.has(s)) return s;
  }
  return `${base}-${newId()}`;
}

// Cùng dạng với một mục trong danh bạ tác giả (lib/people.js).
export function memberAsPerson(m) {
  return {
    slug: m.slug, name: m.name, alias: '', title: m.title || '', bio: String(m.bio || '').split(/\n{2,}/).map((t) => t.trim()).filter(Boolean),
    books: [], topics: [], raws: [], coauthors: [], photo: null, cover: null, source: 'member', member: true, status: m.status, ownBook: m.book || '',
  };
}

// Tìm tác giả ở mọi nguồn. Mặc định bỏ qua hồ sơ đã ẩn.
export async function findPerson(slug, { hidden = false } = {}) {
  const x = getPerson(slug);
  if (x) return x;
  const m = await getMember(slug);
  if (!m || (!hidden && m.status === 'an')) return null;
  return memberAsPerson(m);
}
