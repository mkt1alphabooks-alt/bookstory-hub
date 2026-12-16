'use client';
import { useMemo, useState } from 'react';

const fold = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[đĐ]/g, 'd').toLowerCase();
// Chữ cái theo tên gọi (từ cuối), giống trang danh sách tác giả.
const first = (name) => { const w = name.trim().split(/\s+/).pop() || ''; return w[0]?.toUpperCase() === 'Đ' ? 'Đ' : fold(w[0] || '').toUpperCase(); };

// Ô chọn tác giả cho quản trị: gõ tên để tìm, hoặc lọc theo chữ cái A–Z, bấm tên để mở.
export default function AuthorPicker({ options, slug, path = '' }) {
  const [q, setQ] = useState('');
  const [ch, setCh] = useState('');
  const [open, setOpen] = useState(false);
  const cur = options.find((x) => x.slug === slug);
  const letters = useMemo(() => [...new Set(options.map((x) => first(x.name)))].sort((a, b) => a.localeCompare(b, 'vi')), [options]);
  const list = useMemo(() => {
    const f = fold(q.trim());
    return options.filter((x) => (!f || fold(x.name).includes(f)) && (!ch || first(x.name) === ch))
      .sort((a, b) => first(a.name).localeCompare(first(b.name), 'vi') || a.name.localeCompare(b.name, 'vi'));
  }, [options, q, ch]);
  const href = (s) => `${path}?tg=${encodeURIComponent(s)}`;
  const show = open || q || ch;
  return (
    <div className="apk">
      <label className="apk-l" htmlFor="apk-q">Tác giả đang xem: <b>{cur?.name || slug}</b></label>
      <div className="apk-row">
        <input id="apk-q" type="search" placeholder="Gõ tên tác giả để tìm…" value={q} autoComplete="off"
          onFocus={() => setOpen(true)} onChange={(e) => { setQ(e.target.value); setOpen(true); }}
          onKeyDown={(e) => { if (e.key === 'Enter' && list[0]) { e.preventDefault(); window.location.href = href(list[0].slug); } if (e.key === 'Escape') { setQ(''); setCh(''); setOpen(false); } }} />
        <button type="button" className="btn btn-ghost" onClick={() => setOpen(!show)}>{show ? 'Đóng' : `Xem tất cả (${options.length})`}</button>
      </div>
      <div className="apk-az" role="group" aria-label="Lọc theo chữ cái đầu của tên">
        <button type="button" className={!ch ? 'on' : ''} onClick={() => { setCh(''); setOpen(true); }}>Tất cả</button>
        {letters.map((l) => <button key={l} type="button" className={ch === l ? 'on' : ''} onClick={() => { setCh(ch === l ? '' : l); setOpen(true); }}>{l}</button>)}
      </div>
      {show && (
        <ul className="apk-list">
          {list.length === 0 && <li className="apk-none">Không tìm thấy tác giả phù hợp.</li>}
          {list.map((x) => <li key={x.slug}><a href={href(x.slug)} className={x.slug === slug ? 'on' : ''}>{x.name}</a></li>)}
        </ul>
      )}
    </div>
  );
}
