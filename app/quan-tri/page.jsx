import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { Top, Foot } from '../_chrome';
import { authors } from '@/data/authors';
import { podcasts } from '@/data/podcasts';
import { getOrders, summarize } from '@/lib/orders';
import { listRecords } from '@/lib/store';
import { canViewAdmin, adminKeyMatches, ADMIN_COOKIE } from '@/lib/admin';
import { endSession } from '@/lib/session';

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
  await endSession();
  redirect('/dang-nhap');
}

export default async function Admin({ searchParams }) {
  const sp = await searchParams;
  if (!(await canViewAdmin())) {
    return (
      <>
        <Top />
        <section className="block authwrap"><div className="wrap authbox" style={{ maxWidth: 520 }}>
          <div className="auth-form">
          <p className="eyebrow">Quản trị Alpha Books</p>
          <h2>Đăng nhập quản trị</h2>
          <p className="muted">Đăng nhập bằng tài khoản tại <a href="/dang-nhap?next=/quan-tri">trang đăng nhập</a>, hoặc nhập mã quản trị.</p>
          <form action={login} style={{ display: 'grid', gap: 12 }}>
            <label style={{ fontWeight: 600, fontSize: 14 }}>Mã quản trị<input name="key" type="password" required autoComplete="current-password" /></label>
            {sp?.sai && <p className="err" style={{ margin: 0 }}>Mã không đúng.</p>}
            <button className="btn">Vào trang quản trị</button>
          </form>
          </div>
        </div></section>
        <Foot />
      </>
    );
  }

  const [ordersBy, manuscripts, notifyBy, b2b, bookOrders] = await Promise.all([
    Promise.all(authors.map((a) => getOrders(a.slug))),
    listRecords('manuscripts'),
    Promise.all(podcasts.filter((p) => p.notify).map(async (p) => [p, await listRecords(`notify/${p.notify}`)])),
    listRecords('b2b'),
    listRecords('htxb-orders'),
  ]);
  const PICK = { 'giao-tan-nha': 'Giao tận nhà', 'tram-hn': 'Trạm Hà Nội', 'tram-hcm': 'Trạm TP.HCM' };
  const B2B = { 'qua-tang': 'Quà tặng', talk: 'Talk', 'tai-tro': 'Tài trợ' };
  const bookName = Object.fromEntries(authors.map((a) => [a.slug, a.book.title]));
  const sums = authors.map((a, i) => [a, summarize(a, ordersBy[i])]);
  const totalCopies = sums.reduce((s, [, x]) => s + x.copies, 0);
  const totalNotify = notifyBy.reduce((s, [, l]) => s + l.length, 0);

  return (
    <>
      <Top right={<form action={logout}><button className="btn btn-ghost" style={{ padding: '8px 14px' }}>Đăng xuất</button></form>} />
      <section className="dash-hero"><div className="wrap">
        <div className="dh-main">
          <div style={{ minWidth: 0 }}>
            <p className="eyebrow">Quản trị Alpha Books</p>
            <h1 className="dh-title">Tổng quan BookStory Hub</h1>
            <p className="dh-sub">Cập nhật lúc {fmt(new Date().toISOString())}</p>
          </div>
        </div>
        <div className="kpis glass">
          <div className="kpi"><span>Chiến dịch đang mở</span><b>{authors.length}</b><em>trang bán riêng</em></div>
          <div className="kpi"><span>Bản đã đặt trước</span><b>{totalCopies}</b><em>trên mọi chiến dịch</em></div>
          <div className="kpi"><span>Bản thảo đã nhận</span><b>{manuscripts.length}</b><em>chờ biên tập viên đọc</em></div>
          <div className="kpi"><span>Đăng ký thông báo</span><b>{totalNotify}</b><em>sách sắp mở</em></div>
          <div className="kpi"><span>Yêu cầu doanh nghiệp</span><b>{b2b.length}</b><em>quà tặng · talk · tài trợ</em></div>
        </div>
      </div></section>
      <div className="dash">

      <section className="block"><div className="wrap">
        <h3 className="panel-h">Chiến dịch đặt trước</h3>
        <div className="tablebox"><table>
          <thead><tr><th>Tác giả</th><th>Sách</th><th>Đơn</th><th>Bản</th><th>% ngưỡng</th><th>Báo cáo</th></tr></thead>
          <tbody>{sums.map(([a, s]) => (
            <tr key={a.slug}><td>{a.name}</td><td style={{ fontWeight: 600 }}>{a.book.title}</td><td>{s.orders}</td><td>{s.copies}</td><td><div className="mini"><div style={{ width: `${Math.min(100, Math.round((s.copies / a.book.threshold) * 100))}%` }} /></div>{Math.round((s.copies / a.book.threshold) * 100)}%</td>
              <td><a href={`/${a.slug}`}>Trang bán</a> · <a href={`/${a.slug}/bao-cao`}>Báo cáo</a></td></tr>
          ))}</tbody>
        </table></div>
        <p className="note">Mỗi tác giả xem báo cáo riêng bằng link riêng; trang này cho Alpha Books xem tổng hợp.</p>
      </div></section>

      <section className="block" style={{ paddingTop: 0 }}><div className="wrap">
        <h3 className="panel-h">Đơn đặt sách từ danh mục ({bookOrders.length} đơn, {bookOrders.reduce((s, r) => s + r.quantity, 0)} cuốn)</h3>
        <div className="tablebox"><table>
          <thead><tr><th>Mã</th><th>Thời gian</th><th>Sách</th><th>SL</th><th>Tạm tính</th><th>Khách</th><th>Liên hệ</th><th>Nhận sách</th><th>Ghi chú</th></tr></thead>
          <tbody>
            {bookOrders.length === 0 && <tr><td colSpan={9} className="muted">Chưa có đơn.</td></tr>}
            {bookOrders.map((r) => (
              <tr key={r.id}><td>{r.code}</td><td style={{ whiteSpace: 'nowrap' }}>{fmt(r.createdAt)}</td><td>{(r.items || [{ book: r.book, title: r.title, quantity: r.quantity }]).map((x) => <div key={x.book}><a href={`/sach/${x.book}`}>{x.title}</a>{r.items ? ` × ${x.quantity}` : ''}</div>)}</td><td>{r.quantity}</td><td>{r.items ? (r.total ? r.total.toLocaleString('vi-VN') + ' đ' : 'Liên hệ') : (r.price ? (r.price * r.quantity).toLocaleString('vi-VN') + ' đ' : 'Liên hệ')}</td><td>{r.name}</td><td>{r.phone}<br />{r.email}</td><td>{PICK[r.pickup]}{r.address ? `: ${r.address}` : ''}</td><td>{r.note}</td></tr>
            ))}
          </tbody>
        </table></div>
      </div></section>

      <section className="block" style={{ paddingTop: 0 }}><div className="wrap">
        <h3 className="panel-h">Yêu cầu doanh nghiệp: quà tặng, talk, tài trợ ({b2b.length})</h3>
        <div className="tablebox"><table>
          <thead><tr><th>Mã</th><th>Thời gian</th><th>Sách</th><th>Nhu cầu</th><th>Doanh nghiệp</th><th>Liên hệ</th><th>SL</th><th>Thời điểm</th><th>Ghi chú</th></tr></thead>
          <tbody>
            {b2b.length === 0 && <tr><td colSpan={9} className="muted">Chưa có yêu cầu.</td></tr>}
            {b2b.map((r) => (
              <tr key={r.id}><td>DN-{r.id.toUpperCase()}</td><td style={{ whiteSpace: 'nowrap' }}>{fmt(r.createdAt)}</td><td>{bookName[r.book] || 'Chưa chọn'}</td><td>{r.types.map((t) => B2B[t]).join(', ')}{r.sponsorTier && r.types.includes('tai-tro') ? ` (${r.sponsorTier})` : ''}</td><td>{r.company}</td><td>{r.contactName}{r.role ? `, ${r.role}` : ''}<br />{r.phone} {r.email}</td><td>{r.quantity}</td><td>{r.timing}</td><td>{r.note}</td></tr>
            ))}
          </tbody>
        </table></div>
      </div></section>

      <section className="block" style={{ paddingTop: 0 }}><div className="wrap">
        <h3 className="panel-h">Bản thảo đã nhận ({manuscripts.length})</h3>
        <div className="tablebox"><table>
          <thead><tr><th>Mã</th><th>Thời gian</th><th>Người gửi</th><th>Liên hệ</th><th>Thể loại → dòng sách</th><th>Tình trạng</th><th>Tên sách</th><th>Giới thiệu</th><th>Mạng lưới</th><th>Gói</th><th>Link</th></tr></thead>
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
        <h3 className="panel-h">Đăng ký nhận thông báo sách sắp mở</h3>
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
      </div>
      <Foot />
    </>
  );
}
