'use client';
import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

const SOC = [['facebook', 'Facebook'], ['instagram', 'Instagram'], ['tiktok', 'TikTok'], ['youtube', 'YouTube'], ['linkedin', 'LinkedIn'], ['web', 'Website'], ['email', 'Email liên hệ']];

function resize(file, w, h) {
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const s = Math.max(w / img.width, h / img.height);
      const dw = img.width * s, dh = img.height * s;
      c.getContext('2d').drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
      res(c.toDataURL('image/webp', 0.82));
      URL.revokeObjectURL(img.src);
    };
    img.onerror = () => rej(new Error('Không đọc được ảnh.'));
    img.src = URL.createObjectURL(file);
  });
}

// Ảnh bìa: giữ nguyên tỉ lệ (cạnh dài tối đa 1800px) để tác giả kéo chọn vùng hiển thị.
function shrinkCover(file) {
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, 1800 / Math.max(img.width, img.height));
      const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      let q = 0.82, d = c.toDataURL('image/webp', q);
      while (d.length > 880000 && q > 0.45) { q -= 0.08; d = c.toDataURL('image/webp', q); }
      res(d); URL.revokeObjectURL(img.src);
    };
    img.onerror = () => rej(new Error('Không đọc được ảnh.'));
    img.src = URL.createObjectURL(file);
  });
}

const clampN = (v, a, b) => Math.min(b, Math.max(a, v));

// Khung bìa kéo được: kéo ảnh để chọn vùng hiện, thanh trượt để phóng to.
function CoverEditor({ src, pos, setPos, onPick }) {
  const box = useRef(null), imgRef = useRef(null), drag = useRef(null);
  function down(e) {
    if (!src || e.target.closest('label,button,input')) return;
    e.preventDefault();
    box.current.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, p: { ...pos } };
  }
  function move(e) {
    const d = drag.current; if (!d) return;
    const b = box.current.getBoundingClientRect(), im = imgRef.current;
    if (!im?.naturalWidth) return;
    const s = Math.max(b.width / im.naturalWidth, b.height / im.naturalHeight) * d.p.z;
    const ox = im.naturalWidth * s - b.width, oy = im.naturalHeight * s - b.height;
    setPos({ ...d.p,
      x: ox > 1 ? clampN(d.p.x - ((e.clientX - d.x) / ox) * 100, 0, 100) : d.p.x,
      y: oy > 1 ? clampN(d.p.y - ((e.clientY - d.y) / oy) * 100, 0, 100) : d.p.y });
  }
  const up = () => { drag.current = null; };
  const st = { objectPosition: `${pos.x}% ${pos.y}%`, transform: `scale(${pos.z})`, transformOrigin: `${pos.x}% ${pos.y}%` };
  return (
    <div className="ed-cover-wrap">
      <div ref={box} className={'ed-cover' + (src ? ' can-drag' : '')} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        {src ? <img ref={imgRef} src={src} alt="Ảnh bìa" style={st} draggable={false} /> : null}
        {src && <span className="ed-hint">Kéo ảnh để chỉnh vị trí</span>}
        <label className="ed-up">Đổi ảnh bìa<input type="file" accept="image/*" onChange={onPick} /></label>
        {src && (
          <div className="ed-zoom">
            <label>Phóng to<input type="range" min="1" max="2.5" step="0.05" value={pos.z} onChange={(e) => setPos({ ...pos, z: +e.target.value })} /></label>
            <button type="button" onClick={() => setPos({ x: 50, y: 50, z: 1 })}>Đặt lại</button>
          </div>
        )}
      </div>
    </div>
  );
}

function Counter({ v, max }) { return <small className={v.length > max ? 'over' : ''}>{v.length}/{max}</small>; }

export function ProfileEditor({ slug, p, publicUrl }) {
  const router = useRouter();
  const [f, setF] = useState({ title: p.title, quote: p.quote, bio: p.bio, backstory: p.backstory, video: p.video, audio: p.audio, socials: { ...p.socials } });
  const [img, setImg] = useState({ avatar: p.avatar || '/img/avatar.svg', cover: p.cover || '' });
  const [data, setData] = useState({});
  const [pos, setPos] = useState({ x: 50, y: 50, z: 1, ...(p.coverPos || {}) });
  const [st, setSt] = useState({ s: 'idle' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  async function pick(k, e) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const d = k === 'avatar' ? await resize(file, 400, 400) : await shrinkCover(file);
      setData({ ...data, [`${k}Data`]: d }); setImg({ ...img, [k]: d });
      if (k === 'cover') setPos({ x: 50, y: 50, z: 1 });
    } catch (err) { setSt({ s: 'err', m: err.message }); }
  }
  async function save(e) {
    e.preventDefault();
    setSt({ s: 'sending' });
    const r = await fetch('/api/profile', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ slug, ...f, ...data, coverPos: pos }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return setSt({ s: 'err', m: j.error || 'Chưa lưu được.' });
    setSt({ s: 'ok' }); setData({}); router.refresh();
  }
  return (
    <form className="ap-form ed" onSubmit={save}>
      <div className="ed-imgs">
        <CoverEditor src={img.cover} pos={pos} setPos={setPos} onPick={(e) => pick('cover', e)} />
        <div className="ed-av">
          <img src={img.avatar} alt="Ảnh đại diện" width="120" height="120" />
          <label className="ed-up sm">Đổi ảnh đại diện<input type="file" accept="image/*" onChange={(e) => pick('avatar', e)} /></label>
        </div>
        <p className="note">Kéo ảnh bìa để chỉnh vị trí, rồi bấm Lưu.</p>
      </div>
      <label>Danh hiệu, chức danh <Counter v={f.title} max={300} /><textarea rows={3} value={f.title} onChange={set('title')} maxLength={300} placeholder="Mỗi chức danh một dòng" /><small className="muted ed-note">Có nhiều chức danh thì xuống dòng giữa các chức danh. Trang công khai hiện mỗi dòng thành một chức danh riêng.</small></label>
      <label>Câu trích dẫn đinh <Counter v={f.quote} max={180} /><textarea rows={2} value={f.quote} onChange={set('quote')} maxLength={180} /></label>
      <label>Tiểu sử và hành trình viết <Counter v={f.bio} max={4000} /><textarea rows={7} value={f.bio} onChange={set('bio')} maxLength={4000} /><small>Cách đoạn bằng một dòng trống.</small></label>
      <label>Hậu trường cuốn sách <Counter v={f.backstory} max={3000} /><textarea rows={5} value={f.backstory} onChange={set('backstory')} maxLength={3000} placeholder="Vì sao viết cuốn sách này, những điều chưa kể…" /></label>
      <div className="ap-two">
        <label>Link video (YouTube)<input type="url" value={f.video} onChange={set('video')} placeholder="https://youtu.be/…" /></label>
        <label>Link audio nghe thử (MP3)<input type="url" value={f.audio} onChange={set('audio')} placeholder="https://…" /></label>
      </div>
      <fieldset className="ed-soc">
        <legend>Kênh cá nhân</legend>
        <div className="ap-two">
          {SOC.map(([k, l]) => k === 'email'
            ? <label key={k}>{l}<input type="email" inputMode="email" autoComplete="email" value={(f.socials[k] || '').replace(/^mailto:/i, '')} onChange={(e) => setF({ ...f, socials: { ...f.socials, [k]: e.target.value } })} placeholder="ten@vidu.vn" /><small className="muted ed-note">Hiện công khai trên hồ sơ để độc giả, đối tác liên hệ.</small></label>
            : <label key={k}>{l}<input type="text" inputMode="url" value={f.socials[k] || ''} onChange={(e) => setF({ ...f, socials: { ...f.socials, [k]: e.target.value } })} placeholder="https://…" /></label>)}
        </div>
      </fieldset>
      <div className="ed-act">
        <button className="btn" disabled={st.s === 'sending'}>{st.s === 'sending' ? 'Đang lưu…' : 'Lưu và đăng lên trang'}</button>
        <a className="btn btn-ghost" href={publicUrl} target="_blank" rel="noopener noreferrer">Xem trang công khai</a>
        {st.s === 'ok' && <span className="ed-ok">Đã lưu. Trang công khai đã cập nhật.</span>}
        {st.s === 'err' && <span className="ap-err">{st.m}</span>}
      </div>
    </form>
  );
}

export function MailMod({ slug, mails }) {
  const router = useRouter();
  const [busy, setBusy] = useState('');
  const [draft, setDraft] = useState({});
  const [tab, setTab] = useState('all');
  async function act(mailId, action, extra = {}) {
    setBusy(mailId + action);
    await fetch('/api/mail', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ slug, mailId, action, ...extra }) });
    setBusy(''); router.refresh();
  }
  const list = mails.filter((m) => tab === 'all' || (tab === 'cho' ? m.mode === 'cong-khai' && !m.approved && !m.hidden : tab === 'hoi' ? m.kind === 'hoi-dap' : m.mode === 'rieng-tu'));
  const nCho = mails.filter((m) => m.mode === 'cong-khai' && !m.approved && !m.hidden).length;
  return (
    <div>
      <div className="ap-seg">
        {[['all', `Tất cả (${mails.length})`], ['cho', `Chờ duyệt công khai (${nCho})`], ['rieng', 'Thư riêng tư'], ['hoi', 'Câu hỏi giao lưu']].map(([k, l]) => <button key={k} type="button" className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>)}
      </div>
      {list.length === 0 ? <div className="ap-empty"><p>Chưa có thư nào trong mục này.</p></div> : (
        <ul className="ap-wall mm">
          {list.map((m) => (
            <li key={m.id} className={m.hidden ? 'is-hidden' : ''}>
              <div className="mm-top">
                <p className="ap-wall-meta"><b>{m.name}</b> · {m.kind === 'hoi-dap' ? 'Câu hỏi giao lưu' : 'Thư'} · <i>{m.book}</i> · {new Date(m.createdAt).toLocaleString('vi-VN', { timeZone: 'Asia/Bangkok' })}</p>
                <span className={`mm-st ${m.approved ? 'on' : ''}`}>{m.hidden ? 'Đã ẩn' : m.mode === 'rieng-tu' ? 'Riêng tư' : m.approved ? 'Đang hiện công khai' : 'Chờ duyệt'}</span>
              </div>
              <p>{m.body}</p>
              <p className="note">Liên hệ: {m.contact}</p>
              {m.reply && <div className="ap-reply"><b>Bạn đã trả lời</b><p>{m.reply}</p></div>}
              <div className="mm-act">
                <textarea rows={2} placeholder="Gõ lời trả lời…" value={draft[m.id] ?? ''} onChange={(e) => setDraft({ ...draft, [m.id]: e.target.value })} maxLength={2000} />
                <div className="mm-btns">
                  <button type="button" className="btn" disabled={!draft[m.id] || !!busy} onClick={() => act(m.id, 'reply', { reply: draft[m.id] }).then(() => setDraft({ ...draft, [m.id]: '' }))}>Gửi trả lời</button>
                  {m.mode === 'cong-khai' && !m.hidden && (m.approved
                    ? <button type="button" className="btn btn-ghost" disabled={!!busy} onClick={() => act(m.id, 'unapprove')}>Gỡ khỏi trang</button>
                    : <button type="button" className="btn btn-ghost" disabled={!!busy} onClick={() => act(m.id, 'approve')}>Duyệt đăng công khai</button>)}
                  <button type="button" className="ap-link" disabled={!!busy} onClick={() => act(m.id, m.hidden ? 'unhide' : 'hide')}>{m.hidden ? 'Bỏ ẩn' : 'Ẩn thư'}</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
