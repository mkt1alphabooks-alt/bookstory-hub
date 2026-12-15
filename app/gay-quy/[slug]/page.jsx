import { notFound } from 'next/navigation';
import { Top, Foot } from '../../_chrome';
import Icon from '../../Icon';
import PledgeForm from '../PledgeForm';
import { projects, getProject, rewards, stretch } from '@/data/crowdfund';
import { authorLinks } from '@/data/site';
import { getPledges, sumPledges } from '@/lib/pledges';

export const dynamic = 'force-dynamic';
export async function generateMetadata({ params }) {
  const p = getProject((await params).slug);
  return p ? { title: `${p.title} – ${p.author}`, description: `Ủng hộ dự án sách “${p.title}” của ${p.author}.` } : {};
}
const vnd = (n) => n.toLocaleString('vi-VN') + ' đ';

export default async function Project({ params }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const list = await getPledges(p.slug);
  const { raised, backers } = sumPledges(list);
  const pc = Math.round((raised / p.goal) * 100);
  const links = authorLinks[p.author] || [];
  const others = projects.filter((x) => x.slug !== p.slug);
  const timeline = [
    { t: 'Ghi hình Book Story Podcast', d: `Tập ${p.ep}: ${p.epTitle}`, done: true },
    { t: 'Mở gây quỹ', d: `Dự kiến ${p.days} ngày (minh hoạ)`, done: true },
    { t: 'Viết và biên tập bản thảo', d: 'Cùng biên tập viên Alpha Books' },
    { t: 'Thiết kế, xin giấy phép, in', d: 'Người ủng hộ nhận cập nhật ở từng mốc' },
    { t: 'Ra mắt và trao quyền lợi', d: 'Thời gian công bố khi đạt mục tiêu' },
  ];
  return (
    <>
      <Top />
      <section className="hero"><div className="wrap gq-author">
        <img className="gq-portrait" src={p.photo} alt={p.author} />
        <div className="gq-info">
          <p className="eyebrow">Tác giả · Dự án gây quỹ sách</p>
          <h1>{p.author}</h1>
          <p className="lead" style={{ margin: 0 }}>{p.role}</p>
          {links.length > 0 ? (
            <div className="gq-links">{links.map((l) => <a key={l.u} href={l.u} target="_blank" rel="noopener noreferrer"><Icon n="bookopen" size={16} />{l.t}</a>)}</div>
          ) : <p className="gq-note" style={{ color: '#D9CCC6', marginTop: 12 }}>Liên kết mạng xã hội của tác giả đang cập nhật.</p>}
        </div>
      </div></section>

      <section className="block"><div className="wrap gq-main">
        <div>
          <div className="gq-sec gq-cover">
            <img src={p.cover} alt={`Bìa minh hoạ sách ${p.title}`} />
            <div>
              <p className="eyebrow">{p.status}</p>
              <h2>{p.title}</h2>
              <p>{p.pitch}</p>
              <p className="gq-note">Bìa và tên sách là minh hoạ, sẽ chốt cùng tác giả.</p>
            </div>
          </div>
          <div className="gq-sec">
            <h2>Câu chuyện</h2>
            <p>{p.summary}</p>
            <p>Câu chuyện được kể trong <a href="/podcast">Book Story Podcast tập {p.ep}: “{p.epTitle}”</a>, cuộc trò chuyện với ông Nguyễn Cảnh Bình, Chủ tịch Alpha Books.</p>
          </div>
          <div className="gq-sec">
            <h2>Mốc mở rộng</h2>
            <ul className="gq-stretch">{stretch.map((s) => <li key={s.pc} style={pc >= s.pc ? { background: 'rgba(208,18,27,.1)' } : undefined}><b className="pc">{s.pc}%</b><span>{s.t}</span></li>)}</ul>
            <p className="gq-note">Mốc mở rộng là minh hoạ.</p>
          </div>
          <div className="gq-sec">
            <h2>Lộ trình</h2>
            <ol className="gq-time">{timeline.map((x) => <li key={x.t} className={x.done ? '' : 'todo'}><b>{x.t}</b><span>{x.d}</span></li>)}</ol>
          </div>
          <div className="gq-sec">
            <h2>Người ủng hộ ({backers})</h2>
            {list.length === 0 ? <p className="muted">Chưa có người ủng hộ. Bạn có thể là người đầu tiên.</p> : (
              <ul className="gq-backers">{list.slice(0, 30).map((x) => <li key={x.id}><span>{x.publicName ? x.name : 'Người ủng hộ ẩn danh'}</span><span className="muted">{rewards.find((r) => r.id === x.reward)?.name}</span></li>)}</ul>
            )}
          </div>
          <div className="gq-sec">
            <h2>Hỏi đáp</h2>
            <details><summary>Khi nào tôi thanh toán?</summary><p>Bản demo chưa thu tiền trực tuyến. Alpha Books liên hệ xác nhận và hướng dẫn thanh toán.</p></details>
            <details><summary>Nếu dự án không đạt mục tiêu?</summary><p>Chính sách hoàn tiền sẽ được công bố trước khi nhận thanh toán.</p></details>
            <details><summary>Doanh nghiệp ủng hộ thế nào?</summary><p>Chọn mức Đặc biệt: 50 cuốn in logo hoặc lời đề tặng, talk riêng 45–60 phút với tác giả.</p></details>
          </div>
        </div>
        <aside className="gq-side">
          <div className="card">
            <div className="gq-big">{vnd(raised)}</div>
            <p className="muted" style={{ margin: '2px 0 12px' }}>trên mục tiêu {vnd(p.goal)} <span className="gq-note">(minh hoạ)</span></p>
            <div className="gq-bar"><div style={{ width: `${Math.min(100, pc)}%` }} /></div>
            <div className="gq-nums" style={{ marginTop: 10 }}><span><b>{pc}%</b> mục tiêu</span><span><b>{backers}</b> người ủng hộ</span></div>
          </div>
          <div className="card" id="ung-ho">
            <p className="eyebrow">Chọn mức ủng hộ</p>
            <PledgeForm project={p.slug} rewards={rewards} />
          </div>
        </aside>
      </div></section>

      {others.length > 0 && <section className="block tint"><div className="wrap">
        <h2>Dự án khác</h2>
        <div className="gq-grid">{others.map((o) => (
          <a key={o.slug} href={`/gay-quy/${o.slug}`} className="card gq-card"><div className="gq-ph"><img src={o.hero} alt="" loading="lazy" /></div><div className="gq-body"><div className="gq-who"><img src={o.photo} alt="" /><b style={{ color: 'var(--ink)' }}>{o.author}</b></div><h3>{o.title}</h3></div></a>
        ))}</div>
      </div></section>}
      <Foot />
    </>
  );
}
