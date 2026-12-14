'use client';
import { useState } from 'react';

async function send(url, body) {
  const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || 'Có lỗi, vui lòng thử lại.');
  return j;
}

export function FollowForm({ slug, name }) {
  const [st, setSt] = useState({ s: 'idle' });
  async function submit(e) {
    e.preventDefault();
    setSt({ s: 'sending' });
    try { await send('/api/follow', { slug, ...Object.fromEntries(new FormData(e.currentTarget)) }); setSt({ s: 'ok' }); }
    catch (err) { setSt({ s: 'err', m: err.message }); }
  }
  if (st.s === 'ok') return <p className="ap-ok">Đã theo dõi. Bạn sẽ nhận tin khi {name} có sách mới hoặc sự kiện mới.</p>;
  return (
    <form className="ap-form ap-form-row" onSubmit={submit}>
      <label>Họ tên<input name="name" required maxLength={120} autoComplete="name" /></label>
      <label>Điện thoại, Zalo hoặc email<input name="contact" required minLength={6} maxLength={160} /></label>
      <button className="btn" disabled={st.s === 'sending'}>{st.s === 'sending' ? 'Đang gửi…' : 'Theo dõi tác giả'}</button>
      {st.s === 'err' && <p className="ap-err">{st.m}</p>}
    </form>
  );
}

export function MailForm({ slug, books, name }) {
  const [st, setSt] = useState({ s: 'idle' });
  const [kind, setKind] = useState('thu');
  async function submit(e) {
    e.preventDefault();
    setSt({ s: 'sending' });
    try { await send('/api/mail', { slug, kind, ...Object.fromEntries(new FormData(e.currentTarget)) }); setSt({ s: 'ok' }); e.currentTarget?.reset?.(); }
    catch (err) { setSt({ s: 'err', m: err.message }); }
  }
  if (st.s === 'ok') return (
    <div className="ap-ok">
      <p style={{ margin: 0 }}>Thư của bạn đã đến hộp thư của {name}. Nếu bạn chọn đề xuất công khai, thư sẽ hiện trên trang sau khi tác giả duyệt.</p>
      <button type="button" className="ap-link" onClick={() => setSt({ s: 'idle' })}>Gửi thêm thư khác</button>
    </div>
  );
  return (
    <form className="ap-form" id="mail-form" onSubmit={submit}>
      <div className="ap-seg" role="tablist">
        <button type="button" className={kind === 'thu' ? 'on' : ''} onClick={() => setKind('thu')}>Gửi thư cho tác giả</button>
        <button type="button" className={kind === 'hoi-dap' ? 'on' : ''} onClick={() => setKind('hoi-dap')}>Đặt câu hỏi cho buổi giao lưu</button>
      </div>
      <div className="ap-two">
        <label>Họ tên<input name="name" required maxLength={120} autoComplete="name" /></label>
        <label>Điện thoại hoặc email (ẩn)<input name="contact" required minLength={6} maxLength={160} /></label>
      </div>
      <label>Cuốn sách
        <select name="book" id="mail-book" defaultValue={books[0]}>
          {books.map((b) => <option key={b}>{b}</option>)}
          <option>Chung, không về cuốn nào</option>
        </select>
      </label>
      <label>{kind === 'thu' ? 'Nội dung thư, cảm nhận hoặc đề xuất cho lần tái bản' : 'Câu hỏi của bạn'}
        <textarea name="body" required minLength={5} maxLength={2000} rows={5} />
      </label>
      <fieldset className="ap-radio">
        <legend>Chế độ gửi</legend>
        <label><input type="radio" name="mode" value="rieng-tu" defaultChecked /> Riêng tư, chỉ tác giả đọc</label>
        <label><input type="radio" name="mode" value="cong-khai" /> Đề xuất công khai, hiện trên trang sau khi tác giả duyệt</label>
      </fieldset>
      <button className="btn" disabled={st.s === 'sending'}>{st.s === 'sending' ? 'Đang gửi…' : kind === 'thu' ? 'Gửi thư' : 'Gửi câu hỏi'}</button>
      {st.s === 'err' && <p className="ap-err">{st.m}</p>}
    </form>
  );
}

export function FormatTabs({ price, href, onFeedback }) {
  const [t, setT] = useState('giay');
  return (
    <div className="ap-fmt">
      <div className="ap-seg sm">
        {[['giay', 'Sách giấy'], ['ebook', 'Ebook'], ['audio', 'Sách nói']].map(([k, l]) => <button key={k} type="button" className={t === k ? 'on' : ''} onClick={() => setT(k)}>{l}</button>)}
      </div>
      {t === 'giay' ? (
        <div className="ap-fmt-b"><b>{price}</b><a className="btn" href={href}>Đặt sách</a></div>
      ) : (
        <div className="ap-fmt-b"><span className="muted">Chưa có định dạng {t === 'ebook' ? 'ebook' : 'sách nói'}. Theo dõi tác giả để nhận tin khi phát hành.</span></div>
      )}
    </div>
  );
}

export function FeedbackBtn({ book }) {
  return (
    <button type="button" className="ap-link" onClick={() => {
      const s = document.getElementById('mail-book');
      if (s) { const o = [...s.options].find((x) => x.value === book); if (o) s.value = book; }
      document.getElementById('hop-thu')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }}>Góp ý cho cuốn sách này</button>
  );
}
