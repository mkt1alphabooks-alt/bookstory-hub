import { podcasts } from '@/data/podcasts';
import { Top, Foot, PageHead } from '../_chrome';
import Podcasts from '../_podcasts';

export const metadata = { title: 'Book Story Podcast' };

export default function PodcastPage() {
  return (
    <>
      <Top />
      <PageHead eyebrow="Book Story Podcast" title="Câu chuyện đằng sau mỗi cuốn sách" aside={<div className="mosaic">{podcasts.map((p) => <figure key={p.ep}><img src={p.photo} alt={p.guest} width="800" height="600" /><figcaption>Tập {p.ep} · {p.guest}</figcaption></figure>)}</div>} lead="Ông Nguyễn Cảnh Bình, Chủ tịch Alpha Books, trò chuyện cùng tác giả, chuyên gia, doanh nhân về những cuốn sách đã và sắp ra đời. Ai cũng có thể làm tác giả." />
      <section className="block"><div className="wrap">
        <h2>Các tập gần nhất</h2>
        <Podcasts />
        <p className="note" style={{ marginTop: 20 }}>Video từng tập sẽ được gắn tại đây khi lên sóng YouTube.</p>
      </div></section>
      <Foot />
    </>
  );
}
