export function Top({ right }) {
  return (
    <>
      <div className="demo">Bản demo nội bộ: chưa nhận thanh toán, dữ liệu có thể được xoá.</div>
      <header className="top">
        <div className="wrap">
          <a className="brand" href="/"><img src="/img/logo.png" alt="BookStory" width="137" height="40" /><span>HUB</span></a>
          <nav style={{ display: "flex", flexWrap: "wrap", gap: 18, alignItems: "center", fontWeight: 600, fontSize: 15 }}><a href="/#podcast" style={{ color: "var(--ink)", textDecoration: "none" }}>Podcast</a><a href="/khu-vuc-tac-gia" style={{ color: "var(--ink)", textDecoration: "none" }}>Khu vực tác giả</a>{right}</nav>
        </div>
      </header>
    </>
  );
}

export function Foot() {
  return (
    <footer>
      <div className="wrap">
        <img src="/img/logo-white.png" alt="BookStory" width="130" height="38" />
        <span>BookStory Hub – Nền tảng Đặt trước &amp; Đồng hành Xuất bản của Alpha Books</span>
      </div>
    </footer>
  );
}
