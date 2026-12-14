import { Top, Foot, PageHead } from '../_chrome';
import Campaigns from '../_campaigns';
import NotifyForm from '../NotifyForm';
import { podcasts } from '@/data/podcasts';
import { htxb } from '@/data/htxb';
import Catalog from './Catalog';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Đặt sách' };

export default function Books() {
  const up = podcasts.filter((p) => p.notify);
  const slim = htxb.map(({ slug, title, sub, author, price, cover, month, nxb }) => ({ slug, title, sub, author, price, cover, month, nxb }));
  const fan = htxb.filter((b) => b.cover).slice(0, 4);
  return (
    <>
      <Top />
      <PageHead eyebrow="Đặt sách" title="Sách Alpha Books, đặt ngay tại đây" aside={<div className="fan">{fan.map((b) => <img key={b.slug} src={b.cover} alt="" referrerPolicy="no-referrer" width="586" height="829" />)}</div>} lead={`${htxb.length} đầu sách hợp tác xuất bản cùng Alpha Books, cùng những cuốn sách đang mở đặt trước với tác giả Book Story.`}>
        <div className="hero-cta"><a className="btn" href="#danh-muc">Xem danh mục sách</a><a className="btn btn-ghost" href="#cung-tac-gia" style={{ color: '#fff' }}>Sách đặt trước cùng tác giả</a></div>
      </PageHead>
      <section className="block" id="danh-muc"><div className="wrap">
        <h2>Danh mục sách</h2>
        <Catalog books={slim} />
      </div></section>
      <section className="block tint" id="cung-tac-gia"><div className="wrap">
        <h2>Sách đặt trước cùng tác giả Book Story</h2>
        <Campaigns />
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
