import { authors } from '@/data/authors';
import { Top, Foot } from './_chrome';
import Podcasts from './_podcasts';

export default function Home() {
  return (
    <>
      <Top />
      <section className="hero"><div className="wrap"><div className="copy">
        <p className="eyebrow">Nền tảng Đặt trước &amp; Đồng hành Xuất bản</p>
        <h1>Nghe câu chuyện. Đặt trước cuốn sách.</h1>
        <p className="lead">Mỗi tác giả có một trang riêng để giới thiệu cuốn sách và nhận đặt trước.</p>
      </div></div></section>
      <section className="block"><div className="wrap">
        <h2>Sách đang nhận đặt trước</h2>
        <div className="grid">
          {authors.map((a) => (
            <a key={a.slug} href={`/${a.slug}`} className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
              <img src={a.photo} alt={a.name} style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover', borderRadius: 8, marginBottom: 14 }} />
              <p className="eyebrow">Ra mắt {a.book.launch}</p>
              <h3 style={{ fontSize: 20, marginBottom: 4 }}>{a.book.title}</h3>
              <p className="muted" style={{ margin: 0 }}>{a.name}</p>
            </a>
          ))}
        </div>
      </div></section>
      <section className="block tint" id="podcast"><div className="wrap">
        <p className="eyebrow">Book Story Podcast</p>
        <h2>4 tập gần nhất</h2>
        <p className="muted">Trò chuyện cùng ông Nguyễn Cảnh Bình, Chủ tịch Alpha Books, về câu chuyện đằng sau mỗi cuốn sách.</p>
        <Podcasts />
      </div></section>
      <Foot />
    </>
  );
}
