import { nb } from '@/lib/nb';
import { podcasts } from '@/data/podcasts';

export default function Podcasts({ highlight }) {
  return (
    <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))' }}>
      {podcasts.map((p) => (
        <article key={p.ep} className="card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', borderColor: highlight === p.ep ? 'var(--red)' : undefined, borderWidth: highlight === p.ep ? 2 : 1 }}>
          <img src={p.photo} alt={`${p.guest} trên Book Story Podcast tập ${p.ep}`} style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover' }} />
          <div style={{ padding: '16px 18px 18px', display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
            <p className="eyebrow" style={{ margin: 0 }}>Tập {p.ep} · {p.guest}</p>
            <h3 style={{ fontSize: 18 }}>{p.title}</h3>
            <p className="muted" style={{ margin: 0, fontSize: 14 }}>{p.role}</p>
            <p style={{ margin: '4px 0 0', fontSize: 15 }}>{p.summary}</p>
            <p style={{ margin: '4px 0 0', fontSize: 13 }}><b>Sách:</b> {nb(p.book)}</p>
            <div style={{ marginTop: 'auto', paddingTop: 10, display: 'flex', flexWrap: 'wrap', gap: 10, fontSize: 14, fontWeight: 600 }}>
              {p.videoUrl ? <a href={p.videoUrl} target="_blank" rel="noopener">Xem tập {p.ep} →</a> : <span className="muted">Video sắp lên sóng</span>}
              {p.authorPage && <a href={p.authorPage}>Đặt trước sách →</a>}
              {p.notify && <a href={`/sach#${p.notify}`}>Nhận thông báo →</a>}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
