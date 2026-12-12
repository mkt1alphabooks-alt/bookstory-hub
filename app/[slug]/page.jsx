import { notFound } from 'next/navigation';
import { nb } from '@/lib/nb';
import { authors, getAuthor } from '@/data/authors';
import { getOrderedCopies } from '@/lib/orders';
import { Top, Foot } from '../_chrome';
import OrderForm from './OrderForm';
import B2BForm from '../B2BForm';
import NotifyForm from '../NotifyForm';
import Podcasts from '../_podcasts';
import { podcasts } from '@/data/podcasts';

export const dynamic = 'force-dynamic';

export function generateStaticParams() { return authors.map((a) => ({ slug: a.slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const a = getAuthor(slug);
  if (!a) return {};
  return {
    title: `${a.book.title} – ${a.name}`,
    description: `Đặt trước cuốn “${a.book.title}” của ${a.name}. Ra mắt ${a.book.launch}.`,
    openGraph: { images: [a.podcastPhoto] },
  };
}

export default async function AuthorPage({ params }) {
  const { slug } = await params;
  const a = getAuthor(slug);
  if (!a) notFound();
  const buy = a.mode === 'buy';
  const tiers = buy ? [{ id: 'mua', name: 'Mua sách', desc: 'Sách đã phát hành, giao ngay.', price: a.listPrice }] : a.tiers;
  const copies = buy ? null : await getOrderedCopies(slug);
  const t = a.book.threshold;
  const pct = copies == null ? 0 : Math.min(100, Math.round((copies / t) * 100));

  return (
    <>
      <Top />
      <section className="hero book"><div className="wrap">
        <div className="copy">
          <p className="eyebrow">{a.book.imprint} · {buy ? 'Đã phát hành' : `Đặt trước · Ra mắt ${a.book.launch}`}</p>
          <h1>{nb(a.book.title)}</h1>
          <p className="lead">Tác giả {a.name}. {a.book.publisher}.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <a className="btn" href="#dat-truoc">{buy ? 'Mua ngay' : 'Đặt trước cuốn sách'}</a>
            <a className="btn btn-ghost" href="#doanh-nghiep" style={{ color: '#fff' }}>Dành cho doanh nghiệp</a>
          </div>
          <div className="facts">
            <div><b>{a.book.launch}</b><span>Dự kiến ra mắt</span></div>
            {!buy && <div><b>{t} bản</b><span>Ngưỡng để vào in</span></div>}
            {a.press?.length > 0 && <div><b>{a.press.length} bài</b><span>Báo chí về tác giả</span></div>}
          </div>
        </div>
        <div className="media">
          <div className="stage">
            <img className="cover" src={a.book.cover} alt={`Bìa sách ${a.book.title}`} width="586" height="829" />
          </div>
          {!buy && <div className="progress">
            <div className="stats" style={{ marginTop: 0, marginBottom: 8 }}>
              <span><b style={{ fontSize: 22, fontFamily: 'var(--font-heading)' }}>{copies ?? '–'}</b> / {t} bản đã đặt trước</span>
              <span>{pct}%</span>
            </div>
            <div className="bar"><div style={{ width: `${pct}%` }} /></div>
            <p className="note" style={{ margin: '8px 0 0' }}>Đủ {t} bản, sách vào in. Ngưỡng in ở bản demo là mốc tham khảo.</p>
          </div>}
        </div>
      </div></section>

      <nav className="subnav" aria-label="Mục trong trang"><div className="wrap">
        <a href="#ve-sach">Về cuốn sách</a>
        {a.story && <a href="#trong-sach">Trong sách có gì</a>}
        <a href="#tac-gia">Tác giả</a>
        <a href="#podcast">Podcast</a>
        {a.story && <a href="#danh-cho-ai">Dành cho ai</a>}
        {a.talks && <a href="#talk">Talk & sự kiện</a>}
        {a.press?.length > 0 && <a href="#tin-tuc">Báo chí</a>}
        <a href="#doanh-nghiep">Doanh nghiệp</a>
        <a className="go" href="#dat-truoc">{buy ? 'Mua ngay' : 'Đặt trước'}</a>
      </div></nav>

      <section className="block" id="ve-sach"><div className="wrap" style={{ maxWidth: 860 }}>
        <p className="eyebrow">Về cuốn sách</p>
        <h2>Vì sao nên đọc cuốn sách này?</h2>
        <p style={{ fontSize: 18 }}>{a.book.intro}</p>
      </div></section>

      <section className="block tint" id="tac-gia"><div className="wrap author">
        <img src={a.photo} alt={a.name} width="1200" height="900" />
        <div className="txt">
          <p className="eyebrow">Tác giả</p>
          <h2>{a.honorific} {a.name}</h2>
          <p className="muted" style={{ margin: 0 }}>{a.roles.join(' · ')}</p>
          <ul>{a.bio.map((b) => <li key={b}>{b}</li>)}</ul>
        </div>
      </div></section>

      {a.story && (
        <section className="block" id="trong-sach"><div className="wrap">
          <p className="eyebrow">Trong cuốn sách có gì</p>
          <h2>Một cuốn cẩm nang để hiểu đúng, nói cùng một ngôn ngữ</h2>
          <div className="numstrip">
            {a.story.numbers.map((x) => <div key={x.n}><b>{x.n}</b><span>{x.t}</span></div>)}
          </div>
          <div className="inside">
            {a.story.inside.map((x, i) => <div className="card" key={x.t}><span className="tnum">0{i + 1}</span><h3>{x.t}</h3><p className="muted" style={{ margin: 0 }}>{x.d}</p></div>)}
          </div>
          <div className="myth">
            <div className="wrong"><i aria-hidden="true">✕</i><span>Hiểu nhầm phổ biến</span><p>{a.story.myth.wrong}</p></div>
            <b className="vs" aria-hidden="true">VS</b>
            <div className="right"><i aria-hidden="true">✓</i><span>Cuốn sách giải mã</span><p>{a.story.myth.right}</p></div>
          </div>
        </div></section>
      )}

      {a.story && (() => { const ep = podcasts.find((p) => p.authorPage === `/${a.slug}`); return (
        <section className="block dark" id="podcast"><div className="wrap">
          <p className="eyebrow">Book&nbsp;Story&nbsp;Podcast · Tập&nbsp;{ep?.ep}</p>
          <h2>Nghe tác giả kể về cuốn sách</h2>
          <div className="pod">
            <div className="pod-media">
              <img src={ep?.photo || a.podcastPhoto} alt={`Ông Nguyễn Cảnh Bình và ${a.honorific.toLowerCase()} ${a.name} trên Book Story Podcast`} width="1600" height="1200" />
              <span className="onair-big">{ep?.videoUrl ? <a href={ep.videoUrl} target="_blank" rel="noopener noreferrer">▶ Xem tập {ep.ep}</a> : <>▶ Video sắp phát hành</>}</span>
            </div>
            <div className="pod-side">
              <p className="muted" style={{ marginTop: 0 }}>Trò chuyện cùng ông Nguyễn Cảnh Bình, Chủ tịch Alpha Books. Những điểm đáng nghe:</p>
              <ol className="chapters">{a.story.chapters.map((c) => <li key={c.at}><time>{c.at}</time><span>{c.t}</span></li>)}</ol>
            </div>
          </div>
          <div className="quotes">
            {a.story.quotes.map((x) => <figure key={x.at}><blockquote>“{x.q}”</blockquote><figcaption>{a.name} · phút {x.at}</figcaption></figure>)}
          </div>
        </div></section>
      ); })()}

      {a.story && (
        <section className="block" id="danh-cho-ai"><div className="wrap">
          <p className="eyebrow">Sách dành cho ai</p>
          <h2>Viết cho những người đang làm công nghiệp văn hóa</h2>
          <div className="readers">
            {a.story.readers.map((x) => <div key={x.t}><h3>{x.t}</h3><p className="muted" style={{ margin: 0 }}>{x.d}</p></div>)}
          </div>
          <h3 style={{ margin: '48px 0 18px' }}>Hành trình của cuốn sách</h3>
          <ol className="journey">
            {a.story.journey.map((x, i) => <li key={x.when} className={i === a.story.journey.length - 1 ? 'last' : ''}><time>{x.when}</time><p>{x.t}</p></li>)}
          </ol>
        </div></section>
      )}

      {!a.story && (
      <section className="block" id="podcast"><div className="wrap">
        <p className="eyebrow">Book Story Podcast</p>
        <h2>Nghe câu chuyện đằng sau cuốn sách</h2>
        <Podcasts highlight={podcasts.find((p) => p.authorPage === `/${a.slug}`)?.ep} />
      </div></section>
      )}

      {a.talks && (
        <section className="block tint" id="talk"><div className="wrap">
          <p className="eyebrow">Talk & sự kiện</p>
          <h2>Gặp {a.honorific.toLowerCase()} {a.name} tại các buổi talk</h2>
          <p className="muted" style={{ maxWidth: 760 }}>{a.talks.intro}</p>
          <div className="talkgrid">
            {a.talks.events.map((e) => (
              <div className="card event" key={e.title}>
                <p className={`evpill ${e.status}`}>{e.kind}</p>
                <h3>{e.title}</h3>
                <p className="ev-when">{e.when}</p>
                <p className="muted" style={{ margin: 0 }}>{e.where}</p>
                {e.href && <a className="ev-link" href={e.href}>Xem chi tiết →</a>}
              </div>
            ))}
          </div>
          <h3 style={{ margin: '36px 0 14px' }}>Chủ đề {a.honorific.toLowerCase()} {a.name} chia sẻ</h3>
          <div className="topics">
            {a.talks.topics.map((t, i) => (
              <div className="topic" key={t.title}><span className="tnum">0{i + 1}</span><div><p className="t-title">{t.title}</p><p className="muted" style={{ margin: 0 }}>{t.desc}</p></div></div>
            ))}
          </div>
          <div className="talkcta">
            <div style={{ flex: '1 1 280px' }}>
              <p className="t-title" style={{ margin: '0 0 4px' }}>Nhận lịch talk sớm nhất</p>
              <p className="muted" style={{ margin: 0 }}>Để lại liên hệ, Alpha Books sẽ báo khi có lịch ra mắt sách và talk công khai. Doanh nghiệp muốn mời talk riêng, xem <a href="#doanh-nghiep">mục Doanh nghiệp</a>.</p>
            </div>
            <div style={{ flex: '2 1 420px' }}><NotifyForm slug={`talk-${a.slug}`} label="Nhận lịch talk" doneText="Đã ghi nhận. Alpha Books sẽ gửi bạn lịch talk khi được công bố." /></div>
          </div>
        </div></section>
      )}

      {a.press?.length > 0 && (
        <section className="block" id="tin-tuc"><div className="wrap">
          <p className="eyebrow">Tin tức & báo chí</p>
          <h2>{a.honorific} {a.name} trên báo chí</h2>
          <p className="muted" style={{ maxWidth: 760 }}>Các bài phỏng vấn, bài viết và trích dẫn quan điểm của tác giả. Bấm để đọc bài gốc trên trang báo.</p>
          <div className="pr-stats">
            <div><b>{a.press.length}</b><span>bài báo</span></div>
            <div><b>{new Set(a.press.map((n) => n.outlet)).size}</b><span>đầu báo</span></div>
            <div><b>{Math.min(...a.press.map((n) => +n.date.slice(-4)))}–{Math.max(...a.press.map((n) => +n.date.slice(-4)))}</b><span>khoảng thời gian</span></div>
          </div>
          <div className="pr-grid">
            {a.press.map((n, i) => (
              <a key={n.url} className={'pr-card' + (i === 0 ? ' feat' : '')} href={n.url} target="_blank" rel="noopener noreferrer" style={i === 0 ? { backgroundImage: `linear-gradient(180deg,rgba(18,13,12,.15),rgba(18,13,12,.92) 70%),url(${a.photo})` } : undefined}>
                <div className="pr-top"><span className="pr-outlet">{n.outlet}</span><span className="pr-type">{n.type}</span></div>
                <h3>{n.title}</h3>
                <div className="pr-foot"><span>{n.date}</span><span className="pr-read">Đọc bài gốc ↗</span></div>
              </a>
            ))}
          </div>
        </div></section>
      )}

      <section className="block tint" id="dat-truoc"><div className="wrap" style={{ maxWidth: 860 }}>
        <p className="eyebrow">{buy ? 'Mua sách' : 'Đặt trước'}</p>
        <h2>{buy ? 'Để lại thông tin đặt mua' : 'Chọn gói và để lại thông tin'}</h2>
        <p className="muted">Đội ngũ Alpha Books sẽ liên hệ xác nhận đơn và hướng dẫn thanh toán.</p>
        <OrderForm slug={a.slug} tiers={tiers} pickup={a.pickup} />
      </div></section>

      <section className="block dark" id="doanh-nghiep"><div className="wrap">
        <p className="eyebrow" style={{ color: '#FF9A9E' }}>Dành cho doanh nghiệp</p>
        <h2>Quà tặng, talk riêng và tài trợ cho cuốn sách này</h2>
        <div className="grid" style={{ marginTop: 20 }}>
          <div className="card">
            <h3 style={{ fontSize: 19, marginBottom: 8 }}>Quà tặng doanh nghiệp</h3>
            <p className="muted" style={{ marginTop: 0 }}>Từ {a.b2b.minQty} bản. Giá theo số lượng:</p>
            <ul style={{ paddingLeft: 18, margin: '0 0 10px' }}>{a.b2b.priceBreaks.map((p) => <li key={p.from}>Từ {p.from} bản: {p.price ? p.price.toLocaleString('vi-VN') + ' đ/bản' : 'báo giá theo yêu cầu'}</li>)}</ul>
            <ul style={{ paddingLeft: 18, margin: 0 }} className="muted">{a.b2b.perks.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          {a.b2b.talk && <div className="card">
            <h3 style={{ fontSize: 19, marginBottom: 8 }}>Talk riêng với tác giả</h3>
            <p className="muted" style={{ margin: 0 }}>{a.honorific} {a.name} trò chuyện cùng đội ngũ doanh nghiệp quanh chủ đề cuốn sách. Có thể kết hợp tặng sách có chữ ký cho người tham dự. Lịch và chi phí theo thoả thuận.</p>
          </div>}
          <div className="card">
            <h3 style={{ fontSize: 19, marginBottom: 8 }}>Tài trợ / Đồng hành xuất bản</h3>
            {a.sponsor.map((sp) => (
              <div key={sp.id} style={{ marginBottom: 10 }}>
                <b>{sp.name}</b> <span style={{ color: '#FF9A9E' }}>· {sp.amount ? sp.amount.toLocaleString('vi-VN') + ' đ' : 'liên hệ'}</span>
                <div className="muted" style={{ fontSize: 14 }}>{sp.perks.join(' · ')}</div>
              </div>
            ))}
            <p className="note" style={{ margin: 0, color: '#E3D6D6' }}>Nhà tài trợ nhận quyền lợi truyền thông và sách, không phải khoản đầu tư chia lợi nhuận.</p>
          </div>
        </div>
      </div></section>

      <section className="block tint"><div className="wrap" style={{ maxWidth: 860 }}>
        <h2>Yêu cầu báo giá cho doanh nghiệp</h2>
        <B2BForm defaultBook={a.slug} sponsorTiers={a.sponsor} />
      </div></section>
      <Foot />
    </>
  );
}
