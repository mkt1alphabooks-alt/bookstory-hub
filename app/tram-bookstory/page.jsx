import { Top, Foot } from '../_chrome';
import Icon from '../Icon';
import NotifyForm from '../NotifyForm';

export const metadata = { title: 'Trạm BookStory' };

const acts = [
  { img: '/img/dn/qua-tang-1.jpg', icon: 'box', t: 'Nhận sách đặt trước', d: 'Chọn nhận tại Trạm khi đặt trước, không mất phí giao. Sách có chữ ký được gói riêng cho bạn.' },
  { img: '/img/tram/bach-tang.jpg', icon: 'pen', t: 'Gặp tác giả, xin chữ ký', d: 'Ký tặng và trò chuyện riêng với tác giả dành cho người đặt Gói Đồng hành.' },
  { img: '/img/tram/vinh-sach.jpg', icon: 'mic', t: 'Ra mắt sách', d: 'Mỗi cuốn sách đủ ngưỡng đặt trước có một buổi ra mắt tại Trạm.' },
  { img: '/img/tram/studio.jpg', icon: 'headphones', t: 'Saturday Book Marathon', d: 'Chuỗi hoạt động đọc và trò chuyện về sách vào thứ Bảy tại các Trạm.' },
];
const stores = [
  { city: 'Hà Nội', n: 1 }, { city: 'Hà Nội', n: 2 },
  { city: 'TP. Hồ Chí Minh', n: 3 }, { city: 'TP. Hồ Chí Minh', n: 4 },
];

export default function Stations() {
  return (
    <>
      <Top />
      <section className="hero tram-hero"><div className="wrap">
        <div className="copy sub">
          <p className="eyebrow">Trạm BookStory</p>
          <h1>Nơi sách gặp người&nbsp;đọc</h1>
          <p className="lead">Góc sách độc bản tại 4 cửa hàng ở Hà Nội và TP.HCM. Đến Trạm để nhậnở Hà Nội và TP.HCM: nhận sách đặt trước, gặp tác giả, dự buổi ra mắt sách và Saturday Book&nbsp;Marathon.nbsp;sách đặt trước, gặp tácở Hà Nội và TP.HCM: nhận sách đặt trước, gặp tác giả, dự buổi ra mắt sách và Saturday Book&nbsp;Marathon.nbsp;giả, dự buổi ra mắt sách và Saturday Book&nbsp;Marathon.</p>
          <div className="th-nums">
            <div><b>4</b><span>cửa hàng</span></div>
            <div><b>2</b><span>thành phố</span></div>
            <div><b>T7</b><span>Book Marathon</span></div>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 24 }}>
            <a className="btn" href="#cua-hang">Xem 4 cửa hàng</a>
            <a className="btn btn-ghost" href="#su-kien">Sự kiện sắp tới</a>
          </div>
        </div>
        <div className="side">
          <div className="th-collage">
            <figure className="c1"><img src="/img/tram/studio.jpg" alt="Góc ghi hình Book Story" /><figcaption>Góc ghi hình Book Story</figcaption></figure>
            <figure className="c2"><img src="/img/dn/tang-sach-vinh.jpg" alt="Tặng sách tác giả Lê Quốc Vinh" /><figcaption>Tặng sách</figcaption></figure>
            <figure className="c3"><img src="/img/dn/qua-tang-1.jpg" alt="Sách đặt trước" /><figcaption>Nhận sách</figcaption></figure>
          </div>
        </div>
      </div></section>

      <section className="block"><div className="wrap">
        <p className="eyebrow">Ở Trạm có gì</p>
        <h2>Bốn lý do để ghé Trạm</h2>
        <div className="acts">
          {acts.map((a) => (
            <article key={a.t} className="act">
              <div className="act-img"><img src={a.img} alt={a.t} loading="lazy" /><i><Icon n={a.icon} /></i></div>
              <div className="act-body"><h3>{a.t}</h3><p className="muted">{a.d}</p></div>
            </article>
          ))}
        </div>
      </div></section>

      <section className="block tint" id="cua-hang"><div className="wrap">
        <p className="eyebrow">Hệ thống cửa hàng</p>
        <h2>4 Trạm ở Hà Nội và TP.HCM</h2>
        <p className="muted" style={{ marginTop: 0 }}>Địa chỉ, giờ mở cửa và bản đồ sẽ được cập nhật khi Trạm chính thức mở.</p>
        <div className="stores">
          {stores.map((s) => (
            <article key={s.n} className="store">
              <div className="store-map" aria-hidden="true">
                <span className="road r1" /><span className="road r2" /><span className="road r3" />
                <span className="pinmark"><Icon n="pin" size={26} /></span>
                <span className="store-no">0{s.n}</span>
              </div>
              <div className="store-body">
                <p className="eyebrow" style={{ margin: '0 0 4px' }}>{s.city}</p>
                <h3>Trạm BookStory {s.n}</h3>
                <ul>
                  <li><Icon n="pin" size={16} />Địa chỉ: đang cập nhật</li>
                  <li><Icon n="clock" size={16} />Giờ mở cửa: đang cập nhật</li>
                </ul>
                <span className="soon">Sắp mở</span>
              </div>
            </article>
          ))}
        </div>
      </div></section>

      <section className="block" id="su-kien"><div className="wrap">
        <p className="eyebrow">Sự kiện sắp tới</p>
        <div className="event-card">
          <div className="ev-cover"><img src="/img/bia-le-quoc-vinh.jpg" alt="Bìa sách Hỏi – đáp về Công nghiệp văn hóa và Kinh tế sáng tạo" /></div>
          <div className="ev-body">
            <div className="ev-date"><b>01</b><span>2027</span></div>
            <p className="eyebrow" style={{ color: '#FF7A80', margin: '0 0 6px' }}>Ra mắt sách · Địa điểm đang cập nhật</p>
            <h2>Hỏi – đáp về Công nghiệp văn&nbsp;hóa và Kinh tế sáng&nbsp;tạo</h2>
            <p>Gặp gỡ tác giả Lê Quốc Vinh. Người đặt Gói Đồng hành được mời dự buổi trò chuyện riêng với tác giả.</p>
            <ul className="ev-list">
              <li><Icon n="calendar" size={18} />Tháng 1/2027, ngày cụ thể sẽ thông báo</li>
              <li><Icon n="pin" size={18} />Một Trạm BookStory, đang cập nhật</li>
              <li><Icon n="star" size={18} />Ưu tiên chỗ ngồi cho người đặt trước</li>
            </ul>
            <div className="ev-actions">
              <a className="btn" href="/le-quoc-vinh">Xem sách và đặt trước</a>
            </div>
            <div className="ev-notify"><NotifyForm slug="talk-le-quoc-vinh" label="Báo tôi khi có lịch" doneText="Đã ghi nhận. Alpha Books sẽ báo bạn ngày giờ và địa điểm buổi ra mắt." /></div>
          </div>
        </div>
      </div></section>
      <Foot />
    </>
  );
}
