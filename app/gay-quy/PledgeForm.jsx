'use client';
import { useState } from 'react';

const vnd = (n) => n.toLocaleString('vi-VN') + ' đ';

export default function PledgeForm({ project, rewards }) {
  const [reward, setReward] = useState(rewards.find((r) => r.hot)?.id || rewards[0].id);
  const [s, setS] = useState('idle');
  const [msg, setMsg] = useState('');
  const cur = rewards.find((r) => r.id === reward);
  async function submit(e) {
    e.preventDefault();
    setS('sending');
    const f = new FormData(e.currentTarget);
    const body = { project, reward, amount: f.get('amount'), name: f.get('name'), contact: f.get('contact'), note: f.get('note'), publicName: f.get('publicName') === 'on' };
    const r = await fetch('/api/pledge', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (r.ok) setS('done'); else { setS('error'); setMsg(j.error || 'Chưa gửi được, vui lòng thử lại.'); }
  }
  if (s === 'done') return <p className="ok" style={{ margin: 0, padding: 14 }}>Cảm ơn bạn đã ủng hộ. Alpha Books sẽ liên hệ xác nhận và hướng dẫn thanh toán.</p>;
  return (
    <form className="gq-form" onSubmit={submit}>
      <div className="gq-rw">
        {rewards.map((r) => (
          <label key={r.id} className="gq-rwc">
            <span className="gq-p">{r.free ? `Từ ${vnd(r.price)}` : vnd(r.price)}</span>
            <input type="radio" name="reward" value={r.id} checked={reward === r.id} onChange={() => setReward(r.id)} />
            <b>{r.name}</b>
            <ul>{r.perks.map((p) => <li key={p}>{p}</li>)}</ul>
          </label>
        ))}
      </div>
      {cur?.free && <label>Số tiền ủng hộ (đ)<input name="amount" type="number" min={cur.price} step={10000} defaultValue={100000} required /></label>}
      <label>Họ tên<input name="name" required maxLength={120} /></label>
      <label>Điện thoại hoặc email<input name="contact" required maxLength={160} /></label>
      <label>Lời nhắn cho tác giả (không bắt buộc)<textarea name="note" rows={3} maxLength={500} /></label>
      <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 400 }}><input type="checkbox" name="publicName" defaultChecked style={{ width: 'auto', margin: 0 }} />Hiện tên tôi trong danh sách người ủng hộ</label>
      <button className="btn" disabled={s === 'sending'} style={{ width: '100%', marginTop: 14 }}>{s === 'sending' ? 'Đang gửi…' : `Ủng hộ ${cur?.free ? '' : vnd(cur.price)}`.trim()}</button>
      {s === 'error' && <p className="err" style={{ margin: '10px 0 0' }}>{msg}</p>}
      <p className="gq-note" style={{ marginTop: 10 }}>Bản demo chưa thu tiền trực tuyến. Mức ủng hộ là số minh hoạ.</p>
    </form>
  );
}
