import { redirect } from 'next/navigation';
import { Top, Foot } from '../../_chrome';
import { currentUser } from '@/lib/session';
import PwForm from './PwForm';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Đổi mật khẩu', robots: { index: false, follow: false } };

export default async function Pw() {
  const u = await currentUser();
  if (!u) redirect('/dang-nhap?next=/lms/mat-khau');
  if (!u.email) redirect('/lms');
  return (
    <>
      <Top right={<a className="btn btn-ghost" href="/lms" style={{ padding: '8px 14px' }}>Về khu làm việc</a>} />
      <section className="dash-hero lms-hero"><div className="wrap"><p className="eyebrow">Khu làm việc · Tài khoản</p><h1 className="dh-title">Đổi mật khẩu</h1><p className="dh-sub">Tài khoản: {u.email}</p></div></section>
      <div className="dash"><section className="block"><div className="wrap"><div className="panel ap-panel"><PwForm /></div></div></section></div>
      <Foot />
    </>
  );
}
