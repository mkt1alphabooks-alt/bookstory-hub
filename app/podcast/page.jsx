import { podcasts } from '@/data/podcasts';
import { Top, Foot, PageHead } from '../_chrome';
import Podcasts from '../_podcasts';

export const metadata = { title: 'Book Story Podcast' };

export default function PodcastPage() {
  return (
    <>
      <Top />
      <PageHead eyebrow="Book Story Podcast" title={<>Câu chuyện đằng&nbsp;sau<br />mỗi cuốn&nbsp;sách</>} lead="Ông Nguyễn Cảnh Bình, Chủ tịch Alpha Books, trò chuyện cùng tác giả, chuyên gia, doanh nhân về những cuốn sách đã và sắp ra đời. Ai cũng có thể làm tác giả." aside={
        <div className="podfan">
          {podcasts.map((p, i) => (
            <figure key={p.ep} className={'pf pf' + i}>
              <img src={p.photo.replace('/img/', '/img/g-')} alt={p.guest} />
              <figcaption><span className="pf-ep">Tập {p.ep}</span><b>{p.guest}</b></figcaption>
              <span className="pf-play" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M8 5v14l11-7z" fill="currentColor" /></svg></span>
            </figure>
          ))}
          <div className="pf-live"><span className="eq"><i /><i /><i /><i /></span>Mới nhất: Tập {podcasts[0].ep} · {podcasts[0].guest}</div>
        </div>
      }>
        <div className="pf-stats"><div><b>{podcasts.length}</b><span>tập đã ghi hình</span></div><div><b>1</b><span>người dẫn: ông Nguyễn Cảnh Bình</span></div></div>
      </PageHead>
      <section className="block"><div className="wrap">
        <h2>Các tập gần nhất</h2>
        <Podcasts />
        <p className="note" style={{ marginTop: 20 }}>Video từng tập sẽ được gắn tại đây khi lên sóng YouTube.</p>
      </div></section>
      <Foot />
    </>
  );
}
