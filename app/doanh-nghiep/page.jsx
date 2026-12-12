import { nb } from '@/lib/nb';
import Icon from '../Icon';
import { Top, Foot } from '../_chrome';
import B2BForm from '../B2BForm';
import { authors } from '@/data/authors';

export const metadata = { title: 'Dành cho doanh nghiệp' };

const values = [
  { i: 'gift', t: 'Món quà có câu chuyện', d: 'Không đụng hàng: mỗi cuốn sách gắn với một tác giả, một hành trình người nhận có thể nghe lại trên Book Story Podcast.' },
  { i: 'tag', t: 'Thương hiệu nằm trên trang sách', d: 'Logo, lời đề tặng in ngay trang đầu. Sách ở lại trên giá nhiều năm, lâu hơn mọi tấm thiệp.' },
  { i: 'users', t: 'Gắn kết đội ngũ', d: 'Một buổi talk với tác giả mở ra cuộc trò chuyện về nghề, về tri thức, thay cho một buổi đào tạo khô khan.' },
  { i: 'megaphone', t: 'Truyền thông có chiều sâu', d: 'Tên doanh nghiệp xuất hiện trong sách, tại buổi ra mắt và trên các kênh Book Story khi đồng hành.' },
];

const services = [
  {
    id: 'qua-tang', n: '01', title: 'Quà tặng tri thức', img: '/img/dn/qua-tang-2.jpg', cap: 'Trao sách tặng tại Alpha Books',
    lead: 'Quà Tết, quà tri ân đối tác, quà chào mừng nhân viên mới: chọn cuốn sách hợp thông điệp doanh nghiệp.',
    acts: ['Chọn sách từ các đầu sách đang mở trên Hub', 'In logo hoặc lời đề tặng ở trang đầu', 'Chữ ký tác giả, hộp quà và thiệp theo nhận diện', 'Đặt từ 50 bản, giá theo số lượng'],
    gets: ['Món quà riêng, mang tên doanh nghiệp', 'Hoá đơn VAT, giao tận nơi', 'Mẫu in duyệt trước khi sản xuất'],
    demo: 'gift',
  },
  {
    id: 'talk', n: '02', title: 'Talk riêng với tác giả', img: '/img/dn/talk.jpg', cap: 'Một buổi trò chuyện Book Story',
    lead: 'Mời tác giả đến trò chuyện cùng đội ngũ quanh chủ đề cuốn sách, tại doanh nghiệp hoặc tại Trạm BookStory.',
    acts: ['Chủ đề thiết kế theo nhu cầu đội ngũ', 'Hỏi đáp trực tiếp với tác giả', 'Kết hợp tặng sách có chữ ký cho người tham dự', 'Lịch và chi phí theo thoả thuận với từng tác giả'],
    gets: ['Một buổi học tập khác biệt cho đội ngũ', 'Ảnh, video sự kiện dùng cho truyền thông nội bộ', 'Sách có chữ ký cho người tham dự'],
    demo: 'talk',
  },
  {
    id: 'tai-tro', n: '03', title: 'Đồng hành xuất bản', img: '/img/dn/tang-sach-vinh.jpg', cap: 'Tác giả Lê Quốc Vinh và ông Nguyễn Cảnh Bình',
    lead: 'Tài trợ để một cuốn sách giá trị ra đời. Không chia lợi nhuận, doanh nghiệp nhận quyền lợi truyền thông và sách tặng.',
    acts: ['Ba mức: Nhà đồng hành, Nhà tài trợ, Nhà tài trợ chính', 'Tên hoặc logo trong trang cảm ơn của sách', 'Vé dự và phát biểu tại buổi ra mắt', 'Sách tặng theo thoả thuận'],
    gets: ['Dấu ấn lâu dài trong một cuốn sách', 'Có mặt trong truyền thông ra mắt sách', 'Gắn tên với tri thức và văn hoá đọc'],
    demo: 'thanks',
  },
];

function Demo({ kind }) {
  if (kind === 'gift') return (
    <div className="mock page-gift" aria-label="Minh hoạ trang đề tặng">
      <span className="mock-tag">Minh hoạ trang đầu sách</span>
      <div className="logo-slot">LOGO DOANH NGHIỆP</div>
      <p className="ded">Trân trọng gửi tặng<br /><b>Quý đối tác</b></p>
      <p className="sig">Chúc một năm mới nhiều cảm hứng.<br />Ban Lãnh đạo Công ty ABC</p>
    </div>
  );
  if (kind === 'talk') return (
    <div className="mock page-talk" aria-label="Minh hoạ chương trình talk">
      <span className="mock-tag">Minh hoạ chương trình 90 phút</span>
      <ol>
        <li><time>0'</time>Mở đầu, giới thiệu tác giả</li>
        <li><time>10'</time>Tác giả chia sẻ quanh chủ đề cuốn sách</li>
        <li><time>50'</time>Hỏi đáp cùng đội ngũ</li>
        <li><time>80'</time>Ký tặng sách, chụp ảnh</li>
      </ol>
    </div>
  );
  return (
    <div className="mock page-thanks" aria-label="Minh hoạ trang cảm ơn">
      <span className="mock-tag">Minh hoạ trang cảm ơn trong sách</span>
      <p className="th-h">Lời cảm ơn</p>
      <p className="th-l">Nhà tài trợ chính</p><div className="logo-slot big">LOGO CỦA BẠN</div>
      <p className="th-l">Nhà tài trợ</p><div className="row"><div className="logo-slot">LOGO</div><div className="logo-slot">LOGO</div></div>
      <p className="th-l">Nhà đồng hành</p><p className="names">Tên doanh nghiệp · Tên doanh nghiệp · Tên doanh nghiệp</p>
    </div>
  );
}

export default function Business() {
  const books = authors.map((a) => ({ slug: a.slug, title: a.book.title, name: a.name }));
  return (
    <>
      <Top />
      <section className="hero dn-hero"><div className="wrap">
        <div className="copy sub">
          <p className="eyebrow">Dành cho doanh nghiệp</p>
          <h1>Biến tri thức thành món quà, buổi talk và dấu ấn thương hiệu</h1>
          <p className="lead">Tặng sách có câu chuyện cho đối tác và nhân viên, mời tác giả trò chuyện cùng đội ngũ, hoặc đồng hành để một cuốn sách ra&nbsp;đời.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <a className="btn" href="#bao-gia">Nhận báo giá</a>
            <a className="btn btn-ghost" href="#dich-vu" style={{ color: '#fff' }}>Xem 3 giải pháp</a>
          </div>
          <div className="facts">
            <div><b>Từ 50 bản</b><span>Quà tặng in logo</span></div>
            <div><b>90 phút</b><span>Talk riêng với tác giả</span></div>
            <div><b>3 mức</b><span>Đồng hành xuất bản</span></div>
          </div>
        </div>
        <div className="side polaroids">
          <figure className="p1"><img src="/img/dn/qua-tang-1.jpg" alt="Trao sách tặng tại Alpha Books" width="825" height="1100" /><figcaption>Quà tặng</figcaption></figure>
          <figure className="p2"><img src="/img/dn/tang-sach-bach.jpg" alt="Tác giả Nguyễn Xuân Bách nhận sách" width="619" height="1100" /><figcaption>Gặp tác giả</figcaption></figure>
          <figure className="p3"><img src="/img/dn/alpha.jpg" alt="Diễm Hằng tại Alpha Books" width="619" height="1100" /><figcaption>Đồng hành</figcaption></figure>
        </div>
      </div></section>

      <section className="block"><div className="wrap">
        <p className="eyebrow">Doanh nghiệp nhận được gì</p>
        <h2>Một cuốn sách làm được nhiều việc hơn một món quà</h2>
        <div className="values">
          {values.map((v) => <div key={v.t}><i aria-hidden="true"><Icon n={v.i} size={26} /></i><h3>{v.t}</h3><p className="muted">{v.d}</p></div>)}
        </div>
      </div></section>

      <section className="block tint" id="dich-vu"><div className="wrap">
        <p className="eyebrow">3 giải pháp</p>
        <h2>Chọn cách doanh nghiệp muốn đồng hành</h2>
        {services.map((s, i) => (
          <article key={s.id} className={`svc${i % 2 ? ' rev' : ''}`}>
            <div className="svc-media">
              <figure><img src={s.img} alt={s.cap} loading="lazy" /><figcaption>{s.cap}</figcaption></figure>
              <Demo kind={s.demo} />
            </div>
            <div className="svc-copy">
              <span className="svc-n">{s.n}</span>
              <h3>{s.title}</h3>
              <p className="svc-lead">{s.lead}</p>
              <div className="svc-cols">
                <div><p className="svc-h">Hoạt động</p><ul>{s.acts.map((x) => <li key={x}>{x}</li>)}</ul></div>
                <div><p className="svc-h">Doanh nghiệp nhận được</p><ul className="ticks">{s.gets.map((x) => <li key={x}>{x}</li>)}</ul></div>
              </div>
              <a className="btn" href="#bao-gia">Nhận báo giá {s.title.toLowerCase()}</a>
            </div>
          </article>
        ))}
      </div></section>

      <section className="block"><div className="wrap">
        <p className="eyebrow">Quy trình</p>
        <h2>Từ yêu cầu đến khi trao quà</h2>
        <ol className="flow">
          <li><i aria-hidden="true"><Icon n="mail" /></i><span className="fn">01</span><h3>Gửi yêu cầu</h3><p>Chọn sách, số lượng, thời điểm cần.</p></li>
          <li><i aria-hidden="true"><Icon n="chat" /></i><span className="fn">02</span><h3>Tư vấn & báo giá</h3><p>Alpha Books liên hệ, đề xuất sách và gói phù hợp.</p></li>
          <li className="hot"><i aria-hidden="true"><Icon n="palette" /></i><span className="fn">03</span><h3>Duyệt mẫu</h3><p>Duyệt mẫu in logo, lời đề tặng, hộp quà trước khi sản xuất.</p></li>
          <li><i aria-hidden="true"><Icon n="truck" /></i><span className="fn">04</span><h3>Giao quà, tổ chức talk</h3><p>Giao tận nơi kèm hoá đơn VAT, hoặc tổ chức buổi talk theo lịch.</p></li>
        </ol>
      </div></section>

      <section className="block tint"><div className="wrap">
        <p className="eyebrow">Sách đang mở cho doanh nghiệp</p>
        <h2>Chọn sách cho doanh nghiệp</h2>
        <div className="dn-books">
          {authors.map((a) => (
            <a key={a.slug} href={`/${a.slug}#doanh-nghiep`} className="dn-book">
              <img className="cover" src={a.book.cover} alt="" width="586" height="829" />
              <div>
                <p className="eyebrow" style={{ marginBottom: 6 }}>{a.name}</p>
                <h3>{nb(a.book.title)}</h3>
                <div className="chips"><span>Quà tặng từ {a.b2b.minQty} bản</span>{a.b2b.talk && <span>Talk riêng</span>}<span>Nhận tài trợ</span></div>
                <span className="bc-cta">Xem chi tiết →</span>
              </div>
            </a>
          ))}
        </div>
      </div></section>

      <section className="block" id="bao-gia"><div className="wrap" style={{ maxWidth: 860 }}>
        <p className="eyebrow">Nhận báo giá</p>
        <h2>Cho Alpha Books biết doanh nghiệp cần gì</h2>
        <p className="muted">Đội ngũ Alpha Books sẽ liên hệ tư vấn và gửi báo giá phù hợp.</p>
        <B2BForm books={books} defaultTypes={['qua-tang']} sponsorTiers={authors[0].sponsor} />
      </div></section>
      <Foot />
    </>
  );
}
