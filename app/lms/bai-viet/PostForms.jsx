'use client';
import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { upload } from '@vercel/blob/client';
import Icon from '../../Icon';

const KINDS = { 'bai-viet': 'Bài viết', 'hau-truong': 'Hậu trường viết sách', 'trich-doan': 'Trích đoạn', 'video': 'Video chia sẻ' };
const MAX_IMAGES = 10;

// Thu nhỏ ảnh về cạnh dài 1600px, nén webp (hoặc jpeg nếu trình duyệt không hỗ trợ). GIF giữ nguyên.
async function shrink(file) {
  if (file.type === 'image/gif') return { blob: file, ext: 'gif' };
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const w = Math.round(bmp.width * k), h = Math.round(bmp.height * k);
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  c.getContext('2d').drawImage(bmp, 0, 0, w, h);
  let blob = await new Promise((r) => c.toBlob(r, 'image/webp', 0.85));
  let ext = 'webp';
  if (!blob || blob.type !== 'image/webp') { blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.86)); ext = 'jpg'; }
  return { blob, ext, w, h };
}

async function send({ slug, blob, ext, local, onPct }) {
  const name = `postmedia/${slug}/${Date.now()}.${ext}`;
  if (local) {
    const fd = new FormData(); fd.append('slug', slug); fd.append('file', blob, name.split('/').pop());
    const r = await fetch('/api/posts/upload', { method: 'POST', body: fd });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || 'Chưa tải lên được.');
    onPct(100);
    return j.pathname;
  }
  const res = await upload(name, blob, {
    access: 'private', handleUploadUrl: '/api/posts/upload', clientPayload: JSON.stringify({ slug }),
    contentType: blob.type, multipart: blob.size > 20 * 1024 * 1024,
    onUploadProgress: ({ percentage }) => onPct(Math.round(percentage)),
  });
  return res.pathname;
}

export function NewPost({ slug, local = false, maxVideoMb = 200 }) {
  const MAX_VIDEO_MB = maxVideoMb;
  const router = useRouter();
  const [st, setSt] = useState({ s: 'idle' });
  const [items, setItems] = useState([]); // {key,type,file,preview,pct}
  const [more, setMore] = useState(false);
  const imgIn = useRef(null), vidIn = useRef(null);

  function addFiles(files, type) {
    const list = [...files];
    setSt({ s: 'idle' });
    setItems((cur) => {
      let next = [...cur];
      for (const f of list) {
        if (type === 'image') {
          if (!f.type.startsWith('image/')) continue;
          if (next.filter((x) => x.type === 'image').length >= MAX_IMAGES) { setSt({ s: 'err', m: `Tối đa ${MAX_IMAGES} ảnh mỗi bài.` }); break; }
        } else {
          if (!/^video\/(mp4|webm|quicktime)$/.test(f.type)) { setSt({ s: 'err', m: 'Video cần định dạng MP4, WebM hoặc MOV.' }); continue; }
          if (f.size > MAX_VIDEO_MB * 1024 * 1024) { setSt({ s: 'err', m: `Video tối đa ${MAX_VIDEO_MB} MB.` }); continue; }
          next = next.filter((x) => x.type !== 'video');
        }
        next.push({ key: `${Date.now()}-${Math.random()}`, type, file: f, preview: URL.createObjectURL(f), pct: 0 });
      }
      return next;
    });
  }
  const remove = (key) => setItems((cur) => cur.filter((x) => x.key !== key));
  // Đổi thứ tự: kéo thả trên máy tính, nút mũi tên trên điện thoại.
  const move = (from, to) => setItems((cur) => {
    if (to < 0 || to >= cur.length || from === to) return cur;
    const next = [...cur]; const [x] = next.splice(from, 1); next.splice(to, 0, x); return next;
  });
  const [drag, setDrag] = useState(null);
  const setPct = (key, pct) => setItems((cur) => cur.map((x) => (x.key === key ? { ...x, pct } : x)));

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    if (!String(data.body || '').trim() && !items.length && !String(data.video || '').trim()) return setSt({ s: 'err', m: 'Viết vài dòng, hoặc thêm ảnh hay video.' });
    setSt({ s: 'sending', m: items.length ? 'Đang tải ảnh, video lên…' : 'Đang đăng…' });
    try {
      const media = [];
      for (const it of items) {
        if (it.type === 'image') {
          const { blob, ext, w, h } = await shrink(it.file);
          media.push({ type: 'image', path: await send({ slug, blob, ext, local, onPct: (p) => setPct(it.key, p) }), w, h });
        } else {
          const ext = { 'video/mp4': 'mp4', 'video/webm': 'webm', 'video/quicktime': 'mov' }[it.file.type];
          media.push({ type: 'video', path: await send({ slug, blob: it.file, ext, local, onPct: (p) => setPct(it.key, p) }) });
        }
      }
      setSt({ s: 'sending', m: 'Đang đăng…' });
      const r = await fetch('/api/posts', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ slug, ...data, media }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || 'Chưa đăng được.');
    } catch (err) { return setSt({ s: 'err', m: err.message || 'Chưa đăng được, vui lòng thử lại.' }); }
    items.forEach((x) => URL.revokeObjectURL(x.preview));
    form.reset(); setItems([]); setMore(false); setSt({ s: 'ok' }); router.refresh();
  }

  const busy = st.s === 'sending';
  return (
    <form className="ap-form cp-form" onSubmit={submit}>
      <label className="cp-text"><span className="sr">Nội dung</span><textarea name="body" rows={5} maxLength={6000} placeholder="Bạn muốn chia sẻ điều gì với độc giả hôm nay?" /></label>
      {items.length > 0 && (
        <div className="cp-media">{items.map((it, i) => (
          <figure key={it.key} className={`cp-thumb${drag === i ? ' dragging' : ''}`} draggable={!busy && items.length > 1}
            onDragStart={(e) => { setDrag(i); e.dataTransfer.effectAllowed = 'move'; }}
            onDragOver={(e) => { if (drag !== null) e.preventDefault(); }}
            onDrop={(e) => { e.preventDefault(); if (drag !== null) move(drag, i); setDrag(null); }}
            onDragEnd={() => setDrag(null)}>
            {it.type === 'image' ? <img src={it.preview} alt={`Ảnh thứ ${i + 1}`} draggable={false} /> : <video src={it.preview} muted playsInline preload="metadata" />}
            <span className="cp-num">{i + 1}</span>
            {it.type === 'video' && <span className="cp-tag">Video</span>}
            {busy && <span className="cp-pct"><i style={{ width: `${it.pct}%` }} /></span>}
            {!busy && <button type="button" className="cp-x" aria-label="Bỏ file này" onClick={() => remove(it.key)}>×</button>}
            {!busy && items.length > 1 && <span className="cp-mv">
              <button type="button" aria-label={`Đưa file ${i + 1} lên trước`} disabled={i === 0} onClick={() => move(i, i - 1)}>‹</button>
              <button type="button" aria-label={`Đưa file ${i + 1} ra sau`} disabled={i === items.length - 1} onClick={() => move(i, i + 1)}>›</button>
            </span>}
          </figure>
        ))}</div>
      )}
      <div className="cp-tools">
        <button type="button" className="btn btn-ghost sm-btn" disabled={busy} onClick={() => imgIn.current?.click()}><Icon n="image" size={16} /> Ảnh</button>
        <button type="button" className="btn btn-ghost sm-btn" disabled={busy} onClick={() => vidIn.current?.click()}><Icon n="video" size={16} /> Video</button>
        <button type="button" className="btn btn-ghost sm-btn" onClick={() => setMore((v) => !v)} aria-expanded={more}>{more ? 'Ẩn tuỳ chọn' : 'Tiêu đề, loại bài…'}</button>
        <input ref={imgIn} type="file" accept="image/*" multiple hidden onChange={(e) => { addFiles(e.target.files, 'image'); e.target.value = ''; }} />
        <input ref={vidIn} type="file" accept="video/mp4,video/webm,video/quicktime" hidden onChange={(e) => { addFiles(e.target.files, 'video'); e.target.value = ''; }} />
      </div>
      <p className="muted cp-hint">Tối đa {MAX_IMAGES} ảnh và 1 video (MP4, WebM, MOV, tối đa {MAX_VIDEO_MB} MB) mỗi bài. Kéo thả ảnh hoặc bấm ‹ › để đổi thứ tự; ảnh số 1 hiện to nhất. Ảnh được tự thu nhỏ trước khi tải lên.</p>
      <div hidden={!more} className="cp-more">
        <label>Loại bài<select name="kind" defaultValue="bai-viet">{Object.entries(KINDS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
        <label>Tiêu đề <small>Không bắt buộc</small><input name="title" maxLength={140} /></label>
        <label>Link video YouTube, Facebook… <small>Không bắt buộc</small><input name="video" type="url" placeholder="https://…" /></label>
      </div>
      <button className="btn" disabled={busy}>{busy ? st.m : 'Đăng lên hồ sơ'}</button>
      {st.s === 'ok' && <p className="ok" style={{ margin: 0 }}>Đã đăng. Bài hiện ngay đầu bảng tin trên trang công khai.</p>}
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
