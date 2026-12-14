import { Top, Foot } from '../_chrome';
import Campaigns from '../_campaigns';
import NotifyForm from '../NotifyForm';
import { podcasts } from '@/data/podcasts';
import { htxb, getHtxb, TOPICS } from '@/data/htxb';
import { top10 } from '@/data/top10';
import Catalog from './Catalog';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Đặt sách' };

export default function Books() {
  const up = podcasts.filter((p) => p.notify);
  const slim = htxb.map(({ slug, title, sub, author, price, cover, month, year, topic }) => ({ slug, title, sub, author, price, cover, month, year, topic }));
  const top = top10.slugs.map(getHtxb).filter(Boolean);
  const topicKeys = Object.keys(TOPICS);
  const withCover = [...top, ...htxb.filter((b) => !top10.slugs.includes(b.slug))].filter((b) => b.cover);
  const cols = [0, 1, 2].map((i) => withCover.filter((_, j) => j % 3 === i).slice(0, 12));
  return (
    <>
      <Top />
      <section className="hero shop-hero"><div className="wrap">
        <div className="copy sub">
          <p className="eyebrow">Đặt sách · Alpha Books</p>
          <h1>Tìm cuốn&nbsp;sách<br /><span className="accent">viết cho chính&nbsp;bạn</span></h1>
          <p className="lead">Từ kinh doanh, tài chính đến chữa lành, giáo dục và văn học. Chọn chủ đề bạn đang quan tâm, hoặc bắt đầu với 10 cuốn được chọn trong tháng.</p>
          <ul className="sh-stats">
            <li><b>{htxb.length}</b><span>đầu sách</span></li>
            <li><b>{topicKeys.length}</b><span>chủ đề</span></li>
            <li><b>2025–2026</b><span>năm phát hành</span></li>
          </ul>
          <div className="sh-topics">
            {topicKeys.map((k) => <a key={k} href={`/sach?chu-de=${k}#danh-muc`}>{TOPICS[k]}</a>)}
          </div>
          <div className="hero-cta"><a className="btn" href="#cung-tac-gia">Đặt trước sách mới</a><a className="btn btn-ghost" href="#top-10" style={{ color: '#fff' }}>TOP 10 tháng này</a><a className="btn btn-ghost" href="#danh-muc" style={{ color: '#fff' }}>Danh mục sách</a></div>
        </div>
        <div className="side">
          <div className="cover-wall" aria-hidden="true">
            {cols.map((c, i) => (
              <div key={i} className={`cw-col cw-${i}`}>
                <div className="cw-track">{[...c, ...c].map((b, j) => <img key={j} src={b.cover} alt="" width="220" height="330" loading={j < 4 ? 'eager' : 'lazy'} />)}</div>
              </div>
            ))}
          </div>
        </div>
      </div></section>
      <section className="block tint" id="cung-tac-gia"><div className="wrap">
        <p className="eyebrow">Đang mở đặt trước</p>
        <h2>Đặt trước sách cùng tác giả Book&nbsp;Story</h2>
        <Campaigns />
      </div></section>
      <section className="block top10" id="top-10"><div className="wrap">
        <div className="top10-head">
          <div><p className="eyebrow">{top10.month}</p><h2>TOP 10 cuốn sách của tháng</h2></div>
          <p className="note">{top10.note}</p>
        </div>
        <ol className="top10-list">
          {top.map((b, i) => (
            <li key={b.slug}>
              <a href={`/sach/${b.slug}`}>
                <span className="t10-n" aria-hidden="true">{i + 1}</span>
                <span className="t10-cv"><img src={b.cover} alt={`Bìa sách ${b.title}`} loading="lazy" width="440" height="660" /></span>
                <span className="t10-t">{b.title}</span>
                <span className="t10-m">{TOPICS[b.topic]}</span>
                <span className="t10-p">{b.price ? `${b.price.toLocaleString('vi-VN')} đ` : 'Giá: liên hệ'}</span>
              </a>
            </li>
          ))}
        </ol>
      </div></section>
      <section className="block" id="danh-muc"><div className="wrap">
        <h2>Danh mục sách theo chủ đề</h2>
        <Catalog books={slim} topics={TOPICS} />
      </div></section>
      <section className="block"><div className="wrap">
        <h2>Nhận thông báo khi mở đặt trước</h2>
        <div style={{ display: 'grid', gap: 20 }}>
          {up.map((p) => (
            <div key={p.notify} id={p.notify} className="card" style={{ display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'center', scrollMarginTop: 20 }}>
              <div style={{ flex: '0 0 150px', position: 'relative' }}><img className="cover" src={p.cover} alt={`Bìa minh hoạ sách của ${p.guest}`} /><span className="note" style={{ display: 'block', textAlign: 'center', marginTop: 8 }}>Bìa minh hoạ</span></div>
              <div style={{ flex: '1 1 340px', minWidth: 0 }}>
                <p className="eyebrow" style={{ marginBottom: 4 }}>{p.guest} · Book&nbsp;Story&nbsp;Podcast tập&nbsp;{p.ep}</p>
                <h3 style={{ fontSize: 19, marginBottom: 4 }}>{p.bookTitle}</h3>
                <p className="note" style={{ margin: '0 0 6px' }}>{p.bookStatus}</p>
                <p className="muted" style={{ margin: '0 0 12px' }}>{p.role}</p>
                <NotifyForm slug={p.notify} />
              </div>
            </div>
          ))}
        </div>
      </div></section>
      <Foot />
    </>
  );
}
