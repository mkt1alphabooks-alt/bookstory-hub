import { notFound, permanentRedirect } from 'next/navigation';
import { Top, Foot } from '../../_chrome';
import Icon from '../../Icon';
import NotifyForm from '../../NotifyForm';
import { getAuthor } from '@/data/authors';
import { getProfile, getMail, getFollowers, worksOf, SOCIALS, coverStyle, canEdit } from '@/lib/profile';
import { findPerson } from '@/lib/members';
import { getOrderedCopies } from '@/lib/orders';
import { FollowForm, MailForm, FormatTabs, FeedbackBtn } from './Forms';
import PersonProfile from './PersonProfile';
import { linksOf } from '@/data/links';
import { SocialBar, Channels, Press, Titles } from './SocialBar';
import { loadExtras, OpenCampaigns, Posts } from './Extras';
import { legacySlugs } from '@/lib/people';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const a = getAuthor(slug) || (await findPerson(slug));
  if (!a) return {};
  if (a.member && a.status !== 'da-duyet') return { title: `${a.name} · Hồ sơ tác giả`, robots: { index: false, follow: false } };
  const p = await getProfile(slug);
  if (!getAuthor(slug)) {
    const d = `${a.name}${p.title ? `: ${String(p.title).replace(/\n+/g, ' · ')}` : ''}. Sách, bài viết, đặt trước và hộp thư độc giả trên BookStory Hub.`;
    return { title: `${a.name} · Hồ sơ tác giả`, description: d, openGraph: { title: `${a.name} · BookStory Hub`, description: d, images: p.avatar || p.cover ? [p.avatar || p.cover] : [] } };
  }
  const desc = `${a.name}: ${String(p.title || '').replace(/\n+/g, ' · ')}. Sách, câu chuyện, hộp thư độc giả và sự kiện trên BookStory Hub.`;
  return { title: `${a.name} · Hồ sơ tác giả`, description: desc, openGraph: { title: `${a.name} · BookStory Hub`, description: desc, images: [p.cover] } };
}

const vnd = (n) => (n ? `${n.toLocaleString('vi-VN')} đ` : 'Giá công bố khi mở bán');
const yt = (u) => { const m = /(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/.exec(u || ''); return m ? `https://www.youtube-nocookie.com/embed/${m[1]}` : null; };
const fmtDate = (s) => new Date(s).toLocaleDateString('vi-VN', { timeZone: 'Asia/Bangkok' });

export default async function AuthorProfile({ params }) {
  const { slug } = await params;
  const a = getAuthor(slug);
  if (!a) {
    const x = await findPerson(slug, { hidden: true });
    if (!x && legacySlugs[slug]) permanentRedirect(`/tac-gia/${legacySlugs[slug]}`);
    if (!x) notFound();
    const pending = x.member && x.status !== 'da-duyet';
    if (pending && !(await canEdit(slug))) notFound();
    return <PersonProfile x={x} pending={pending} />;
  }
  const special = a.tiers.find((t) => t.special);
  const [p, mail, fol, copies, ex] = await Promise.all([getProfile(slug), getMail(slug), getFollowers(slug), getOrderedCopies(slug), loadExtras(slug)]);
  const { campaign, others } = worksOf(a);
  const wall = mail.filter((m) => m.mode === 'cong-khai' && m.approved && !m.hidden);
  const books = [campaign.title, ...others.map((b) => b.title)];
  const pct = copies == null ? 0 : Math.min(100, Math.round((copies / campaign.threshold) * 100));
  const badges = [`Tác giả ${campaign.imprint}`, 'Khách mời Book Story Podcast'];
  const counters = [
    { n: books.length, t: 'đầu sách trên BookStory Hub' },
    { n: copies ?? '–', t: 'bản đã đặt trước' },
    { n: fol.length, t: 'độc giả theo dõi' },
    { n: wall.length, t: 'thư công khai' },
  ];
  const socials = SOCIALS.filter(([k]) => p.socials?.[k]);
  const video = yt(p.video);

  return (
    <>
      <Top />
      <section className="ap-hero">
        <div className="ap-cover"><img src={p.cover} alt="" style={coverStyle(p)} /></div>
        <div className="wrap ap-id">
          <img className="ap-avatar" src={p.avatar} alt={`Chân dung ${a.name}`} width="160" height="160" />
          <div className="ap-id-main">
            <p className="eyebrow">Hồ sơ tác giả · BookStory Hub</p>
            <h1>{a.name}</h1>
            <Titles title={p.title} />
            <ul className="ap-badges">{badges.map((b) => <li key={b}><Icon n="check" size={14} /> {b}</li>)}</ul>
            {p.quote && <blockquote className="ap-quote">“{p.quote}”</blockquote>}
            <div className="ap-cta">
              <a className="btn" href="#theo-doi">Theo dõi tác giả</a>
              <a className="btn btn-ghost" href="#goi-dac-biet"><Icon n="gift" size={18} /> Gói Đặc biệt</a>
              <a className="btn btn-ghost" href="#hop-thu"><Icon n="mail" size={18} /> Gửi thư cho tác giả</a>
            </div>
            <SocialBar socials={p.socials} links={linksOf(slug)} />
          </div>
          <div className="ap-fan" aria-hidden="true">{[campaign, ...others].filter((b) => b.cover).slice(0, 3).map((b, i) => <img key={b.title} src={b.cover} alt="" className={`f${i}`} />)}</div>
        </div>
        <div className="wrap"><ul className="ap-counters">{counters.map((c) => <li key={c.t}><b>{c.n}</b><span>{c.t}</span></li>)}</ul></div>
      </section>

      <div className="dash ap-body">
        <section className="block"><div className="wrap ap-grid2">
          <div className="panel ap-panel">
            <h2 className="panel-h">Câu chuyện của tác giả</h2>
            {p.bio.split(/\n{2,}/).map((t, i) => <p key={i}>{t}</p>)}
            {p.backstory && <>
              <h3 className="ap-h3">Hậu trường cuốn sách</h3>
              {p.backstory.split(/\n{2,}/).map((t, i) => <p key={i}>{t}</p>)}
            </>}
            {(socials.length > 0 || linksOf(slug).some((l) => l.kind !== 'bao')) && <><h3 className="ap-h3">Kênh của tác giả</h3><Channels socials={Object.fromEntries(socials.map(([k]) => [k, p.socials[k]]))} links={linksOf(slug)} name={a.name} /></>}
          </div>
          <div className="panel ap-panel">
            <h2 className="panel-h">Xem và nghe</h2>
            {video ? (
              <div className="ap-video"><iframe src={video} title={`Video ${a.name}`} allow="encrypted-media; picture-in-picture" allowFullScreen loading="lazy" /></div>
            ) : (
              <a className="ap-pod" href="/podcast">
                <img src={a.podcastPhoto || a.photo} alt={`${a.name} tại Book Story Podcast`} loading="lazy" />
                <span className="ap-pod-tag">Book Story Podcast · Sắp lên sóng</span>
              </a>
            )}
            {p.audio && <div className="ap-audio"><p className="note">Nghe thử</p><audio controls preload="none" src={p.audio} /></div>}
            <p className="note" style={{ marginBottom: 0 }}>Cuộc trò chuyện cùng ông Nguyễn Cảnh Bình, Chủ tịch Alpha Books, về câu chuyện đằng sau cuốn sách.</p>
          </div>
        </div></section>

        <Press links={linksOf(slug)} name={a.name} />
        <OpenCampaigns slug={slug} open={ex.open} />
        <Posts posts={ex.posts} name={a.name} slug={slug} reacts={ex.reacts} photo={p.avatar} />

        <section className="block" id="tac-pham"><div className="wrap">
          <h2 className="panel-h">Tác phẩm</h2>
          <div className="ap-shelf">
            <article className="panel ap-book">
              <img className="ap-book-cv" src={campaign.cover} alt={`Bìa sách ${campaign.title}`} />
              <div className="ap-book-b">
                <p className="eyebrow">{a.mode === 'buy' ? 'Đang phát hành' : 'Đang đặt trước'} · {campaign.publisher}</p>
                <h3>{campaign.title}</h3>
                <p className="muted">{campaign.intro}</p>
                <p className="note">Dự kiến phát hành: {campaign.launch}</p>
                <FormatTabs price={vnd(a.listPrice)} href={`/${a.slug}#dat-truoc`} />
                <FeedbackBtn book={campaign.title} />
              </div>
            </article>
            {others.map((b) => (
              <article key={b.slug} className="panel ap-book">
                {b.cover && <img className="ap-book-cv" src={b.cover} alt={`Bìa sách ${b.title}`} />}
                <div className="ap-book-b">
                  <p className="eyebrow">Đã xuất bản</p>
                  <h3>{b.title}</h3>
                  <FormatTabs price={vnd(b.price)} href={`/sach/${b.slug}`} />
                  <FeedbackBtn book={b.title} />
                </div>
              </article>
            ))}
          </div>
        </div></section>

        <section className="block" id="dat-truoc"><div className="wrap">
          <div className="panel ap-panel ap-pre">
            <div className="ap-pre-l">
              <h2 className="panel-h">Đặt trước để sách vào in</h2>
              <p className="muted">Sách in khi đủ số bản đặt trước. Mỗi bản đặt hôm nay đưa cuốn sách đến gần nhà in hơn.</p>
              <div className="ap-bar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${pct}%` }} /></div>
              <p className="ap-bar-t"><b>{copies ?? '–'}/{campaign.threshold}</b> bản · {pct}% mốc vào in</p>
              <a className="btn" href={`/${a.slug}#dat-truoc`}>Chọn gói và đặt trước</a>
            </div>
            <ul className="ap-tiers">
              {a.tiers.map((t) => (
                <li key={t.id} className={t.hot ? 'hot' : ''}>
                  <b>{t.name}</b>
                  <span>{t.desc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div></section>

        <section className="block" id="hop-thu"><div className="wrap ap-grid2">
          <div className="panel ap-panel">
            <h2 className="panel-h">Hộp thư độc giả</h2>
            <p className="muted">Gửi cảm nhận, đề xuất cho lần tái bản, hoặc câu hỏi để tác giả trả lời trong buổi giao lưu sắp tới.</p>
            <MailForm slug={slug} books={books} name={a.name} />
          </div>
          <div className="panel ap-panel">
            <h2 className="panel-h">Bức tường đối thoại</h2>
            {wall.length === 0 ? (
              <div className="ap-empty"><Icon n="chat" size={28} /><p>Chưa có thư công khai nào. Thư được tác giả duyệt sẽ hiện ở đây, kèm lời trả lời của tác giả.</p></div>
            ) : (
              <ul className="ap-wall">{wall.map((m) => (
                <li key={m.id}>
                  <p className="ap-wall-meta"><b>{m.name}</b> · {m.kind === 'hoi-dap' ? 'Câu hỏi' : 'Thư'} về <i>{m.book}</i> · {fmtDate(m.createdAt)}</p>
                  <p>{m.body}</p>
                  {m.reply && <div className="ap-reply"><b>{a.name} trả lời</b><p>{m.reply}</p></div>}
                </li>
              ))}</ul>
            )}
          </div>
        </div></section>

        <section className="block" id="goi-dac-biet"><div className="wrap ap-grid2 ap-top">
          <div className="panel ap-panel">
            <h2 className="panel-h">Lan tỏa cuốn sách của {a.name}</h2>
            <ul className="ap-ways">
              <li><i><Icon n="books" /></i><div><b>Tủ sách cộng đồng</b><span>Tặng 20, 50, 100 cuốn hoặc số lượng tuỳ chọn cho trường học, thư viện bạn chỉ định, hoặc nhờ BookStory điều phối.</span></div></li>
              <li><i><Icon n="gift" /></i><div><b>Gói Đặc biệt</b><span>Cá nhân hoặc doanh nghiệp đặt từ 50 bản làm quà tặng, in logo hoặc lời đề tặng, mời tác giả talk riêng 45–60 phút.</span></div></li>
            </ul>
          </div>
          <div className="panel ap-panel">
            <h2 className="panel-h">{special?.name || 'Gói Đặc biệt'}</h2>
            <ul className="ap-ways">{(special?.perks || []).map((x) => <li key={x}><i><Icon n="check" /></i><div><span>{x}</span></div></li>)}</ul>
            <a className="btn" href={`/${a.slug}#dat-truoc`} style={{ marginTop: 16, display: 'inline-block' }}>Đặt Gói Đặc biệt</a>
          </div>
        </div></section>

        <section className="block" id="su-kien"><div className="wrap">
          <h2 className="panel-h">Sự kiện của tác giả</h2>
          <div className="ap-events">
            {a.talks.events.map((e) => (
              <article key={e.title} className="panel ap-event">
                <p className="eyebrow">{e.kind}</p>
                <h3>{e.title}</h3>
                <p className="ap-ev-m"><Icon n="calendar" size={16} /> {e.when}</p>
                <p className="ap-ev-m"><Icon n="pin" size={16} /> {e.where}</p>
              </article>
            ))}
            <div className="panel ap-event ap-rsvp" id="theo-doi">
              <p className="eyebrow">Giữ chỗ sớm</p>
              <h3>Theo dõi {a.name}</h3>
              <p className="muted">Nhận tin qua Zalo hoặc email khi có sách mới, lịch ra mắt và buổi giao lưu.</p>
              <FollowForm slug={slug} name={a.name} />
            </div>
          </div>
        </div></section>
      </div>
      <Foot />
    </>
  );
}

