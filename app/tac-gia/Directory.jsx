'use client';
import { useMemo, useState } from 'react';

const fold = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').toLowerCase();

export default function Directory({ list, topics }) {
  const [q, setQ] = useState('');
  const [tp, setTp] = useState('');
  const shown = useMemo(() => {
    const f = fold(q.trim());
    return list.filter((p) => (!f || fold(`${p.name} ${p.alias} ${p.title} ${p.bookTitles}`).includes(f)) && (!tp || (tp === 'podcast' ? p.podcast : p.topics.includes(tp))));
  }, [q, tp, list]);
  return (
    <>
      <div className="dir-bar">
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm tên tác giả hoặc tên sách…" aria-label="Tìm tác giả" />
        <div className="dir-chips">
          <button type="button" className={!tp ? 'on' : ''} onClick={() => setTp('')}>Tất cả ({list.length})</button>
          <button type="button" className={tp === 'podcast' ? 'on' : ''} onClick={() => setTp('podcast')}>Book Story Podcast</button>
          {Object.entries(topics).map(([k, v]) => <button key={k} type="button" className={tp === k ? 'on' : ''} onClick={() => setTp(k)}>{v}</button>)}
        </div>
      </div>
      <p className="muted" style={{ margin: '0 0 16px' }}>{shown.length} tác giả</p>
      <div className="dir-grid">
        {shown.map((p) => (
          <a key={p.slug} href={`/tac-gia/${p.slug}`} className="dir-card">
            <div className={`dir-pic${p.photo ? ' face' : ''}`}>{p.photo || p.cover ? <img src={p.photo || p.cover} alt="" loading="lazy" /> : <span>{p.name.split(' ').pop()[0]}</span>}</div>
            <div className="dir-body">
              <b>{p.name}</b>
              {(p.title || p.alias) && <span className="dir-title">{[p.title, p.alias].filter(Boolean).join(' · ')}</span>}
              <span className="dir-meta">{p.podcast ? `Book Story Podcast tập ${p.podcast}` : `${p.n} cuốn sách`}</span>
            </div>
          </a>
        ))}
      </div>
      {shown.length === 0 && <p className="muted">Không tìm thấy tác giả phù hợp.</p>}
    </>
  );
}
