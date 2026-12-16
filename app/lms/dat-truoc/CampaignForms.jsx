'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

const PERKS = { 'chu-ky': 'Sách có chữ ký tác giả', 'loi-tua': 'Lời tựa mới cho lần in này', 'ten': 'In tên người đặt trước trong sách', 'gap': 'Buổi gặp, ký tặng cùng tác giả' };
const day = (d) => new Date(Date.now() + d * 864e5).toISOString().slice(0, 10);

export function NewCampaign({ slug, books }) {
  const router = useRouter();
  const [kind, setKind] = useState(books.length ? 'tai-ban' : 'moi');
  const [threshold, setThreshold] = useState(50);
  const [st, setSt] = useState({ s: 'idle' });
  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setSt({ s: 'sending' });
    const body = { slug, kind, book: fd.get('book'), title: fd.get('title'), threshold, price: fd.get('price'), deadline: fd.get('deadline'), perks: fd.getAll('perks'), note: fd.get('note') };
    const r = await fetch('/api/campaigns', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return setSt({ s: 'err', m: j.error || 'Chưa mở được.' });
    form.reset(); setSt({ s: 'ok' }); router.refresh();
  }
  return (
    <form className="ap-form" onSubmit={submit}>
      <div className="seg">
        <button type="button" className={kind === 'tai-ban' ? 'on' : ''} disabled={!books.length} onClick={() => setKind('tai-ban')}>Tái bản sách đã in</button>
        <button type="button" className={kind === 'moi' ? 'on' : ''} onClick={() => setKind('moi')}>Sách mới</button>
      </div>
      {kind === 'tai-ban'
        ? <label>Cuốn sách tái bản<select name="book" required>{books.map((b) => <option key={b.slug} value={b.slug}>{b.title}</option>)}</select></label>
        : <label>Tên sách mới<input name="title" required minLength={3} maxLength={140} /></label>}
      <label>Mốc tối thiểu để in: <b>{threshold} cuốn</b><input type="range" min={50} max={100} step={10} value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} /><small>Đủ {threshold} cuốn đặt trước, Alpha Books in và giao. Chọn từ 50 đến 100.</small></label>
      <label>Giá mỗi cuốn (đ)<input name="price" type="number" min={20000} max={5000000} step={1000} required placeholder="Ví dụ: 199000" /></label>
      <label>Hạn đặt trước<input name="deadline" type="date" min={day(7)} max={day(120)} defaultValue={day(30)} required /></label>
      <fieldset className="perk-box"><legend>Quyền lợi người đặt trước</legend>
        {Object.entries(PERKS).map(([k, v]) => <label key={k} className="chk"><input type="checkbox" name="perks" value={k} defaultChecked={k === 'chu-ky'} />{v}</label>)}
      </fieldset>
      <label>Lời nhắn cho độc giả <small>Không bắt buộc</small><textarea name="note" rows={3} maxLength={1000} placeholder="Vì sao bạn mở đợt in này, có gì mới…" /></label>
      <button className="btn" disabled={st.s === 'sending'}>{st.s === 'sending' ? 'Đang mở…' : 'Mở đặt trước'}</button>
      {st.s === 'ok' && <p className="ok" style={{ margin: 0 }}>Đã mở. Đợt đặt trước hiện trên hồ sơ của bạn và trang Đặt trước.</p>}
      {st.s === 'err' && <p className="err" style={{ margin: 0 }}>{st.m}</p>}
    </form>
  );
}

export function CloseBtn({ slug, id, open }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  async function go() {
    setBusy(true);
    await fetch('/api/campaigns', { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ slug, id, status: open ? 'dong' : 'mo' }) });
    setBusy(false); router.refresh();
  }
  return <button type="button" className="btn btn-ghost sm-btn" disabled={busy} onClick={go}>{open ? 'Đóng đợt này' : 'Mở lại'}</button>;
}
