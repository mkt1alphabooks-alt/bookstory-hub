import { authors } from '@/data/authors';
import { Top, Foot } from '../_chrome';

export const metadata = { title: 'Khu vực tác giả' };

export default function AuthorArea() {
  return (
    <>
      <Top />
      <section className="hero"><div className="wrap"><div className="copy">
        <p className="eyebrow">Khu vực tác giả</p>
        <h1>Theo dõi cuốn sách của bạn</h1>
        <p className="lead">Mỗi tác giả có một trang bán sách riêng và một báo cáo đặt hàng riêng: số bản đã đặt, theo gói, theo nơi nhận, danh sách người đặt và tiến độ làm sách.</p>
      </div></div></section>
      <section className="block"><div className="wrap grid">
        <div className="card">
          <h3 style={{ marginBottom: 8 }}>Mở bằng đường link riêng</h3>
          <p className="muted" style={{ marginTop: 0 }}>Alpha Books gửi cho bạn một đường link riêng qua Zalo hoặc email. Bấm vào là xem được báo cáo, không cần tạo tài khoản hay nhớ mật khẩu.</p>
        </div>
        <div className="card">
          <h3 style={{ marginBottom: 8 }}>Đăng nhập bằng Google</h3>
          <p className="muted" style={{ marginTop: 0 }}>Sắp có. Sau khi bật, tác giả đăng nhập bằng tài khoản Google đã đăng ký với Alpha Books.</p>
          <button className="btn" disabled style={{ opacity: .5, cursor: 'not-allowed' }}>Đăng nhập bằng Google</button>
        </div>
        <div className="card">
          <h3 style={{ marginBottom: 8 }}>Chưa có trang sách?</h3>
          <p className="muted" style={{ marginTop: 0 }}>Gửi ý tưởng hoặc bản thảo, Alpha Books sẽ mở trang đặt trước để bạn đo sức mua thực tế trước khi in.</p>
          <a className="btn" href="/gui-ban-thao">Gửi bản thảo</a>
        </div>
      </div></section>
      <section className="block tint"><div className="wrap">
        <h2>Trang báo cáo của tác giả</h2>
        <ul>{authors.map((a) => <li key={a.slug}><a href={`/${a.slug}/bao-cao`}>{a.name} – {a.book.title}</a></li>)}</ul>
      </div></section>
      <Foot />
    </>
  );
}
