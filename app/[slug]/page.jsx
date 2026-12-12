import { notFound } from 'next/navigation';
import { authors, getAuthor } from '@/data/authors';
import { getOrderedCopies } from '@/lib/orders';
import { Top, Foot } from '../_chrome';
import OrderForm from './OrderForm';
import B2BForm from '../B2BForm';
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
      <Top right={<a className="btn" href="#dat-truoc" style={{ padding: '10px 16px' }}>Đặt trước</a>} />
      <section className="hero"><div className="wrap">
        <div className="copy">
          <p className="eyebrow">{a.book.imprint} · {buy ? 'Đã phát hành' : `Đặt trước · Ra mắt ${a.book.launch}`}</p>
          <h1>{a.book.title}</h1>
          <p className="lead">Tác giả {a.name}. {a.book.publisher}.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <a className="btn" href="#dat-truoc">{buy ? 'Mua ngay' : 'Đặt trước cuốn sách'}</a>
            <a className="btn btn-ghost" href="#doanh-nghiep" style={{ color: '#fff' }}>Dành cho doanh nghiệp</a>
          </div>
        </div>
        <div className="media">
          <div style={{ background: '#2A1E1E', borderRadius: 12, padding: '36px 24% 80px' }}>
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
