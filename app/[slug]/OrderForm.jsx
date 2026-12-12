'use client';
import { useState } from 'react';

const vnd = (n) => n.toLocaleString('vi-VN') + ' đ';

export default function OrderForm({ slug, tiers, pickup }) {
  const [tier, setTier] = useState(tiers[1]?.id || tiers[0].id);
  const [pick, setPick] = useState(pickup[0].id);
  const [state, setState] = useState({ status: 'idle' });

  async function submit(e) {
    e.preventDefault();
    setState({ status: 'sending' });
    const f = new FormData(e.currentTarget);
    const body = Object.fromEntries(f.entries());
    body.author = slug; body.tier = tier; body.pickup = pick;
    try {
      const r = await fetch('/api/orders', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || 'Không gửi được đơn.');
      setState({ status: 'done', code: j.code });
    } catch (err) {
      setState({ status: 'error', msg: err.message });
    }
  }

  if (state.status === 'done') {
    return (
      <div className="ok">
        <h3 style={{ marginBottom: 6 }}>Cảm ơn bạn đã đặt trước!</h3>
        <p style={{ margin: 0 }}>Mã đơn của bạn: <b>{state.code}</b>. Alpha Books sẽ liên hệ để xác nhận và hướng dẫn thanh toán.</p>
      </div>
    );
  }

  return (
    <form className="order" onSubmit={submit}>
      <div className="full tiers" role="radiogroup" aria-label="Gói đặt trước">
        {tiers.map((t) => (
          <label key={t.id} className={`tier${tier === t.id ? ' on' : ''}`}>
            <input type="radio" name="tierChoice" checked={tier === t.id} onChange={() => setTier(t.id)} />
            <span><b>{t.name}</b> · <span style={{ color: 'var(--red)', fontWeight: 600 }}>{t.price ? vnd(t.price) : 'Giá công bố sau'}</span><br /><span className="muted">{t.desc}</span></span>
          </label>
        ))}
      </div>
      <label>Họ và tên *<input name="name" required maxLength={120} autoComplete="name" /></label>
      <label>Số điện thoại *<input name="phone" required type="tel" pattern="[0-9 +.]{9,15}" autoComplete="tel" /></label>
      <label>Email<input name="email" type="email" maxLength={160} autoComplete="email" /></label>
      <label>Số lượng *<input name="quantity" type="number" min="1" max="500" defaultValue="1" required /></label>
      <label className="full">Nhận sách *
        <select value={pick} onChange={(e) => setPick(e.target.value)}>
          {pickup.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
      </label>
      {pick === 'giao-tan-nha' && (
        <label className="full">Địa chỉ nhận sách *<input name="address" required maxLength={300} autoComplete="street-address" /></label>
      )}
      <label className="full">Ghi chú (ví dụ: tên muốn in ở trang cuối)<textarea name="note" rows={3} maxLength={500} /></label>
      <label className="full" style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontWeight: 400 }}>
        <input type="checkbox" required style={{ width: 'auto', margin: '4px 0 0' }} />
        <span>Tôi đồng ý để Alpha Books dùng thông tin này để liên hệ về đơn đặt trước.</span>
      </label>
      {state.status === 'error' && <p className="err full">{state.msg}</p>}
      <button className="btn full" disabled={state.status === 'sending'}>{state.status === 'sending' ? 'Đang gửi…' : 'Gửi đơn đặt trước'}</button>
    </form>
  );
}
