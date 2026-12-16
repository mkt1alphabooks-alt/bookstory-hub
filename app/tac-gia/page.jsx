import { Top, Foot } from '../_chrome';
import Icon from '../Icon';
import Directory from './Directory';
import { people, booksOf } from '@/lib/people';
import { TOPICS } from '@/data/htxb';

export const metadata = { title: 'Tác giả', description: 'Danh sách tác giả trên BookStory Hub: hồ sơ, sách đã xuất bản, bài viết và các đợt đặt trước.' };

export default function Authors() {
  const list = people.map((p) => ({
    slug: p.slug, name: p.name, alias: p.alias || '', title: String(p.title || '').split(/\n+/).filter(Boolean).join(' · '), photo: p.photo || null, cover: p.cover || null,
    n: p.books.length, topics: p.topics, podcast: p.podcast?.ep || null, bookTitles: booksOf(p).map((b) => b.title).join(' '),
  }));
  return (
    <>
      <Top />
      <section className="hero dir-hero"><div className="wrap">
        <div className="copy">
          <p className="eyebrow">Tác giả BookStory Hub</p>
          <h1>{people.length} tác giả, mỗi người một câu&nbsp;chuyện</h1>
          <p className="lead">Tác giả đã xuất bản cùng Alpha Books và khách mời Book Story Podcast. Mở hồ sơ để đọc tiểu sử, bài viết, đặt sách có chữ ký hoặc gửi thư cho tác giả.</p>
        </div>
        <aside className="dir-login">
          <i><Icon n="pen" /></i>
          <b>Bạn là tác giả?</b>
          <span>Đăng nhập bằng email Alpha Books cấp để sửa hồ sơ, đăng bài, tự mở đặt trước hoặc tái bản từ 50–100 cuốn.</span>
          <a className="btn" href="/dang-nhap?next=/lms">Đăng nhập tác giả</a>
          <a href="/gui-ban-thao" style={{ color: '#FF9A9E', fontWeight: 600, fontSize: 14 }}>Chưa có sách? Gửi bản thảo →</a>
        </aside>
      </div></section>
      <section className="block"><div className="wrap">
        <Directory list={list} topics={TOPICS} />
      </div></section>
      <Foot />
    </>
  );
}
