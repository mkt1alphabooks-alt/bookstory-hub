'use client';
import { useState } from 'react';

const vnd = (n) => (n || 0).toLocaleString('vi-VN') + ' đ';

export default function CampaignOrder({ slug, id, price }) {
  const [qty, setQty] = useState(1);
  const [st, setSt] = useState({ s: 'idle' });
  async function submit(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setSt({ s: 'sending' });
    const body = { slug, campaign: id, qty, name: fd.get('name'), phone: fd.get('phone'), email: fd.get('email'), address: fd.get('address'), note: fd.get('note'), consent: fd.get('consent') === 'on' };
    const r = await fetch('/api/corder', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return setSt({ s: 'err', m: j.error || 'Chưa gửi được.' });
    setSt({ s: 'ok' });
  }
  if (st.s === 'ok') return <p className="ok" style={{ margin: 0 }}>Đã nhận đơn đặt trước. Alpha Books sẽ liên hệ xác nhận và hướng dẫn thanh toán.</p>;
  return (
    <form className="ap-form co-form" onSubmit={submit}>
      <div className="co-row">
        <label>Họ tên<input name="name" required maxLength={120} /></label>
        <label>Điện thoại<input name="phone" required inputMode="tel" maxLength={20} /></label>
      </div>
      <div className="co-row">
        <label>Email<input name="email" type="email" maxLength={160} placeholder="Không bắt buộc" /></label>
        <label>Số lượng<input type="number" min={1} max={500} value={qty} onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))} /></label>
      </div>
      <label>Địa chỉ nhận sách<input name="address" maxLength={300} /></label>
      <label className="chk"><input type="checkbox" name="consent" required />Đồng ý để Alpha Books liên hệ xác nhận đơn</label>
      <p className="muted" style={{ margin: 0 }}>Tạm tính: <b style={{ color: 'var(--ink)' }}>{vnd(qty * price)}</b> (chưa gồm phí giao)</p>
      <button className="btn" disabled={st.s === 'sending'}>{st.s === 'sending' ? 'Đang gửi…' : 'Đặt trước'}</button>
      {st.s === 'err' && <p className="err" style={{ margin: 0 }}>{st.m}</p>}
    </form>
  );
}
