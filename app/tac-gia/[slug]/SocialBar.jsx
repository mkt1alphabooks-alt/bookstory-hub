// Mạng xã hội và đường dẫn của tác giả: biểu tượng nền tảng + tên nền tảng + địa chỉ rút gọn, để người đọc biết rõ mình sẽ mở trang nào.
const G = {
  facebook: <path d="M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v1.9H8v3.2h2.6V22H14v-10.3h2.6l.4-3.2H14Z" />,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.4" cy="6.6" r="1.3" /></>,
  youtube: <path d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2 27 27 0 0 0 2 12a27 27 0 0 0 .4 4.8 2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8A27 27 0 0 0 22 12a27 27 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" />,
  tiktok: <path d="M16.6 2h-3.3v13.3a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .8.1V9.1a6.2 6.2 0 1 0 5.4 6.2V8.6a7.6 7.6 0 0 0 4.4 1.4V6.7a4.4 4.4 0 0 1-4.4-4.7Z" />,
  linkedin: <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4v11H3v-11Zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6v5.4h-4v-4.8c0-1.2 0-2.6-1.6-2.6s-1.9 1.2-1.9 2.5v4.9h-4v-11Z" />,
  web: <><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9S14.5 18.3 12 21c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z" fill="none" stroke="currentColor" strokeWidth="2" /></>,
  bao: <><rect x="3" y="4" width="15" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M18 8h3v10a2 2 0 0 1-2 2H5M7 8h7M7 12h7M7 16h4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></>,
};
const NAME = { facebook: 'Facebook', instagram: 'Instagram', youtube: 'YouTube', tiktok: 'TikTok', linkedin: 'LinkedIn', web: 'Trang chính thức', bao: 'Báo chí' };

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
        <li key={x.u}><a href={x.u} target="_blank" rel="noopener noreferrer" className={`sb-chip sb-${x.k}`} title={`${NAME[x.k] || 'Liên kết'}: ${x.u}`}>
          <Glyph k={x.k} size={18} /><span>{NAME[x.k] || 'Liên kết'}</span>
        </a></li>
      ))}</ul>
    </div>
  );
}

// Danh sách đầy đủ trong khung "Kênh của tác giả".
export function SocialList({ socials = {}, links = [] }) {
  const items = [
    ...Object.entries(socials).filter(([, u]) => u).map(([k, u]) => ({ k, u, t: NAME[k] })),
    ...links.map((l) => ({ k: l.kind, u: l.u, t: l.t })),
  ].filter((x, i, a) => a.findIndex((y) => y.u === x.u) === i);
  if (!items.length) return null;
  return (
    <ul className="sl-list">{items.map((x) => (
      <li key={x.u}><a href={x.u} target="_blank" rel="noopener noreferrer">
        <i className={`sl-ico sb-${x.k}`}><Glyph k={x.k} /></i>
        <span className="sl-txt"><small>{NAME[x.k] || 'Liên kết'}</small><b>{x.t}</b><span>{host(x.u)}</span></span>
        <span className="sl-go" aria-hidden="true">↗</span>
      </a></li>
    ))}</ul>
  );
}
