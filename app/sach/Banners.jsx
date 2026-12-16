'use client';
import { useEffect, useRef, useState } from 'react';

// Banner chạy vòng ở Tủ sách: tự chuyển sau 3 giây, trang cuối trượt tiếp sang trang đầu (không tua ngược),
// dừng khi rê chuột hoặc chạm, có nút và chấm chuyển trang, vuốt trên điện thoại.
export default function Banners({ slides }) {
  const n = slides.length;
  const [pos, setPos] = useState(0); // 0..n, vị trí n là bản sao của trang đầu đặt sau trang cuối
  const [anim, setAnim] = useState(true);
  const [hold, setHold] = useState(false);
  const x0 = useRef(null);
  const track = useRef(null);
  const [h, setH] = useState(null);
  const i = pos % n;
  // Khung cao theo banner đang hiện, để banner thấp không để lại khoảng trống.
  useEffect(() => {
    const el = track.current?.children[pos];
    if (!el) return undefined;
    // Trên điện thoại giữ mọi banner cao bằng nhau để trang không nhảy khi chuyển.
    const fit = () => setH(window.innerWidth > 760 ? el.offsetHeight : null);
    fit();
    const ro = new ResizeObserver(fit); ro.observe(el);
    return () => ro.disconnect();
  }, [pos]);
  // Bật lại hiệu ứng trượt sau khi nhảy thầm lặng giữa trang đầu và bản sao.
  useEffect(() => {
    if (anim) return undefined;
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setAnim(true)));
    return () => cancelAnimationFrame(r);
  }, [anim]);
  const next = () => {
    if (pos >= n) { setAnim(false); setPos(0); requestAnimationFrame(() => requestAnimationFrame(() => { setAnim(true); setPos(1); })); }
    else setPos(pos + 1);
  };
  const prev = () => {
    if (pos === 0) { setAnim(false); setPos(n); requestAnimationFrame(() => requestAnimationFrame(() => { setAnim(true); setPos(n - 1); })); }
    else setPos(pos - 1);
  };
  const to = (k) => setPos(k);
  const done = (e) => { if (e.target === track.current && pos === n) { setAnim(false); setPos(0); } };
  useEffect(() => {
    if (hold || n < 2) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setTimeout(next, 3000);
    return () => clearTimeout(t);
  }, [pos, hold, n]);
  const all = n > 1 ? [...slides, { ...slides[0], id: `${slides[0].id}-lap`, clone: true }] : slides;
  return (
    <section className="bn" aria-roledescription="carousel" aria-label="Giới thiệu nổi bật"
      onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}
      onTouchStart={(e) => { x0.current = e.touches[0].clientX; setHold(true); }}
      onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - (x0.current ?? 0); if (Math.abs(d) > 40) (d < 0 ? next : prev)(); x0.current = null; setHold(false); }}>
      <div className="bn-track" ref={track} onTransitionEnd={done}
        style={{ transform: `translateX(-${pos * 100}%)`, height: h ?? undefined, transition: anim ? undefined : 'none' }}>
        {all.map((s, k) => (
          <div key={s.id} className={`bn-slide bn-${s.clone ? slides[0].id : s.id}`} role="group" aria-roledescription="slide"
            aria-label={s.clone ? undefined : `${k + 1} / ${n}: ${s.label}`} aria-hidden={k !== pos || s.clone} inert={k !== pos || s.clone}>
            {s.node}
          </div>
        ))}
      </div>
      {n > 1 && <>
        <button type="button" className="bn-arr bn-prev" aria-label="Banner trước" onClick={prev}>‹</button>
        <button type="button" className="bn-arr bn-next" aria-label="Banner sau" onClick={next}>›</button>
        <div className="bn-dots">{slides.map((s, k) => (
          <button key={s.id} type="button" aria-label={`Xem banner ${k + 1}: ${s.label}`} aria-current={k === i} className={k === i ? 'on' : ''} onClick={() => to(k)}><i style={k === i && !hold ? { animationPlayState: 'running' } : undefined} /></button>
        ))}</div>
      </>}
    </section>
  );
}
