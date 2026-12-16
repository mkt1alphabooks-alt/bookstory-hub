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

const fold = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();

// Một chuỗi tác giả trên sách có thể gồm nhiều người ("A - B", "A, B"): tách ra để mỗi người một hồ sơ.
export function splitAuthors(raw) {
  let s = String(raw || '').trim();
  if (!s || SKIP.test(s)) return [];
  if (/Trần Tấn Phước/.test(s)) return [parseAuthor(s)];
  s = s.replace(/\s+-\s+[^-]*dịch$/i, '').replace(/,\s*(PhD|Founder.*)$/i, '');
  let extra = '';
  const m = s.match(/\((đồng chủ biên)\)\s*$/i);
  if (m) { extra = m[1]; s = s.slice(0, m.index).trim(); }
  const parts = [];
  for (const seg of s.split(/\s+[-–]\s+/)) {
    let carry = '';
    for (const bit of seg.split(/,\s*/)) {
      const full = (carry ? `${carry}, ` : '') + bit;
      if (bit.replace(PREFIX, '').trim() === '') { carry = full; continue; }
      parts.push(full); carry = '';
    }
  }
  return parts.map((x) => {
    const p = parseAuthor(x);
    if (p && extra) p.title = [p.title, extra].filter(Boolean).join(' · ');
    return p;
  }).filter(Boolean);
}

// Tiểu sử chung của sách nhiều tác giả: nếu từng người có đoạn riêng (mở đầu bằng tên) thì chia theo người, không thì dùng chung.
function splitBio(bio, names) {
  if (names.length < 2) return names.map(() => bio);
  const F = names.map(fold);
  const owner = bio.map((t) => {
    const head = fold(t).replace(/^((gs|pgs|ts|bs|ths|mba|ls|dr)[.\s]*)+/, '');
    const hit = F.map((n, i) => (head.startsWith(n) ? i : -1)).filter((i) => i >= 0);
    return hit.length === 1 ? hit[0] : -1;
  });
  if (!owner.some((o) => o > 0)) return names.map(() => bio);
  const out = names.map(() => []);
  let cur = owner.findIndex((o) => o >= 0) > 0 ? 0 : -1;
  for (let i = 0; i < bio.length; i++) {
    if (/^THÔNG TIN CƠ BẢN/i.test(bio[i])) break;
    if (owner[i] >= 0) { cur = owner[i]; if (fold(bio[i]).trim() === F[cur]) continue; }
    if (cur >= 0) out[cur].push(bio[i]);
  }
  return out;
}

function build() {
  const map = new Map();
  const add = (slug, base) => { if (!map.has(slug)) map.set(slug, { slug, books: [], topics: new Set(), raws: new Set(), coauthors: new Set(), ...base }); return map.get(slug); };
  for (const a of authors) add(a.slug, { name: a.name, alias: '', title: a.roles?.[0] || '', rich: true, photo: a.photo, bio: a.bio || [], source: 'campaign' });
  for (const p of podcasts) {
    const slug = slugify(p.guest);
    const x = add(slug, { name: p.guest, alias: '', title: p.role, photo: `/img/g-${p.photo.split('/').pop()}`, bio: [p.summary], source: 'podcast' });
    x.podcast = { ep: p.ep, title: p.title }; if (p.notify) x.project = p.notify;
  }
  for (const b of htxb) {
    const ps = splitAuthors(b.author);
    const bios = splitBio(b.bio || [], ps.map((p) => p.name));
    ps.forEach((p, i) => {
      const slug = slugify(p.name);
      const x = add(slug, { name: p.name, alias: p.alias, title: p.title, bio: [], source: 'htxb' });
      if (!x.alias && p.alias) x.alias = p.alias;
      if (!x.title && p.title) x.title = p.title;
      x.books.push(b.slug); x.topics.add(b.topic); x.raws.add(b.author);
      for (const q of ps) if (q.name !== p.name) x.coauthors.add(slugify(q.name));
      if (!x.bio.length && bios[i]?.length) x.bio = bios[i];
      if (!x.cover && b.cover) x.cover = b.cover;
    });
  }
  return [...map.values()].map((x) => ({ ...x, topics: [...x.topics], raws: [...x.raws], coauthors: [...x.coauthors] }))
    .sort((a, b) => a.name.split(' ').pop().localeCompare(b.name.split(' ').pop(), 'vi'));
}

// Đường dẫn cũ của hồ sơ gộp nhiều tác giả → hồ sơ người đứng đầu.
export const legacySlugs = Object.fromEntries(htxb.map((b) => {
  const ps = splitAuthors(b.author);
  const old = parseAuthor(b.author);
  return ps.length > 1 && old ? [slugify(old.name), slugify(ps[0].name)] : null;
}).filter(Boolean));

export const people = build();
export const getPerson = (slug) => people.find((p) => p.slug === slug) || null;
// Từ chuỗi tác giả trên một cuốn sách ra slug hồ sơ.
export function personSlugOf(raw) { const p = splitAuthors(raw)[0]; return p ? slugify(p.name) : null; }
export const personSlugsOf = (raw) => splitAuthors(raw).map((p) => slugify(p.name));
export const booksOf = (person) => person.books.map((s) => htxb.find((b) => b.slug === s)).filter(Boolean);
export { TOPICS };
