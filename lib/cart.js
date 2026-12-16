'use client';
// Giỏ hàng lưu trên trình duyệt của độc giả (localStorage), không cần đăng nhập.
const KEY = 'bs-cart';
export const MAX_QTY = 500;

export function readCart() {
  if (typeof window === 'undefined') return [];
  try { const v = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v : []; } catch { return []; }
}
function write(list) {
  localStorage.setItem(KEY, JSON.stringify(list));
  window.dispatchEvent(new Event('bs-cart'));
}
export function addToCart(item, qty = 1) {
  const list = readCart();
  const it = list.find((x) => x.slug === item.slug);
  if (it) it.qty = Math.min(MAX_QTY, it.qty + qty);
  else list.push({ slug: item.slug, title: item.title, cover: item.cover || '', price: item.price || null, author: item.author || '', qty: Math.min(MAX_QTY, qty) });
  write(list);
}
export function setQty(slug, qty) {
  write(readCart().map((x) => (x.slug === slug ? { ...x, qty: Math.max(1, Math.min(MAX_QTY, qty)) } : x)));
}
export function removeItem(slug) { write(readCart().filter((x) => x.slug !== slug)); }
export function clearCart() { write([]); }
export function onCart(fn) {
  const h = () => fn(readCart());
  window.addEventListener('bs-cart', h); window.addEventListener('storage', h);
  h();
  return () => { window.removeEventListener('bs-cart', h); window.removeEventListener('storage', h); };
}
export const vnd = (n) => n.toLocaleString('vi-VN') + ' đ';
