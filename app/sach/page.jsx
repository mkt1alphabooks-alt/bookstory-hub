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
      <PageHead eyebrow="Sách đặt trước" title="Cùng đưa những cuốn sách mới ra đời" aside={<div className="fan">{["le-quoc-vinh","nguyen-xuan-bach","diem-hang","phan-ngoc-minh"].map((s) => <img key={s} src={`/img/bia-${s}.jpg`} alt="" width="586" height="829" />)}</div>} lead="Đặt trước sách đang mở, hoặc đăng ký nhận thông báo cho những cuốn sách tác giả đang viết." />
      <section className="block"><div className="wrap">
        <h2>Tất cả chiến dịch</h2>
        <Campaigns />
      </div></section>
      <section className="block tint"><div className="wrap">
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
