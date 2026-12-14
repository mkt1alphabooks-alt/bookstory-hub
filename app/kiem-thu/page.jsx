import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { Top, Foot } from '../_chrome';
import { testcases, groups } from '@/data/testcases';
import { canQA, canFixQA, qaKeyMatches, QA_COOKIE, TESTER_COOKIE, testerName, listReports, listResults, updateReport, saveResult, STATUSES, OPEN, RESULTS } from '@/lib/qa';
import { adminKeyMatches, ADMIN_COOKIE } from '@/lib/admin';
import { QA_DOCS } from '@/lib/docs';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Khu kiểm thử', robots: { index: false, follow: false } };
const fmt = (iso) => (iso ? new Date(iso).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hour12: false, day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '');
const today = () => new Date().toLocaleDateString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', day: '2-digit', month: '2-digit', year: 'numeric' });
const COOKIE = { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 60 };

async function login(fd) {
  'use server';
  const key = String(fd.get('key') || '').trim();
  const jar = await cookies();
  if (qaKeyMatches(key)) jar.set(QA_COOKIE, key, COOKIE);
  else if (adminKeyMatches(key)) jar.set(ADMIN_COOKIE, key, COOKIE);
  else redirect('/kiem-thu?sai=1');
  redirect('/kiem-thu');
}
async function setTester(fd) {
  'use server';
  if (!(await canQA())) return;
  const n = String(fd.get('tester') || '').trim().slice(0, 60);
  (await cookies()).set(TESTER_COOKIE, encodeURIComponent(n), { ...COOKIE, httpOnly: false });
  redirect('/kiem-thu?the=ca');
}
async function saveCase(fd) {
  'use server';
  if (!(await canQA())) return;
  const tester = await testerName();
  const tc = String(fd.get('tc'));
  if (!tester || !testcases.some((t) => t.id === tc)) return;
  const result = RESULTS.includes(fd.get('result')) ? fd.get('result') : 'Chưa thử';
  await saveResult(tc, tester, {
    result, date: result === 'Chưa thử' ? '' : today(),
    device: String(fd.get('device') || '').slice(0, 120), bug: String(fd.get('bug') || '').slice(0, 60), note: String(fd.get('note') || '').slice(0, 1000),
  });
  revalidatePath('/kiem-thu');
}
async function saveReport(fd) {
  'use server';
  if (!(await canFixQA())) return;
  const status = STATUSES.includes(fd.get('status')) ? fd.get('status') : 'Mới';
  await updateReport(String(fd.get('id')), { status, techReply: String(fd.get('techReply') || '').slice(0, 3000), ownerReply: String(fd.get('ownerReply') || '').slice(0, 3000) });
  revalidatePath('/kiem-thu');
}

const TABS = [['huong-dan', 'Hướng dẫn'], ['loi', 'Lỗi & đề xuất'], ['ca', 'Kết quả kiểm thử'], ['tong', 'Tổng hợp']];
const sevCls = { 'Nghiêm trọng': 'sv-crit', Cao: 'sv-high', 'Trung bình': 'sv-mid', Thấp: 'sv-low' };
const stCls = (s) => (OPEN.has(s) ? 'st-open' : s.startsWith('Đã sửa') ? 'st-fixed' : s.startsWith('Đã kiểm tra') ? 'st-ok' : 'st-off');

export default async function QA({ searchParams }) {
  const sp = await searchParams;
  if (!(await canQA())) {
    return (
      <>
        <Top />
        <section className="block authwrap"><div className="wrap authbox" style={{ maxWidth: 520 }}>
          <div className="auth-form">
            <p className="eyebrow">Khu kiểm thử BookStory Hub</p>
            <h2>Đăng nhập để kiểm thử</h2>
            <p className="muted">Đăng nhập bằng tài khoản tại <a href="/dang-nhap?next=/kiem-thu">trang đăng nhập</a>, dùng link riêng Alpha Books gửi, hoặc nhập mã kiểm thử.</p>
            <form action={login} style={{ display: 'grid', gap: 12 }}>
              <label style={{ fontWeight: 600, fontSize: 14 }}>Mã kiểm thử<input name="key" type="password" required autoComplete="current-password" /></label>
              {sp?.sai && <p className="err" style={{ margin: 0 }}>Mã không đúng.</p>}
              <button className="btn">Vào khu kiểm thử</button>
            </form>
          </div>
        </div></section>
        <Foot />
      </>
    );
  }
  const tab = TABS.some(([k]) => k === sp?.the) ? sp.the : 'huong-dan';
  const [reports, results, me, canFix] = await Promise.all([listReports(), listResults(), testerName(), canFixQA()]);
  const testers = [...new Set(results.map((r) => r.tester))];
  const latest = {};
  for (const r of results) { const cur = latest[r.tc]; if (!cur || cur.updatedAt < r.updatedAt) latest[r.tc] = r; }
  const caseStats = { total: testcases.length, 'Đạt': 0, 'Không đạt': 0, 'Bỏ qua': 0, 'Chưa thử': 0 };
  for (const t of testcases) { const r = latest[t.id]; caseStats[r?.result || 'Chưa thử']++; }
  const open = reports.filter((r) => OPEN.has(r.status));
  const fixed = reports.filter((r) => r.status.startsWith('Đã sửa'));
  const hi = open.filter((r) => r.kind === 'Lỗi' && (r.severity === 'Nghiêm trọng' || r.severity === 'Cao'));
  const filter = sp?.loc || 'tat-ca';
  const shown = reports.filter((r) => filter === 'mo' ? OPEN.has(r.status) : filter === 'cho' ? r.status.startsWith('Đã sửa') : filter === 'loi' ? r.kind === 'Lỗi' : filter === 'de-xuat' ? r.kind === 'Đề xuất' : true);

  return (
    <>
      <Top />
      <section className="dash-hero qa-hero"><div className="wrap">
        <p className="eyebrow" style={{ color: '#FF7A80' }}>Khu kiểm thử</p>
        <h1 className="dh-title">Sổ ghi kết quả kiểm thử BookStory&nbsp;Hub</h1>
        <div className="kpis glass">
          <div className="kpi"><span>Ca kiểm thử đạt</span><b>{caseStats['Đạt']}/{caseStats.total}</b><em>{caseStats['Chưa thử']} ca chưa thử</em></div>
          <div className="kpi"><span>Ca không đạt</span><b>{caseStats['Không đạt']}</b><em>cần xem lỗi kèm theo</em></div>
          <div className="kpi"><span>Lỗi & đề xuất còn mở</span><b>{open.length}</b><em>{hi.length} lỗi mức Cao trở lên</em></div>
          <div className="kpi"><span>Đã sửa, chờ kiểm tra lại</span><b>{fixed.length}</b><em>người báo thử lại</em></div>
        </div>
      </div></section>
      <nav className="qa-tabs"><div className="wrap">
        {TABS.map(([k, l]) => <a key={k} href={`/kiem-thu?the=${k}`} className={tab === k ? 'on' : ''}>{l}{k === 'loi' && open.length ? <em>{open.length}</em> : null}</a>)}
        <span className="qa-dl"><a href="/kiem-thu/xuat?loai=loi">Tải Lỗi & đề xuất (Excel)</a><a href="/kiem-thu/xuat?loai=ca">Tải Kết quả kiểm thử (Excel)</a></span>
      </div></nav>

      <section className="block" style={{ paddingTop: 32 }}><div className="wrap">
        {tab === 'huong-dan' && (
          <div className="qa-guide">
            <div className="qa-card qa-docs">
              <h2>Tài liệu trên Google Drive</h2>
              <p className="muted" style={{ marginTop: 0 }}>Bản đầy đủ để đọc hoặc ghi chép ngoài web.</p>
              <div className="qa-doclinks">
                <a className="btn btn-sm" href={QA_DOCS.guide} target="_blank" rel="noopener noreferrer">Hướng dẫn kiểm thử</a>
                <a className="btn btn-sm" href={QA_DOCS.sheet} target="_blank" rel="noopener noreferrer">Sổ ghi kết quả kiểm thử</a>
                <a className="btn btn-sm btn-ghost" href={QA_DOCS.folder} target="_blank" rel="noopener noreferrer">Mở thư mục</a>
              </div>
            </div>
            <div className="qa-card">
              <h2>Cách ghi</h2>
              <ol>
                <li><b>Chọn tên mình</b> ở thẻ <a href="/kiem-thu?the=ca">Kết quả kiểm thử</a> (chỉ làm một lần trên mỗi máy).</li>
                <li><b>Làm lần lượt từng ca:</b> bấm "Mở trang", làm theo các bước, so với kết quả mong đợi. Chọn <b>Đạt</b>, <b>Không đạt</b> hoặc <b>Bỏ qua</b>, ghi thiết bị rồi bấm Lưu. Ngày thử tự điền.</li>
                <li><b>Gặp lỗi hoặc có ý tưởng:</b> bấm nút đỏ <b>"Báo lỗi / Đề xuất"</b> ở góc phải dưới của bất kỳ trang nào. Màn hình đang xem được tự chụp, có thể tải thêm ảnh. Gửi xong nhận mã (ví dụ L-001), ghi mã đó vào ô "Mã lỗi / đề xuất" của ca.</li>
                <li><b>Theo dõi xử lý</b> ở thẻ <a href="/kiem-thu?the=loi">Lỗi & đề xuất</a>. Kỹ thuật đổi trạng thái và viết phản hồi. Khi mục ở trạng thái "Đã sửa – chờ kiểm tra lại", người báo thử lại rồi chọn "Đã kiểm tra – OK" hoặc "Chưa sửa được".</li>
                <li>Thẻ <a href="/kiem-thu?the=tong">Tổng hợp</a> tự đếm. Cần đưa lên Google Sheet thì bấm nút tải Excel ở trên.</li>
              </ol>
            </div>
            <div className="qa-card">
              <h2>Mức độ của lỗi</h2>
              <ul className="qa-sev">
                <li><span className="sv sv-crit">Nghiêm trọng</span>Mất dữ liệu, lộ thông tin cá nhân, hoặc không đặt trước được.</li>
                <li><span className="sv sv-high">Cao</span>Một chức năng chính không dùng được, hoặc thông tin sai (giá, ngày, tên người, tên sách).</li>
                <li><span className="sv sv-mid">Trung bình</span>Dùng được nhưng khó, chậm, hoặc hiển thị xấu, rơi chữ.</li>
                <li><span className="sv sv-low">Thấp</span>Lỗi chính tả, căn lề, màu sắc.</li>
              </ul>
              <h2 style={{ marginTop: 24 }}>Các nhóm ca kiểm thử</h2>
              <ul className="qa-groups">{Object.entries(groups).map(([g, n]) => <li key={g}><b>{n}</b> · {testcases.filter((t) => t.g === g).length} ca</li>)}</ul>
            </div>
          </div>
        )}

        {tab === 'loi' && (
          <>
            <div className="qa-filter">
              {[['tat-ca', 'Tất cả', reports.length], ['mo', 'Còn mở', open.length], ['cho', 'Chờ kiểm tra lại', fixed.length], ['loi', 'Lỗi', reports.filter((r) => r.kind === 'Lỗi').length], ['de-xuat', 'Đề xuất', reports.filter((r) => r.kind === 'Đề xuất').length]].map(([k, l, n]) => <a key={k} href={`/kiem-thu?the=loi&loc=${k}`} className={filter === k ? 'on' : ''}>{l} <em>{n}</em></a>)}
            </div>
            {shown.length === 0 && <div className="qa-empty">Chưa có mục nào. Bấm nút "Báo lỗi / Đề xuất" ở góc phải dưới để gửi mục đầu tiên.</div>}
            <div className="qa-list">
              {shown.map((r) => (
                <article key={r.id} className="qa-item" id={r.code}>
                  <header>
                    <span className="qa-code">{r.code}</span>
                    <span className={'qa-kind ' + (r.kind === 'Lỗi' ? 'k-bug' : 'k-idea')}>{r.kind}</span>
                    <span className={'sv ' + sevCls[r.severity]}>{r.severity}</span>
                    <span className={'qa-st ' + stCls(r.status)}>{r.status}</span>
                    <span className="qa-meta">{fmt(r.createdAt)} · {r.name} ({r.role}){r.tc ? ` · ${r.tc}` : ''}</span>
                  </header>
                  <h3>{r.title}</h3>
                  <div className="qa-body">
                    <div className="qa-detail">
                      <p className="qa-where"><a href={r.url} target="_blank" rel="noopener noreferrer">{r.url || '/'}</a> · {r.device}</p>
                      {r.steps && <><p className="qa-h">Các bước làm</p><p className="qa-txt">{r.steps}</p></>}
                      {r.expected && <><p className="qa-h">Kết quả mong đợi</p><p className="qa-txt">{r.expected}</p></>}
                      {r.actual && <><p className="qa-h">Kết quả thực tế</p><p className="qa-txt">{r.actual}</p></>}
                      {r.current && <><p className="qa-h">Hiện tại</p><p className="qa-txt">{r.current}</p></>}
                      {r.reason && <><p className="qa-h">Lý do đề xuất</p><p className="qa-txt">{r.reason}</p></>}
                      {r.images.length > 0 && <div className="qa-imgs">{r.images.map((i) => <a key={i} href={`/kiem-thu/anh/${i}`} target="_blank" rel="noopener noreferrer"><img src={`/kiem-thu/anh/${i}`} alt={`Ảnh của ${r.code}`} loading="lazy" /></a>)}</div>}
                    </div>
                    {canFix ? <form action={saveReport} className="qa-reply">
                      <input type="hidden" name="id" value={r.id} />
                      <label>Trạng thái<select name="status" defaultValue={r.status}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select></label>
                      <label>Phản hồi của kỹ thuật<textarea name="techReply" rows={3} defaultValue={r.techReply} /></label>
                      <label>Phản hồi của Alpha Books<textarea name="ownerReply" rows={2} defaultValue={r.ownerReply} /></label>
                      <button className="btn btn-sm">Lưu</button>
                      {r.updatedAt && <p className="qa-note">Cập nhật {fmt(r.updatedAt)}</p>}
                    </form> : <div className="qa-reply">
                      <p className="qa-h">Trạng thái</p><p className="qa-txt">{r.status}</p>
                      {r.techReply && <><p className="qa-h">Phản hồi của kỹ thuật</p><p className="qa-txt">{r.techReply}</p></>}
                      {r.ownerReply && <><p className="qa-h">Phản hồi của Alpha Books</p><p className="qa-txt">{r.ownerReply}</p></>}
                      <p className="qa-note">Chỉ kỹ thuật và quản trị sửa được trạng thái.</p>
                    </div>}
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        {tab === 'ca' && (
          <>
            <form action={setTester} className="qa-me">
              <label>Bạn là<input name="tester" list="qa-testers" defaultValue={me} required maxLength={60} placeholder="Gõ tên của bạn, VD: Xuyến" /></label>
              <datalist id="qa-testers">{testers.map((t) => <option key={t} value={t} />)}</datalist>
              <button className="btn btn-sm">{me ? 'Đổi người thử' : 'Bắt đầu kiểm thử'}</button>
              {me && <span className="muted">Đang ghi kết quả với tên <b>{me}</b>.</span>}
            </form>
            {Object.entries(groups).map(([g, gname]) => (
              <div key={g} className="qa-group">
                <h2>{gname}</h2>
                {testcases.filter((t) => t.g === g).map((t) => {
                  const mine = results.find((r) => r.tc === t.id && r.tester === me);
                  const others = results.filter((r) => r.tc === t.id && r.tester !== me);
                  const res = mine?.result || 'Chưa thử';
                  return (
                    <details key={t.id} className={'qa-case r-' + (res === 'Đạt' ? 'ok' : res === 'Không đạt' ? 'fail' : res === 'Bỏ qua' ? 'skip' : 'todo')}>
                      <summary>
                        <span className="qa-code">{t.id}</span>
                        <span className="qa-ct">{t.title}</span>
                        <span className="qa-role">{t.role}</span>
                        <span className="qa-res">{res}</span>
                      </summary>
                      <div className="qa-case-body">
                        <div>
                          <p className="qa-h">Các bước</p>
                          <ol>{t.steps.map((s) => <li key={s}>{s}</li>)}</ol>
                          <p className="qa-h">Kết quả mong đợi</p>
                          <p className="qa-txt">{t.expect}</p>
                          <a className="btn btn-ghost btn-sm" href={t.url} target="_blank" rel="noopener noreferrer">Mở trang ↗</a>
                          {others.length > 0 && <div className="qa-others">{others.map((o) => <span key={o.tester}><b>{o.tester}</b>: {o.result}{o.date ? ` (${o.date})` : ''}{o.bug ? ` · ${o.bug}` : ''}</span>)}</div>}
                        </div>
                        {me ? (
                          <form action={saveCase} className="qa-reply">
                            <input type="hidden" name="tc" value={t.id} />
                            <label>Kết quả<select name="result" defaultValue={res}>{RESULTS.map((x) => <option key={x}>{x}</option>)}</select></label>
                            <label>Thiết bị & trình duyệt<input name="device" defaultValue={mine?.device || ''} placeholder="VD: Máy Windows, Chrome" /></label>
                            <label>Mã lỗi / đề xuất<input name="bug" defaultValue={mine?.bug || ''} placeholder="VD: L-003" /></label>
                            <label>Ghi chú<textarea name="note" rows={2} defaultValue={mine?.note || ''} /></label>
                            <button className="btn btn-sm">Lưu kết quả</button>
                            {mine?.date && <p className="qa-note">Thử ngày {mine.date}</p>}
                          </form>
                        ) : <p className="qa-note">Nhập tên ở ô "Bạn là" phía trên để ghi kết quả.</p>}
                      </div>
                    </details>
                  );
                })}
              </div>
            ))}
          </>
        )}

        {tab === 'tong' && (
          <div className="qa-sum">
            <div className="qa-card">
              <h2>Ca kiểm thử</h2>
              <table className="qa-table"><tbody>
                <tr><td>Tổng số ca</td><td>{caseStats.total}</td></tr>
                <tr><td>Đạt</td><td>{caseStats['Đạt']}</td></tr>
                <tr><td>Không đạt</td><td>{caseStats['Không đạt']}</td></tr>
                <tr><td>Bỏ qua</td><td>{caseStats['Bỏ qua']}</td></tr>
                <tr><td>Chưa thử</td><td>{caseStats['Chưa thử']}</td></tr>
              </tbody></table>
              <p className="qa-note">Mỗi ca lấy kết quả mới nhất của bất kỳ người thử nào.</p>
            </div>
            <div className="qa-card">
              <h2>Lỗi & đề xuất</h2>
              <table className="qa-table"><tbody>
                <tr><td>Tổng số mục</td><td>{reports.length}</td></tr>
                <tr><td>Lỗi còn mở</td><td>{open.filter((r) => r.kind === 'Lỗi').length}</td></tr>
                <tr><td>… trong đó Nghiêm trọng hoặc Cao</td><td>{hi.length}</td></tr>
                <tr><td>Đề xuất còn mở</td><td>{open.filter((r) => r.kind === 'Đề xuất').length}</td></tr>
                <tr><td>Đã sửa, chờ kiểm tra lại</td><td>{fixed.length}</td></tr>
                <tr><td>Đã kiểm tra – OK</td><td>{reports.filter((r) => r.status === 'Đã kiểm tra – OK').length}</td></tr>
              </tbody></table>
            </div>
            <div className="qa-card">
              <h2>Theo người thử</h2>
              {testers.length === 0 ? <p className="muted">Chưa có ai ghi kết quả.</p> : (
                <table className="qa-table"><thead><tr><th>Người thử</th><th>Đã ghi</th><th>Đạt</th><th>Không đạt</th></tr></thead><tbody>
                  {testers.map((n) => { const rs = results.filter((r) => r.tester === n); return <tr key={n}><td>{n}</td><td>{rs.filter((r) => r.result !== 'Chưa thử').length}</td><td>{rs.filter((r) => r.result === 'Đạt').length}</td><td>{rs.filter((r) => r.result === 'Không đạt').length}</td></tr>; })}
                </tbody></table>
              )}
            </div>
          </div>
        )}
      </div></section>
      <Foot />
    </>
  );
}
