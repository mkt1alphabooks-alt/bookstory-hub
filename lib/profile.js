// Hồ sơ tác giả: giá trị mặc định lấy từ data/authors.js, tác giả tự sửa qua khu làm việc (lưu Blob, bản mới nhất thắng).
import { listRecords } from './store';
import { getAuthor } from '@/data/authors';
import { podcasts } from '@/data/podcasts';
import { htxb } from '@/data/htxb';
import { currentUser } from './session';
import { findPerson } from './members';

export const LIMITS = { title: 300, quote: 180, bio: 4000, backstory: 3000, url: 300 };
export const SOCIALS = [['facebook', 'Facebook'], ['instagram', 'Instagram'], ['tiktok', 'TikTok'], ['youtube', 'YouTube'], ['linkedin', 'LinkedIn'], ['web', 'Website'], ['email', 'Email']];

// Có hồ sơ tác giả với slug này không (tác giả chiến dịch hoặc tác giả trong danh bạ).
export const isAuthorSlug = async (slug) => !!(getAuthor(slug) || (await findPerson(slug)));

const safe = async (fn, fb) => { try { return await fn(); } catch (e) { console.error(e); return fb; } };

export function defaults(a) {
  const pod = podcasts.find((p) => p.slug === a.slug || p.guest === a.name);
  return {
    title: a.roles?.[0] || '',
    quote: a.story?.quotes?.[0]?.q?.slice(0, LIMITS.quote) || '',
    bio: (a.bio || []).join('\n\n'),
    backstory: '',
    video: pod?.videoUrl || '',
    audio: '',
    socials: {},
    avatar: a.photo,
    cover: a.podcastPhoto || a.photo,
  };
}

export function personDefaults(x) {
  return {
    title: [x.title, x.alias].filter(Boolean).join(' · ').slice(0, LIMITS.title),
    quote: '', bio: (x.bio || []).join('\n\n').slice(0, LIMITS.bio), backstory: '', video: '', audio: '', socials: {},
    avatar: x.photo || null, cover: x.cover || null,
  };
}

export async function getProfile(slug) {
  const a = getAuthor(slug);
  const x = a ? null : await findPerson(slug, { hidden: true });
  if (!a && !x) return null;
  const base = a ? defaults(a) : personDefaults(x);
  const recs = await safe(() => listRecords(`profile/${slug}`), []);
  const last = recs[0];
  const p = { ...base, ...(last?.data || {}) };
  if (last?.data?.avatarData) p.avatar = `/api/profile/img?tg=${slug}&k=avatar&v=${last.id}`;
  if (last?.data?.coverData) p.cover = `/api/profile/img?tg=${slug}&k=cover&v=${last.id}`;
  delete p.avatarData; delete p.coverData;
  p.updatedAt = last?.createdAt || null;
  p.updatedBy = last?.by || null;
  return p;
}

export async function getImage(slug, k) {
  const recs = await safe(() => listRecords(`profile/${slug}`), []);
  return recs[0]?.data?.[`${k}Data`] || null;
}

export function worksOf(a) {
  const fold = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const n = fold(a.name);
  const others = htxb.filter((b) => fold(b.author || '').includes(n));
  return { campaign: a.book, others };
}

// Thư độc giả kèm trạng thái duyệt / trả lời mới nhất.
export async function getMail(slug) {
  const [mails, mods] = await Promise.all([safe(() => listRecords(`mail/${slug}`), []), safe(() => listRecords(`mailmod/${slug}`), [])]);
  const st = {};
  for (const m of [...mods].reverse()) st[m.mailId] = { ...(st[m.mailId] || {}), ...m.set, at: m.createdAt };
  return mails.map((m) => ({ ...m, approved: !!st[m.id]?.approved, reply: st[m.id]?.reply || '', hidden: !!st[m.id]?.hidden }));
}

export async function getFollowers(slug) { return safe(() => listRecords(`follow/${slug}`), []); }

// Ai được sửa hồ sơ của tác giả này: chính tác giả, quản trị, kinh doanh & biên tập.
export async function canEdit(slug) {
  const u = await currentUser();
  if (!u) return null;
  if (u.role === 'tac-gia' && u.slug === slug) return u;
  if (u.role === 'quan-tri' || u.role === 'kinh-doanh') return u;
  return null;
}

// Vị trí và độ phóng ảnh bìa tác giả đã chỉnh trong khu làm việc.
export function coverStyle(p) {
  const c = p?.coverPos;
  if (!c) return undefined;
  return { objectPosition: `${c.x}% ${c.y}%`, transform: c.z > 1 ? `scale(${c.z})` : undefined, transformOrigin: `${c.x}% ${c.y}%` };
}
