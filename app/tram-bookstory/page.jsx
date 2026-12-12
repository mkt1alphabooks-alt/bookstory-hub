import { Top, Foot, PageHead } from '../_chrome';

export const metadata = { title: 'Trạm BookStory' };
const stores = [['Hà Nội', 1], ['Hà Nội', 2], ['TP. Hồ Chí Minh', 3], ['TP. Hồ Chí Minh', 4]];

export default function Stations() {
  return (
    <>
      <Top />
      <PageHead eyebrow="Trạm BookStory" title="Nơi sách gặp người đọc" aside={<div className="infocards"><div className="infocard"><b>4</b><span>cửa hàng</span></div><div className="infocard"><b>2</b><span>thành phố: Hà Nội, TP.HCM</span></div><div className="infocard wide"><div><b>Nhận sách · Gặp tác giả</b><span>Ra mắt sách và Saturday Book Marathon</span></div></div></div>} lead="Góc sách độc bản tại 4 cửa hàng ở Hà Nội và TP.HCM: nhận sách đặt trước, xem các đầu sách độc quyền, gặp tác giả và tham dự Saturday Book Marathon." />
      <section className="block"><div className="wrap">
        <h2>4 cửa hàng</h2>
        <div className="grid">
          {stores.map(([city, n]) => (
            <div key={n} className="card" style={{ background: 'var(--tint)', border: 0 }}>
              <p className="eyebrow" style={{ marginBottom: 4 }}>{city}</p>
              <h3 style={{ fontSize: 18, marginBottom: 6 }}>Trạm BookStory {n}</h3>
              <p className="muted" style={{ margin: 0 }}>Địa chỉ và giờ mở cửa: đang cập nhật.</p>
            </div>
          ))}
        </div>
      </div></section>
      <section className="block tint"><div className="wrap">
        <h2>Sự kiện sắp tới</h2>
        <div className="card">
          <p className="eyebrow" style={{ marginBottom: 4 }}>Tháng 1/2027 · Địa điểm đang cập nhật</p>
          <h3 style={{ fontSize: 19, marginBottom: 6 }}>Ra mắt sách “Hỏi – đáp về Công nghiệp văn hóa và Kinh tế sáng tạo”</h3>
          <p className="muted" style={{ margin: '0 0 12px' }}>Gặp gỡ tác giả Lê Quốc Vinh. Người đặt Gói Đồng hành được mời dự buổi trò chuyện riêng.</p>
          <a href="/le-quoc-vinh" style={{ fontWeight: 600 }}>Xem sách và đặt trước →</a>
        </div>
      </div></section>
      <Foot />
    </>
  );
}
