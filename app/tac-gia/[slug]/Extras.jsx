import Icon from '../../Icon';
import CampaignOrder from './CampaignOrder';
import { getPosts, getCampaigns, isOpen, POST_KINDS, PERKS, CAMPAIGN_KINDS } from '@/lib/authorContent';

const vnd = (n) => (n || 0).toLocaleString('vi-VN') + ' đ';
const yt = (u) => { const m = /(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/.exec(u || ''); return m ? `https://www.youtube-nocookie.com/embed/${m[1]}` : null; };
const fmtDate = (s) => new Date(s).toLocaleDateString('vi-VN', { timeZone: 'Asia/Bangkok' });

// Đợt đặt trước tác giả tự mở + bài viết của tác giả. Dùng cho mọi hồ sơ.
export async function loadExtras(slug) {
  const [posts, cs] = await Promise.all([getPosts(slug), getCampaigns(slug)]);
  return { posts, open: cs.filter(isOpen) };
}

export function OpenCampaigns({ slug, open }) {
  if (!open.length) return null;
  return (
    <section className="block" id="dat-truoc-tac-gia"><div className="wrap">
      <h2 className="panel-h">Đang mở đặt trước</h2>
      <div className="ac-list">{open.map((c) => {
        const pc = Math.min(100, Math.round((c.copies / c.threshold) * 100));
        return (
          <article key={c.id} id={`c-${c.id}`} className="panel ap-panel ac-item">
            <div className="ac-info">
              {c.cover && <img className="ac-cv" src={c.cover} alt={`Bìa sách ${c.bookTitle}`} />}
              <div>
                <p className="eyebrow">{CAMPAIGN_KINDS[c.kind]}</p>
                <h3>{c.bookTitle}</h3>
                <p className="ac-price">{vnd(c.price)} / cuốn</p>
                <div className="gq-bar"><div style={{ width: `${pc}%` }} /></div>
                <p className="muted" style={{ margin: '6px 0 10px' }}><b style={{ color: 'var(--ink)' }}>{c.copies}/{c.threshold}</b> cuốn để vào in · Hạn {c.deadline.split('-').reverse().join('/')}</p>
                {c.perks.length > 0 && <ul className="gq-list">{c.perks.map((p) => <li key={p}><Icon n="check" size={16} />{PERKS[p]}</li>)}</ul>}
                {c.note && <p className="ac-note">{c.note}</p>}
              </div>
            </div>
            <div className="ac-form"><CampaignOrder slug={slug} id={c.id} price={c.price} /></div>
          </article>
        );
      })}</div>
    </div></section>
  );
}

export function Posts({ posts, name }) {
  if (!posts.length) return null;
  return (
    <section className="block" id="bai-viet"><div className="wrap">
      <h2 className="panel-h">Bài viết của {name}</h2>
      <div className="pp-list">{posts.slice(0, 12).map((p) => {
        const v = yt(p.video);
        return (
          <article key={p.id} className="panel ap-panel pp-item">
            <p className="ap-wall-meta">{POST_KINDS[p.kind]} · {fmtDate(p.createdAt)}</p>
            <h3>{p.title}</h3>
            {v && <div className="ap-video"><iframe src={v} title={p.title} allow="encrypted-media; picture-in-picture" allowFullScreen loading="lazy" /></div>}
            {!v && p.video && <p><a href={p.video} target="_blank" rel="noopener noreferrer">Xem video →</a></p>}
            {p.body && <details className="pp-body" open={p.body.length < 600}><summary>Đọc bài</summary>{p.body.split(/\n+/).map((x, i) => <p key={i}>{x}</p>)}</details>}
          </article>
        );
      })}</div>
    </div></section>
  );
}
