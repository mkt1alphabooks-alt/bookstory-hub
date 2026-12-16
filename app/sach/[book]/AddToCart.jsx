'use client';
import { useState } from 'react';
import Icon from '../../Icon';
import { addToCart, MAX_QTY } from '@/lib/cart';

// Chọn số lượng, cho vào giỏ hoặc mua ngay (cho vào giỏ rồi sang trang thanh toán).
export default function AddToCart({ book, compact = false }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const set = (v) => setQty(Math.max(1, Math.min(MAX_QTY, Number.isFinite(v) ? v : 1)));
  const add = () => { addToCart(book, qty); setAdded(true); setTimeout(() => setAdded(false), 2600); };
  const buy = () => { addToCart(book, qty); window.location.href = '/gio-hang'; };
  return (
    <div className={`atc${compact ? ' atc-c' : ''}`}>
      <div className="atc-row">
        <span className="atc-l">Số lượng</span>
        <div className="qty" role="group" aria-label="Số lượng">
          <button type="button" onClick={() => set(qty - 1)} aria-label="Bớt một cuốn" disabled={qty <= 1}>−</button>
          <input inputMode="numeric" value={qty} onChange={(e) => set(parseInt(e.target.value.replace(/\D/g, '') || '1', 10))} aria-label="Số cuốn" />
          <button type="button" onClick={() => set(qty + 1)} aria-label="Thêm một cuốn">+</button>
        </div>
      </div>
      <div className="atc-btns">
        <button type="button" className="btn atc-add" onClick={add}><Icon n="cart" size={18} />Thêm vào giỏ</button>
        <button type="button" className="btn atc-buy" onClick={buy}>Mua ngay</button>
      </div>
      <p className={`atc-ok${added ? ' on' : ''}`} role="status">{added ? <>Đã thêm {qty} cuốn vào giỏ. <a href="/gio-hang">Xem giỏ hàng</a></> : ''}</p>
    </div>
  );
}
