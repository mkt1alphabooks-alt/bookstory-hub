import { Top, Foot } from '../../_chrome';
import Icon from '../../Icon';
import { getProfile, getMail, getFollowers, SOCIALS, coverStyle } from '@/lib/profile';
import { booksOf, getPerson } from '@/lib/people';
import { linksOf } from '@/data/links';
import { TOPICS } from '@/data/htxb';
import { FollowForm, MailForm } from './Forms';
import { loadExtras, OpenCampaigns, Posts } from './Extras';
import { SocialBar, Channels, Press, Titles } from './SocialBar';

const vnd = (n) => (n ? `${n.toLocaleString('vi-VN')} đ` : 'Giá: liên hệ');
const yt = (u) => { const m = /(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/.exec(u || ''); return m ? `https://www.youtube-nocookie.com/embed/${m[1]}` : null; };
const fmtDate = (s) => new Date(s).toLocaleDateString('vi-VN', { timeZone: 'Asia/Bangkok' });

// Hồ sơ công khai cho mọi tác giả trong danh bạ (tác giả HTXB, khách mời podcast).
export default async function PersonProfile({ x, pending = false }) {
  const slug = x.slug;
  const [p, mail, fol, ex] = await Promise.all([getProfile(slug), getMail(slug), getFollowers(slug), loadExtras(slug)]);
  const books = booksOf(x);
  const wall = mail.filter((m) => m.mode === 'cong-khai' && m.approved && !m.hidden);
  const socials = SOCIALS.filter(([k]) => p.socials?.[k]);
  const links = linksOf(slug);
  const video = yt(p.video);
  const badges = [x.member ? 'Tác giả cộng đồng BookStory Hub' : null, x.ownBook ? `Sách: ${x.ownBook}` : null, books.length ? `${books.length} cuốn sách cùng Alpha Books` : null, x.podcast ? `Khách mời Book Story Podcast tập ${x.podcast.ep}` : null, ex.open.length ? 'Đang mở đặt trước' : null].filter(Boolean);
  const counters = [
    { n: books.length, t: 'đầu sách' },
    { n: ex.posts.length, t: 'bài viết' },
    { n: fol.length, t: 'độc giả theo dõi' },
    { n: wall.length, t: 'thư công khai' },
  ];
  const bio = String(p.bio || '').split(/\n+/).filter(Boolean);
  return (
    <>
      <Top />
      {pending && <div className="ap-pending"><div className="wrap"><b>Hồ sơ đang chờ Alpha Books duyệt.</b> Chỉ bạn và Alpha Books thấy trang này. Trong lúc chờ, hãy <a href="/lms/ho-so">thêm ảnh, tiểu sử</a> và <a href="/lms/bai-viet">đăng bài đầu tiên</a>.</div></div>}
      <section className="ap-hero">
        <div className={`ap-cover${p.cover && p.cover === x.cover ? ' soft' : ''}`}>{p.cover ? <img src={p.cover} alt="" style={p.cover === x.cover ? undefined : coverStyle(p)} /> : null}</div>
        <div className="wrap ap-id">
          {p.avatar ? <img className="ap-avatar" src={p.avatar} alt={`Chân dung ${x.name}`} width="160" height="160" /> : <span className="ap-avatar ap-initial" aria-hidden="true">{x.name.split(' ').pop()[0]}</span>}
          <div className="ap-id-main">
            <p className="eyebrow">Hồ sơ tác giả · BookStory Hub</p>
            <h1>{x.name}</h1>
            <Titles title={p.title} />
            {x.coauthors?.length > 0 && <p className="ap-co">Đồng tác giả: {x.coauthors.map((c, i) => { const o = getPerson(c); return o ? <span key={c}>{i > 0 && ', '}<a href={`/tac-gia/${c}`}>{o.name}</a></span> : null; })}</p>}
            {badges.length > 0 && <ul className="ap-badges">{badges.map((b) => <li key={b}><Icon n="check" size={14} /> {b}</li>)}</ul>}
            {p.quote && <blockquote className="ap-quote">“{p.quote}”</blockquote>}
            <div className="ap-cta">
              {ex.open.length > 0 ? <a className="btn" href="#dat-truoc-tac-gia">Đặt trước sách</a> : <a className="btn" href="#theo-doi">Theo dõi tác giả</a>}
              {books.length > 0 && <a className="btn btn-ghost" href="#tac-pham"><Icon n="books" size={18} /> Sách của tác giả</a>}
              <a className="btn btn-ghost" href="#hop-thu"><Icon n="mail" size={18} /> Gửi thư</a>
            </div>
            <SocialBar socials={p.socials} links={links} />
          </div>
          {books.some((b) => b.cover) && <div className="ap-fan" aria-hidden="true">{books.filter((b) => b.cover).slice(0, 3).map((b, i) => <img key={b.slug} src={b.cover} alt="" className={`f${i}`} />)}</div>}
        </div>
        <div className="wrap"><ul className="ap-counters">{counters.map((c) => <li key={c.t}><b>{c.n}</b><span>{c.t}</span></li>)}</ul></div>
      </section>

      <div className="dash ap-body">
        <section className="block"><div className="wrap ap-grid2">
          <div className="panel ap-panel">
            <h2 className="panel-h">Về tác giả</h2>
            {bio.length ? bio.map((t, i) => <p key={i}>{t}</p>) : <p className="muted">Tác giả chưa cập nhật tiểu sử.</p>}
            {p.backstory && (<><h3 className="ap-h3">Hậu trường cuốn sách</h3>{p.backstory.split(/\n+/).map((t, i) => <p key={i}>{t}</p>)}</>)}
          </div>
          <div className="panel ap-panel">
            <h2 className="panel-h">Kênh của tác giả</h2>
            {video && <div className="ap-video"><iframe src={video} title={`Video ${x.name}`} allow="encrypted-media; picture-in-picture" allowFullScreen loading="lazy" /></div>}
            <Channels socials={Object.fromEntries(socials.map(([k]) => [k, p.socials[k]]))} links={links} name={x.name} />
            {!video && !socials.length && !links.some((l) => l.kind !== 'bao') && <p className="muted">Tác giả chưa cập nhật mạng xã hội. Thông tin sẽ hiện ở đây khi tác giả bổ sung.</p>}
            {x.project && <a className="ap-pod" href={`/gay-quy/${x.project}`}><span className="ap-pod-tag">Dự án sách đang gây quỹ</span><b>Ủng hộ cuốn sách sắp viết →</b></a>}
          </div>
        </div></section>

        <Press links={links} name={x.name} />
        <OpenCampaigns slug={slug} open={ex.open} />
        <Posts posts={ex.posts} name={x.name} slug={slug} reacts={ex.reacts} photo={p.avatar} />

        {books.length > 0 && <section className="block" id="tac-pham"><div className="wrap">
          <h2 className="panel-h">Sách của {x.name}</h2>
          <div className="pl-shelf">{books.map((b) => (
            <a key={b.slug} href={`/sach/${b.slug}`} className="pl-book">
              {b.cover ? <img src={b.cover} alt={`Bìa sách ${b.title}`} loading="lazy" /> : <span className="cat-ph"><b>{b.title}</b></span>}
              <b>{b.title}</b>
              <span className="muted">{TOPICS[b.topic]} · {b.year}</span>
              <span className="pl-price">{vnd(b.price)}</span>
            </a>
          ))}</div>
        </div></section>}

        <section className="block" id="hop-thu"><div className="wrap ap-grid2">
          <div className="panel ap-panel">
            <h2 className="panel-h">Hộp thư độc giả</h2>
            <p className="muted">Gửi cảm nhận, góp ý cho lần tái bản, hoặc câu hỏi cho tác giả.</p>
            <MailForm slug={slug} books={books.length ? books.map((b) => b.title) : ['Câu chuyện của tác giả']} name={x.name} />
          </div>
          <div className="panel ap-panel">
            <h2 className="panel-h">Bức tường đối thoại</h2>
            {wall.length === 0 ? <div className="ap-empty"><Icon n="chat" size={28} /><p>Chưa có thư công khai nào. Thư được tác giả duyệt sẽ hiện ở đây, kèm lời trả lời.</p></div> : (
              <ul className="ap-wall">{wall.map((m) => (
                <li key={m.id}><p className="ap-wall-meta"><b>{m.name}</b> · {m.kind === 'hoi-dap' ? 'Câu hỏi' : 'Thư'} về <i>{m.book}</i> · {fmtDate(m.createdAt)}</p><p>{m.body}</p>{m.reply && <div className="ap-reply"><b>{x.name} trả lời</b><p>{m.reply}</p></div>}</li>
              ))}</ul>
            )}
          </div>
        </div></section>

        <section className="block"><div className="wrap ap-grid2">
          <div className="panel ap-panel" id="theo-doi">
            <h2 className="panel-h">Theo dõi {x.name}</h2>
            <p className="muted">Nhận tin khi tác giả mở đặt trước, tái bản, ra sách mới hoặc có buổi giao lưu.</p>
            <FollowForm slug={slug} name={x.name} />
          </div>
          <div className="panel ap-panel">
            <h2 className="panel-h">Lan tỏa sách của tác giả</h2>
            <ul className="ap-ways">
              <li><i><Icon n="books" /></i><div><b>Tặng sách cho thư viện, trường học</b><span>Mua tặng 20, 50, 100 cuốn cho nơi bạn chỉ định.</span></div></li>
              <li><i><Icon n="gift" /></i><div><b>Gói Đặc biệt</b><span>Cá nhân hoặc doanh nghiệp đặt từ 50 cuốn, in lời đề tặng, mời tác giả trò chuyện.</span></div></li>
            </ul>
            <a className="btn btn-ghost" style={{ color: 'var(--red)', borderColor: 'var(--red)', marginTop: 12, display: 'inline-block' }} href={`mailto:htxb@alphabooks.vn?subject=Tặng sách / Gói Đặc biệt – ${x.name}`}>Gửi yêu cầu</a>
          </div>
        </div></section>
      </div>
      <Foot />
    </>
  );
}
