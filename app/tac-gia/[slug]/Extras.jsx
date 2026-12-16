import Icon from '../../Icon';
import CampaignOrder from './CampaignOrder';
import Reactions from './Reactions';
import { reactionCounts } from '@/lib/reactions';
import { mediaUrl } from '@/lib/media';
import { getPosts, getCampaigns, isOpen, POST_KINDS, PERKS, CAMPAIGN_KINDS } from '@/lib/authorContent';

const vnd = (n) => (n || 0).toLocaleString('vi-VN') + ' đ';
const yt = (u) => { const m = /(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/.exec(u || ''); return m ? `https://www.youtube-nocookie.com/embed/${m[1]}` : null; };
const fmtFull = (s) => new Date(s).toLocaleString('vi-VN', { timeZone: 'Asia/Bangkok', hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' });
// "5 phút trước", "3 giờ trước", "2 ngày trước"; quá 30 ngày thì ghi ngày.
function ago(s) {
  const m = Math.max(0, Math.round((Date.now() - new Date(s).getTime()) / 60000));
  if (m < 1) return 'Vừa xong';
  if (m < 60) return `${m} phút trước`;
  const h = Math.round(m / 60); if (h < 24) return `${h} giờ trước`;
  const d = Math.round(h / 24); if (d < 30) return `${d} ngày trước`;
  return new Date(s).toLocaleDateString('vi-VN', { timeZone: 'Asia/Bangkok' });
}

// Đợt đặt trước tác giả tự mở + bài viết của tác giả. Dùng cho mọi hồ sơ.
export async function loadExtras(slug) {
  const [posts, cs, reacts] = await Promise.all([getPosts(slug), getCampaigns(slug), reactionCounts(slug)]);
  return { posts, open: cs.filter(isOpen), reacts };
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

function Gallery({ imgs }) {
  if (!imgs.length) return null;
  const n = imgs.length;
  return (
    <div className={`pf-gal n${Math.min(n, 4)}`}>{imgs.map((m, i) => (
      <a key={m.path} href={mediaUrl(m.path)} target="_blank" rel="noopener noreferrer" className="pf-img">
        <img src={mediaUrl(m.path)} alt={`Ảnh ${i + 1}/${n} trong bài`} loading="lazy" width={m.w || undefined} height={m.h || undefined} />
      </a>
    ))}</div>
  );
}

// Bảng tin của tác giả: mới nhất ở trên, có chữ, ảnh, video và thả cảm xúc.
export function Posts({ posts, name, slug, reacts = {}, photo }) {
  if (!posts.length) return null;
  return (
    <section className="block" id="bai-viet"><div className="wrap">
      <h2 className="panel-h">Bảng tin của {name}</h2>
      <div className="pf-list">{posts.slice(0, 40).map((p) => {
        const v = yt(p.video);
        const media = p.media || [];
        const vid = media.find((m) => m.type === 'video');
        const long = (p.body || '').length > 700;
        return (
          <article key={p.id} id={`p-${p.id}`} className="panel pf-item">
            <header className="pf-head">
              {photo ? <img className="pf-av" src={photo} alt="" /> : <span className="pf-av pf-av-i" aria-hidden="true">{name.split(' ').pop()[0]}</span>}
              <div><b>{name}</b><small className="muted"><time dateTime={p.createdAt} title={fmtFull(p.createdAt)}>{ago(p.createdAt)}</time> · {POST_KINDS[p.kind] || 'Bài viết'}</small></div>
            </header>
            {p.title && <h3>{p.title}</h3>}
            {p.body && (long
              ? <details className="pf-body"><summary><span className="pf-clip">{p.body.slice(0, 420)}…</span><span className="pf-more">Xem thêm</span></summary>{p.body.split(/\n+/).map((x, i) => <p key={i}>{x}</p>)}</details>
              : <div className="pf-body">{p.body.split(/\n+/).map((x, i) => <p key={i}>{x}</p>)}</div>)}
            <Gallery imgs={media.filter((m) => m.type === 'image')} />
            {vid && <video className="pf-vid" src={mediaUrl(vid.path)} controls playsInline preload="metadata" />}
            {v && <div className="ap-video"><iframe src={v} title={p.title || `Video của ${name}`} allow="encrypted-media; picture-in-picture" allowFullScreen loading="lazy" /></div>}
            {!v && p.video && <p><a href={p.video} target="_blank" rel="noopener noreferrer">Xem video →</a></p>}
            <Reactions slug={slug} postId={p.id} initial={reacts[p.id] || {}} />
          </article>
        );
      })}</div>
    </div></section>
  );
}
