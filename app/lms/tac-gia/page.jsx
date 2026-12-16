import { redirect } from 'next/navigation';
import { Top, Foot } from '../../_chrome';
import { currentUser } from '@/lib/session';
import { people } from '@/lib/people';
import { listAuthorAccounts } from '@/lib/authorAccounts';
import { Grant, Act, MemberAct } from './Accounts';
import { listMembers, STATUS } from '@/lib/members';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Cấp tài khoản tác giả', robots: { index: false, follow: false } };

export default async function AuthorAccounts() {
  const u = await currentUser();
  if (!u) redirect('/dang-nhap?next=/lms/tac-gia');
  if (u.role !== 'quan-tri' && u.role !== 'kinh-doanh') redirect('/lms');
  const [accs, mems] = await Promise.all([listAuthorAccounts(), listMembers()]);
  const order = { 'cho-duyet': 0, 'da-duyet': 1, an: 2 };
  mems.sort((a, b) => order[a.status] - order[b.status] || (a.firstAt < b.firstAt ? 1 : -1));
  const opts = people.map((p) => ({ slug: p.slug, name: p.name, n: p.books.length }));
  return (
    <>
      <Top right={<a className="btn btn-ghost" href="/lms" style={{ padding: '8px 14px' }}>Về khu làm việc</a>} />
      <section className="dash-hero lms-hero"><div className="wrap">
        <p className="eyebrow">Khu làm việc · Quản trị</p>
        <h1 className="dh-title">Cấp tài khoản tác giả</h1>
        <p className="dh-sub">Gắn email cho một hồ sơ tác giả. Tác giả đăng nhập bằng email này và chỉ thấy phần việc của mình: hồ sơ, bài viết, đặt trước và tái bản, thư độc giả.</p>
      </div></section>
      <div className="dash">
        <section className="block"><div className="wrap ap-grid2 ap-top">
          <div className="panel ap-panel"><h2 className="panel-h">Cấp tài khoản mới</h2><Grant people={opts} /></div>
          <div className="panel ap-panel">
            <h2 className="panel-h">Tài khoản đã cấp ({accs.length})</h2>
            {accs.length === 0 ? <p className="muted">Chưa cấp tài khoản nào.</p> : (
              <div className="tablebox"><table>
                <thead><tr><th>Tác giả</th><th>Email</th><th>Trạng thái</th><th></th></tr></thead>
                <tbody>{accs.map((a) => (
                  <tr key={a.email}><td><a href={`/tac-gia/${a.slug}`}>{a.name}</a></td><td>{a.email}</td><td>{a.active ? 'Đang dùng' : 'Đã khoá'}</td><td><Act email={a.email} active={a.active} /></td></tr>
                ))}</tbody>
              </table></div>
            )}
            <p className="note">Hệ thống chưa tự gửi email. Sao chép thư mời và gửi riêng cho tác giả qua email hoặc Zalo.</p>
          </div>
        </div></section>
        <section className="block" id="tu-dang-ky" style={{ paddingTop: 0 }}><div className="wrap">
          <div className="panel ap-panel">
            <h2 className="panel-h">Tác giả tự đăng ký ({mems.length}{mems.some((m) => m.status === 'cho-duyet') ? `, ${mems.filter((m) => m.status === 'cho-duyet').length} chờ duyệt` : ''})</h2>
            <p className="muted" style={{ marginTop: 0 }}>Tác giả chưa in sách cùng Alpha Books tự tạo hồ sơ tại <a href="/dang-ky-tac-gia">/dang-ky-tac-gia</a>. Hồ sơ chỉ hiện công khai và trong danh sách tác giả sau khi được duyệt.</p>
            {mems.length === 0 ? <p className="muted">Chưa có ai đăng ký.</p> : (
              <div className="tablebox"><table>
                <thead><tr><th>Tác giả</th><th>Email</th><th>Chức danh / sách</th><th>Đăng ký</th><th>Trạng thái</th><th></th></tr></thead>
                <tbody>{mems.map((m) => (
                  <tr key={m.slug}><td><a href={`/tac-gia/${m.slug}`} target="_blank" rel="noopener noreferrer">{m.name}</a></td><td>{m.email}</td><td>{[String(m.title || '').split(/\n+/).join(' · '), m.book].filter(Boolean).join(' — ') || '–'}</td><td>{new Date(m.firstAt).toLocaleDateString('vi-VN', { timeZone: 'Asia/Bangkok' })}</td><td>{STATUS[m.status]}</td><td><MemberAct slug={m.slug} status={m.status} /></td></tr>
                ))}</tbody>
              </table></div>
            )}
          </div>
        </div></section>
      </div>
      <Foot />
    </>
  );
}
