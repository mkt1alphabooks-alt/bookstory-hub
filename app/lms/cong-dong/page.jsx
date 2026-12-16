import { Top, Foot } from '../../_chrome';
import { redirect } from 'next/navigation';
import { currentUser } from '@/lib/session';
import { communityFeed, POST_KINDS } from '@/lib/authorContent';
import { getProfile } from '@/lib/profile';
import { listMembers } from '@/lib/members';
import { people } from '@/lib/people';
import { mediaUrl } from '@/lib/media';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Tường tác giả khác · Khu làm việc', robots: { index: false, follow: false } };

const when = (s) => new Date(s).toLocaleDateString('vi-VN', { timeZone: 'Asia/Bangkok', day: 'numeric', month: 'numeric', year: 'numeric' });

export default async function Community() {
  const u = await currentUser();
  if (!u) redirect('/dang-nhap?next=/lms/cong-dong');
  const { posts, who } = await communityFeed(40);
  const slugs = [...new Set(posts.map((p) => p.slug))];
  const prof = Object.fromEntries(await Promise.all(slugs.map(async (s) => [s, await getProfile(s).catch(() => null)])));
  const members = (await listMembers().catch(() => [])).filter((m) => m.status === 'da-duyet');
  const writers = slugs.map((s) => ({ slug: s, name: who[s].name, photo: prof[s]?.avatar || who[s].photo || null, n: posts.filter((p) => p.slug === s).length }));
  const mine = u.role === 'tac-gia' ? u.slug : null;
  return (
    <>
      <Top right={<a className="btn btn-ghost" href="/lms" style={{ padding: '8px 14px' }}>Về khu làm việc</a>} />
      <section className="dash-hero lms-hero cd-hero"><div className="wrap">
        <p className="eyebrow">Khu làm việc · Cộng đồng tác giả</p>
        <h1 className="dh-title">Ghé tường tác giả khác</h1>
        <p className="dh-sub">Bài mới nhất từ {people.length + members.length} tác giả trên BookStory Hub. Bấm vào tên để sang tường nhà, thả cảm xúc hoặc gửi thư.</p>
      </div></section>
      <section className="block cd-wrap"><div className="wrap">
        {writers.length > 0 && <div className="cd-strip" aria-label="Tác giả vừa đăng bài">
          {writers.map((w) => (
            <a key={w.slug} href={`/tac-gia/${w.slug}#bai-viet`} className={`cd-who${w.slug === mine ? ' me' : ''}`}>
              {w.photo ? <img src={w.photo} alt="" /> : <span aria-hidden="true">{w.name.split(' ').pop()[0]}</span>}
              <b>{w.slug === mine ? 'Tường của bạn' : w.name}</b>
            </a>
          ))}
        </div>}
        {posts.length === 0 ? <p className="muted">Chưa có bài đăng nào. Hãy là người mở đầu ở mục <a href="/lms/bai-viet">Bài viết</a>.</p> : (
          <div className="cd-grid">{posts.map((p) => {
            const w = who[p.slug]; const img = (p.media || []).find((m) => m.type === 'image');
            const photo = prof[p.slug]?.avatar || w.photo;
            return (
              <a key={p.id} href={`/tac-gia/${p.slug}#p-${p.id}`} className="panel cd-card">
                {img && <img className="cd-img" src={mediaUrl(img.path)} alt="" loading="lazy" />}
                <div className="cd-body">
                  <div className="pf-head">
                    {photo ? <img className="pf-av" src={photo} alt="" /> : <span className="pf-av pf-av-i" aria-hidden="true">{w.name.split(' ').pop()[0]}</span>}
                    <div><b>{w.name}</b><small className="muted">{when(p.createdAt)} · {POST_KINDS[p.kind] || 'Bài viết'}</small></div>
                  </div>
                  {p.title && <h3>{p.title}</h3>}
                  {p.body && <p className="cd-text">{p.body.length > 260 ? `${p.body.slice(0, 260)}…` : p.body}</p>}
                  <span className="cd-go">Sang tường nhà {w.name} →</span>
                </div>
              </a>
            );
          })}</div>
        )}
        <p className="muted" style={{ marginTop: 24 }}>Muốn xem toàn bộ tác giả? <a href="/tac-gia">Mở danh sách tác giả</a>.</p>
      </div></section>
      <Foot />
    </>
  );
}
