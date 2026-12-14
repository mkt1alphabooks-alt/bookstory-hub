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
          <h3 style={{ marginBottom: 8 }}>Đăng nhập bằng tài khoản</h3>
          <p className="muted" style={{ marginTop: 0 }}>Dùng tên đăng nhập và mật khẩu Alpha Books cấp để vào khu làm việc của bạn.</p>
          <a className="btn" href="/dang-nhap?next=/lms/ho-so">Đăng nhập</a>
          <p className="note" style={{ marginBottom: 0 }}>Sau khi đăng nhập, bạn tự sửa trang hồ sơ, duyệt và trả lời thư độc giả.</p>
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
