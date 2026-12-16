'use client';
import { useEffect, useRef, useState } from 'react';

// Banner chạy luân phiên ở Tủ sách: tự chuyển sau 6 giây, dừng khi rê chuột hoặc chạm, có nút và chấm chuyển slide, vuốt trên điện thoại.
export default function Banners({ slides }) {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const x0 = useRef(null);
  const track = useRef(null);
  const [h, setH] = useState(null);
  // Khung cao theo banner đang hiện, để banner thấp không để lại khoảng trống.
  useEffect(() => {
    const el = track.current?.children[i];
    if (!el) return undefined;
    // Trên điện thoại giữ mọi banner cao bằng nhau để trang không nhảy khi chuyển.
    const fit = () => setH(window.innerWidth > 760 ? el.offsetHeight : null);
    fit();
    const ro = new ResizeObserver(fit); ro.observe(el);
    return () => ro.disconnect();
  }, [i]);
  const n = slides.length;
  const go = (k) => setI((k + n) % n);
  useEffect(() => {
    if (hold || n < 2) return undefined;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setTimeout(() => go(i + 1), 3000);
    return () => clearTimeout(t);
  }, [i, hold, n]);
  return (
    <section className="bn" aria-roledescription="carousel" aria-label="Giới thiệu nổi bật"
      onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}
      onTouchStart={(e) => { x0.current = e.touches[0].clientX; setHold(true); }}
      onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - (x0.current ?? 0); if (Math.abs(d) > 40) go(i + (d < 0 ? 1 : -1)); x0.current = null; setHold(false); }}>
      <div className="bn-track" ref={track} style={{ transform: `translateX(-${i * 100}%)`, height: h ?? undefined }}>
        {slides.map((s, k) => (
          <div key={s.id} className={`bn-slide bn-${s.id}`} role="group" aria-roledescription="slide" aria-label={`${k + 1} / ${n}: ${s.label}`} aria-hidden={k !== i} inert={k !== i}>
            {s.node}
          </div>
        ))}
      </div>
      {n > 1 && <>
        <button type="button" className="bn-arr bn-prev" aria-label="Banner trước" onClick={() => go(i - 1)}>‹</button>
        <button type="button" className="bn-arr bn-next" aria-label="Banner sau" onClick={() => go(i + 1)}>›</button>
        <div className="bn-dots">{slides.map((s, k) => (
          <button key={s.id} type="button" aria-label={`Xem banner ${k + 1}: ${s.label}`} aria-current={k === i} className={k === i ? 'on' : ''} onClick={() => go(k)}><i style={k === i && !hold ? { animationPlayState: 'running' } : undefined} /></button>
        ))}</div>
      </>}
    </section>
  );
}
