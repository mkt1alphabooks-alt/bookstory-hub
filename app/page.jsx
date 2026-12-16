import { Top, Foot } from './_chrome';
import Icon from './Icon';
import { htxb, getHtxb, TOPICS } from '@/data/htxb';
import { top10 } from '@/data/top10';
import { podcasts } from '@/data/podcasts';
import { alpha, services, voices, bookstory, projects, experts } from '@/data/site';

export const dynamic = 'force-dynamic';

const eco = [
  { name: 'Alpha Books', logo: '/img/logo/alpha-books.png' },
  { name: 'Omega+', logo: '/img/logo/omega-plus.png' },
  { name: 'Sống', logo: '/img/logo/song.png' },
  { name: 'MedInsights', logo: '/img/logo/medinsights.png' },
  { name: 'Gamma', logo: '/img/logo/gamma.png' },
  { name: 'Viet Legacy Center', logo: '/img/logo-viet-legacy.png', big: true },
  { name: 'W100 · Câu lạc bộ 100 Người Viết Có Ảnh Hưởng ở Việt Nam', logo: '/img/logo-w100.webp', big: true },
];

const products = [
  { icon: 'mic', href: '/podcast', t: 'Book Story Podcast', d: 'Trò chuyện cùng tác giả về câu chuyện đằng sau cuốn sách. Mỗi khách mời một buổi ghi hình, ba tập phát sóng.', cta: 'Nghe podcast' },
  { icon: 'users', href: '/tac-gia', t: 'Tác giả', d: 'Hồ sơ hơn 100 tác giả: tiểu sử, sách, bài viết, đặt sách có chữ ký và gửi thư cho tác giả.', cta: 'Xem danh sách tác giả' },
  { icon: 'books', href: '/sach', t: 'Tủ sách', d: `${htxb.length} đầu sách Alpha Books đã phát hành, chia theo ${Object.keys(TOPICS).length} chủ đề, đặt mua ngay.`, cta: 'Vào tủ sách' },
  { icon: 'bookmark', href: '/dat-truoc', t: 'Sách đặt trước', d: 'Sách đã hoàn thiện bản thảo, chỉ vào in khi đủ số bản đặt trước. Người đặt sớm nhận quyền lợi riêng.', cta: 'Xem sách đặt trước' },
  { icon: 'rocket', href: '/gay-quy', t: 'Gây quỹ sách', d: 'Góp sức cho dự án sách từ khi còn là ý tưởng: tác giả kể, độc giả ủng hộ, sách thành hình.', cta: 'Xem dự án gây quỹ' },
];

const faq = [
  ['Book Story khác gì một nhà sách?', 'Book Story bắt đầu từ cuộc trò chuyện với tác giả. Bạn nghe câu chuyện trước, rồi chọn đặt sách, đặt trước sách sắp in, hoặc góp quỹ cho một dự án sách còn đang viết.'],
  ['Đặt trước và gây quỹ khác nhau thế nào?', 'Đặt trước dành cho sách đã có bản thảo, sách vào in khi đủ số bản. Gây quỹ dành cho dự án sách từ lúc chưa triển khai: số tiền ủng hộ giúp tác giả viết, biên tập và in sách.'],
  ['Tôi không tự viết được, có làm sách được không?', 'Được. Dịch vụ chắp bút của Alpha Books: bạn kể, biên tập viên ghi lại và viết thành sách, bạn duyệt từng chương.'],
  ['Doanh nghiệp đặt số lượng lớn thì sao?', 'Doanh nghiệp hay cá nhân đều chọn Gói Đặc biệt: từ 50 bản, in logo hoặc lời đề tặng, talk riêng với tác giả.'],
];

// Bài báo viết về Book Story: chỉ hiện logo, bấm vào mở bài.
const bsPress = [
  { outlet: 'TheLEADER', logo: '/img/press-theleader.png', url: 'https://theleader.vn/alpha-books-ra-mat-book-story-san-choi-moi-giup-y-tuong-thanh-sach-d48909.html' },
  { outlet: 'Znews', logo: '/img/press-znews.png', url: 'https://znews.vn/tai-sao-nguoi-viet-khong-viet-nhieu-hon-ve-thoi-dai-cua-minh-post1702462.html' },
  { outlet: 'Doanh Nhân Trẻ', logo: '/img/press-doanhnhantre.png', url: 'https://doanhnhantre.com.vn/chu-tich-alpha-books-nguyen-canh-binh-muon-co-them-sach-hay-hay-bat-dau-tu-nhung-cuoc-doi-thoai-d30563.html' },
  { outlet: 'Đời Sống Doanh Nhân', wm: ['Đời Sống', 'Doanh Nhân'], url: 'https://doisongdoanhnhan.vn/ong-nguyen-canh-binh-mot-dan-toc-khong-chi-can-nhieu-nguoi-doc-sach-ma-con-can-nhieu-nguoi-viet-sach.html' },
];

export default function Home() {
  const guests = podcasts.map((p) => ({ name: p.guest, role: p.role, photo: `/img/g-${p.photo.split('/').pop()}`, ep: p.ep }));
  const shelf = top10.slugs.map(getHtxb).filter((b) => b && b.cover).slice(0, 10);
  const strip = [getHtxb('sinh-nam-1972-khat-vong-song'), ...htxb.filter((b) => b.cover && b.slug !== 'sinh-nam-1972-khat-vong-song')].filter(Boolean).slice(0, 22);
  const fan = [getHtxb('sinh-nam-1972-khat-vong-song'), ...shelf].filter((b) => b && b.cover).slice(0, 3);
  return (
    <>
      <Top right={<a className="btn" href="/sach" style={{ padding: '10px 16px' }}>Đặt sách</a>} />
      <section className="hero hm-hero"><div className="wrap">
        <div className="copy">
          <p className="eyebrow">Book Story · Alpha Books</p>
          <h1 className="hm-title"><span>Ai cũng có thể</span> <em>làm tác giả</em><span style={{ color: '#FF6B72' }}>.</span></h1>
          <p className="lead">Chương trình trò chuyện về sách của Alpha Books, và là nơi câu chuyện của bạn có thể trở thành một cuốn sách: từ podcast, đặt trước, gây quỹ đến chắp bút và xuất bản.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <a className="btn" href="/dich-vu">Tôi muốn viết sách</a>
            <a className="btn btn-ghost" href="#gioi-thieu" style={{ color: '#fff' }}>Book Story là gì?</a>
          </div>
          <ul className="hm-kpis">
            <li><b>2005</b><span>Alpha Books thành lập</span></li>
            <li><b>{htxb.length}</b><span>đầu sách trên Hub</span></li>
            <li><b>7 ngày</b><span>phản hồi bản thảo</span></li>
          </ul>
        </div>
        <div className="hm-stage">
          <div className="media badge"><img src="/img/le-quoc-vinh-podcast.jpg" alt="Ghi hình Book Story Podcast" width="1600" height="1200" /><span className="onair"><i />Book Story Podcast</span></div>
          <div className="hm-fan" aria-hidden="true">{fan.map((b, i) => <img key={b.slug} src={b.cover} alt="" className={`f${i}`} />)}</div>
        </div>
      </div>
      <div className="hm-strip" aria-label="Một số sách Alpha Books">
        <div className="hm-track">{[...strip, ...strip].map((b, i) => (
          <a key={i} href={`/sach/${b.slug}`} tabIndex={i >= strip.length ? -1 : undefined} aria-hidden={i >= strip.length ? 'true' : undefined} title={b.title}><img src={b.cover} alt={i >= strip.length ? '' : `Bìa sách ${b.title}`} loading="lazy" /></a>
        ))}</div>
      </div></section>

      <section className="block hm-steps-wrap"><div className="wrap">
        <p className="eyebrow">Từ câu chuyện đến cuốn sách</p>
        <h2>Bốn bước để câu chuyện của bạn lên kệ sách</h2>
        <ol className="hm-steps">
          <li><b>01</b><h3>Kể câu chuyện</h3><p>Gửi ý tưởng hoặc bản thảo. Dự án phù hợp có cơ hội lên sóng Book Story cùng ông Nguyễn Cảnh Bình.</p></li>
          <li><b>02</b><h3>Nhận đánh giá</h3><p>Lãnh đạo Alpha Books, Omega+, Sống đọc và phản hồi bản thảo trong tối đa 7 ngày làm việc.</p></li>
          <li><b>03</b><h3>Viết và biên tập</h3><p>Tự viết hoặc chắp bút: bạn kể, biên tập viên ghi lại và viết thành sách, bạn duyệt từng chương.</p></li>
          <li><b>04</b><h3>Ra mắt độc giả</h3><p>Đặt trước, gây quỹ, sự kiện ra mắt và phân phối qua hơn 500 nhà sách trên toàn quốc.</p></li>
        </ol>
        <a className="btn" href="/gui-ban-thao">Bắt đầu với bước 01</a>
      </div></section>

      <section className="block" id="gioi-thieu"><div className="wrap hm-split">
        <div className="hm-lead">
          <p className="eyebrow">Book Story là gì</p>
          <h2>Mỗi cuốn sách bắt đầu từ một cuộc trò chuyện</h2>
          <p>{bookstory.what}</p>
        </div>
        <div className="hm-goals">
          {bookstory.goals.map((g) => (
            <div key={g.t} className="hm-goal"><i><Icon n={g.icon} /></i><b>{g.t}</b><span>{g.d}</span></div>
          ))}
        </div>
      </div></section>

      <section className="block tint" id="khoi-xuong"><div className="wrap hm-split">
        <figure className="hm-fig"><img src={bookstory.founder.photo} alt="Studio ghi hình Book Story" loading="lazy" /><figcaption>Studio ghi hình Book Story Podcast</figcaption></figure>
        <div className="hm-lead">
          <p className="eyebrow">Ai khởi xướng</p>
          <h2>Alpha Books và ông {bookstory.founder.name}</h2>
          <p>Book Story do Alpha Books khởi xướng, với người dẫn chuyện là ông <b>{bookstory.founder.name}</b>, Chủ tịch Alpha Books. {alpha.intro}</p>
          <div className="hm-stats">{alpha.stats.map((s) => <div key={s.t}><b>{s.n}</b><span>{s.t}</span></div>)}</div>
        </div>
      </div>
      <div className="wrap eco">
        <p className="eyebrow" style={{ color: 'var(--muted)', margin: 0 }}>Hệ sinh thái Alpha Books</p>
        <div className="logos">{eco.map((e) => (
          <div key={e.name} className={`logo-tile${e.big ? ' big' : ''}`} title={e.name}>
            {e.logo ? <img src={e.logo} alt={e.name} loading="lazy" /> : <span className="wm"><b>{e.name}</b><small>{e.sub}</small></span>}
          </div>
        ))}</div>
      </div></section>

      <section className="block" id="san-pham"><div className="wrap">
        <p className="eyebrow">Sản phẩm</p>
        <h2>Podcast và sách</h2>
        <div className="hm-prods">
          {products.map((p) => (
            <a key={p.href} href={p.href} className="card hm-prod"><i><Icon n={p.icon} /></i><h3>{p.t}</h3><p>{p.d}</p><span className="hm-more">{p.cta} →</span></a>
          ))}
        </div>
      </div></section>

      <section className="block dark" id="dich-vu"><div className="wrap">
        <div className="hm-head">
          <div><p className="eyebrow">Dịch vụ xuất bản</p><h2 style={{ margin: 0 }}>Từ ý tưởng đến cuốn sách trên kệ, trong 3 tháng</h2></div>
          <a className="btn" href="/dich-vu">Xem chi tiết dịch vụ</a>
        </div>
        <div className="hm-svcs">
          {services.map((s) => (
            <div key={s.id} className="card hm-svc"><i><Icon n={s.icon} /></i><h3>{s.name}</h3><p className="muted">{s.lead}</p>
              <ul>{s.items.slice(0, 3).map((x) => <li key={x}><Icon n="check" size={16} />{x}</li>)}</ul></div>
          ))}
        </div>
      </div></section>

      <section className="block" id="doi-ngu"><div className="wrap">
        <p className="eyebrow">Đội ngũ chuyên gia</p>
        <h2>Người đồng hành cùng tác giả</h2>
        <p className="hm-intro">Dự án của bạn được đọc và tư vấn bởi lãnh đạo Alpha Books / Alpha Knowledge Group.</p>
        <div className="hm-experts">
          <figure className="hm-ex lead"><img src="/img/bs/nguyen-canh-binh.webp" alt={`Ông ${bookstory.founder.name}`} loading="lazy" /><figcaption><b>{bookstory.founder.name}</b><span>{bookstory.founder.role}</span><small>Gần 30 năm kinh nghiệm trong lĩnh vực xuất bản, giáo dục, văn hóa và tư vấn chiến lược.</small></figcaption></figure>
          {experts.map((e) => (
            <figure key={e.name} className="hm-ex"><img src={e.photo} alt={`Bà ${e.name}`} loading="lazy" /><figcaption><b>{e.name}</b><span>{e.role}</span><small>{e.d}</small></figcaption></figure>
          ))}
        </div>
        <div className="card hm-person lead" style={{ marginTop: 20 }}><div className="hm-ico"><Icon n="pen" /></div><div><b>Trung tâm Tư vấn &amp; Hợp tác xuất bản</b><span>Biên tập viên, người chắp bút, thiết kế và truyền thông của Alpha Books. Phản hồi bản thảo trong tối đa 7 ngày.</span></div></div>
        <h3 className="hm-sub">Chuyên gia khách mời trên Book Story Podcast</h3>
        <div className="hm-guests">
          {guests.map((g) => (
            <div key={g.name} className="hm-guest"><img src={g.photo} alt={g.name} loading="lazy" /><b>{g.name}</b><span>{g.role}</span><small>Tập {g.ep}</small></div>
          ))}
        </div>
      </div></section>

      <section className="block tint" id="da-xuat-ban"><div className="wrap">
        <div className="hm-head">
          <div><p className="eyebrow">Những cuốn sách đã xuất bản</p><h2 style={{ margin: 0 }}>Dự án sách nổi bật</h2></div>
          <a href="/sach" style={{ fontWeight: 600 }}>Xem {htxb.length} đầu sách →</a>
        </div>
        <p className="hm-intro">Từ hồi ký, tự truyện, nhật ký trải nghiệm đến sách chuyên môn: mỗi cuốn là câu chuyện của một con người, do Alpha Books, Omega+ và Sống sản xuất, phát hành. Câu chuyện của bạn có thể là cuốn tiếp theo.</p>
        <div className="hm-projs" tabIndex={0} aria-label="Dự án sách nổi bật, cuộn ngang để xem thêm">
          {projects.map((p) => {
            const b = p.book && getHtxb(p.book);
            const Tag = b ? 'a' : 'article';
            return (
              <Tag key={p.img} className="hm-pj" {...(b ? { href: `/sach/${b.slug}` } : {})}>
                <div className="hm-pj-img"><img src={`/img/bs/p-${p.img}.webp`} alt={`${p.title} – ${p.who}`} loading="lazy" /></div>
                <div className="hm-pj-body">
                  <div className="hm-pj-tags"><span className="t1">{p.tag}</span><span className="t2">{p.pub}</span></div>
                  <h3>{p.title}</h3>
                  <b>{p.who}</b>
                  <span className="muted">{p.role}</span>
                  <p>{p.desc}</p>
                  {p.award && <span className="hm-pj-award"><Icon n="star" size={14} />{p.award}</span>}
                  {b && <span className="hm-more">Xem sách →</span>}
                </div>
              </Tag>
            );
          })}
        </div>
        <p className="hm-scrollhint">Kéo ngang để xem {projects.length} dự án</p>
        <div className="hm-shelf">
          {shelf.map((b) => <a key={b.slug} href={`/sach/${b.slug}`} title={b.title}><img src={b.cover} alt={`Bìa sách ${b.title}`} loading="lazy" /></a>)}
        </div>
        <div className="hm-awards">
          <p className="eyebrow">Giải thưởng của Alpha Books</p>
          <ul>{alpha.awards.map((a) => <li key={a}><Icon n="star" size={16} />{a}</li>)}</ul>
        </div>
      </div></section>

      <section className="block" id="bao-chi"><div className="wrap">
        <p className="eyebrow">Báo chí nói gì</p>
        <h2>Book Story trên báo chí</h2>
        <div className="logos press-logos">{bsPress.map((p) => (
          <a key={p.url} href={p.url} target="_blank" rel="noopener noreferrer" className="logo-tile" title={`Đọc bài trên ${p.outlet}`} aria-label={`Đọc bài về Book Story trên ${p.outlet}`}>
            {p.logo ? <img src={p.logo} alt={p.outlet} loading="lazy" /> : <span className="wm press-wm"><b>{p.wm[0]}</b><b>{p.wm[1]}</b></span>}
          </a>
        ))}</div>
      </div></section>

      <section className="block tint" id="khach-hang"><div className="wrap">
        <p className="eyebrow">Khách hàng nói gì</p>
        <h2>Tác giả nói về Alpha Books và Book Story</h2>
        <div className="hm-voices">
          {voices.map((v) => (
            <figure key={v.who} className="card hm-voice">
              <blockquote>“{v.q}”</blockquote>
              <figcaption>{v.photo ? <img src={v.photo} alt={v.who} loading="lazy" /> : <span className="hm-ini" aria-hidden="true">{v.who.split(' ').pop()[0]}</span>}<span><b>{v.who}</b><small>{v.role}</small><small className="muted">{v.src}</small></span></figcaption>
            </figure>
          ))}
        </div>
      </div></section>

      <section className="block dark"><div className="wrap">
        <h2>Bốn gói đặt trước</h2>
        <p className="muted" style={{ marginTop: 0 }}>Giá và quyền lợi cụ thể do từng cuốn sách quy định. Cá nhân hay doanh nghiệp đều chọn chung các gói này.</p>
        <div className="packs packs4">
          <div className="pack"><i><Icon n="bookmark" /></i><h3>Gói Tiêu chuẩn</h3><ul><li><Icon n="check" size={16} />Sách in lần đầu</li><li><Icon n="check" size={16} />Bookmark Book Story</li></ul></div>
          <div className="pack hot"><span className="pk-badge">Được chọn nhiều</span><i><Icon n="pen" /></i><h3>Gói Tri kỷ</h3><ul><li><Icon n="check" size={16} />Sách có chữ ký tác giả, đánh số</li><li><Icon n="check" size={16} />In tên người đặt trước ở trang cuối</li></ul></div>
          <div className="pack"><i><Icon n="users" /></i><h3>Gói Đồng hành</h3><ul><li><Icon n="check" size={16} />Toàn bộ quyền lợi Gói Tri kỷ</li><li><Icon n="check" size={16} />Vé buổi trò chuyện riêng với tác giả</li></ul></div>
          <div className="pack"><i><Icon n="gift" /></i><h3>Gói Đặc biệt</h3><ul><li><Icon n="check" size={16} />Từ 50 bản, in logo hoặc lời đề tặng</li><li><Icon n="check" size={16} />Talk riêng 45–60 phút với tác giả</li></ul><a href="/dich-vu#goi-dac-biet" className="hm-more" style={{ color: '#FF9A9E' }}>Xem quyền lợi →</a></div>
        </div>
      </div></section>

      <section className="block" id="hoi-dap"><div className="wrap" style={{ maxWidth: 860 }}>
        <h2>Hỏi đáp</h2>
        {faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </div></section>

      <section className="block cta"><div className="wrap" style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ flex: '1 1 480px' }}><h2>Bạn có một câu chuyện đáng thành sách?</h2><p style={{ margin: 0, fontSize: 17 }}>Gửi bản thảo hoặc chỉ một ý tưởng. Alpha Books phản hồi trong tối đa 7&nbsp;ngày.</p></div>
        <a className="btn" href="/gui-ban-thao">Gửi bản thảo hoặc ý tưởng</a>
      </div></section>
      <Foot />
    </>
  );
}
