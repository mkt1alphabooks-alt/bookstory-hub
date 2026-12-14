'use client';
import { useState, useRef, useEffect } from 'react';
import { testcases } from '@/data/testcases';

const ROLES = ['Khách', 'Độc giả', 'Tác giả', 'Doanh nghiệp', 'Quản trị', 'Người thử'];
const SEV = ['Nghiêm trọng', 'Cao', 'Trung bình', 'Thấp'];

function deviceInfo() {
  const ua = navigator.userAgent;
  const os = /iPhone/.test(ua) ? 'iPhone' : /iPad/.test(ua) ? 'iPad' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Máy tính Windows' : /Mac OS X/.test(ua) ? 'Máy Mac' : /Linux/.test(ua) ? 'Máy Linux' : 'Thiết bị khác';
  let br = 'Trình duyệt khác', m;
  if ((m = ua.match(/Edg\/(\d+)/))) br = 'Edge ' + m[1];
  else if ((m = ua.match(/(?:CriOS|Chrome)\/(\d+)/))) br = 'Chrome ' + m[1];
  else if ((m = ua.match(/(?:FxiOS|Firefox)\/(\d+)/))) br = 'Firefox ' + m[1];
  else if ((m = ua.match(/Version\/(\d+).*Safari/))) br = 'Safari ' + m[1];
  return `${os}, ${br}, màn hình ${window.innerWidth}×${window.innerHeight}`;
}

function fileToJpeg(file, max = 1600) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const s = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(img.src);
      resolve(c.toDataURL('image/jpeg', 0.8));
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}

async function captureViewport() {
  const { toCanvas } = await import('html-to-image');
  const w = window.innerWidth, h = window.innerHeight, y = window.scrollY;
  const canvas = await toCanvas(document.body, {
    width: w, height: h, pixelRatio: 1, backgroundColor: '#FFFDF9',
    style: { transform: `translateY(-${y}px)`, transformOrigin: 'top left', width: w + 'px' },
    filter: (n) => !(n.dataset && n.dataset.fb === '1'),
  });
  const c = document.createElement('canvas');
  const s = Math.min(1, 1600 / w);
  c.width = Math.round(w * s); c.height = Math.round(h * s);
  c.getContext('2d').drawImage(canvas, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', 0.75);
}

export default function Feedback() {
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState('Lỗi');
  const [shot, setShot] = useState(null);
  const [useShot, setUseShot] = useState(true);
  const [shooting, setShooting] = useState(false);
  const [files, setFiles] = useState([]);
  const [st, setSt] = useState({ s: 'idle' });
  const [who, setWho] = useState({ name: '', role: 'Khách' });
  const fileRef = useRef(null);

  useEffect(() => {
    try { const v = JSON.parse(localStorage.getItem('bs_fb_who') || 'null'); if (v) setWho(v); } catch {}
  }, []);

  async function start() {
    setSt({ s: 'idle' }); setFiles([]); setShot(null); setUseShot(true);
    setShooting(true);
    try { setShot(await Promise.race([captureViewport(), new Promise((_, r) => setTimeout(() => r(new Error('timeout')), 12000))])); }
    catch { setShot(null); }
    setShooting(false);
    setOpen(true);
  }

  async function addFiles(e) {
    const list = [...e.target.files].slice(0, 3 - files.length);
    const out = [];
    for (const f of list) { if (f.type.startsWith('image/')) { try { out.push(await fileToJpeg(f)); } catch {} } }
    setFiles((x) => [...x, ...out].slice(0, 3));
    e.target.value = '';
  }

  async function submit(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries());
    const name = String(data.name || '').trim(), role = String(data.role || 'Khách');
    try { localStorage.setItem('bs_fb_who', JSON.stringify({ name, role })); } catch {}
    setWho({ name, role });
    const images = [...(useShot && shot ? [shot] : []), ...files];
    setSt({ s: 'sending' });
    try {
      const r = await fetch('/api/feedback', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, kind, url: location.href, device: deviceInfo(), images }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || 'Lỗi gửi');
      setSt({ s: 'done', code: j.code });
    } catch (err) { setSt({ s: 'err', msg: err.message }); }
  }

  return (
    <div data-fb="1">
      <button type="button" className="fb-fab" onClick={start} disabled={shooting} aria-label="Báo lỗi hoặc đề xuất">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /><path d="M12 7v4M12 14h.01" /></svg>
        {shooting ? 'Đang chụp màn hình…' : 'Báo lỗi / Đề xuất'}
      </button>
      {open && (
        <div className="fb-overlay" role="dialog" aria-modal="true" aria-label="Báo lỗi hoặc đề xuất" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
          <div className="fb-panel">
            <div className="fb-head">
              <b>Báo lỗi / Đề xuất</b>
              <button type="button" className="fb-x" onClick={() => setOpen(false)} aria-label="Đóng">×</button>
            </div>
            {st.s === 'done' ? (
              <div className="fb-done">
                <p className="fb-code">{st.code}</p>
                <p>Đã ghi nhận. Ghi mã <b>{st.code}</b> vào cột "Mã lỗi / đề xuất" của ca kiểm thử nếu có.</p>
                <div className="fb-row">
                  <a className="btn" href="/kiem-thu?the=loi">Mở khu kiểm thử</a>
                  <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>Đóng</button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} className="fb-form">
                <div className="fb-seg" role="radiogroup" aria-label="Loại">
                  {['Lỗi', 'Đề xuất'].map((k) => <button type="button" key={k} className={kind === k ? 'on' : ''} onClick={() => setKind(k)} aria-pressed={kind === k}>{k}</button>)}
                </div>
                <div className="fb-2">
                  <label>Người báo *<input name="name" required maxLength={80} defaultValue={who.name} placeholder="Họ tên hoặc email" /></label>
                  <label>Vai trò khi thử<select name="role" defaultValue={who.role}>{ROLES.map((r) => <option key={r}>{r}</option>)}</select></label>
                </div>
                <label>Mô tả ngắn *<input name="title" required maxLength={160} placeholder={kind === 'Lỗi' ? 'VD: Nút gửi đơn không phản hồi trên iPhone' : 'VD: Thêm ảnh tác giả vào phần báo chí'} /></label>
                {kind === 'Lỗi' ? (
                  <>
                    <label>Các bước làm<textarea name="steps" rows={3} maxLength={2000} placeholder={'1. Mở trang…\n2. Bấm…'} /></label>
                    <div className="fb-2">
                      <label>Kết quả mong đợi<textarea name="expected" rows={2} maxLength={1500} /></label>
                      <label>Kết quả thực tế<textarea name="actual" rows={2} maxLength={1500} /></label>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="fb-2">
                      <label>Kết quả mong đợi<textarea name="expected" rows={2} maxLength={1500} placeholder="Muốn trang trông / chạy thế nào" /></label>
                      <label>Hiện tại<textarea name="current" rows={2} maxLength={1500} placeholder="Đang hiển thị thế nào" /></label>
                    </div>
                    <label>Lý do đề xuất<textarea name="reason" rows={2} maxLength={1500} /></label>
                  </>
                )}
                <div className="fb-2">
                  <label>Mức độ<select name="severity" defaultValue={kind === 'Lỗi' ? 'Trung bình' : 'Thấp'}>{SEV.map((s) => <option key={s}>{s}</option>)}</select></label>
                  <label>Mã ca kiểm thử<select name="tc" defaultValue=""><option value="">Không theo ca nào</option>{testcases.map((t) => <option key={t.id} value={t.id}>{t.id} · {t.title}</option>)}</select></label>
                </div>
                <div className="fb-shots">
                  <p className="fb-lbl">Ảnh minh hoạ</p>
                  <div className="fb-thumbs">
                    {shot && (
                      <label className={'fb-thumb' + (useShot ? ' on' : '')}>
                        <img src={shot} alt="Ảnh tự chụp màn hình đang xem" />
                        <span><input type="checkbox" checked={useShot} onChange={(e) => setUseShot(e.target.checked)} /> Ảnh tự chụp</span>
                      </label>
                    )}
                    {files.map((f, i) => (
                      <div key={i} className="fb-thumb on"><img src={f} alt={`Ảnh tải lên ${i + 1}`} /><button type="button" onClick={() => setFiles((x) => x.filter((_, j) => j !== i))}>Bỏ ảnh</button></div>
                    ))}
                    {files.length < 3 && <button type="button" className="fb-add" onClick={() => fileRef.current?.click()}>+ Tải ảnh lên</button>}
                    <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={addFiles} />
                  </div>
                  {!shot && <p className="fb-note">Không tự chụp được màn hình trên trình duyệt này. Bạn có thể tải ảnh chụp lên.</p>}
                </div>
                <p className="fb-note">Tự ghi kèm: trang đang xem, thiết bị, trình duyệt và cỡ màn hình.</p>
                {st.s === 'err' && <p className="err" style={{ margin: 0 }}>{st.msg}</p>}
                <button className="btn" disabled={st.s === 'sending'}>{st.s === 'sending' ? 'Đang gửi…' : `Gửi ${kind.toLowerCase()}`}</button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
