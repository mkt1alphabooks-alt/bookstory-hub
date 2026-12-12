import { nb } from '@/lib/nb';
import { podcasts } from '@/data/podcasts';

const guestPhoto = (p) => '/img/g-' + p.photo.split('/').pop();

export default function Podcasts({ highlight }) {
  return (
    <div className="podgrid">
      {podcasts.map((p, i) => (
        <article key={p.ep} className={`podcard${highlight === p.ep ? ' hl' : ''}`}>
          <div className={`pc-cover t${i}`}>
            <img src={guestPhoto(p)} alt={`${p.guest} trên Book Story Podcast tập ${p.ep}`} width="600" height="800" loading="lazy" />
            <span className="pc-num" aria-hidden="true">{String(p.ep).padStart(2, '0')}</span>
            {i === 0 && <span className="pc-tag">Mới nhất</span>}
            <div className="pc-name"><b>{nb(p.guest)}</b><span>{p.role}</span></div>
          </div>
          <div className="pc-body">
            <h3>{p.title}</h3>
            <div className="pc-book">{p.cover || p.authorPage ? <img src={p.cover || '/img/bia-le-quoc-vinh.jpg'} alt="" width="586" height="829" /> : null}<span><b>Sách:</b> {nb(p.bookTitle || p.book)}</span></div>
            <div className="pc-links">
              {p.videoUrl ? <a href={p.videoUrl} target="_blank" rel="noopener noreferrer">Xem tập {p.ep} →</a> : <span className="muted">Video sắp lên sóng</span>}
              {p.authorPage && <a href={p.authorPage}>Đặt trước sách →</a>}
              {p.notify && <a href={`/sach#${p.notify}`}>Nhận thông báo →</a>}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
