import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { Top, Foot } from '../_chrome';
import { authors } from '@/data/authors';
import { podcasts } from '@/data/podcasts';
import { getOrders, summarize } from '@/lib/orders';
import { listRecords } from '@/lib/store';
import { isAdmin, adminKeyMatches, ADMIN_COOKIE } from '@/lib/admin';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Quản trị', robots: { index: false, follow: false } };
const fmt = (iso) => new Date(iso).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hour12: false });

async function login(fd) {
  'use server';
  const key = String(fd.get('key') || '').trim();
  if (!adminKeyMatches(key)) redirect('/quan-tri?sai=1');
  (await cookies()).set(ADMIN_COOKIE, key, { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 30 });
  redirect('/quan-tri');
}
async function logout() {
  'use server';
  (await cookies()).set(ADMIN_COOKIE, '', { path: '/', maxAge: 0 });
  redirect('/quan-tri');
}

export default async function Admin({ searchParams }) {
  const sp = await searchParams;
  if (!(await isAdmin())) {
    return (
      <>
        <Top />
        <section className="block"><div className="wrap" style={{ maxWidth: 480 }}>
          <p className="eyebrow">Quản trị Alpha Books</p>
          <h2>Đăng nhập quản trị</h2>
          <form action={login} style={{ display: 'grid', gap: 12 }}>
            <label style={{ fontWeight: 600, fontSize: 14 }}>Mã quản trị<input name="key" type="password" required autoComplete="current-password" /></label>
            {sp?.sai && <p className="err" style={{ margin: 0 }}>Mã không đúng.</p>}
            <button className="btn">Vào trang quản trị</button>
          </form>
        </div></section>
        <Foot />
      </>
    );
  }

  const [ordersBy, manuscripts, notifyBy] = await Promise.all([
    Promise.all(authors.map((a) => getOrders(a.slug))),
    listRecords('manuscripts'),
    Promise.all(podcasts.filter((p) => p.notify).map(async (p) => [p, await listRecords(`notify/${p.notify}`)])),
  ]);
  const sums = authors.map((a, i) => [a, summarize(a, ordersBy[i])]);
  const totalCopies = sums.reduce((s, [, x]) => s + x.copies, 0);
  const totalNotify = notifyBy.reduce((s, [, l]) => s + l.length, 0);

  return (
    <>
      <Top right={<form action={logout}><button className="btn btn-ghost" style={{ padding: '8px 14px' }}>Đăng xuất</button></form>} />
      <section className="block tint"><div className="wrap">
        <p className="eyebrow">Quản trị Alpha Books</p>
        <h2>Tổng quan BookStory Hub</h2>
        <div className="kpis" style={{ marginTop: 16 }}>
          <div className="kpi"><b>{authors.length}</b>chiến dịch đang mở</div>
          <div className="kpi"><b>{totalCopies}</b>bản đã đặt trước</div>
          <div className="kpi"><b>{manuscripts.length}</b>bản thảo đã nhận</div>
          <div className="kpi"><b>{totalNotify}</b>đăng ký nhận thông báo</div>
        </div>
      </div></section>

      <section className="block"><div className="wrap">
        <h3 style={{ marginBottom: 12 }}>Chiến dịch đặt trước</h3>
        <div className="tablebox"><table>
          <thead><tr><th>Tác giả</th><th>Sách</th><th>Đơn</th><th>Bản</th><th>% ngưỡng</th><th>Báo cáo</th></tr></thead>
          <tbody>{sums.map(([a, s]) => (
            <tr key={a.slug}><td>{a.name}</td><td>{a.book.title}</td><td>{s.orders}</td><td>{s.copies}</td><td>{Math.round((s.copies / a.book.threshold) * 100)}%</td>
              <td><a href={`/${a.slug}`}>Trang bán</a> · <a href={`/${a.slug}/bao-cao`}>Báo cáo</a></td></tr>
          ))}</tbody>
        </table></div>
        <p className="note">Mỗi tác giả xem báo cáo riêng bằng link riêng; trang này cho Alpha Books xem tổng hợp.</p>
      </div></section>

      <section className="block" style={{ paddingTop: 0 }}><div className="wrap">
        <h3 style={{ marginBottom: 12 }}>Bản thảo đã nhận ({manuscripts.length})</h3>
        <div className="tablebox"><table>
          <thead><tr><th>Mã</th><th>Thời gian</th><th>Người gửi</th><th>Liên hệ</th><th>Thể loại → imprint</th><th>Tình trạng</th><th>Tên sách</th><th>Giới thiệu</th><th>Mạng lưới</th><th>Gói</th><th>Link</th></tr></thead>
          <tbody>
            {manuscripts.length === 0 && <tr><td colSpan={11} className="muted">Chưa có bản thảo.</td></tr>}
            {manuscripts.map((m) => (
              <tr key={m.id}><td>BT-{m.id.toUpperCase()}</td><td style={{ whiteSpace: 'nowrap' }}>{fmt(m.createdAt)}</td><td>{m.name}<br /><span className="note">{m.kind}</span></td><td>{m.phone}<br />{m.email}</td>
                <td>{m.genre} → <b>{m.imprint}</b></td><td>{m.stage}</td><td>{m.title}</td><td style={{ minWidth: 240 }}>{m.summary}</td><td>{m.network}</td><td>{m.plan}</td>
                <td>{/^https?:\/\//.test(m.link || '') ? <a href={m.link} target="_blank" rel="noopener noreferrer">Mở</a> : ''}</td></tr>
            ))}
          </tbody>
        </table></div>
      </div></section>

      <section className="block" style={{ paddingTop: 0 }}><div className="wrap">
        <h3 style={{ marginBottom: 12 }}>Đăng ký nhận thông báo sách sắp mở</h3>
        <div className="grid" style={{ alignItems: 'start' }}>
          {notifyBy.map(([p, l]) => (
            <div key={p.notify}>
              <p style={{ fontWeight: 600, margin: '0 0 8px' }}>{p.guest} ({l.length})</p>
              <div className="tablebox"><table><thead><tr><th>Họ tên</th><th>Liên hệ</th><th>Thời gian</th></tr></thead><tbody>
                {l.length === 0 && <tr><td colSpan={3} className="muted">Chưa có.</td></tr>}
                {l.map((n) => <tr key={n.id}><td>{n.name}</td><td>{n.contact}</td><td style={{ whiteSpace: 'nowrap' }}>{fmt(n.createdAt)}</td></tr>)}
              </tbody></table></div>
            </div>
          ))}
        </div>
      </div></section>
      <Foot />
    </>
  );
}
