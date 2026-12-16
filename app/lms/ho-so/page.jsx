import { redirect } from 'next/navigation';
import { Top, Foot } from '../../_chrome';
import Icon from '../../Icon';
import { currentUser } from '@/lib/session';
import { authors, getAuthor } from '@/data/authors';
import { getProfile, getMail, getFollowers, canEdit, isAuthorSlug } from '@/lib/profile';
import { people } from '@/lib/people';
import { findPerson } from '@/lib/members';
import { getOrderedCopies } from '@/lib/orders';
import { ProfileEditor, MailMod } from './Editor';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Hồ sơ tác giả · Khu làm việc', robots: { index: false, follow: false } };

export default async function ProfileAdmin({ searchParams }) {
  const u = await currentUser();
  if (!u) redirect('/dang-nhap?next=/lms/ho-so');
  const sp = await searchParams;
  const slug = u.role === 'tac-gia' ? u.slug : ((await isAuthorSlug(sp?.tg)) ? sp.tg : authors[0].slug);
  if (!(await canEdit(slug))) redirect('/lms');
  const a = getAuthor(slug);
  const name = a?.name || (await findPerson(slug, { hidden: true }))?.name;
  const [p, mails, fol, copies] = await Promise.all([getProfile(slug), getMail(slug), getFollowers(slug), a ? getOrderedCopies(slug) : null]);
  const nCho = mails.filter((m) => m.mode === 'cong-khai' && !m.approved && !m.hidden).length;
  const pub = `/tac-gia/${slug}`;
  const stats = [
    { n: mails.length, t: 'thư độc giả', i: 'mail' },
    { n: nCho, t: 'thư chờ duyệt công khai', i: 'chat' },
    { n: fol.length, t: 'người theo dõi', i: 'users' },
    ...(a ? [{ n: `${copies ?? '–'}/${a.book.threshold}`, t: 'bản đặt trước', i: 'chart' }] : []),
  ];
  return (
    <>
      <Top right={<a className="btn btn-ghost" href="/lms" style={{ padding: '8px 14px' }}>Về khu làm việc</a>} />
      <section className="dash-hero lms-hero"><div className="wrap">
        <div className="dh-main">
          <img className="dh-cover ed-hero-av" src={p.avatar || '/img/avatar.svg'} alt="" width="92" height="92" />
          <div style={{ minWidth: 0 }}>
            <p className="eyebrow">Khu làm việc · Hồ sơ tác giả</p>
            <h1 className="dh-title">{name}</h1>
            <p className="dh-sub">Sửa hồ sơ là trang công khai cập nhật ngay. {p.updatedAt ? `Lần sửa gần nhất: ${new Date(p.updatedAt).toLocaleString('vi-VN', { timeZone: 'Asia/Bangkok' })}.` : 'Hồ sơ đang dùng thông tin Alpha Books nhập sẵn.'}</p>
          </div>
        </div>
        {u.role !== 'tac-gia' && (
          <form className="ed-pick" method="get"><label>Tác giả<select name="tg" defaultValue={slug}>{people.map((x) => <option key={x.slug} value={x.slug}>{x.name}</option>)}</select></label><button className="btn btn-ghost">Mở</button></form>
        )}
        <ul className="ap-counters">{stats.map((s) => <li key={s.t}><b>{s.n}</b><span>{s.t}</span></li>)}</ul>
        <nav className="ed-tabs">
          <a href="#ho-so"><Icon n="pen" size={16} /> Hồ sơ & tác phẩm</a>
          <a href="#hop-thu"><Icon n="mail" size={16} /> Hộp thư độc giả{nCho ? ` (${nCho})` : ''}</a>
          <a href="#theo-doi"><Icon n="users" size={16} /> Người theo dõi</a>
          <a href={`/lms/bai-viet?tg=${slug}`}><Icon n="list" size={16} /> Bài viết</a>
          <a href={`/lms/dat-truoc?tg=${slug}`}><Icon n="chart" size={16} /> Đặt trước & tái bản</a>
          <a href={pub} target="_blank" rel="noopener noreferrer"><Icon n="bookopen" size={16} /> Trang công khai</a>
        </nav>
      </div></section>

      <div className="dash">
        <section className="block" id="ho-so"><div className="wrap">
          <h2 className="panel-h">Hồ sơ & tác phẩm</h2>
          <div className="panel ap-panel"><ProfileEditor slug={slug} p={p} publicUrl={pub} /></div>
        </div></section>
        <section className="block" id="hop-thu"><div className="wrap">
          <h2 className="panel-h">Hộp thư độc giả</h2>
          <div className="panel ap-panel"><MailMod slug={slug} mails={mails} /></div>
        </div></section>
        <section className="block" id="theo-doi"><div className="wrap">
          <h2 className="panel-h">Người theo dõi ({fol.length})</h2>
          <div className="tablebox"><table>
            <thead><tr><th>Họ tên</th><th>Liên hệ</th><th>Thời gian</th></tr></thead>
            <tbody>{fol.length === 0 ? <tr><td colSpan={3} className="muted">Chưa có người theo dõi.</td></tr> : fol.map((x) => (
              <tr key={x.id}><td>{x.name}</td><td>{x.contact}</td><td>{new Date(x.createdAt).toLocaleString('vi-VN', { timeZone: 'Asia/Bangkok' })}</td></tr>
            ))}</tbody>
          </table></div>
        </div></section>
      </div>
      <Foot />
    </>
  );
}
