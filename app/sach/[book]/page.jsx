import { notFound } from 'next/navigation';
import { Top, Foot } from '../../_chrome';
import Icon from '../../Icon';
import { htxb, getHtxb, TOPICS } from '@/data/htxb';
import { authorLinks } from '@/data/site';
import { personSlugOf, getPerson } from '@/lib/people';
import { linksOf } from '@/data/links';
import BookCampaign from './BookCampaign';
import FlipBook from './FlipBook';
import ReaderCta from './ReaderCta';
import AddToCart from './AddToCart';
import ReadMore from './ReadMore';

export const dynamicParams = false;
export function generateStaticParams() { return htxb.map((b) => ({ book: b.slug })); }
export async function generateMetadata({ params }) {
  const b = getHtxb((await params).book);
  if (!b) return {};
  return { title: b.title, description: `Đặt sách “${b.title}”${b.author ? ` của ${b.author}` : ''}. Alpha Books phát hành.` };
}
// Bản đọc thử nhúng ngay trong trang: AnyFlip lật trang, hoặc file PDF trên Google Drive.
function embedOf(u) {
  if (!u) return null;
  if (/anyflip\.com\//.test(u)) return u;
  const m = /drive\.google\.com\/file\/d\/([\w-]+)/.exec(u);
  return m ? `https://drive.google.com/file/d/${m[1]}/preview` : null;
}
const vnd = (n) => n.toLocaleString('vi-VN') + ' đ';

function List({ items }) {
  return <ul className="bk-list">{items.map((x, i) => <li key={i}><Icon n="check" size={16} />{x}</li>)}</ul>;
}

export default async function Book({ params }) {
  const b = getHtxb((await params).book);
  if (!b) notFound();
  const facts = [
    ['Tác giả', b.author], ['Dịch giả', b.translator], ['Chủ đề', TOPICS[b.topic]], ['Nhà xuất bản', b.nxb && `NXB ${b.nxb}`],
    ['Phát hành', b.month ? `Tháng ${b.month}/${b.year}` : b.year], ['Số trang', b.pages], ['Khổ sách', b.size],
    ['Hình thức', b.form], ['ISBN', b.isbn],
  ].filter(([, v]) => v);
  const byAuthor = htxb.filter((x) => x.slug !== b.slug && x.author && x.author === b.author);
  const more = (byAuthor.length ? byAuthor : htxb.filter((x) => x.slug !== b.slug && x.topic === b.topic && x.cover)).slice(0, 5);
  const ps = personSlugOf(b.author);
  const person = ps ? getPerson(ps) : null;
  const links = person ? linksOf(person.slug) : (authorLinks[b.author] || []);
  const cartItem = { slug: b.slug, title: b.title, cover: b.cover || '', price: b.price || null, author: b.author || '' };
  const moreTitle = byAuthor.length ? `Sách khác của ${b.author}` : `Cùng chủ đề ${TOPICS[b.topic]}`;
  return (
    <>
      <Top />
      <section className="bk-hero"><div className="wrap">
        <div className="bk-cv">
          {b.cover ? <img src={b.cover} alt={`Bìa sách ${b.title}`} /> : <div className="cat-ph big"><b>{b.title}</b><span>{b.author}</span></div>}
        </div>
        <div className="bk-info">
          <p className="eyebrow"><a href="/sach">Đặt sách</a> · <a href={`/sach?chu-de=${b.topic}#danh-muc`}>{TOPICS[b.topic]}</a></p>
          <h1>{b.title}</h1>
          {b.sub && <p className="bk-sub">{b.sub}</p>}
          {b.author && <p className="bk-by"><a href={person ? `/tac-gia/${person.slug}` : '#tac-gia'} style={{ color: 'inherit' }}>{b.author}</a></p>}
          {b.award && <p className="bk-award"><Icon n="star" size={16} />{b.award}</p>}
          <p className="bk-price">{b.price ? vnd(b.price) : 'Giá: liên hệ'}</p>
          <AddToCart book={cartItem} />
          {b.sample && <p className="bk-try"><a href={embedOf(b.sample) ? '#doc-thu' : b.sample} {...(embedOf(b.sample) ? {} : { target: '_blank', rel: 'noopener noreferrer' })}><Icon n="bookopen" size={18} />Đọc thử vài trang đầu</a></p>}
          <dl className="bk-facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
      </div></section>

      {b.author && <section className="block tint bk-author" id="tac-gia"><div className="wrap">
        <p className="eyebrow">Tác giả</p>
        <h2>{b.author}</h2>
        {b.bio.length > 0 ? b.bio.map((p, i) => <p key={i}>{p}</p>) : <p className="muted">Thông tin về tác giả đang được cập nhật.</p>}
        {links.length > 0 && <div className="bk-alinks">{links.map((l) => <a key={l.u} href={l.u} target="_blank" rel="noopener noreferrer"><Icon n="bookopen" size={16} />{l.t}</a>)}</div>}
        {person && <p style={{ margin: '14px 0 0' }}><a className="btn" href={`/tac-gia/${person.slug}`}>Xem hồ sơ tác giả</a></p>}
        {byAuthor.length > 0 && <p className="muted" style={{ marginBottom: 0 }}><a href="#sach-cung-tac-gia">{byAuthor.length} cuốn sách khác của tác giả trên BookStory Hub →</a></p>}
      </div></section>}

      {embedOf(b.sample) && <section className="bk-reader" id="doc-thu"><div className="wrap">
        <div className="bk-reader-head"><p className="eyebrow">Bản đọc thử</p><h2>Lật vài trang đầu của “{b.title}”</h2></div>
        {/drive\.google\.com/.test(b.sample)
          ? <FlipBook pdf={`/api/doc-thu?b=${b.slug}`} fallback={embedOf(b.sample)} title={b.title} />
          : <div className="bk-stage"><iframe src={embedOf(b.sample)} title={`Đọc thử ${b.title}`} loading="lazy" allow="fullscreen" allowFullScreen /></div>}
        <ReaderCta target="doc-thu" sample={b.sample} />
      </div></section>}

      <section className="block"><div className="wrap bk-main">
        <div className="bk-col"><ReadMore>
          {b.desc.length > 0 && <div className="bk-sec"><h2>Giới thiệu sách</h2>{b.desc.map((p, i) => <p key={i}>{p}</p>)}</div>}
          {b.highlights.length > 0 && <div className="bk-sec"><h2>Điểm nổi bật</h2><List items={b.highlights} /></div>}
          {b.readers.length > 0 && <div className="bk-sec"><h2>Cuốn sách dành cho ai</h2><List items={b.readers} /></div>}
          {b.quotes.length > 0 && <div className="bk-sec"><h2>Trích đoạn</h2>{b.quotes.map((q, i) => <blockquote key={i} className="bk-q">{q}</blockquote>)}</div>}
          {b.desc.length === 0 && <p className="muted">Thông tin chi tiết về cuốn sách đang được cập nhật.</p>}
        </ReadMore></div>
        <aside className="bk-side" id="dat-sach">
          <div className="card">
            <p className="eyebrow">Đặt sách</p>
            <h3 style={{ marginBottom: 14 }}>{b.title}</h3>
            <p className="bk-side-p">{b.price ? vnd(b.price) : 'Giá: liên hệ'}</p>
            <BookCampaign book={b.slug} />
            <AddToCart book={cartItem} compact />
            <ul className="bk-perks">
              <li><Icon n="truck" size={18} />Giao tận nhà hoặc nhận tại Trạm BookStory Hà&nbsp;Nội, TP.HCM</li>
              <li><Icon n="cart" size={18} />Chọn nhiều cuốn vào giỏ, đặt một lần</li>
              <li><Icon n="chat" size={18} />Alpha Books gọi xác nhận đơn và hướng dẫn thanh toán</li>
            </ul>
          </div>
        </aside>
      </div></section>

      {more.length > 0 && <section className="block tint" id="sach-cung-tac-gia"><div className="wrap">
        <h2>{moreTitle}</h2>
        <div className="cat-grid" style={{ marginTop: 20 }}>
          {more.map((x) => <a key={x.slug} className="cat-card" href={`/sach/${x.slug}`}><div className="cat-cv">{x.cover ? <img src={x.cover} alt={`Bìa sách ${x.title}`} loading="lazy" /> : <div className="cat-ph"><b>{x.title}</b></div>}</div><div className="cat-body"><b className="cat-t">{x.title}</b><span className="cat-p">{x.price ? vnd(x.price) : 'Giá: liên hệ'}</span></div></a>)}
        </div>
      </div></section>}
      <Foot />
    </>
  );
}
