'use client';
import { useMemo, useState } from 'react';

const vnd = (n) => n.toLocaleString('vi-VN') + ' đ';
const fold = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();

function Cover({ b }) {
  const [bad, setBad] = useState(!b.cover);
  if (bad) return <div className="cat-ph"><b>{b.title}</b><span>{b.author}</span></div>;
  return <img src={b.cover} alt={`Bìa sách ${b.title}`} loading="lazy" referrerPolicy="no-referrer" onError={() => setBad(true)} />;
}

export default function Catalog({ books }) {
  const [q, setQ] = useState('');
  const [nxb, setNxb] = useState('');
  const [month, setMonth] = useState('');
  const [sort, setSort] = useState('new');
  const nxbs = useMemo(() => [...new Set(books.map((b) => b.nxb).filter(Boolean).map((n) => n[0].toUpperCase() + n.slice(1).toLowerCase()))].sort(), [books]);
  const months = useMemo(() => [...new Set(books.map((b) => b.month).filter(Boolean))].sort((a, b) => a - b), [books]);
  const list = useMemo(() => {
    const f = fold(q.trim());
    let r = books.filter((b) => (!f || fold(`${b.title} ${b.sub} ${b.author}`).includes(f))
      && (!nxb || b.nxb.toLowerCase() === nxb.toLowerCase()) && (!month || String(b.month) === month));
    const byNew = (a, b) => (b.month || 0) - (a.month || 0);
    if (sort === 'new') r = [...r].sort(byNew);
    if (sort === 'az') r = [...r].sort((a, b) => a.title.localeCompare(b.title, 'vi'));
    if (sort === 'low') r = [...r].sort((a, b) => (a.price ?? 1e12) - (b.price ?? 1e12));
    if (sort === 'high') r = [...r].sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    return r;
  }, [books, q, nxb, month, sort]);

  return (
    <div className="cat">
      <div className="cat-bar">
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm tên sách hoặc tác giả…" aria-label="Tìm sách" />
        <select value={month} onChange={(e) => setMonth(e.target.value)} aria-label="Lọc theo tháng phát hành">
          <option value="">Mọi tháng phát hành</option>
          {months.map((m) => <option key={m} value={m}>Tháng {m}/2026</option>)}
        </select>
        <select value={nxb} onChange={(e) => setNxb(e.target.value)} aria-label="Lọc theo nhà xuất bản">
          <option value="">Mọi nhà xuất bản</option>
          {nxbs.map((n) => <option key={n} value={n}>NXB {n}</option>)}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sắp xếp">
          <option value="new">Mới phát hành trước</option>
          <option value="az">Tên sách A–Z</option>
          <option value="low">Giá thấp đến cao</option>
          <option value="high">Giá cao đến thấp</option>
        </select>
      </div>
      <p className="cat-count">{list.length} cuốn sách</p>
      <div className="cat-grid">
        {list.map((b) => (
          <a key={b.slug} className="cat-card" href={`/sach/${b.slug}`}>
            <div className="cat-cv"><Cover b={b} /></div>
            <div className="cat-body">
              <b className="cat-t">{b.title}</b>
              {b.author && <span className="cat-a">{b.author}</span>}
              <span className="cat-p">{b.price ? vnd(b.price) : 'Giá: liên hệ'}</span>
              <span className="cat-go">Đặt sách</span>
            </div>
          </a>
        ))}
      </div>
      {list.length === 0 && <p className="muted">Không tìm thấy sách phù hợp. Thử từ khoá khác.</p>}
    </div>
  );
}
