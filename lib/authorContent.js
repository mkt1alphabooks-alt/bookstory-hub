// Bài viết và chiến dịch đặt trước do tác giả tự mở trong khu làm việc.
import { listRecords } from './store';
import { getHtxb } from '@/data/htxb';
import { getPerson } from './people';
import { getAuthor } from '@/data/authors';

const safe = async (fn, fb) => { try { return await fn(); } catch (e) { console.error(e); return fb; } };

export const POST_KINDS = { 'bai-viet': 'Bài viết', 'hau-truong': 'Hậu trường viết sách', 'trich-doan': 'Trích đoạn', 'video': 'Video chia sẻ' };
export const PERKS = { 'chu-ky': 'Sách có chữ ký tác giả', 'loi-tua': 'Lời tựa mới cho lần in này', 'ten': 'In tên người đặt trước trong sách', 'gap': 'Buổi gặp, ký tặng cùng tác giả' };
export const CAMPAIGN_KINDS = { 'tai-ban': 'Đặt trước tái bản', 'moi': 'Đặt trước sách mới' };
export const MIN_COPIES = 50, MAX_COPIES = 100;

function applyMods(items, mods, key) {
  const st = {};
  for (const m of [...mods].reverse()) st[m[key]] = { ...(st[m[key]] || {}), ...m.set };
  return items.map((x) => ({ ...x, ...(st[x.id] || {}) }));
}

export async function getPosts(slug, { all = false } = {}) {
  const [posts, mods] = await Promise.all([safe(() => listRecords(`post/${slug}`), []), safe(() => listRecords(`postmod/${slug}`), [])]);
  const list = applyMods(posts, mods, 'postId');
  return all ? list : list.filter((p) => !p.hidden);
}

export async function campaignOrders(id) { return safe(() => listRecords(`corder/${id}`), []); }

function decorate(c) {
  const b = c.book ? getHtxb(c.book) : null;
  const who = getPerson(c.slug) || getAuthor(c.slug);
  return { ...c, bookTitle: b?.title || c.title, cover: c.cover || b?.cover || null, authorName: who?.name || c.slug };
}

export async function getCampaigns(slug, { withOrders = true } = {}) {
  const [cs, mods] = await Promise.all([safe(() => listRecords(`campaign/${slug}`), []), safe(() => listRecords(`campaignmod/${slug}`), [])]);
  const list = applyMods(cs, mods, 'campaignId').map(decorate);
  if (!withOrders) return list;
  return Promise.all(list.map(async (c) => {
    const os = await campaignOrders(c.id);
    return { ...c, orders: os, copies: os.reduce((s, o) => s + (o.qty || 0), 0) };
  }));
}

export const isOpen = (c) => c.status !== 'dong' && (!c.deadline || c.deadline >= new Date().toISOString().slice(0, 10));

// Mọi chiến dịch đang mở trên nền tảng (cho trang Đặt trước).
export async function allOpenCampaigns() {
  const [cs, mods] = await Promise.all([safe(() => listRecords('campaign'), []), safe(() => listRecords('campaignmod'), [])]);
  const open = applyMods(cs, mods, 'campaignId').map(decorate).filter(isOpen);
  return Promise.all(open.map(async (c) => {
    const os = await campaignOrders(c.id);
    return { ...c, copies: os.reduce((s, o) => s + (o.qty || 0), 0) };
  }));
}

// Bảng tin chung: bài mới nhất của mọi tác giả đang hiện công khai.
export async function communityFeed(limit = 40) {
  const [posts, mods] = await Promise.all([safe(() => listRecords('post'), []), safe(() => listRecords('postmod'), [])]);
  const { findPerson } = await import('./members');
  const list = applyMods(posts, mods, 'postId').filter((p) => !p.hidden);
  const who = {};
  for (const s of new Set(list.map((p) => p.slug))) {
    const x = getAuthor(s) || (await findPerson(s));
    who[s] = x && !(x.member && x.status !== 'da-duyet') ? x : null;
  }
  return { posts: list.filter((p) => who[p.slug]).slice(0, limit), who };
}
