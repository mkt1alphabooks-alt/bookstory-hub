'use client';
import { useState } from 'react';

export default function SignupForm() {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  async function submit(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get('password') !== fd.get('password2')) { setErr('Hai lần nhập mật khẩu chưa khớp.'); return; }
    setBusy(true); setErr('');
    const body = Object.fromEntries(fd.entries());
    body.agree = fd.get('agree') === 'on';
    const r = await fetch('/api/dang-ky', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }).catch(() => null);
    const j = r ? await r.json().catch(() => ({})) : {};
    if (r?.ok && j.ok) { window.location.href = j.next || '/lms'; return; }
    setErr(j.error || 'Chưa gửi được, bạn thử lại.'); setBusy(false);
  }
  return (
    <form onSubmit={submit} className="su-form">
      <label>Họ tên hoặc bút danh<input name="name" required maxLength={80} autoComplete="name" /></label>
      <label>Email đăng nhập<input name="email" type="email" required autoComplete="email" autoCapitalize="none" spellCheck={false} /></label>
      <div className="su-two">
        <label>Mật khẩu<input name="password" type="password" required minLength={8} autoComplete="new-password" /></label>
        <label>Nhập lại mật khẩu<input name="password2" type="password" required minLength={8} autoComplete="new-password" /></label>
      </div>
      <label>Chức danh, nghề nghiệp <span className="muted">(mỗi chức danh một dòng)</span><textarea name="title" rows={2} maxLength={300} /></label>
      <label>Giới thiệu ngắn về bạn<textarea name="bio" rows={4} maxLength={2000} placeholder="Bạn là ai, viết về điều gì, đã có những cuốn sách nào…" /></label>
      <label>Sách bạn đã có hoặc đang viết <span className="muted">(không bắt buộc)</span><input name="book" maxLength={200} /></label>
      <input name="website" tabIndex={-1} autoComplete="off" className="su-hp" aria-hidden="true" />
      <label className="su-agree"><input type="checkbox" name="agree" required /> <span>Tôi đồng ý để Alpha Books xem và duyệt hồ sơ trước khi hiển thị công khai trên BookStory Hub.</span></label>
      {err && <p className="err" style={{ margin: 0 }}>{err}</p>}
      <button className="btn" disabled={busy}>{busy ? 'Đang tạo hồ sơ…' : 'Tạo hồ sơ tác giả'}</button>
      <p className="note" style={{ margin: 0 }}>Đã có tài khoản? <a href="/dang-nhap?next=/lms">Đăng nhập</a></p>
    </form>
  );
}
