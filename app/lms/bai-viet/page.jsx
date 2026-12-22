import { Top, Foot } from '../../_chrome';
import LmsHead from '../_Head';
import { lmsAuthor } from '@/lib/lmsCtx';
import { getPosts, POST_KINDS } from '@/lib/authorContent';
import { NewPost, HideBtn } from './PostForms';
import { DIRECT_UPLOAD, MAX_VIDEO } from '@/lib/media';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Bài viết · Khu làm việc', robots: { index: false, follow: false } };

export default async function Posts({ searchParams }) {
  const sp = await searchParams;
  const c = await lmsAuthor(sp, '/lms/bai-viet');
  const posts = await getPosts(c.slug, { all: true });
  return (
    <>
      <Top right={<a className="btn btn-ghost" href="/lms" style={{ padding: '8px 14px' }}>Về khu làm việc</a>} />
      <LmsHead eyebrow="Khu làm việc · Bài viết" title={c.name} sub="Bài đăng hiện ngay trên hồ sơ công khai. Ẩn bài bất cứ lúc nào." {...c} path="/lms/bai-viet" />
      <div className="dash">
        <section className="block"><div className="wrap ap-grid2 ap-top">
          <div className="panel ap-panel"><h2 className="panel-h">Viết bài mới</h2><NewPost slug={c.slug} local={DIRECT_UPLOAD} maxVideoMb={Math.round(MAX_VIDEO / 1048576)} /></div>
          <div className="panel ap-panel">
            <h2 className="panel-h">Bài đã đăng ({posts.length})</h2>
            {posts.length === 0 ? <p className="muted">Chưa có bài nào. Gợi ý: kể vì sao bạn viết cuốn sách, một trích đoạn bạn thích nhất, hoặc video chia sẻ.</p> : (
              <ul className="lp-list">{posts.map((p) => (
                <li key={p.id} className={p.hidden ? 'is-hidden' : ''}>
                  <div><small className="muted">{POST_KINDS[p.kind]} · {new Date(p.createdAt).toLocaleDateString('vi-VN', { timeZone: 'Asia/Bangkok' })}{p.hidden ? ' · Đang ẩn' : ''}</small><b>{p.title || (p.body || '').slice(0, 80) || 'Bài đăng ảnh / video'}</b>{p.media?.length > 0 && <small className="muted">{p.media.filter((m) => m.type === 'image').length} ảnh{p.media.some((m) => m.type === 'video') ? ' · 1 video' : ''}</small>}</div>
                  <HideBtn slug={c.slug} id={p.id} hidden={!!p.hidden} />
                </li>
              ))}</ul>
            )}
          </div>
        </div></section>
      </div>
      <Foot />
    </>
  );
}
