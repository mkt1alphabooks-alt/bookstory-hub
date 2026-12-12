import { authors } from '@/data/authors';
import { podcasts } from '@/data/podcasts';
import { getOrderedCopies } from '@/lib/orders';

export default async function Campaigns({ showUpcoming = true }) {
  const counts = await Promise.all(authors.map((a) => getOrderedCopies(a.slug)));
  const upcoming = podcasts.filter((p) => p.notify);
  return (
    <div className="grid">
      {authors.map((a, i) => {
        const c = counts[i] ?? 0;
        const pct = Math.min(100, Math.round((c / a.book.threshold) * 100));
        return (
          <a key={a.slug} href={`/${a.slug}`} className="card" style={{ padding: 0, overflow: 'hidden', textDecoration: 'none', color: 'inherit' }}>
            <div className="coverbox"><img className="cover" src={a.book.cover} alt={`Bìa sách ${a.book.title}`} /></div>
            <div style={{ padding: '16px 18px 18px' }}>
              <p className="eyebrow" style={{ marginBottom: 6 }}>Đang đặt trước · Ra mắt {a.book.launch}</p>
              <h3 style={{ fontSize: 19, marginBottom: 4 }}>{a.book.title}</h3>
              <p className="muted" style={{ margin: '0 0 12px' }}>{a.name}</p>
              <div className="bar" style={{ height: 8 }}><div style={{ width: `${pct}%` }} /></div>
              <p className="note" style={{ margin: '6px 0 0' }}>{c}/{a.book.threshold} bản để vào in</p>
            </div>
          </a>
        );
      })}
      {showUpcoming && upcoming.map((p) => (
        <a key={p.notify} href={`/sach#${p.notify}`} className="card" style={{ padding: 0, overflow: 'hidden', textDecoration: 'none', color: 'inherit' }}>
          <div className="coverbox">{p.coverMockup && <span className="mock">Bìa minh hoạ</span>}<img className="cover" src={p.cover} alt={`Bìa minh hoạ sách của ${p.guest}`} /></div>
          <div style={{ padding: '16px 18px 18px' }}>
            <p className="eyebrow" style={{ marginBottom: 6, color: 'var(--muted)' }}>Sắp mở đặt trước</p>
            <h3 style={{ fontSize: 19, marginBottom: 4 }}>{p.book}</h3>
            <p className="muted" style={{ margin: '0 0 12px' }}>{p.guest} · Book Story Podcast tập {p.ep}</p>
            <span style={{ fontWeight: 600, color: 'var(--red)' }}>Nhận thông báo khi mở bán →</span>
          </div>
        </a>
      ))}
    </div>
  );
}
