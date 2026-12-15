import { Top, Foot } from '../_chrome';
import Icon from '../Icon';
import { projects, stretch } from '@/data/crowdfund';
import { getPledges, sumPledges } from '@/lib/pledges';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Gây quỹ sách', description: 'Ủng hộ dự án sách từ khi còn là ý tưởng. Tác giả kể, độc giả góp sức, sách thành hình.' };
const vnd = (n) => n.toLocaleString('vi-VN') + ' đ';

const steps = [
  { icon: 'mic', t: 'Tác giả kể ý tưởng', d: 'Câu chuyện được kể trên Book Story Podcast trước khi viết.' },
  { icon: 'star', t: 'Độc giả ủng hộ', d: 'Chọn một mức ủng hộ, nhận quyền lợi khi sách ra đời.' },
  { icon: 'pen', t: 'Viết và biên tập', d: 'Đủ mục tiêu, Alpha Books cùng tác giả hoàn thiện bản thảo.' },
  { icon: 'box', t: 'Sách đến tay bạn', d: 'In, phát hành, trao quyền lợi cho từng người ủng hộ.' },
];

export default async function Crowdfund() {
  const stats = await Promise.all(projects.map(async (p) => sumPledges(await getPledges(p.slug))));
  return (
    <>
      <Top />
      <section className="hero"><div className="wrap">
        <div className="copy">
          <p className="eyebrow">Gây quỹ sách</p>
          <h1>Góp sức cho một cuốn sách từ ngày nó còn là ý&nbsp;tưởng.</h1>
          <p className="lead">Những dự án sách chưa bắt đầu viết. Tác giả đã kể câu chuyện trên Book Story Podcast; độc giả ủng hộ để cuốn sách được viết, biên tập và in.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <a className="btn" href="#du-an">Xem các dự án</a>
            <a className="btn btn-ghost" href="/dat-truoc" style={{ color: '#fff' }}>Sách đã có bản thảo</a>
          </div>
        </div>
        <div className="media"><img src="/img/tap3-nguyen-xuan-bach.jpg" alt="Nguyễn Xuân Bách trên Book Story Podcast" width="1600" height="1200" /></div>
      </div></section>

      <section className="block" id="du-an"><div className="wrap">
        <p className="eyebrow">Đang gây quỹ</p>
        <h2>{projects.length} dự án sách</h2>
        <div className="gq-grid">
          {projects.map((p, i) => {
            const pc = Math.min(100, Math.round((stats[i].raised / p.goal) * 100));
            return (
              <a key={p.slug} href={`/gay-quy/${p.slug}`} className="card gq-card">
                <div className="gq-ph"><img src={p.hero} alt={`${p.author} trên Book Story Podcast`} loading="lazy" /><span className="gq-tag">{p.status}</span></div>
                <div className="gq-body">
                  <div className="gq-who"><img src={p.photo} alt="" /><span><b style={{ color: 'var(--ink)' }}>{p.author}</b><br />{p.role}</span></div>
                  <h3>{p.title}</h3>
                  <p className="muted" style={{ margin: 0, fontSize: 14.5 }}>{p.pitch}</p>
                  <div className="gq-bar"><div style={{ width: `${pc}%` }} /></div>
                  <div className="gq-nums"><span><b>{vnd(stats[i].raised)}</b> / {vnd(p.goal)}</span><span>{stats[i].backers} người ủng hộ</span></div>
                  <span className="gq-note">Mục tiêu là số minh hoạ</span>
                </div>
              </a>
            );
          })}
        </div>
      </div></section>

      <section className="block tint"><div className="wrap">
        <h2>Gây quỹ sách hoạt động thế nào?</h2>
        <div className="gq-steps">{steps.map((s, i) => <div key={s.t} className="hm-goal"><i><Icon n={s.icon} /></i><b>{String(i + 1).padStart(2, '0')}. {s.t}</b><span>{s.d}</span></div>)}</div>
        <h3 className="hm-sub">Mốc mở rộng (minh hoạ)</h3>
        <ul className="gq-stretch">{stretch.map((s) => <li key={s.pc}><b className="pc">{s.pc}%</b><span>{s.t}</span></li>)}</ul>
      </div></section>

      <section className="block"><div className="wrap" style={{ maxWidth: 860 }}>
        <h2>Hỏi đáp</h2>
        <details><summary>Gây quỹ khác đặt trước thế nào?</summary><p>Đặt trước dành cho sách đã có bản thảo. Gây quỹ dành cho dự án sách chưa triển khai: tiền ủng hộ giúp tác giả viết, biên tập và in sách.</p></details>
        <details><summary>Nếu dự án không đạt mục tiêu thì sao?</summary><p>Chính sách hoàn tiền đang được Alpha Books hoàn thiện và sẽ công bố trước khi nhận thanh toán.</p></details>
        <details><summary>Doanh nghiệp ủng hộ được không?</summary><p>Được. Mức Đặc biệt dành cho cá nhân hoặc doanh nghiệp: 50 cuốn in logo hoặc lời đề tặng, talk riêng với tác giả.</p></details>
      </div></section>
      <Foot />
    </>
  );
}
