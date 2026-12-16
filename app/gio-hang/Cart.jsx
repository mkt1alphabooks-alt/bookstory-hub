'use client';
import { useEffect, useState } from 'react';
import Icon from '../Icon';
import { onCart, setQty, removeItem, clearCart, vnd, MAX_QTY } from '@/lib/cart';

export default function Cart() {
  const [list, setList] = useState(null);
  const [pick, setPick] = useState('giao-tan-nha');
  const [st, setSt] = useState({ s: 'idle' });
  useEffect(() => onCart(setList), []);

  if (st.s === 'done') return (
    <div className="ok cart-done">
      <h2 style={{ marginBottom: 6 }}>Cảm ơn bạn đã đặt sách!</h2>
      <p>Mã đơn của bạn: <b>{st.code}</b>. Alpha Books sẽ gọi điện xác nhận đơn, báo phí giao hàng và hướng dẫn thanh toán.</p>
      <a className="btn" href="/sach">Tiếp tục xem sách</a>
    </div>
  );
  if (list === null) return <p className="muted">Đang mở giỏ hàng…</p>;
  if (list.length === 0) return (
    <div className="cart-empty">
      <Icon n="cart" size={40} />
      <p>Giỏ hàng của bạn đang trống.</p>
      <a className="btn" href="/sach">Xem Tủ sách</a>
    </div>
  );

  const count = list.reduce((s, x) => s + x.qty, 0);
  const allPriced = list.every((x) => x.price);
  const total = list.reduce((s, x) => s + (x.price || 0) * x.qty, 0);

  async function submit(e) {
    e.preventDefault();
    setSt({ s: 'sending' });
    const body = Object.fromEntries(new FormData(e.currentTarget).entries());
    body.pickup = pick;
    body.items = list.map((x) => ({ book: x.slug, quantity: x.qty }));
    try {
      const r = await fetch('/api/orders', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || 'Không gửi được đơn.');
      clearCart();
      setSt({ s: 'done', code: j.code });
    } catch (err) { setSt({ s: 'error', msg: err.message }); }
  }

  return (
    <div className="cart">
      <div className="cart-items">
        <div className="cart-head"><b>{count} cuốn trong giỏ</b><a href="/sach">Thêm sách khác</a></div>
        <ul>
          {list.map((x) => (
            <li key={x.slug} className="ci">
              <a className="ci-cv" href={`/sach/${x.slug}`}>{x.cover ? <img src={x.cover} alt={`Bìa sách ${x.title}`} width="88" height="132" /> : <span className="cat-ph"><b>{x.title}</b></span>}</a>
              <div className="ci-info">
                <a className="ci-t" href={`/sach/${x.slug}`}>{x.title}</a>
                {x.author && <span className="ci-a">{x.author}</span>}
                <span className="ci-p">{x.price ? vnd(x.price) : 'Giá: liên hệ'}</span>
                <div className="ci-act">
                  <div className="qty" role="group" aria-label={`Số lượng ${x.title}`}>
                    <button type="button" onClick={() => setQty(x.slug, x.qty - 1)} disabled={x.qty <= 1} aria-label="Bớt một cuốn">−</button>
                    <input inputMode="numeric" value={x.qty} onChange={(e) => setQty(x.slug, Math.min(MAX_QTY, parseInt(e.target.value.replace(/\D/g, '') || '1', 10)))} aria-label="Số cuốn" />
                    <button type="button" onClick={() => setQty(x.slug, x.qty + 1)} aria-label="Thêm một cuốn">+</button>
                  </div>
                  <button type="button" className="ci-rm" onClick={() => removeItem(x.slug)}>Xoá</button>
                </div>
              </div>
              <b className="ci-sum">{x.price ? vnd(x.price * x.qty) : 'Liên hệ'}</b>
            </li>
          ))}
        </ul>
      </div>

      <form className="card cart-pay order" onSubmit={submit}>
        <h2>Thông tin nhận sách</h2>
        <label>Họ và tên *<input name="name" required maxLength={120} autoComplete="name" /></label>
        <label>Số điện thoại *<input name="phone" required type="tel" pattern="[0-9 +.]{9,15}" autoComplete="tel" /></label>
        <label className="full">Email<input name="email" type="email" maxLength={160} autoComplete="email" /></label>
        <label className="full">Nhận sách *
          <select value={pick} onChange={(e) => setPick(e.target.value)}>
            <option value="giao-tan-nha">Giao tận nhà</option>
            <option value="tram-hn">Nhận tại Trạm BookStory Hà Nội</option>
            <option value="tram-hcm">Nhận tại Trạm BookStory TP.HCM</option>
          </select>
        </label>
        {pick === 'giao-tan-nha' && <label className="full">Địa chỉ nhận sách *<input name="address" required maxLength={300} autoComplete="street-address" /></label>}
        <label className="full">Ghi chú<textarea name="note" rows={2} maxLength={500} /></label>
        <div className="full cart-sum">
          <div><span>Tạm tính ({count} cuốn)</span><b>{allPriced ? vnd(total) : total ? `${vnd(total)} + sách giá liên hệ` : 'Alpha Books báo giá khi xác nhận'}</b></div>
          <div><span>Phí giao hàng</span><span>Báo khi xác nhận đơn</span></div>
        </div>
        <p className="full note">Thanh toán: Alpha Books gọi điện xác nhận đơn và hướng dẫn thanh toán.</p>
        <label className="full" style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontWeight: 400 }}>
          <input type="checkbox" required style={{ width: 'auto', margin: '4px 0 0' }} />
          <span>Tôi đồng ý để Alpha Books dùng thông tin này để liên hệ về đơn đặt sách.</span>
        </label>
        {st.s === 'error' && <p className="err full">{st.msg}</p>}
        <button className="btn full" disabled={st.s === 'sending'}>{st.s === 'sending' ? 'Đang gửi…' : 'Đặt hàng'}</button>
      </form>
    </div>
  );
}
