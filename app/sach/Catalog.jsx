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

export default function Catalog({ books, topics }) {
  const [q, setQ] = useState('');
  const [topic, setTopic] = useState('');
  const [sort, setSort] = useState('new');
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get('chu-de');
    if (t && topics[t]) setTopic(t);
  }, [topics]);
  const keys = useMemo(() => Object.keys(topics).filter((k) => books.some((b) => b.topic === k)), [books, topics]);
  const count = (k) => books.filter((b) => b.topic === k).length;
  const list = useMemo(() => {
    const f = fold(q.trim());
    let r = books.filter((b) => (!f || fold(`${b.title} ${b.sub} ${b.author}`).includes(f)) && (!topic || b.topic === topic));
    if (sort === 'new') r = [...r].sort(byNew);
    if (sort === 'az') r = [...r].sort((a, b) => a.title.localeCompare(b.title, 'vi'));
    if (sort === 'low') r = [...r].sort((a, b) => (a.price ?? 1e12) - (b.price ?? 1e12));
    if (sort === 'high') r = [...r].sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    return r;
  }, [books, q, topic, sort]);
  const grouped = !topic && !q.trim();

  return (
    <div className="cat">
      <div className="topic-chips" role="tablist" aria-label="Lọc theo chủ đề">
        <button type="button" className={!topic ? 'on' : ''} onClick={() => setTopic('')}>Tất cả <span>{books.length}</span></button>
        {keys.map((k) => (
          <button type="button" key={k} className={topic === k ? 'on' : ''} onClick={() => setTopic(k)}>{topics[k]} <span>{count(k)}</span></button>
        ))}
      </div>
      <div className="cat-bar">
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm tên sách hoặc tác giả…" aria-label="Tìm sách" />
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sắp xếp">
          <option value="new">Mới phát hành trước</option>
          <option value="az">Tên sách A–Z</option>
          <option value="low">Giá thấp đến cao</option>
          <option value="high">Giá cao đến thấp</option>
        </select>
      </div>
      {grouped ? keys.map((k) => {
        const items = list.filter((b) => b.topic === k);
        return (
          <section key={k} className="topic-sec" id={`chu-de-${k}`}>
            <div className="topic-head">
              <h3>{topics[k]}</h3>
              <button type="button" className="topic-all" onClick={() => setTopic(k)}>Xem {items.length} cuốn</button>
            </div>
            <div className="cat-row">{items.slice(0, 6).map((b) => <BookCard key={b.slug} b={b} />)}</div>
          </section>
        );
      }) : (
        <>
          <p className="cat-count">{topic ? `${topics[topic]} · ` : ''}{list.length} cuốn sách</p>
          <div className="cat-grid">{list.map((b) => <BookCard key={b.slug} b={b} />)}</div>
          {list.length === 0 && <p className="muted">Không tìm thấy sách phù hợp. Thử từ khoá khác.</p>}
        </>
      )}
    </div>
  );
}
