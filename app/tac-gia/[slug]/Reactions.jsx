'use client';
import { useEffect, useRef, useState } from 'react';
import Icon from '../../Icon';

const ALL = ['👍', '❤️', '👏', '😂', '😮', '😢', '🙏', '🔥', '🎉', '💯', '✅', '📚', '💡', '🌱', '🤝', '👀'];
const QUICK = ['👍', '❤️', '👏', '🔥', '🙏'];

function rid() {
  let r = localStorage.getItem('bs_rid');
  if (!r) { r = Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => (b % 36).toString(36)).join('') + Date.now().toString(36); localStorage.setItem('bs_rid', r); }
  return r;
}
const loadMine = () => { try { return JSON.parse(localStorage.getItem('bs_react') || '{}'); } catch { return {}; } };

// Thả cảm xúc kiểu Lark: chip emoji + số người, bấm lại để bỏ; nút mặt cười mở bảng chọn.
export default function Reactions({ slug, postId, initial = {} }) {
  const [counts, setCounts] = useState(initial);
  const [mine, setMine] = useState({});
  const [open, setOpen] = useState(false);
  const box = useRef(null);

  useEffect(() => { const m = loadMine(); setMine(m[postId] || {}); }, [postId]);
  useEffect(() => {
    if (!open) return;
    const close = (e) => { if (!box.current?.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', close); document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', esc); };
  }, [open]);

  async function toggle(emoji) {
    const on = !mine[emoji];
    const nextMine = { ...mine }; if (on) nextMine[emoji] = 1; else delete nextMine[emoji];
    setMine(nextMine);
    setCounts((c) => ({ ...c, [emoji]: Math.max(0, (c[emoji] || 0) + (on ? 1 : -1)) }));
    setOpen(false);
    const all = loadMine(); all[postId] = nextMine; localStorage.setItem('bs_react', JSON.stringify(all));
    const r = await fetch('/api/reactions', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ slug, postId, emoji, on, rid: rid() }) }).catch(() => null);
    if (!r || !r.ok) { // hoàn lại nếu lỗi
      setMine(mine); setCounts((c) => ({ ...c, [emoji]: Math.max(0, (c[emoji] || 0) + (on ? -1 : 1)) }));
      all[postId] = mine; localStorage.setItem('bs_react', JSON.stringify(all));
    }
  }

  const shown = ALL.filter((e) => counts[e] > 0);
  return (
    <div className="rx" ref={box}>
      {shown.map((e) => (
        <button key={e} type="button" className={'rx-chip' + (mine[e] ? ' on' : '')} onClick={() => toggle(e)} aria-pressed={!!mine[e]} title={mine[e] ? 'Bấm để bỏ cảm xúc' : 'Thả cảm xúc này'}>
          <span className="rx-e">{e}</span><span className="rx-n">{counts[e]}</span>
        </button>
      ))}
      <span className="rx-quick">{QUICK.filter((e) => !counts[e]).slice(0, shown.length ? 0 : 3).map((e) => (
        <button key={e} type="button" className="rx-chip ghost" onClick={() => toggle(e)} title="Thả cảm xúc này"><span className="rx-e">{e}</span></button>
      ))}</span>
      <button type="button" className="rx-add" aria-label="Thêm cảm xúc" aria-expanded={open} onClick={() => setOpen((v) => !v)}><Icon n="smile" size={18} /><span aria-hidden="true">+</span></button>
      {open && (
        <div className="rx-pop" role="menu">{ALL.map((e) => (
          <button key={e} type="button" role="menuitem" className={mine[e] ? 'on' : ''} onClick={() => toggle(e)}>{e}</button>
        ))}</div>
      )}
    </div>
  );
}
