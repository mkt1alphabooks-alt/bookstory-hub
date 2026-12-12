import { notFound } from 'next/navigation';
import { authors, getAuthor } from '@/data/authors';
import { getOrderedCopies } from '@/lib/orders';
import { Top, Foot } from '../_chrome';
import OrderForm from './OrderForm';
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
  const copies = await getOrderedCopies(slug);
  const t = a.book.threshold;
  const pct = copies == null ? 0 : Math.min(100, Math.round((copies / t) * 100));

  return (
    <>
      <Top right={<a className="btn" href="#dat-truoc" style={{ padding: '10px 16px' }}>Đặt trước</a>} />
      <section className="hero"><div className="wrap">
        <div className="copy">
          <p className="eyebrow">{a.book.imprint} · Ra mắt {a.book.launch}</p>
          <h1>{a.book.title}</h1>
          <p className="lead">Tác giả {a.name}. {a.book.publisher}.</p>
          <a className="btn" href="#dat-truoc">Đặt trước cuốn sách</a>
        </div>
        <div className="media">
          <img src={a.podcastPhoto} alt={`${a.name} trên Book Story Podcast`} width="1600" height="1200" />
          <div className="progress">
            <div className="stats" style={{ marginTop: 0, marginBottom: 8 }}>
              <span><b style={{ fontSize: 22, fontFamily: 'var(--font-heading)' }}>{copies ?? '–'}</b> / {t} bản đã đặt trước</span>
              <span>{pct}%</span>
            </div>
            <div className="bar"><div style={{ width: `${pct}%` }} /></div>
            <p className="note" style={{ margin: '8px 0 0' }}>Đủ {t} bản, sách vào in. Ngưỡng in ở bản demo là mốc tham khảo.</p>
          </div>
        </div>
      </div></section>

      <section className="block"><div className="wrap" style={{ maxWidth: 860 }}>
        <p className="eyebrow">Về cuốn sách</p>
        <h2>Vì sao nên đọc cuốn sách này?</h2>
        <p style={{ fontSize: 18 }}>{a.book.intro}</p>
      </div></section>

      <section className="block tint"><div className="wrap author">
        <img src={a.photo} alt={a.name} width="1200" height="900" />
        <div className="txt">
          <p className="eyebrow">Tác giả</p>
          <h2>{a.honorific} {a.name}</h2>
          <p className="muted" style={{ margin: 0 }}>{a.roles.join(' · ')}</p>
          <ul>{a.bio.map((b) => <li key={b}>{b}</li>)}</ul>
        </div>
      </div></section>

      <section className="block" id="podcast"><div className="wrap">
        <p className="eyebrow">Book Story Podcast</p>
        <h2>Nghe câu chuyện đằng sau cuốn sách</h2>
        <Podcasts highlight={podcasts.find((p) => p.authorPage === `/${a.slug}`)?.ep} />
      </div></section>

      <section className="block tint" id="dat-truoc"><div className="wrap" style={{ maxWidth: 860 }}>
        <p className="eyebrow">Đặt trước</p>
        <h2>Chọn gói và để lại thông tin</h2>
        <p className="muted">Đội ngũ Alpha Books sẽ liên hệ xác nhận đơn và hướng dẫn thanh toán.</p>
        <OrderForm slug={a.slug} tiers={a.tiers} pickup={a.pickup} />
      </div></section>
      <Foot />
    </>
  );
}
