import { redirect } from 'next/navigation';
import { Top, Foot } from '../_chrome';
import Icon from '../Icon';
import { currentUser, endSession } from '@/lib/session';
import { ROLES, accounts } from '@/lib/accounts';
import { MODULES, modulesFor } from '@/lib/modules';
import { authors, getAuthor } from '@/data/authors';
import { findPerson } from '@/lib/members';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Khu làm việc', robots: { index: false, follow: false } };

async function logout() {
  'use server';
  await endSession();
  redirect('/dang-nhap');
}

export default async function LMS() {
  const u = await currentUser();
  if (!u) redirect('/dang-nhap?next=/lms');
  const role = ROLES[u.role];
  const mine = u.slug ? getAuthor(u.slug) : null;
  const person = u.slug ? await findPerson(u.slug, { hidden: true }) : null;
  const mods = modulesFor(u.role).filter((m) => !(m.href?.startsWith('own:') && !mine) && !(m.id === 'mat-khau' && !u.email) && !(m.id === 'dat-truoc-tg' && person?.member));
  const href = (m) => (m.href?.startsWith('own:') ? `/${u.slug}${m.href.slice(4)}` : m.href === 'pub:' ? `/tac-gia/${u.slug}` : m.href);
  const cover = mine?.book.cover || person?.cover;

  return (
    <>
      <Top right={<form action={logout}><button className="btn btn-ghost" style={{ padding: '8px 14px' }}>Đăng xuất</button></form>} />
      <section className="dash-hero lms-hero"><div className="wrap">
        <div className="dh-main">
          {cover && <img className="dh-cover" src={cover} alt="" width="92" height="130" />}
          <div style={{ minWidth: 0 }}>
            <p className="eyebrow">Khu làm việc · {role.label}</p>
            <h1 className="dh-title">Xin chào, {u.name}</h1>
            <p className="dh-sub">{role.desc}</p>
          </div>
        </div>
      </div></section>

      {person?.member && person.status !== 'da-duyet' && (
        <div className="ap-pending"><div className="wrap"><b>Chào mừng bạn đến BookStory Hub.</b> Hồ sơ đang chờ Alpha Books duyệt, sau đó sẽ hiện trong danh sách tác giả. Trong lúc chờ, hãy <a href="/lms/ho-so">thêm ảnh, tiểu sử</a> và <a href="/lms/bai-viet">đăng bài đầu tiên</a>.</div></div>
      )}
      <section className="block"><div className="wrap">
        <h2 className="panel-h">Phần việc của bạn</h2>
        <div className="lms-grid">
          {mods.filter((m) => m.id !== 'bao-cao-all').map((m) => (
            <a key={m.id} className="lms-card" href={href(m)} {...(href(m).startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
              <i><Icon n={m.icon} /></i>
              <b>{m.title}</b>
              <span>{m.desc}</span>
            </a>
          ))}
          {mods.some((m) => m.id === 'bao-cao-all') && (
            <div className="lms-card lms-card-list">
              <i><Icon n="list" /></i>
              <b>Báo cáo từng tác giả</b>
              {authors.map((a) => <a key={a.slug} href={`/${a.slug}/bao-cao`}>{a.name}</a>)}
            </div>
          )}
          <div className="lms-card lms-card-soft">
            <i><Icon n="chat" /></i>
            <b>Báo lỗi / Đề xuất</b>
            <span>Ở bất kỳ trang nào, bấm nút đỏ góc phải dưới. Web tự chụp màn hình.</span>
          </div>
        </div>
      </div></section>

      {u.role === 'quan-tri' && (
        <section className="block tint" id="phan-quyen"><div className="wrap">
          <h2 className="panel-h">Phân quyền theo vai trò</h2>
          <div className="tablebox"><table className="perm">
            <thead><tr><th>Phần nội dung</th>{Object.entries(ROLES).map(([k, r]) => <th key={k}>{r.short}</th>)}</tr></thead>
            <tbody>
              {MODULES.map((m) => (
                <tr key={m.id}><td>{m.title}</td>{Object.keys(ROLES).map((k) => <td key={k} className={m.roles.includes(k) ? 'yes' : 'no'}>{m.roles.includes(k) ? <Icon n="check" size={18} /> : '–'}</td>)}</tr>
              ))}
            </tbody>
          </table></div>
          <h2 className="panel-h" style={{ marginTop: 36 }}>Tài khoản ({accounts.length})</h2>
          <div className="tablebox"><table>
            <thead><tr><th>Tên đăng nhập</th><th>Người dùng</th><th>Vai trò</th><th>Phạm vi</th></tr></thead>
            <tbody>{accounts.map((a) => (
              <tr key={a.u}><td><code>{a.u}</code></td><td>{a.name}</td><td>{ROLES[a.role].label}</td><td>{a.slug ? getAuthor(a.slug)?.book.title : 'Toàn bộ theo vai trò'}</td></tr>
            ))}</tbody>
          </table></div>
          <p className="note">Bản demo: tài khoản cố định trong hệ thống, mật khẩu chỉ lưu dạng mã băm. Tài khoản tác giả đăng nhập bằng email: cấp tại <a href="/lms/tac-gia">Cấp tài khoản tác giả</a>.</p>
        </div></section>
      )}
      <Foot />
    </>
  );
}
