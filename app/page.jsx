import { Top, Foot } from './_chrome';
import Icon from './Icon';
import Podcasts from './_podcasts';
import Campaigns from './_campaigns';
import { htxb, getHtxb, TOPICS } from '@/data/htxb';
import { top10 } from '@/data/top10';

export const dynamic = 'force-dynamic';

const eco = [
  { name: 'Alpha Books', logo: '/img/logo/alpha-books.png' },
  { name: 'Omega+', logo: '/img/logo/omega-plus.png' },
  { name: 'Sống', logo: '/img/logo/song.png' },
  { name: 'MedInsights', logo: '/img/logo/medinsights.png' },
  { name: 'Gamma', logo: '/img/logo/gamma.png' },
  { name: 'Di sản', sub: 'Legacy' },
  { name: 'W100', sub: 'CLB 100 người viết trẻ' },
];

export default function Home() {
  return (
    <>
      <Top right={<a className="btn" href="/sach" style={{ padding: '10px 16px' }}>Đặt sách ngay</a>} />
      <section className="hero"><div className="wrap">
        <div className="copy">
          <p className="eyebrow">Nền tảng Đặt sách &amp; Đồng hành Xuất bản</p>
          <h1>Nghe câu chuyện.<br />Đặt sách.<br /><em style={{ color: '#FF6B72', fontStyle: 'italic' }}>Cùng đưa sách ra&nbsp;đời.</em></h1>
          <p className="lead">Mỗi cuốn sách trên BookStory Hub bắt đầu bằng một cuộc trò chuyện trên Book Story Podcast. Khi đủ độc giả đặt trước, sách mới được in và trao tận tay bạn.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <a className="btn" href="/sach">Khám phá và đặt sách</a>
            <a className="btn btn-ghost" href="/gui-ban-thao" style={{ color: '#fff' }}>Tôi có bản thảo</a>
          </div>
        </div>
        <div className="media badge"><img src="/img/le-quoc-vinh-podcast.jpg" alt="Book Story Podcast" width="1600" height="1200" /><span className="onair"><i />Book Story Podcast · Tập 4</span></div>
      </div></section>

      <section className="block"><div className="wrap">
        <h2>Bán trước – In sau: hoạt động thế nào?</h2>
        <p className="muted" style={{ marginTop: 0 }}>Mỗi chiến dịch mở trong thời hạn nhất định. Sách chỉ vào in khi đạt ngưỡng đặt trước.</p>
        <ol className="flow">
          <li><i aria-hidden="true"><Icon n="headphones" /></i><span className="fn">01</span><h3>Nghe câu chuyện</h3><p>Tác giả kể hành trình viết sách trên Book Story Podcast.</p></li>
          <li><i aria-hidden="true"><Icon n="bookmark" /></i><span className="fn">02</span><h3>Chọn gói đặt trước</h3><p>Tiêu chuẩn, Tri kỷ hoặc Đồng hành, mỗi gói một quyền lợi.</p></li>
          <li className="hot"><i aria-hidden="true"><Icon n="printer" /></i><span className="fn">03</span><h3>Đủ ngưỡng, sách vào in</h3><p>Thanh tiến độ cập nhật theo từng đơn đặt.</p><div className="fbar"><div /></div><small>200/200 bản · Vào in</small></li>
          <li><i aria-hidden="true"><Icon n="box" /></i><span className="fn">04</span><h3>Nhận sách</h3><p>Giao tận nhà hoặc nhận tại Trạm BookStory ở Hà Nội và TP.HCM.</p></li>
        </ol>
      </div></section>

      <section className="block tint"><div className="wrap">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 12, marginBottom: 20 }}>
          <h2 style={{ margin: 0 }}>Sách đang và sắp mở đặt trước</h2>
          <a href="/sach" style={{ fontWeight: 600 }}>Xem tất cả →</a>
        </div>
        <Campaigns />
      </div></section>

      <section className="block"><div className="wrap">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 12, marginBottom: 20 }}>
          <div><p className="eyebrow">TOP 10 cuốn sách {top10.month.toLowerCase()}</p><h2 style={{ margin: 0 }}>{htxb.length} đầu sách Alpha Books, chia theo {Object.keys(TOPICS).length} chủ đề</h2></div>
          <a href="/sach#danh-muc" style={{ fontWeight: 600 }}>Xem toàn bộ danh mục →</a>
        </div>
        <div className="cat-grid home-cat">
          {top10.slugs.map(getHtxb).filter(Boolean).slice(0, 12).map((b) => (
            <a key={b.slug} className="cat-card" href={`/sach/${b.slug}`}>
              <div className="cat-cv"><img src={b.cover} alt={`Bìa sách ${b.title}`} loading="lazy" /></div>
              <div className="cat-body"><b className="cat-t">{b.title}</b>{b.author && <span className="cat-a">{b.author}</span>}<span className="cat-p">{b.price ? `${b.price.toLocaleString('vi-VN')} đ` : 'Giá: liên hệ'}</span></div>
            </a>
          ))}
        </div>
      </div></section>

      <section className="block" id="podcast"><div className="wrap">
        <p className="eyebrow">Book Story Podcast</p>
        <h2>4 tập gần nhất</h2>
        <p className="muted" style={{ marginTop: 0 }}>Trò chuyện cùng ông Nguyễn Cảnh Bình, Chủ tịch Alpha Books, về câu chuyện đằng sau mỗi cuốn sách.</p>
        <Podcasts />
      </div></section>

      <section className="block dark"><div className="wrap">
        <h2>Không chỉ là một cuốn sách</h2>
        <p className="muted" style={{ marginTop: 0 }}>Mỗi chiến dịch có 3 mức đặt trước. Giá và quyền lợi cụ thể do từng dự án quy định.</p>
        <div className="packs">
          <div className="pack"><i><Icon n="bookmark" /></i><h3>Gói Tiêu chuẩn</h3><ul><li><Icon n="check" size={16} />Sách in lần đầu</li><li><Icon n="check" size={16} />Bookmark Book Story</li></ul></div>
          <div className="pack hot"><span className="pk-badge">Được chọn nhiều</span><i><Icon n="pen" /></i><h3>Gói Tri kỷ</h3><ul><li><Icon n="check" size={16} />Sách có chữ ký tác giả, đánh số</li><li><Icon n="check" size={16} />In tên người đặt trước ở trang cuối</li></ul></div>
          <div className="pack"><i><Icon n="users" /></i><h3>Gói Đồng hành</h3><ul><li><Icon n="check" size={16} />Toàn bộ quyền lợi Gói Tri kỷ</li><li><Icon n="check" size={16} />Vé dự buổi trò chuyện riêng với tác giả tại Trạm BookStory</li></ul></div>
        </div>
      </div></section>

      <section className="block"><div className="wrap station">
        <div className="st-copy">
          <p className="eyebrow">Trạm BookStory</p>
          <h2>Nơi sách gặp người đọc</h2>
          <p className="muted">Góc sách độc bản tại 4 cửa hàng ở Hà Nội và TP.HCM. Mỗi cuốn sách đặt trước trên Hub đều có thể nhận tại Trạm.</p>
          <div className="st-nums"><div><b>4</b><span>cửa hàng</span></div><div><b>2</b><span>thành phố</span></div><div><b>Thứ Bảy</b><span>Saturday Book Marathon</span></div></div>
          <a className="btn" href="/tram-bookstory">Xem các Trạm BookStory</a>
        </div>
        <div className="st-tiles">
          <div className="tile"><i><Icon n="box" /></i><b>Nhận sách đặt trước</b><span>Chọn nhận tại Trạm khi đặt, không mất phí giao.</span></div>
          <div className="tile"><i><Icon n="pen" /></i><b>Gặp tác giả</b><span>Ký tặng, trò chuyện riêng cho gói Đồng hành.</span></div>
          <div className="tile"><i><Icon n="mic" /></i><b>Ra mắt sách</b><span>Mỗi cuốn sách đủ ngưỡng có buổi ra mắt tại Trạm.</span></div>
          <div className="tile"><i><Icon n="books" /></i><b>Sách độc bản</b><span>Các đầu sách độc quyền chỉ có ở Trạm và trên Hub.</span></div>
        </div>
      </div>
      <div className="wrap eco">
        <p className="eyebrow" style={{ color: 'var(--muted)', margin: 0 }}>Hệ sinh thái đồng hành</p>
        <div className="logos">{eco.map((e) => (
          <div key={e.name} className="logo-tile" title={e.name}>
            {e.logo ? <img src={e.logo} alt={e.name} loading="lazy" /> : <span className="wm"><b>{e.name}</b><small>{e.sub}</small></span>}
          </div>
        ))}</div>
      </div></section>

      <section className="block dn-band-wrap"><div className="wrap">
        <a className="dn-band" href="/doanh-nghiep">
          <div className="db-copy">
            <p className="eyebrow" style={{ color: '#FF7A80' }}>Dành cho doanh nghiệp</p>
            <h2>Quà tặng tri thức, talk riêng với tác giả, đồng hành xuất bản</h2>
            <p>Sách in logo, lời đề tặng từ 50 bản; mời tác giả trò chuyện cùng đội ngũ; tài trợ để một cuốn sách ra&nbsp;đời.</p>
            <span className="btn">Xem giải pháp doanh nghiệp</span>
          </div>
          <div className="db-pics"><img src="/img/dn/qua-tang-1.jpg" alt="" /><img src="/img/dn/talk.jpg" alt="" /></div>
        </a>
      </div></section>

      <section className="block tint" id="hoi-dap"><div className="wrap" style={{ maxWidth: 860 }}>
        <h2>Hỏi đáp</h2>
        <details><summary>Đặt trước khác gì mua sách thông thường?</summary><p>Sách chỉ được in khi đủ số bản đặt trước. Bạn là một trong những người giúp cuốn sách ra đời, và được hưởng quyền lợi riêng theo gói.</p></details>
        <details><summary>Khi nào tôi nhận được sách?</summary><p>Thời gian dự kiến được ghi trên trang của từng cuốn sách. Bạn sẽ nhận thông báo ở từng mốc: đạt ngưỡng, vào in, sẵn sàng giao.</p></details>
        <details><summary>Nếu sách không đủ số bản đặt trước thì sao?</summary><p>Chính sách xử lý đơn đang được Alpha Books hoàn thiện và sẽ công bố trước khi nhận thanh toán.</p></details>
        <details><summary>Tôi thanh toán thế nào?</summary><p>Ở bản demo, Alpha Books liên hệ xác nhận đơn và hướng dẫn thanh toán. Thanh toán trực tuyến sẽ có ở bản chính thức.</p></details>
      </div></section>

      <section className="block cta"><div className="wrap" style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ flex: '1 1 480px' }}><h2>Bạn có một bản thảo?</h2><p style={{ margin: 0, fontSize: 17 }}>Biên tập, xuất bản, lên sóng Book Story Podcast, mở đặt trước và ra mắt tại Trạm BookStory – trong một lộ&nbsp;trình.</p></div>
        <a className="btn" href="/gui-ban-thao">Gửi bản thảo của bạn</a>
      </div></section>
      <Foot />
    </>
  );
}
