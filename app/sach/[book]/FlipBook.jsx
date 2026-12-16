'use client';
import { useEffect, useRef, useState } from 'react';

// Bản đọc thử dạng sách lật: đọc file PDF, vẽ từng trang thành ảnh rồi cho lật như sách thật.
// Tự lật trang khi người đọc chưa chạm vào; chạm, kéo hoặc bấm nút thì dừng tự lật.
// Không mở được PDF thì quay về khung xem của Google Drive.
export default function FlipBook({ pdf, fallback, title }) {
  const box = useRef(null);
  const stage = useRef(null);
  const book = useRef(null);
  const [state, setState] = useState('loading');
  const [prog, setProg] = useState([0, 0]);
  const [page, setPage] = useState(0);
  const [count, setCount] = useState(0);
  const [auto, setAuto] = useState(true);
  const [seen, setSeen] = useState(false);
  const [ratio, setRatio] = useState(1.42);
  const [maxW, setMaxW] = useState(null);

  // Chỉ tải khi khung đọc thử sắp hiện trên màn hình.
  useEffect(() => {
    const el = box.current; if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: '400px' });
    io.observe(el); return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!seen) return undefined;
    let dead = false; let pf = null; const urls = [];
    (async () => {
      try {
        const pdfjs = await import('pdfjs-dist');
        pdfjs.GlobalWorkerOptions.workerSrc = '/pdfjs/pdf.worker.min.mjs';
        const doc = await pdfjs.getDocument({ url: pdf }).promise;
        const n = Math.min(doc.numPages, 60);
        const first = await doc.getPage(1);
        const vp0 = first.getViewport({ scale: 1 });
        // Vẽ trang theo độ phân giải màn hình (kể cả khi xem toàn màn hình) để chữ không mờ.
        const W = Math.min(1600, Math.max(1000, Math.round((screen.width > 700 ? screen.width / 2 : screen.width) * (window.devicePixelRatio || 1)))); const ratio = vp0.height / vp0.width; setRatio(ratio);
        const imgs = [];
        const draw = async (k) => {
          const p = k === 1 ? first : await doc.getPage(k);
          const vp = p.getViewport({ scale: W / p.getViewport({ scale: 1 }).width });
          const c = document.createElement('canvas'); c.width = Math.round(vp.width); c.height = Math.round(vp.height);
          const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
          await p.render({ canvasContext: ctx, viewport: vp }).promise;
          const blob = await new Promise((ok) => c.toBlob(ok, 'image/jpeg', 0.92));
          const url = URL.createObjectURL(blob); urls.push(url);
          // Mỗi trang là một ảnh độ phân giải cao; trình duyệt tự thu nhỏ nên chữ sắc nét (không vẽ lại lên canvas).
          const el = document.createElement('div'); el.className = 'fb-pg';
          const im = document.createElement('img'); im.src = url; im.alt = `Trang ${k}`; im.decoding = 'async'; el.appendChild(im);
          return el;
        };
        setProg([0, n]);
        const startAt = Math.min(n, 8);
        for (let k = 1; k <= startAt; k++) { if (dead) return; imgs.push(await draw(k)); setProg([k, n]); }
        const { PageFlip } = await import('page-flip');
        if (dead) return;
        pf = new PageFlip(stage.current, {
          width: 500, height: Math.round(500 * ratio), size: 'stretch', minWidth: 240, maxWidth: 900, minHeight: 320, maxHeight: 1400,
          showCover: true, usePortrait: true, mobileScrollSupport: true, maxShadowOpacity: 0.45, flippingTime: 900, autoSize: true,
        });
        pf.loadFromHTML(imgs);
        pf.on('flip', (e) => setPage(e.data));
        pf.on('changeState', (e) => { if (e.data === 'user_fold') setAuto(false); });
        book.current = pf; setCount(n); setState('ready');
        for (let k = startAt + 1; k <= n; k++) { if (dead) return; imgs.push(await draw(k)); setProg([k, n]); }
        if (n > startAt && !dead) { pf.updateFromHtml(imgs.map((el) => el)); setCount(pf.getPageCount()); }
      } catch (e) {
        console.error('flipbook', e);
        if (!dead) setState('fail');
      }
    })();
    return () => { dead = true; try { pf?.destroy(); } catch {} book.current = null; urls.forEach((u) => URL.revokeObjectURL(u)); };
  }, [seen, pdf]);

  // Tự lật mỗi 3,5 giây khi đang hiện trên màn hình; đến trang cuối thì dừng.
  useEffect(() => {
    if (state !== 'ready' || !auto) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let vis = true;
    const io = new IntersectionObserver(([e]) => { vis = e.intersectionRatio > 0.4; }, { threshold: [0, 0.4, 1] });
    io.observe(box.current);
    const t = setInterval(() => {
      const pf = book.current; if (!pf || !vis || document.hidden) return;
      if (pf.getCurrentPageIndex() >= pf.getPageCount() - 2) { setAuto(false); return; }
      pf.flipNext();
    }, 3500);
    return () => { clearInterval(t); io.disconnect(); };
  }, [state, auto]);

  // Giới hạn chiều rộng để cả cuốn sách và thanh điều khiển nằm gọn trong một màn hình.
  useEffect(() => {
    const fit = () => {
      const fs = !!document.fullscreenElement;
      const h = window.innerHeight - (fs ? 90 : 300);
      const spread = window.innerWidth > 700 ? 2 : 1;
      setMaxW(Math.max(260, Math.round((h / ratio) * spread)));
    };
    fit(); window.addEventListener('resize', fit); document.addEventListener('fullscreenchange', fit);
    return () => { window.removeEventListener('resize', fit); document.removeEventListener('fullscreenchange', fit); };
  }, [ratio]);

  const stop = () => setAuto(false);
  const full = () => { const el = box.current; if (document.fullscreenElement) document.exitFullscreen(); else el?.requestFullscreen?.(); };

  if (state === 'fail') return <div className="bk-stage"><iframe src={fallback} title={`Đọc thử ${title}`} loading="lazy" allow="fullscreen" allowFullScreen /></div>;
  return (
    <div className="fb" ref={box} onPointerDown={stop} onWheel={stop}>
      <div className="fb-stage" style={maxW ? { maxWidth: maxW } : undefined}><div ref={stage} /></div>
      {state === 'loading' && <div className="fb-load" role="status"><span className="fb-spin" aria-hidden="true" />{prog[1] ? `Đang mở trang ${prog[0]}/${prog[1]}…` : 'Đang mở bản đọc thử…'}</div>}
      {state === 'ready' && (
        <div className="fb-bar">
          <button type="button" onClick={() => { stop(); book.current?.flipPrev(); }} aria-label="Trang trước">‹</button>
          <span>Trang {page + 1}{count ? ` / ${count}` : ''}</span>
          <button type="button" onClick={() => { stop(); book.current?.flipNext(); }} aria-label="Trang sau">›</button>
          <button type="button" className="fb-auto" onClick={() => setAuto(!auto)}>{auto ? 'Dừng tự lật' : 'Tự lật trang'}</button>
          <button type="button" onClick={full}>Toàn màn hình</button>
        </div>
      )}
    </div>
  );
}
