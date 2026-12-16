// Mạng xã hội và đường dẫn của tác giả: biểu tượng nền tảng + tên nền tảng + địa chỉ rút gọn, để người đọc biết rõ mình sẽ mở trang nào.
const G = {
  facebook: <path d="M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v1.9H8v3.2h2.6V22H14v-10.3h2.6l.4-3.2H14Z" />,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.4" cy="6.6" r="1.3" /></>,
  youtube: <path d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2 27 27 0 0 0 2 12a27 27 0 0 0 .4 4.8 2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8A27 27 0 0 0 22 12a27 27 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" />,
  tiktok: <path d="M16.6 2h-3.3v13.3a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .8.1V9.1a6.2 6.2 0 1 0 5.4 6.2V8.6a7.6 7.6 0 0 0 4.4 1.4V6.7a4.4 4.4 0 0 1-4.4-4.7Z" />,
  linkedin: <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4v11H3v-11Zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6v5.4h-4v-4.8c0-1.2 0-2.6-1.6-2.6s-1.9 1.2-1.9 2.5v4.9h-4v-11Z" />,
  web: <><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9S14.5 18.3 12 21c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z" fill="none" stroke="currentColor" strokeWidth="2" /></>,
  email: <><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m3.5 6.5 8.5 7 8.5-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></>,
  bao: <><rect x="3" y="4" width="15" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M18 8h3v10a2 2 0 0 1-2 2H5M7 8h7M7 12h7M7 16h4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></>,
};
const NAME = { facebook: 'Facebook', instagram: 'Instagram', youtube: 'YouTube', tiktok: 'TikTok', linkedin: 'LinkedIn', web: 'Trang chính thức', email: 'Email', bao: 'Báo chí' };

export function Glyph({ k, size = 22 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{G[k] || G.web}</svg>;
}

const host = (u) => { try { const x = new URL(u); const p = x.pathname.replace(/\/+$/, ''); return x.hostname.replace(/^www\./, '') + (p && p.length < 26 ? p : ''); } catch { return u; } };

// Hàng nút nổi bật ở đầu hồ sơ.
export function SocialBar({ socials = {}, links = [] }) {
  const items = [
    ...Object.entries(socials).filter(([, u]) => u).map(([k, u]) => ({ k, u })),
    ...links.filter((l) => l.kind !== 'bao').map((l) => ({ k: l.kind, u: l.u })),
  ].filter((x, i, a) => a.findIndex((y) => y.u === x.u) === i);
  if (!items.length) return null;
  return (
    <div className="sb-wrap">
      <span className="sb-label">Kết nối với tác giả</span>
      <ul className="sb-bar">{items.map((x) => (
        <li key={x.u}><a href={x.u} {...(x.k === 'email' ? {} : { target: '_blank', rel: 'noopener noreferrer' })} className={`sb-chip sb-${x.k}`} title={`${NAME[x.k] || 'Liên kết'}: ${x.u.replace(/^mailto:/i, '')}`}>
          <Glyph k={x.k} size={18} /><span>{NAME[x.k] || 'Liên kết'}</span>
        </a></li>
      ))}</ul>
    </div>
  );
}

// Chức danh: mỗi dòng một chức danh.
export function Titles({ title }) {
  const t = String(title || '').split(/\n+/).map((x) => x.trim()).filter(Boolean);
  if (!t.length) return null;
  if (t.length === 1) return <p className="ap-title">{t[0]}</p>;
  return <ul className="ap-titles">{t.map((x) => <li key={x}>{x}</li>)}</ul>;
}

const handle = (k, u) => {
  if (k === 'email') return u.replace(/^mailto:/i, '');
  try {
    const x = new URL(u); const seg = x.pathname.split('/').filter(Boolean);
    if (k === 'web') return x.hostname.replace(/^www\./, '');
    const last = seg[seg.length - 1] || x.hostname.replace(/^www\./, '');
    return last.startsWith('@') ? last : (k === 'youtube' && seg[0] !== '@' ? last : `@${last.replace(/^@/, '')}`);
  } catch { return u; }
};
const VERB = { facebook: 'Theo dõi', instagram: 'Theo dõi', tiktok: 'Theo dõi', youtube: 'Đăng ký kênh', linkedin: 'Kết nối', web: 'Ghé thăm', email: 'Gửi email' };

// Kênh của tác giả: mạng xã hội và trang chính thức, dạng thẻ lớn.
export function Channels({ socials = {}, links = [], name }) {
  const items = [
    ...Object.entries(socials).filter(([, u]) => u).map(([k, u]) => ({ k, u, t: null })),
    ...links.filter((l) => l.kind !== 'bao').map((l) => ({ k: l.kind, u: l.u, t: l.t })),
  ].filter((x, i, a) => a.findIndex((y) => y.u === x.u) === i);
  if (!items.length) return null;
  return (
    <ul className="ch-grid">{items.map((x, i) => (
      <li key={x.u} className={i === 0 ? 'ch-first' : ''}>
        <a href={x.u} {...(x.k === 'email' ? {} : { target: '_blank', rel: 'noopener noreferrer' })} className="ch-card" aria-label={`${VERB[x.k] || 'Mở'} ${name} trên ${NAME[x.k] || 'trang liên kết'}`}>
          <span className="ch-ico"><Glyph k={x.k} size={30} /></span>
          <span className="ch-pf">{NAME[x.k] || 'Liên kết'}</span>
          <b className={`ch-h${x.k === 'email' ? ' ch-mail' : ''}`}>{x.t || (x.k === 'email' ? (() => { const [a, d] = handle('email', x.u).split('@'); return <>{a}@<wbr />{d}</>; })() : handle(x.k, x.u))}</b>
          {x.t && <span className="ch-u">{host(x.u)}</span>}
          <span className="ch-go">{VERB[x.k] || 'Mở trang'} <span aria-hidden="true">→</span></span>
        </a>
      </li>
    ))}</ul>
  );
}

// Báo chí nói về tác giả: tách riêng, trình bày như mẩu báo cắt.
const PRESS_LOGO = {
  'baodautu.vn': 'baodautu.webp', 'reatimes.vn': 'reatimes.webp', 'vtcnews.vn': 'vtcnews.webp', 'tienphong.vn': 'tienphong.webp',
  'nhandan.vn': 'nhandan.webp', 'baoquocte.vn': 'baoquocte.webp', 'theleader.vn': 'theleader.png', 'znews.vn': 'znews.png', 'doanhnhantre.vn': 'doanhnhantre.png',
};

export function Press({ links = [], name }) {
  const items = links.filter((l) => l.kind === 'bao');
  if (!items.length) return null;
  const split = (t) => { const k = t.indexOf(':'); return k > 0 && k < 30 ? [t.slice(0, k).trim(), t.slice(k + 1).trim()] : [host('https://' + t), t]; };
  return (
    <section className="block pr-wrap" id="bao-chi"><div className="wrap">
      <h2 className="pr-h">Báo chí nói về tác giả</h2>
      <ul className="pr-grid">{items.map((l, i) => {
        const [outlet, head] = split(l.t);
        return (
          <li key={l.u} style={{ '--r': `${[-1.2, 0.8, -0.5, 1.1, -0.9, 0.6][i % 6]}deg` }}>
            <a href={l.u} target="_blank" rel="noopener noreferrer" className="pr-clip">
              <span className="pr-mast">{PRESS_LOGO[host(l.u)] ? <img src={`/img/press-${PRESS_LOGO[host(l.u)]}`} alt={outlet} loading="lazy" /> : <b>{outlet}</b>}</span>
              <b className="pr-head">{head}</b>
              <span className="pr-src">{host(l.u)}</span>
              <span className="pr-read">Đọc bài <span aria-hidden="true">↗</span></span>
            </a>
          </li>
        );
      })}</ul>
    </div></section>
  );
}
