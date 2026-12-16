'use client';
import { useState } from 'react';

export default function PwForm() {
  const [st, setSt] = useState({ s: 'idle' });
  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (fd.get('next') !== fd.get('again')) return setSt({ s: 'err', m: 'Hai lần nhập mật khẩu mới chưa khớp.' });
    setSt({ s: 'sending' });
    const r = await fetch('/api/author-accounts', { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ old: fd.get('old'), next: fd.get('next') }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return setSt({ s: 'err', m: j.error || 'Chưa đổi được.' });
    form.reset(); setSt({ s: 'ok' });
  }
  return (
    <form className="ap-form" onSubmit={submit} style={{ maxWidth: 420 }}>
      <label>Mật khẩu hiện tại<input name="old" type="password" required autoComplete="current-password" /></label>
      <label>Mật khẩu mới <small>Ít nhất 8 ký tự</small><input name="next" type="password" required minLength={8} autoComplete="new-password" /></label>
      <label>Nhập lại mật khẩu mới<input name="again" type="password" required minLength={8} autoComplete="new-password" /></label>
      <button className="btn" disabled={st.s === 'sending'}>Đổi mật khẩu</button>
      {st.s === 'ok' && <p className="ok" style={{ margin: 0 }}>Đã đổi mật khẩu.</p>}
      {st.s === 'err' && <p className="err" style={{ margin: 0 }}>{st.m}</p>}
    </form>
  );
}
