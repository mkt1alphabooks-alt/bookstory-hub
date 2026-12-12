import { nb } from '@/lib/nb';
import { Top, Foot, PageHead } from '../_chrome';
import B2BForm from '../B2BForm';
import { authors } from '@/data/authors';

export const metadata = { title: 'Dành cho doanh nghiệp' };

export default function Business() {
  const books = authors.map((a) => ({ slug: a.slug, title: a.book.title, name: a.name }));
  return (
    <>
      <Top />
      <PageHead aside={<div className="infocards"><div className="infocard"><b>Từ 50 bản</b><span>Quà tặng in logo, lời đề tặng</span></div><div className="infocard"><b>Talk riêng</b><span>Mời tác giả trò chuyện cùng đội ngũ</span></div><div className="infocard wide"><img src="/img/bia-le-quoc-vinh.jpg" alt="" width="586" height="829" /><div><b>3 mức tài trợ</b><span>Đồng hành để một cuốn sách ra đời</span></div></div></div>} eyebrow="Dành cho doanh nghiệp" title="Quà tặng tri thức, talk riêng và đồng hành xuất bản" lead="Chọn những cuốn sách có câu chuyện làm quà cho đối tác, nhân viên; mời tác giả đến trò chuyện tại doanh nghiệp; hoặc đồng hành cùng một cuốn sách ra đời." />
      <section className="block"><div className="wrap grid">
        <div className="card">
          <p className="eyebrow">01</p>
          <h3 style={{ marginBottom: 8 }}>Quà tặng doanh nghiệp</h3>
          <ul className="muted" style={{ paddingLeft: 18, margin: 0 }}>
            <li>Từ 50 bản, giá theo số lượng cho từng cuốn</li>
            <li>In logo hoặc lời đề tặng ở trang đầu</li>
            <li>Chữ ký tác giả, hộp quà và thiệp theo nhận diện</li>
            <li>Hoá đơn VAT, giao tận nơi</li>
          </ul>
        </div>
        <div className="card">
          <p className="eyebrow">02</p>
          <h3 style={{ marginBottom: 8 }}>Talk riêng cho doanh nghiệp</h3>
          <ul className="muted" style={{ paddingLeft: 18, margin: 0 }}>
            <li>Tác giả trò chuyện cùng đội ngũ quanh chủ đề cuốn sách</li>
            <li>Kết hợp tặng sách có chữ ký cho người tham dự</li>
            <li>Tổ chức tại doanh nghiệp hoặc tại Trạm BookStory</li>
            <li>Lịch và chi phí theo thoả thuận với từng tác giả</li>
          </ul>
        </div>
        <div className="card">
          <p className="eyebrow">03</p>
          <h3 style={{ marginBottom: 8 }}>Tài trợ / Đồng hành xuất bản</h3>
          <ul className="muted" style={{ paddingLeft: 18, margin: 0 }}>
            <li>Tên hoặc logo trong trang cảm ơn của sách</li>
            <li>Vé dự buổi ra mắt, phát biểu tại sự kiện</li>
            <li>Sách tặng theo thoả thuận</li>
            <li>Quyền lợi truyền thông, không chia lợi nhuận</li>
          </ul>
        </div>
      </div></section>
      <section className="block tint"><div className="wrap">
        <h2>Sách có thể đặt cho doanh nghiệp</h2>
        <div className="grid">
          {authors.map((a) => (
            <a key={a.slug} href={`/${a.slug}#doanh-nghiep`} className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
              <p className="eyebrow" style={{ marginBottom: 4 }}>{a.name}</p>
              <h3 style={{ fontSize: 18, marginBottom: 6 }}>{nb(a.book.title)}</h3>
              <p className="muted" style={{ margin: 0, fontSize: 14 }}>Quà tặng từ {a.b2b.minQty} bản{a.b2b.talk ? ' · Có talk riêng' : ''} · Nhận tài trợ</p>
            </a>
          ))}
        </div>
      </div></section>
      <section className="block"><div className="wrap" style={{ maxWidth: 860 }}>
        <h2>Yêu cầu báo giá</h2>
        <B2BForm books={books} defaultTypes={['qua-tang']} sponsorTiers={authors[0].sponsor} />
      </div></section>
      <Foot />
    </>
  );
}
