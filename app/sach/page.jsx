import { Top, Foot } from '../_chrome';
import { htxb, getHtxb, TOPICS } from '@/data/htxb';
import { top10 } from '@/data/top10';
import Catalog from './Catalog';
import Banners from './Banners';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Đặt sách' };

export default function Books() {
  const slim = htxb.map(({ slug, title, sub, author, price, cover, month, year, topic }) => ({ slug, title, sub, author, price, cover, month, year, topic }));
  const top = top10.slugs.map(getHtxb).filter(Boolean);
  const withCover = [...top, ...htxb.filter((b) => !top10.slugs.includes(b.slug))].filter((b) => b.cover);
  const nb = getHtxb('nuoi-day-con-bang-su-thau-hieu');
  const cols = [0, 1, 2, 3].map((i) => withCover.filter((_, j) => j % 4 === i).slice(0, 10));
  const slides = [
    { id: 'kho', label: 'Tủ sách Alpha Books', node: (
      <a className="bn-in bn-kho" href="#danh-muc">
        <div className="bn-copy">
          <span className="bn-kicker">Tủ sách · Alpha Books</span>
          <h2>Tìm cuốn sách viết cho chính&nbsp;bạn</h2>
          <p className="bn-sub">Từ kinh doanh, tài chính đến chữa lành, giáo dục và văn học. Chọn chủ đề bạn đang quan tâm, hoặc bắt đầu với 10 cuốn được chọn trong tháng.</p>
          <span className="bn-row"><span className="btn">Xem danh mục sách</span></span>
        </div>
        <div className="bn-art bn-wall" aria-hidden="true">
          <div className="cover-wall">
            {cols.map((c, i) => (
              <div key={i} className={`cw-col cw-${i % 3}`}>
                <div className="cw-track">{[...c, ...c].map((b, j) => <img key={j} src={b.cover} alt="" width="220" height="330" loading={j < 3 ? 'eager' : 'lazy'} />)}</div>
              </div>
            ))}
          </div>
        </div>
      </a>) },
    { id: 'moi', label: 'Sách mới ra mắt', node: (
      <a className="bn-in bn-new" href={`/sach/${nb.slug}`}>
        <div className="bn-copy">
          <span className="bn-kicker">Sách mới ra mắt · Tháng 12/2026</span>
          <h2>{nb.title}</h2>
          <p className="bn-sub">{nb.sub}</p>
          <p className="bn-by">{nb.author}</p>
          <span className="bn-row"><b className="bn-price">{nb.price.toLocaleString('vi-VN')} đ</b><span className="btn">Xem và đặt sách</span></span>
        </div>
        <div className="bn-art"><img src={nb.cover} alt={`Bìa sách ${nb.title}`} width="440" height="660" /></div>
      </a>) },
    { id: 'htxb', label: 'Dịch vụ hợp tác xuất bản', node: (
      <a className="bn-in bn-img" href="/dich-vu"><img src="/img/banner-htxb.webp" alt="Bạn hỏi chúng tôi đáp về hợp tác xuất bản từ A–Z, trong chương trình đồng hành cùng tác giả Việt, thứ 5 hằng tuần. 311 đối tác cá nhân, 924 đối tác doanh nghiệp, tổ chức, hơn 300 tựa sách đa dạng lĩnh vực." width="1920" height="660" /><span className="bn-mcap"><b>Hợp tác xuất bản từ A–Z</b><span>Bạn hỏi, chúng tôi đáp, thứ 5 hằng tuần, trong chương trình đồng hành cùng tác giả Việt.</span><span className="btn">Tìm hiểu dịch vụ</span></span></a>) },
    { id: 'bs', label: 'Book Story', node: (
      <a className="bn-in bn-bs" href="/podcast">
        <div className="bn-copy">
          <span className="bn-kicker">Book Story · Alpha Books</span>
          <h2>Ai cũng có thể làm tác giả.</h2>
          <p className="bn-sub">Nghe ông Nguyễn Cảnh Bình trò chuyện cùng tác giả về câu chuyện đằng sau mỗi cuốn sách. Câu chuyện của bạn có thể là cuốn tiếp theo.</p>
          <span className="bn-row"><span className="btn">Nghe Book Story Podcast</span></span>
        </div>
        <div className="bn-art bn-photo"><img src="/img/le-quoc-vinh-podcast.jpg" alt="Ghi hình Book Story Podcast" width="1600" height="1200" /></div>
      </a>) },
    { id: 'top', label: 'TOP 10 cuốn sách của tháng', node: (
      <a className="bn-in bn-top" href="#top-10">
        <div className="bn-copy">
          <span className="bn-kicker">{top10.month}</span>
          <h2>TOP 10 cuốn sách của tháng</h2>
          <span className="bn-row"><span className="btn">Xem TOP 10</span></span>
        </div>
        <ol className="bn-ten">{top.filter((b) => b.cover).slice(0, 10).map((b, k) => <li key={b.slug}><img src={b.cover} alt={`${k + 1}. ${b.title}`} width="440" height="660" /><b aria-hidden="true">{k + 1}</b></li>)}</ol>
      </a>) },
  ];
  return (
    <>
      <Top />
      <h1 className="sr-only">Tủ sách Alpha Books</h1>
      <Banners slides={slides} />
      <section className="block top10" id="top-10"><div className="wrap">
        <div className="top10-head">
          <div><p className="eyebrow">{top10.month}</p><h2>TOP 10 cuốn sách của tháng</h2></div>
          <p className="note">{top10.note}</p>
        </div>
        <ol className="top10-list">
          {top.map((b, i) => (
            <li key={b.slug}>
              <a href={`/sach/${b.slug}`}>
                <span className="t10-n" aria-hidden="true">{i + 1}</span>
                <span className="t10-cv"><img src={b.cover} alt={`Bìa sách ${b.title}`} loading="lazy" width="440" height="660" /></span>
                <span className="t10-t">{b.title}</span>
                <span className="t10-m">{TOPICS[b.topic]}</span>
                <span className="t10-p">{b.price ? `${b.price.toLocaleString('vi-VN')} đ` : 'Giá: liên hệ'}</span>
              </a>
            </li>
          ))}
        </ol>
      </div></section>
      <section className="block" id="danh-muc"><div className="wrap">
        <h2>Danh mục sách theo chủ đề</h2>
        <Catalog books={slim} topics={TOPICS} />
      </div></section>
      <Foot />
    </>
  );
}
