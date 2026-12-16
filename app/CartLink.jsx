'use client';
import { useEffect, useState } from 'react';
import Icon from './Icon';
import { onCart } from '@/lib/cart';

// Biểu tượng giỏ hàng trên thanh menu, kèm số cuốn đang có trong giỏ.
export default function CartLink() {
  const [n, setN] = useState(0);
  useEffect(() => onCart((l) => setN(l.reduce((s, x) => s + x.qty, 0))), []);
  return (
    <a className="nav-cart" href="/gio-hang" aria-label={`Giỏ hàng, ${n} cuốn`}>
      <Icon n="cart" size={22} />
      {n > 0 && <b>{n > 99 ? '99+' : n}</b>}
    </a>
  );
}
