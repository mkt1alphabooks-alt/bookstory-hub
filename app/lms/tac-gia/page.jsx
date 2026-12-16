import { redirect } from 'next/navigation';
import { Top, Foot } from '../../_chrome';
import { currentUser } from '@/lib/session';
import { people } from '@/lib/people';
import { listAuthorAccounts } from '@/lib/authorAccounts';
import { Grant, Act } from './Accounts';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Cấp tài khoản tác giả', robots: { index: false, follow: false } };

export default async function AuthorAccounts() {
  const u = await currentUser();
  if (!u) redirect('/dang-nhap?next=/lms/tac-gia');
  if (u.role !== 'quan-tri' && u.role !== 'kinh-doanh') redirect('/lms');
  const accs = await listAuthorAccounts();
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
      </div>
      <Foot />
    </>
  );
}
