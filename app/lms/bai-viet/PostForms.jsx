'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

const KINDS = { 'bai-viet': 'Bài viết', 'hau-truong': 'Hậu trường viết sách', 'trich-doan': 'Trích đoạn', 'video': 'Video chia sẻ' };

export function NewPost({ slug }) {
  const router = useRouter();
  const [st, setSt] = useState({ s: 'idle' });
  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setSt({ s: 'sending' });
    const body = { slug, ...Object.fromEntries(new FormData(form).entries()) };
    const r = await fetch('/api/posts', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return setSt({ s: 'err', m: j.error || 'Chưa đăng được.' });
    form.reset(); setSt({ s: 'ok' }); router.refresh();
  }
  return (
    <form className="ap-form" onSubmit={submit}>
      <label>Loại bài<select name="kind" defaultValue="bai-viet">{Object.entries(KINDS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
      <label>Tiêu đề<input name="title" required minLength={4} maxLength={140} /></label>
      <label>Nội dung <small>Xuống dòng để tách đoạn. Tối đa 6.000 ký tự.</small><textarea name="body" rows={8} maxLength={6000} /></label>
      <label>Link video (YouTube, Facebook…) <small>Không bắt buộc</small><input name="video" type="url" placeholder="https://…" /></label>
      <button className="btn" disabled={st.s === 'sending'}>{st.s === 'sending' ? 'Đang đăng…' : 'Đăng lên hồ sơ'}</button>
      {st.s === 'ok' && <p className="ok" style={{ margin: 0 }}>Đã đăng. Bài hiện ngay trên trang công khai.</p>}
      {st.s === 'err' && <p className="err" style={{ margin: 0 }}>{st.m}</p>}
    </form>
  );
}

export function HideBtn({ slug, id, hidden }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  async function go() {
    setBusy(true);
    await fetch('/api/posts', { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ slug, id, hidden: !hidden }) });
    setBusy(false); router.refresh();
  }
  return <button type="button" className="btn btn-ghost sm-btn" disabled={busy} onClick={go}>{hidden ? 'Hiện lại' : 'Ẩn bài'}</button>;
}
