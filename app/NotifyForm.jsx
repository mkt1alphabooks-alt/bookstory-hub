'use client';
import { useState } from 'react';

export default function NotifyForm({ slug, doneText = 'Đã ghi nhận. Alpha Books sẽ báo bạn khi sách mở đặt trước.', label = 'Nhận thông báo' }) {
  const [s, setS] = useState('idle');
  const [msg, setMsg] = useState('');
  async function submit(e) {
    e.preventDefault();
    setS('sending');
    const body = Object.fromEntries(new FormData(e.currentTarget).entries());
    body.book = slug;
    const r = await fetch('/api/notify', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (r.ok) setS('done'); else { setS('error'); setMsg(j.error || 'Chưa gửi được, vui lòng thử lại.'); }
  }
  if (s === 'done') return <p className="ok" style={{ margin: 0, padding: 14 }}>{doneText}</p>;
  return (
    <form onSubmit={submit} style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'flex-end' }}>
      <label style={{ flex: '1 1 160px', fontSize: 14, fontWeight: 600 }}>Họ tên<input name="name" required maxLength={120} /></label>
      <label style={{ flex: '1 1 160px', fontSize: 14, fontWeight: 600 }}>Điện thoại hoặc email<input name="contact" required maxLength={160} /></label>
      <button className="btn" disabled={s === 'sending'} style={{ flex: '0 0 auto' }}>{s === 'sending' ? 'Đang gửi…' : label}</button>
      {s === 'error' && <p className="err" style={{ flexBasis: '100%', margin: 0 }}>{msg}</p>}
    </form>
  );
}
