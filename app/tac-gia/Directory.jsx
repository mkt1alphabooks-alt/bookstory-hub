'use client';
import { useMemo, useState } from 'react';

const fold = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').toLowerCase();
const ABC = 'ABCDĐEGHIKLMNOPQSTUVXY'.split('');
const first = (name) => { const w = name.trim().split(/\s+/).pop() || ''; return w[0]?.toUpperCase() === 'Đ' ? 'Đ' : fold(w[0] || '').toUpperCase(); };

export default function Directory({ list, topics, hasMembers }) {
  const [q, setQ] = useState('');
  const [tp, setTp] = useState('');
  const [ch, setCh] = useState('');
  const shown = useMemo(() => {
    const f = fold(q.trim());
    return list.filter((p) => (!f || fold(`${p.name} ${p.alias} ${p.title} ${p.bookTitles}`).includes(f))
      && (!tp || (tp === 'podcast' ? p.podcast : tp === 'cong-dong' ? p.member : p.topics.includes(tp)))
      && (!ch || first(p.name) === ch));
  }, [q, tp, ch, list]);
  const have = useMemo(() => new Set(list.map((p) => first(p.name))), [list]);
  return (
    <>
      <div className="dir-bar">
        <div className="dir-search">
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm tên tác giả hoặc tên sách…" aria-label="Tìm tác giả" />
          <b>{shown.length} tác giả</b>
        </div>
        <div className="dir-chips">
          <button type="button" className={!tp ? 'on' : ''} onClick={() => setTp('')}>Tất cả ({list.length})</button>
          <button type="button" className={tp === 'podcast' ? 'on' : ''} onClick={() => setTp('podcast')}>Book Story Podcast</button>
          {hasMembers && <button type="button" className={tp === 'cong-dong' ? 'on' : ''} onClick={() => setTp('cong-dong')}>Tác giả cộng đồng</button>}
          {Object.entries(topics).map(([k, v]) => <button key={k} type="button" className={tp === k ? 'on' : ''} onClick={() => setTp(k)}>{v}</button>)}
        </div>
        <div className="dir-abc" aria-label="Lọc theo chữ cái đầu của tên">
          <button type="button" className={!ch ? 'on' : ''} onClick={() => setCh('')}>A–Z</button>
          {ABC.map((c) => <button key={c} type="button" disabled={!have.has(c)} className={ch === c ? 'on' : ''} onClick={() => setCh(ch === c ? '' : c)}>{c}</button>)}
        </div>
      </div>
      <div className="dir-grid">
        {shown.map((p) => (
          <a key={p.slug} href={`/tac-gia/${p.slug}`} className="dir-card">
            <div className={`dir-pic${p.photo ? ' face' : p.cover ? ' book' : ''}`}>
              {p.photo || p.cover ? <img src={p.photo || p.cover} alt="" loading="lazy" /> : <span>{p.name.split(' ').pop()[0]}</span>}
            </div>
            <div className="dir-body">
              <b>{p.name}</b>
              {(p.title || p.alias) && <span className="dir-title">{[p.title, p.alias].filter(Boolean).join(' · ')}</span>}
              {p.books.length > 0 && <span className="dir-books">{p.books.map((t) => <em key={t}>{t}</em>)}</span>}
              {(p.podcast || p.member) && <span className="dir-tags">
                {p.podcast && <i className="t-pod">Podcast tập {p.podcast}</i>}
                {p.member && <i className="t-mem">Tác giả cộng đồng</i>}
              </span>}
            </div>
          </a>
        ))}
      </div>
      {shown.length === 0 && <p className="muted">Không tìm thấy tác giả phù hợp.</p>}
    </>
  );
}
