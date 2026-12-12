import { nb } from '@/lib/nb';
import { notFound, redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { getAuthor } from '@/data/authors';
import { getOrders, summarize } from '@/lib/orders';
import { listRecords } from '@/lib/store';
import { demoOrders, demoB2B, demoTalkSubs } from '@/lib/demo';
import { isAuthorized, keyMatches, cookieName } from '@/lib/auth';
import { Top, Foot } from '../../_chrome';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Báo cáo đặt hàng', robots: { index: false, follow: false } };

const B2B = { 'qua-tang': 'Quà tặng', talk: 'Talk', 'tai-tro': 'Tài trợ' };
const vnd = (n) => n.toLocaleString('vi-VN') + ' đ';
const fmt = (iso) => new Date(iso).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hour12: false });

async function login(formData) {
  'use server';
  const slug = String(formData.get('slug'));
  const a = getAuthor(slug);
  if (!a) notFound();
  const key = String(formData.get('key') || '').trim();
  if (!keyMatches(a, key)) redirect(`/${slug}/bao-cao?sai=1`);
  const jar = await cookies();
  jar.set(cookieName(slug), key, { httpOnly: true, secure: true, sameSite: 'lax', path: `/${slug}`, maxAge: 60 * 60 * 24 * 30 });
  redirect(`/${slug}/bao-cao`);
}

async function logout(formData) {
  'use server';
  const slug = String(formData.get('slug'));
  const jar = await cookies();
  jar.set(cookieName(slug), '', { path: `/${slug}`, maxAge: 0 });
  redirect(`/${slug}/bao-cao`);
}

export default async function Report({ params, searchParams }) {
  const { slug } = await params;
  const sp = await searchParams;
  const a = getAuthor(slug);
  if (!a) notFound();

  const demo = !!sp?.demo;
  if (!demo && !(await isAuthorized(a))) {
    return (
      <>
        <Top />
        <section className="block authwrap"><div className="wrap authbox">
          <div className="auth-cover"><img className="cover" src={a.book.cover} alt="" width="586" height="829" /></div>
          <div className="auth-form">
          <p className="eyebrow">Báo cáo riêng của tác giả</p>
          <h2>{nb(a.book.title)}</h2>
          <p className="muted">Mở bằng đường link riêng Alpha Books đã gửi qua Zalo hoặc email, hoặc nhập mã truy cập. Lỡ mất link? Nhắn Alpha Books để nhận lại.</p>
          <form action={login} style={{ display: 'grid', gap: 12 }}>
            <input type="hidden" name="slug" value={a.slug} />
            <label style={{ fontWeight: 600, fontSize: 14 }}>Mã truy cập<input name="key" type="password" required autoComplete="current-password" /></label>
            {sp?.sai && <p className="err" style={{ margin: 0 }}>Mã truy cập không đúng.</p>}
            <button className="btn">Xem báo cáo</button>
          </form>
          <div className="demo-cta">
            <span>Chưa có mã? Xem thử báo cáo với dữ liệu mẫu.</span>
            <a className="btn btn-light" href={`/${a.slug}/bao-cao?demo=1`}>Xem báo cáo demo →</a>
          </div>
          </div>
        </div></section>
        <Foot />
      </>
    );
  }

  const [orders, b2b, talkSubs] = demo
    ? [demoOrders(a), demoB2B(a), demoTalkSubs()]
    : await Promise.all([getOrders(a.slug), listRecords(`b2b/${a.slug}`), listRecords(`notify/talk-${a.slug}`)]);
  const s = summarize(a, orders);
  const t = a.book.threshold;
  const pct = Math.min(100, Math.round((s.copies / t) * 100));
  const maxDay = Math.max(1, ...s.byDay.map((d) => d[1]));
  const tierName = Object.fromEntries(a.tiers.map((x) => [x.id, x.name]));
  const pickName = Object.fromEntries(a.pickup.map((x) => [x.id, x.name]));

  return (
    <>
      {demo ? <Top /> : <Top right={
        <form action={logout} style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <input type="hidden" name="slug" value={a.slug} />
          <a className="btn btn-ghost" href={`/${a.slug}/bao-cao/csv`}>Tải CSV</a>
          <button className="btn btn-ghost">Đăng xuất</button>
        </form>} />}
      {demo && <div className="demo-bar">Đang xem <b>báo cáo demo</b> với dữ liệu mẫu. Tác giả mở báo cáo thật bằng link riêng Alpha Books gửi. <a href={`/${a.slug}/bao-cao`}>Nhập mã truy cập</a></div>}
      <section className="dash-hero"><div className="wrap">
        <div className="dh-main">
          <img className="cover dh-cover" src={a.book.cover} alt="" width="586" height="829" />
          <div style={{ minWidth: 0 }}>
            <p className="eyebrow">Báo cáo đặt hàng · {a.name}</p>
            <h1 className="dh-title">{nb(a.book.title)}</h1>
            <p className="dh-sub">Cập nhật lúc {fmt(new Date().toISOString())} · Ra mắt {a.book.launch}</p>
          </div>
          <div className="ring" style={{ '--p': pct }}><div><b>{pct}%</b><span>ngưỡng in<br />{t} bản</span></div></div>
        </div>
        <div className="kpis glass">
          <div className="kpi"><span>Bản đã đặt trước</span><b>{s.copies}</b><em>còn {Math.max(0, t - s.copies)} bản nữa để vào in</em></div>
          <div className="kpi"><span>Đơn hàng</span><b>{s.orders}</b><em>{s.orders ? `TB ${(s.copies / s.orders).toFixed(1)} bản/đơn` : 'Chưa có đơn'}</em></div>
          <div className="kpi"><span>Yêu cầu doanh nghiệp</span><b>{b2b.length}</b><em>quà tặng · talk · tài trợ</em></div>
          <div className="kpi"><span>Doanh thu dự kiến</span><b>{s.revenue != null ? vnd(s.revenue) : '—'}</b><em>{s.revenue == null ? 'Chưa có giá gói' : 'Theo giá gói'}</em></div>
        </div>
      </div></section>
      <div className="dash">

      <section className="block" style={{ paddingBottom: 0 }}><div className="wrap">
        <h3 className="panel-h">Tiến độ làm sách</h3>
        <ol className="stepper panel">
          {(a.production || []).map((p, i) => (
            <li key={p.step} className={p.status}>
              <i>{p.status === 'xong' ? '✓' : i + 1}</i>
              <div style={{ fontWeight: 600 }}>{p.step}</div>
              <span className="note">{p.status === 'xong' ? 'Hoàn thành' : p.status === 'dang-lam' ? 'Đang thực hiện' : 'Chờ cập nhật'}</span>
            </li>
          ))}
        </ol>
      </div></section>

      <section className="block"><div className="wrap grid" style={{ alignItems: 'stretch' }}>
        <div>
          <h3 className="panel-h">Theo gói</h3>
          <div className="tablebox"><table><thead><tr><th>Gói</th><th>Đơn</th><th>Bản</th></tr></thead><tbody>
            {s.byTier.map((x) => <tr key={x.id}><td>{x.name}</td><td>{x.orders}</td><td>{x.copies}</td></tr>)}
          </tbody></table></div>
        </div>
        <div>
          <h3 className="panel-h">Theo nơi nhận</h3>
          <div className="tablebox"><table><thead><tr><th>Nơi nhận</th><th>Bản</th></tr></thead><tbody>
            {s.byPickup.map((x) => <tr key={x.id}><td>{x.name}</td><td>{x.copies}</td></tr>)}
          </tbody></table></div>
        </div>
        <div>
          <h3 className="panel-h">Theo ngày (số bản)</h3>
          {s.byDay.length === 0 ? <p className="muted panel">Chưa có đơn.</p> : (
            <div className="panel" style={{ display: 'grid', gap: 8 }}>
              {s.byDay.map(([d, n]) => (
                <div className="daybar" key={d}><span>{d.split('-').reverse().join('/')}</span><div style={{ width: `${(n / maxDay) * 60}%` }} /><span>{n}</span></div>
              ))}
            </div>
          )}
        </div>
      </div></section>

      <section className="block" style={{ paddingTop: 0 }}><div className="wrap">
        <h3 className="panel-h">Danh sách đơn ({s.orders})</h3>
        <div className="tablebox"><table>
          <thead><tr><th>Mã đơn</th><th>Thời gian</th><th>Họ tên</th><th>Điện thoại</th><th>Email</th><th>Gói</th><th>SL</th><th>Nơi nhận</th><th>Địa chỉ</th><th>Ghi chú</th></tr></thead>
          <tbody>
            {orders.length === 0 && <tr><td colSpan={10} className="muted">Chưa có đơn đặt trước.</td></tr>}
            {orders.map((o) => (
              <tr key={o.id}><td>{o.code}</td><td style={{ whiteSpace: 'nowrap' }}>{fmt(o.createdAt)}</td><td>{o.name}</td><td>{o.phone}</td><td>{o.email}</td><td>{tierName[o.tier]}</td><td>{o.quantity}</td><td>{pickName[o.pickup]}</td><td>{o.address}</td><td>{o.note}</td></tr>
            ))}
          </tbody>
        </table></div>
      </div></section>
      <section className="block" style={{ paddingTop: 0 }}><div className="wrap">
        <h3 className="panel-h">Yêu cầu từ doanh nghiệp ({b2b.length})</h3>
        <div className="tablebox"><table>
          <thead><tr><th>Mã</th><th>Thời gian</th><th>Nhu cầu</th><th>Doanh nghiệp</th><th>Liên hệ</th><th>SL</th><th>Thời điểm</th><th>Ghi chú</th></tr></thead>
          <tbody>
            {b2b.length === 0 && <tr><td colSpan={8} className="muted">Chưa có yêu cầu.</td></tr>}
            {b2b.map((r) => (
              <tr key={r.id}><td>DN-{r.id.toUpperCase()}</td><td style={{ whiteSpace: 'nowrap' }}>{fmt(r.createdAt)}</td><td>{r.types.map((t) => B2B[t]).join(', ')}{r.sponsorTier && r.types.includes('tai-tro') ? ` (${r.sponsorTier})` : ''}</td><td>{r.company}</td><td>{r.contactName}{r.role ? `, ${r.role}` : ''}<br />{r.phone} {r.email}</td><td>{r.quantity}</td><td>{r.timing}</td><td>{r.note}</td></tr>
            ))}
          </tbody>
        </table></div>
      </div></section>
      <section className="block" style={{ paddingTop: 0 }}><div className="wrap">
        <h3 className="panel-h">Đăng ký nhận lịch talk ({talkSubs.length})</h3>
        <div className="tablebox"><table>
          <thead><tr><th>Họ tên</th><th>Liên hệ</th><th>Thời gian</th></tr></thead>
          <tbody>
            {talkSubs.length === 0 && <tr><td colSpan={3} className="muted">Chưa có đăng ký.</td></tr>}
            {talkSubs.map((n) => <tr key={n.id}><td>{n.name}</td><td>{n.contact}</td><td style={{ whiteSpace: 'nowrap' }}>{fmt(n.createdAt)}</td></tr>)}
          </tbody>
        </table></div>
      </div></section>
      </div>
      <Foot />
    </>
  );
}
