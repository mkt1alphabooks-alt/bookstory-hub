import CartLink from './CartLink';
const links = [
  ['/#gioi-thieu', 'Giới thiệu'],
  ['/podcast', 'Podcast'],
  ['/sach', 'Tủ sách'],
  ['/dat-truoc', 'Đặt trước'],
  ['/gay-quy', 'Gây quỹ sách'],
  ['/dich-vu', 'Dịch vụ xuất bản'],
  ['/tac-gia', 'Tác giả'],
];

export function Top({ right }) {
  return (
    <>
      <header className="top">
        <div className="wrap">
          <a className="brand" href="/"><img src="/img/logo.png" alt="BookStory" width="137" height="40" /><span>HUB</span></a>
          <nav className="nav">
            {links.map(([h, t]) => <a key={h} href={h}>{t}</a>)}
            <CartLink />
            {right ?? <a className="nav-login" href="/lms">Đăng nhập</a>}
          </nav>
        </div>
      </header>
    </>
  );
}

export function Foot() {
  return (
    <footer>
      <div className="wrap cols">
        <div style={{ flex: '1 1 260px' }}>
          <img src="/img/logo-white.png" alt="BookStory" width="130" height="38" />
          <p style={{ margin: '12px 0 0' }}><b>BookStory Hub</b><br />Nền tảng Đặt sách &amp; Đồng&nbsp;hành Xuất&nbsp;bản<br />của Alpha Books.</p>
        </div>
        <div className="fcol"><b>Độc giả</b><a href="/sach">Tủ sách</a><a href="/dat-truoc">Sách đặt trước</a><a href="/gay-quy">Gây quỹ sách</a><a href="/podcast">Book Story Podcast</a><a href="/#hoi-dap">Hỏi đáp</a></div>
        <div className="fcol"><b>Tác giả &amp; tổ chức</b><a href="/gui-ban-thao">Gửi bản thảo</a><a href="/dich-vu">Dịch vụ xuất bản</a><a href="/tac-gia">Danh sách tác giả</a><a href="/dang-nhap">Đăng nhập khu làm việc</a></div>
        <div className="fcol"><b>Kết nối</b><a href="https://bookstory.alphabooks.vn/">bookstory.alphabooks.vn</a><a href="/tram-bookstory">Trạm BookStory</a></div>
      </div>
    </footer>
  );
}

export function PageHead({ eyebrow, title, lead, aside, children }) {
  return (
    <section className="hero"><div className="wrap">
      <div className="copy sub">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
      {aside && <div className="side">{aside}</div>}
    </div></section>
  );
}
