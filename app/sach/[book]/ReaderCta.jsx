'use client';
import { useEffect, useRef, useState } from 'react';

// Hai nút nổi, chỉ hiện khi đang xem phần đọc thử và không đè lên trang sách; cuộn sang phần khác thì ẩn.
export default function ReaderCta({ target, sample }) {
  const [on, setOn] = useState(false);
  const me = useRef(null);
  useEffect(() => {
    const el = document.getElementById(target); if (!el) return undefined;
    let raf = 0;
    const check = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const seen = Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)) / Math.min(r.height || 1, innerHeight);
      let show = seen > 0.35;
      const page = el.querySelector('.fb-stage, iframe');
      const cta = me.current;
      if (show && page && cta) {
        const p = page.getBoundingClientRect(); const c = cta.getBoundingClientRect();
        const top = innerHeight - c.height - (parseFloat(getComputedStyle(cta).bottom) || 0);
        const overX = p.left < c.right && p.right > c.left;
        if (overX && p.top < innerHeight && p.bottom > top - 8) show = false;
      }
      setOn(show);
    };
    const q = () => { if (!raf) raf = requestAnimationFrame(check); };
    check(); addEventListener('scroll', q, { passive: true }); addEventListener('resize', q);
    const t = setInterval(q, 800); // sách lật xong có thể đổi kích thước
    return () => { removeEventListener('scroll', q); removeEventListener('resize', q); clearInterval(t); if (raf) cancelAnimationFrame(raf); };
  }, [target]);
  return (
    <div ref={me} className={`fb-cta${on ? ' on' : ''}`} aria-hidden={!on} inert={!on}>
      {sample && <a className="btn fb-cta-ghost" href={sample} target="_blank" rel="noopener noreferrer">{/drive\.google\.com/.test(sample) ? 'Mở file PDF' : 'Đọc thử toàn màn hình'}</a>}
      <a className="btn" href="#dat-sach">Đặt hàng</a>
    </div>
  );
}
