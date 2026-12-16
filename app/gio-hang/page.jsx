import { Top, Foot } from '../_chrome';
import Cart from './Cart';

export const metadata = { title: 'Giỏ hàng · BookStory Hub' };

export default function Page() {
  return (
    <>
      <Top />
      <section className="block cart-page"><div className="wrap">
        <p className="eyebrow">Tủ sách Alpha Books</p>
        <h1>Giỏ hàng</h1>
        <Cart />
      </div></section>
      <Foot />
    </>
  );
}
