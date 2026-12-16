import { Top, Foot } from '../../_chrome';
import LmsHead from '../_Head';
import { lmsAuthor } from '@/lib/lmsCtx';
import { booksOf } from '@/lib/people';
import { getCampaigns, isOpen, CAMPAIGN_KINDS, PERKS } from '@/lib/authorContent';
import { NewCampaign, CloseBtn } from './CampaignForms';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Đặt trước & tái bản · Khu làm việc', robots: { index: false, follow: false } };
const vnd = (n) => (n || 0).toLocaleString('vi-VN') + ' đ';
const dt = (s) => new Date(s).toLocaleString('vi-VN', { timeZone: 'Asia/Bangkok' });

export default async function AuthorPreorder({ searchParams }) {
  const sp = await searchParams;
  const c = await lmsAuthor(sp, '/lms/dat-truoc');
  const books = c.person ? booksOf(c.person) : [];
  const cs = await getCampaigns(c.slug);
  return (
    <>
      <Top right={<a className="btn btn-ghost" href="/lms" style={{ padding: '8px 14px' }}>Về khu làm việc</a>} />
      <LmsHead eyebrow="Khu làm việc · Đặt trước & tái bản" title={c.name} sub="Tự mở đợt đặt trước cho sách mới hoặc tái bản sách đã hết. Đủ 50–100 cuốn là in, không cần bỏ vốn in 1.000 cuốn." {...c} path="/lms/dat-truoc" />
      <div className="dash">
        <section className="block"><div className="wrap ap-grid2 ap-top">
          <div className="panel ap-panel"><h2 className="panel-h">Mở đợt đặt trước mới</h2>{c.person?.member
            ? <p className="muted">Đặt trước in sách dành cho tác giả đang làm sách cùng Alpha Books. Nếu bạn có bản thảo, hãy <a href="/gui-ban-thao">gửi bản thảo</a> hoặc viết cho <a href="mailto:htxb@alphabooks.vn">htxb@alphabooks.vn</a> để bắt đầu.</p>
            : <NewCampaign slug={c.slug} books={books.map((b) => ({ slug: b.slug, title: b.title }))} />}</div>
          <div className="panel ap-panel">
            <h2 className="panel-h">Các đợt của bạn ({cs.length})</h2>
            {cs.length === 0 ? <p className="muted">Chưa có đợt nào.</p> : cs.map((x) => {
              const open = isOpen(x);
              const pc = Math.min(100, Math.round((x.copies / x.threshold) * 100));
              return (
                <div key={x.id} className="lc-item">
                  <div className="lc-top"><div><small className="muted">{CAMPAIGN_KINDS[x.kind]} · {open ? `Đang mở đến ${x.deadline.split('-').reverse().join('/')}` : 'Đã đóng'}</small><b>{x.bookTitle}</b></div><CloseBtn slug={c.slug} id={x.id} open={open} /></div>
                  <div className="gq-bar"><div style={{ width: `${pc}%` }} /></div>
                  <p className="muted" style={{ margin: '6px 0' }}><b style={{ color: 'var(--ink)' }}>{x.copies}/{x.threshold}</b> cuốn · {vnd(x.price)}/cuốn · {x.perks.map((p) => PERKS[p]).join(', ') || 'Không thêm quyền lợi'}</p>
                  {x.orders.length > 0 && (
                    <details><summary>{x.orders.length} đơn đặt</summary>
                      <div className="tablebox"><table><thead><tr><th>Người đặt</th><th>Liên hệ</th><th>SL</th><th>Thời gian</th></tr></thead>
                        <tbody>{x.orders.map((o) => <tr key={o.id}><td>{o.name}</td><td>{o.phone}{o.email ? ` · ${o.email}` : ''}</td><td>{o.qty}</td><td>{dt(o.createdAt)}</td></tr>)}</tbody></table></div>
                    </details>
                  )}
                </div>
              );
            })}
          </div>
        </div></section>
      </div>
      <Foot />
    </>
  );
}
