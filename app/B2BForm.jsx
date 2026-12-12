'use client';
import { useState } from 'react';

const TYPES = [['qua-tang', 'Quà tặng doanh nghiệp'], ['talk', 'Talk riêng của tác giả tại doanh nghiệp'], ['tai-tro', 'Tài trợ / Đồng hành xuất bản']];

export default function B2BForm({ books, defaultBook = 'chung', defaultTypes = ['qua-tang'], sponsorTiers = [] }) {
  const [types, setTypes] = useState(defaultTypes);
  const [st, setSt] = useState({ s: 'idle' });
  const toggle = (t) => setTypes((x) => (x.includes(t) ? x.filter((y) => y !== t) : [...x, t]));
  async function submit(e) {
    e.preventDefault();
    setSt({ s: 'sending' });
    const body = Object.fromEntries(new FormData(e.currentTarget).entries());
    body.types = types;
    const r = await fetch('/api/b2b', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (r.ok) setSt({ s: 'done', code: j.code }); else setSt({ s: 'error', msg: j.error || 'Chưa gửi được.' });
  }
  if (st.s === 'done') return <div className="ok"><h3 style={{ marginBottom: 6 }}>Đã nhận yêu cầu</h3><p style={{ margin: 0 }}>Mã yêu cầu: <b>{st.code}</b>. Alpha Books sẽ gửi báo giá và liên hệ trong thời gian sớm nhất.</p></div>;
  return (
    <form className="order" onSubmit={submit}>
      <fieldset className="full" style={{ border: 0, padding: 0, margin: 0, display: 'grid', gap: 8 }}>
        <legend style={{ fontWeight: 600, fontSize: 14, marginBottom: 6 }}>Nhu cầu *</legend>
        {TYPES.map(([id, name]) => (
          <label key={id} className={`tier${types.includes(id) ? ' on' : ''}`} style={{ padding: '10px 14px' }}>
            <input type="checkbox" checked={types.includes(id)} onChange={() => toggle(id)} /><span>{name}</span>
          </label>
        ))}
      </fieldset>
      {books && (
        <label className="full">Sách quan tâm<select name="book" defaultValue={defaultBook}>
          <option value="chung">Chưa chọn / tư vấn giúp tôi</option>
          {books.map((b) => <option key={b.slug} value={b.slug}>{b.title} – {b.name}</option>)}
        </select></label>
      )}
      {!books && <input type="hidden" name="book" value={defaultBook} />}
      <label>Tên doanh nghiệp *<input name="company" required maxLength={160} /></label>
      <label>Người liên hệ *<input name="contactName" required maxLength={120} /></label>
      <label>Chức vụ<input name="role" maxLength={80} /></label>
      <label>Số điện thoại *<input name="phone" type="tel" required maxLength={20} /></label>
      <label>Email<input name="email" type="email" maxLength={160} /></label>
      <label>Số lượng sách dự kiến<input name="quantity" type="number" min="1" placeholder="Ví dụ: 100" /></label>
      {types.includes('tai-tro') && sponsorTiers.length > 0 && (
        <label>Mức đồng hành<select name="sponsorTier">{sponsorTiers.map((t) => <option key={t.id}>{t.name}</option>)}</select></label>
      )}
      <label>Thời điểm mong muốn<input name="timing" placeholder="Ví dụ: Tết 2027, sự kiện tháng 3…" maxLength={120} /></label>
      <label className="full">Ghi chú (logo, lời đề tặng, chủ đề talk, số người tham dự…)<textarea name="note" rows={3} maxLength={1500} /></label>
      {st.s === 'error' && <p className="err full">{st.msg}</p>}
      <button className="btn full" disabled={st.s === 'sending' || types.length === 0}>{st.s === 'sending' ? 'Đang gửi…' : 'Gửi yêu cầu báo giá'}</button>
    </form>
  );
}
