// Danh bạ tác giả: gom từ toàn bộ sách HTXB, tác giả chiến dịch (data/authors.js) và khách mời Book Story Podcast.
import { htxb, TOPICS } from '@/data/htxb';
import { authors } from '@/data/authors';
import { podcasts } from '@/data/podcasts';

export function slugify(s) {
  return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

const PREFIX = /^(?:(?:Doanh nhân|LS\.?|TS\.?|ThS\.?|Ths\.?|BS\.?|GS\.?|PGS\.?|Dr\.?|MBA|NTK|NCS|DSCKII\.?|Thạc sĩ|Tiến sĩ|Bác sĩ|Dược sĩ|Đông Y sỹ|Đông y sĩ|Giáo sư|Chủ biên|Thầy lang)[\s,.]*)+/i;
const SKIP = /^(nhiều tác giả|tuyển tập)/i;

// Tách tên hiển thị, biệt danh và danh xưng từ chuỗi tác giả trên sách.
export function parseAuthor(raw) {
  let s = String(raw || '').trim();
  if (!s || SKIP.test(s)) return null;
  if (/Trần Tấn Phước/.test(s)) return { name: 'Trần Tấn Phước', alias: 'Thầy lang Phước', title: 'Đông y sĩ' };
  s = s.replace(/\s+-\s+[^-]*dịch$/i, '').replace(/,\s*(PhD|Founder.*)$/i, '');
  let alias = '';
  const m = s.match(/\(([^)]+)\)\s*$/);
  if (m) { alias = m[1].trim(); s = s.slice(0, m.index).trim(); }
  let extra = '';
  if (/^(Erzieherin|đồng chủ biên)$/i.test(alias)) { extra = alias; alias = ''; }
  const pm = s.match(PREFIX);
  const title = [pm ? pm[0].replace(/[\s,]+$/, '') : '', extra].filter(Boolean).join(' · ');
  const name = s.replace(PREFIX, '').trim();
  return name ? { name, alias, title } : null;
}

function build() {
  const map = new Map();
  const add = (slug, base) => { if (!map.has(slug)) map.set(slug, { slug, books: [], topics: new Set(), raws: new Set(), ...base }); return map.get(slug); };
  for (const a of authors) add(a.slug, { name: a.name, alias: '', title: a.roles?.[0] || '', rich: true, photo: a.photo, bio: a.bio || [], source: 'campaign' });
  for (const p of podcasts) {
    const slug = slugify(p.guest);
    const x = add(slug, { name: p.guest, alias: '', title: p.role, photo: `/img/g-${p.photo.split('/').pop()}`, bio: [p.summary], source: 'podcast' });
    x.podcast = { ep: p.ep, title: p.title }; if (p.notify) x.project = p.notify;
  }
  for (const b of htxb) {
    const p = parseAuthor(b.author);
    if (!p) continue;
    const slug = slugify(p.name);
    const x = add(slug, { name: p.name, alias: p.alias, title: p.title, bio: [], source: 'htxb' });
    if (!x.alias && p.alias) x.alias = p.alias;
    if (!x.title && p.title) x.title = p.title;
    x.books.push(b.slug); x.topics.add(b.topic); x.raws.add(b.author);
    if (!x.bio.length && b.bio.length) x.bio = b.bio;
    if (!x.cover && b.cover) x.cover = b.cover;
  }
  return [...map.values()].map((x) => ({ ...x, topics: [...x.topics], raws: [...x.raws] }))
    .sort((a, b) => a.name.split(' ').pop().localeCompare(b.name.split(' ').pop(), 'vi'));
}

export const people = build();
export const getPerson = (slug) => people.find((p) => p.slug === slug) || null;
// Từ chuỗi tác giả trên một cuốn sách ra slug hồ sơ.
export function personSlugOf(raw) { const p = parseAuthor(raw); return p ? slugify(p.name) : null; }
export const booksOf = (person) => person.books.map((s) => htxb.find((b) => b.slug === s)).filter(Boolean);
export { TOPICS };
