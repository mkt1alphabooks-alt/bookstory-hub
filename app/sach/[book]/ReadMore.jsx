'use client';
import { useEffect, useRef, useState } from 'react';

// Thông tin sách dài: hiện phần đầu, phần sau mờ dần; bấm "Xem thêm" để đọc hết.
export default function ReadMore({ children, max = 560 }) {
  const box = useRef(null);
  const [long, setLong] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const el = box.current; if (!el) return undefined;
    const fit = () => setLong(el.scrollHeight > max + 120);
    fit(); const ro = new ResizeObserver(fit); ro.observe(el);
    return () => ro.disconnect();
  }, [max]);
  const shut = long && !open;
  return (
    <div className={`rm${shut ? ' rm-shut' : ''}`}>
      <div ref={box} className="rm-body" style={shut ? { maxHeight: max } : undefined}>{children}</div>
      {long && <button type="button" className="rm-btn" aria-expanded={open} onClick={() => { if (open) box.current?.closest('.rm')?.scrollIntoView({ block: 'start', behavior: 'smooth' }); setOpen(!open); }}>{open ? 'Thu gọn' : 'Xem thêm'}</button>}
    </div>
  );
}
