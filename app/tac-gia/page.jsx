import { Top, Foot } from '../_chrome';
import Icon from '../Icon';
import Directory from './Directory';
import { people, booksOf } from '@/lib/people';
import { listMembers } from '@/lib/members';
import { getProfile } from '@/lib/profile';
import { TOPICS } from '@/data/htxb';
import { listChildren } from '@/lib/store';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Tác giả', description: 'Danh sách tác giả trên BookStory Hub: hồ sơ, sách đã xuất bản, bài viết và các đợt đặt trước.' };

const line = (t) => String(t || '').split(/\n+/).map((x) => x.trim()).filter(Boolean).join(' · ');

export default async function Authors() {
  // Ảnh tác giả tự cập nhật trong hồ sơ được ưu tiên; chỉ đọc hồ sơ của người đã từng sửa.
  const edited = new Set(await listChildren('profile').catch(() => []));
  const avatars = {};
  await Promise.all([...edited].map(async (s) => { const pr = await getProfile(s).catch(() => null); if (pr?.avatar?.startsWith('/api/profile/img')) avatars[s] = pr.avatar; }));
  const list = people.map((p) => {
    const books = booksOf(p).map((b) => b.title);
    return {
      slug: p.slug, name: p.name, alias: p.alias || '', title: line(p.title), photo: avatars[p.slug] || p.photo || null, cover: p.cover || null,
      n: p.books.length, books, topics: p.topics, podcast: p.podcast?.ep || null, bookTitles: books.join(' '), member: false, ownBook: '',
    };
  });
  const members = (await listMembers().catch(() => [])).filter((m) => m.status === 'da-duyet');
  for (const m of members) {
    const pr = await getProfile(m.slug).catch(() => null);
    list.push({ slug: m.slug, name: m.name, alias: '', title: line(pr?.title || m.title), photo: pr?.avatar || null, cover: null, n: 0, books: m.book ? [m.book] : [], topics: [], podcast: null, bookTitles: m.book || '', member: true, ownBook: m.book || '' });
  }
  const faces = list.filter((p) => p.photo).slice(0, 12);
  return (
    <>
      <Top />
      <section className="hero dir-hero"><div className="wrap">
        <div className="copy">
          <p className="eyebrow">Tác giả BookStory Hub</p>
          <h1>Gặp những người đứng&nbsp;sau mỗi cuốn&nbsp;sách</h1>
          <p className="lead">Tác&nbsp;giả Alpha&nbsp;Books, khách&nbsp;mời Book&nbsp;Story&nbsp;Podcast và tác&nbsp;giả cộng&nbsp;đồng. Mở hồ&nbsp;sơ để đọc tiểu&nbsp;sử, bài&nbsp;viết, đặt sách có chữ&nbsp;ký hoặc gửi&nbsp;thư cho tác&nbsp;giả.</p>
          {faces.length > 0 && <div className="dir-faces" aria-label="Một số tác giả">
            {faces.map((p) => <a key={p.slug} href={`/tac-gia/${p.slug}`} title={p.name}><img src={p.photo} alt={p.name} /></a>)}
            <span>và nhiều tác giả khác</span>
          </div>}
        </div>
        <aside className="dir-login">
          <i><Icon n="pen" /></i>
          <b>Bạn là tác giả?</b>
          <span>Có tài khoản Alpha Books cấp: đăng nhập để sửa hồ sơ, đăng bài, mở đặt trước. Chưa có: tự đăng ký hồ sơ miễn phí, Book Story duyệt rồi hiện công khai.</span>
          <div className="dir-cta">
            <a className="btn" href="/dang-nhap?next=/lms">Đăng nhập</a>
            <a className="btn btn-ghost dir-ghost" href="/dang-ky-tac-gia">Tự đăng ký hồ sơ</a>
          </div>
        </aside>
      </div></section>
      <section className="block dir-main"><div className="wrap">
        <Directory list={list} topics={TOPICS} hasMembers={members.length > 0} />
      </div></section>
      <Foot />
    </>
  );
}
