import { nb } from '@/lib/nb';
import { authors } from '@/data/authors';
import { podcasts } from '@/data/podcasts';
import { getOrderedCopies } from '@/lib/orders';

function Card({ href, cover, mock, alt, status, statusColor, title, author, meta, bottom }) {
  return (
    <a href={href} className="card bookcard">
      <div className="coverbox">{mock && <span className="mock">Bìa minh hoạ</span>}<img className="cover" src={cover} alt={alt} /></div>
      <div className="bookbody">
        <p className="bc-status" style={{ color: statusColor }}>{status}</p>
        <h3 className="bc-title">{nb(title)}</h3>
        <p className="bc-author">{author}</p>
        <p className="bc-meta">{meta}</p>
        <div className="bc-bottom">{bottom}</div>
      </div>
    </a>
  );
}

export default async function Campaigns({ showUpcoming = true }) {
  const counts = await Promise.all(authors.map((a) => getOrderedCopies(a.slug)));
  const upcoming = podcasts.filter((p) => p.notify);
  return (
    <div className="bookgrid">
      {authors.map((a, i) => {
        const c = counts[i] ?? 0;
        const pct = Math.min(100, Math.round((c / a.book.threshold) * 100));
        return (
          <Card key={a.slug} href={`/${a.slug}`} cover={a.book.cover} alt={`Bìa sách ${a.book.title}`}
            status="Đang đặt trước" statusColor="var(--red)" title={a.book.title} author={a.name}
            meta={<>Ra mắt {a.book.launch.toLowerCase()}<br />{a.book.publisher}</>}
            bottom={<><div className="bar" style={{ height: 8 }}><div style={{ width: `${pct}%` }} /></div><span className="bc-cta" style={{ color: 'var(--ink)', fontWeight: 500 }}>{c}/{a.book.threshold} bản để vào in</span></>} />
        );
      })}
      {showUpcoming && upcoming.map((p) => (
        <Card key={p.notify} href={`/sach#${p.notify}`} cover={p.cover} mock={p.coverMockup} alt={`Bìa minh hoạ sách của ${p.guest}`}
          status="Sắp mở đặt trước" statusColor="var(--muted)" title={p.bookTitle} author={p.guest}
          meta={<>{p.bookStatus}<br />Book Story Podcast tập {p.ep}</>}
          bottom={<span className="bc-cta">Nhận thông báo →</span>} />
      ))}
    </div>
  );
}
