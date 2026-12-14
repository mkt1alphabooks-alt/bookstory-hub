'use client';
import { useState } from 'react';

const vnd = (n) => n.toLocaleString('vi-VN') + ' đ';

export default function BookOrder({ slug, price }) {
  const [qty, setQty] = useState(1);
  const [pick, setPick] = useState('giao-tan-nha');
  const [st, setSt] = useState({ s: 'idle' });
  async function submit(e) {
    e.preventDefault();
    setSt({ s: 'sending' });
    const body = Object.fromEntries(new FormData(e.currentTarget).entries());
    body.book = slug; body.pickup = pick; body.quantity = qty;
    try {
      const r = await fetch('/api/orders', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || 'Không gửi được đơn.');
      setSt({ s: 'done', code: j.code });
    } catch (err) { setSt({ s: 'error', msg: err.message }); }
  }
  if (st.s === 'done') return (
    <div className="ok"><h3 style={{ marginBottom: 6 }}>Cảm ơn bạn đã đặt sách!</h3>
      <p style={{ margin: 0 }}>Mã đơn của bạn: <b>{st.code}</b>. Alpha Books sẽ liên hệ để xác nhận và hướng dẫn thanh toán.</p></div>
  );
  return (
    <form className="order" onSubmit={submit}>
      <label>Họ và tên *<input name="name" required maxLength={120} autoComplete="name" /></label>
      <label>Số điện thoại *<input name="phone" required type="tel" pattern="[0-9 +.]{9,15}" autoComplete="tel" /></label>
      <label>Email<input name="email" type="email" maxLength={160} autoComplete="email" /></label>
      <label>Số lượng *<input type="number" min="1" max="500" value={qty} onChange={(e) => setQty(Math.max(1, Math.min(500, parseInt(e.target.value || '1', 10))))} required /></label>
      <label className="full">Nhận sách *
        <select value={pick} onChange={(e) => setPick(e.target.value)}>
          <option value="giao-tan-nha">Giao tận nhà</option>
          <option value="tram-hn">Nhận tại Trạm BookStory Hà Nội</option>
          <option value="tram-hcm">Nhận tại Trạm BookStory TP.HCM</option>
        </select>
      </label>
      {pick === 'giao-tan-nha' && <label className="full">Địa chỉ nhận sách *<input name="address" required maxLength={300} autoComplete="street-address" /></label>}
      <label className="full">Ghi chú<textarea name="note" rows={2} maxLength={500} /></label>
      <label className="full" style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontWeight: 400 }}>
        <input type="checkbox" required style={{ width: 'auto', margin: '4px 0 0' }} />
        <span>Tôi đồng ý để Alpha Books dùng thông tin này để liên hệ về đơn đặt sách.</span>
      </label>
      {price ? <p className="full bk-total">Tạm tính: <b>{vnd(price * qty)}</b> <span className="note">(chưa gồm phí giao hàng)</span></p> : <p className="full note">Giá sách: Alpha Books sẽ báo khi xác nhận đơn.</p>}
      {st.s === 'error' && <p className="err full">{st.msg}</p>}
      <button className="btn full" disabled={st.s === 'sending'}>{st.s === 'sending' ? 'Đang gửi…' : 'Gửi đơn đặt sách'}</button>
    </form>
  );
}
