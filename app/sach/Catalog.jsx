'use client';
import { useEffect, useMemo, useState } from 'react';

const vnd = (n) => n.toLocaleString('vi-VN') + ' đ';
const fold = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
const byNew = (a, b) => (b.year || 0) - (a.year || 0) || (b.month || 0) - (a.month || 0);

function Cover({ b }) {
  const [bad, setBad] = useState(!b.cover);
  if (bad) return <div className="cat-ph"><b>{b.title}</b><span>{b.author}</span></div>;
  return <img src={b.cover} alt={`Bìa sách ${b.title}`} loading="lazy" onError={() => setBad(true)} />;
}

export function BookCard({ b }) {
  return (
    <a className="cat-card" href={`/sach/${b.slug}`}>
      <div className="cat-cv"><Cover b={b} /></div>
      <div className="cat-body">
        <b className="cat-t">{b.title}</b>
        {b.author && <span className="cat-a">{b.author}</span>}
        <span className="cat-p">{b.price ? vnd(b.price) : 'Giá: liên hệ'}</span>
        <span className="cat-go">Đặt sách</span>
      </div>
    </a>
  );
}

const PRICES = [
  ['', 'Mọi mức giá'],
  ['u150', 'Dưới 150.000 đ'],
  ['150-250', '150.000 – 250.000 đ'],
  ['o250', 'Trên 250.000 đ'],
  ['lh', 'Giá liên hệ'],
];
const inPrice = (p, r) => !r || (r === 'lh' ? !p : p && (r === 'u150' ? p < 150000 : r === 'o250' ? p > 250000 : p >= 150000 && p <= 250000));

export default function Catalog({ books, topics }) {
  const [q, setQ] = useState('');
  const [topic, setTopic] = useState('');
  const [price, setPrice] = useState('');
  const [year, setYear] = useState('');
  const [sort, setSort] = useState('new');
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get('chu-de');
    if (t && topics[t]) setTopic(t);
  }, [topics]);
  const keys = useMemo(() => Object.keys(topics).filter((k) => books.some((b) => b.topic === k)), [books, topics]);
  const years = useMemo(() => [...new Set(books.map((b) => b.year).filter(Boolean))].sort((a, b) => b - a), [books]);
  const base = useMemo(() => {
    const f = fold(q.trim());
    return books.filter((b) => (!f || fold(`${b.title} ${b.sub} ${b.author}`).includes(f)) && inPrice(b.price, price) && (!year || b.year === +year));
  }, [books, q, price, year]);
  const count = (k) => base.filter((b) => b.topic === k).length;
  const list = useMemo(() => {
    let r = base.filter((b) => !topic || b.topic === topic);
    if (sort === 'new') r = [...r].sort(byNew);
    if (sort === 'az') r = [...r].sort((a, b) => a.title.localeCompare(b.title, 'vi'));
    if (sort === 'low') r = [...r].sort((a, b) => (a.price ?? 1e12) - (b.price ?? 1e12));
    if (sort === 'high') r = [...r].sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    return r;
  }, [base, topic, sort]);
  const filtered = !!(topic || q.trim() || price || year);
  const reset = () => { setTopic(''); setQ(''); setPrice(''); setYear(''); };
  const pick = (k) => { setTopic(k); document.getElementById('danh-muc')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };

  const filters = (
    <>
      <div className="fx">
        <label className="fx-h" htmlFor="cat-q">Tìm kiếm</label>
        <input id="cat-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tên sách, tác giả…" />
      </div>
      <div className="fx">
        <p className="fx-h">Chủ đề</p>
        <ul className="fx-list">
          <li><button type="button" className={!topic ? 'on' : ''} onClick={() => setTopic('')}><span>Tất cả</span><em>{base.length}</em></button></li>
          {keys.map((k) => (
            <li key={k}><button type="button" className={topic === k ? 'on' : ''} onClick={() => setTopic(k)}><span>{topics[k]}</span><em>{count(k)}</em></button></li>
          ))}
        </ul>
      </div>
      <div className="fx">
        <p className="fx-h">Giá bìa</p>
        <ul className="fx-radio">
          {PRICES.map(([v, l]) => (
            <li key={v}><label><input type="radio" name="gia" checked={price === v} onChange={() => setPrice(v)} /> {l}</label></li>
          ))}
        </ul>
      </div>
      <div className="fx">
        <p className="fx-h">Năm phát hành</p>
        <div className="fx-seg">
          <button type="button" className={!year ? 'on' : ''} onClick={() => setYear('')}>Tất cả</button>
          {years.map((y) => <button type="button" key={y} className={year === String(y) ? 'on' : ''} onClick={() => setYear(String(y))}>{y}</button>)}
        </div>
      </div>
      {filtered && <button type="button" className="fx-reset" onClick={reset}>Xoá bộ lọc</button>}
    </>
  );

  return (
    <div className="cat2">
      <aside className="cat-side" aria-label="Bộ lọc sách">
        <div className="cat-side-in">{filters}</div>
      </aside>
      <details className="cat-mfilter">
        <summary>Bộ lọc{filtered ? ' (đang lọc)' : ''}</summary>
        <div className="cat-mfilter-in">{filters}</div>
      </details>
      <div className="cat-main">
        <div className="cat-tool">
          <p className="cat-count"><b>{list.length}</b> cuốn sách{topic ? ` · ${topics[topic]}` : ''}</p>
          <label className="cat-sort">Sắp xếp
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="new">Mới phát hành trước</option>
              <option value="az">Tên sách A–Z</option>
              <option value="low">Giá thấp đến cao</option>
              <option value="high">Giá cao đến thấp</option>
            </select>
          </label>
        </div>
        {!filtered ? keys.map((k) => {
          const items = list.filter((b) => b.topic === k);
          return (
            <section key={k} className="topic-sec">
              <div className="topic-head">
                <h3>{topics[k]}</h3>
                <button type="button" className="topic-all" onClick={() => pick(k)}>Xem tất cả {items.length} cuốn</button>
              </div>
              <div className="cat-row">{items.slice(0, 4).map((b) => <BookCard key={b.slug} b={b} />)}</div>
            </section>
          );
        }) : (
          <>
            <div className="cat-grid">{list.map((b) => <BookCard key={b.slug} b={b} />)}</div>
            {list.length === 0 && <p className="muted">Không tìm thấy sách phù hợp. <button type="button" className="fx-reset" onClick={reset}>Xoá bộ lọc</button></p>}
          </>
        )}
      </div>
    </div>
  );
}
