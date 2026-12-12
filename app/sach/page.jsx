import { Top, Foot, PageHead } from '../_chrome';
import Campaigns from '../_campaigns';
import NotifyForm from '../NotifyForm';
import { podcasts } from '@/data/podcasts';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Sách đặt trước' };

export default function Books() {
  const up = podcasts.filter((p) => p.notify);
  return (
    <>
      <Top />
      <PageHead eyebrow="Sách đặt trước" title="Cùng đưa những cuốn sách mới ra đời" lead="Đặt trước sách đang mở, hoặc đăng ký nhận thông báo cho những cuốn sách tác giả đang viết." />
      <section className="block"><div className="wrap">
        <h2>Tất cả chiến dịch</h2>
        <Campaigns />
      </div></section>
      <section className="block tint"><div className="wrap">
        <h2>Nhận thông báo khi mở đặt trước</h2>
        <div style={{ display: 'grid', gap: 20 }}>
          {up.map((p) => (
            <div key={p.notify} id={p.notify} className="card" style={{ display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'center', scrollMarginTop: 20 }}>
              <img src={p.photo} alt={p.guest} style={{ flex: '0 1 220px', width: 220, aspectRatio: '4/3', objectFit: 'cover', borderRadius: 8 }} />
              <div style={{ flex: '1 1 340px', minWidth: 0 }}>
                <p className="eyebrow" style={{ marginBottom: 4 }}>{p.guest} · Book Story Podcast tập {p.ep}</p>
                <h3 style={{ fontSize: 19, marginBottom: 6 }}>{p.book}</h3>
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
