import { redirect } from 'next/navigation';
import { Top, Foot } from '../_chrome';
import Icon from '../Icon';
import SignupForm from './SignupForm';
import { currentUser } from '@/lib/session';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Đăng ký hồ sơ tác giả', description: 'Mọi tác giả đều có thể tạo hồ sơ trên BookStory Hub: giới thiệu bản thân, đăng bài, kết nối độc giả và các tác giả khác.' };

const PERKS = [
  ['users', 'Một trang hồ sơ riêng', 'Ảnh, tiểu sử, sách, kênh mạng xã hội và hộp thư độc giả.'],
  ['list', 'Đăng bài như mạng xã hội', 'Chữ, ảnh, video. Độc giả thả cảm xúc ngay dưới bài.'],
  ['bookopen', 'Ghé tường tác giả khác', 'Đọc bài mới của các tác giả, học hỏi và kết nối.'],
  ['handshake', 'Gần hơn với Alpha Books', 'Khi sẵn sàng in sách, bạn đã có sẵn hồ sơ và độc giả.'],
];

export default async function Signup() {
  const u = await currentUser();
  if (u?.role === 'tac-gia') redirect('/lms');
  return (
    <>
      <Top />
      <section className="login-wrap"><div className="wrap login-box">
        <div className="login-side">
          <p className="eyebrow">Mở cho mọi tác giả</p>
          <h1>Ai cũng có thể là tác giả. Bắt đầu bằng một hồ sơ.</h1>
          <p className="login-lead">Bạn chưa in sách cùng Alpha Books vẫn tạo được hồ sơ tác giả trên BookStory Hub. Hồ sơ hiện công khai sau khi Alpha Books xem qua, thường trong 1–2 ngày làm việc.</p>
          <ul className="su-perks">
            {PERKS.map(([i, t, d]) => <li key={t}><i><Icon n={i} size={20} /></i><div><b>{t}</b><span>{d}</span></div></li>)}
          </ul>
        </div>
        <div className="login-form">
          <h2>Tạo hồ sơ tác giả</h2>
          <p className="muted" style={{ marginTop: 0 }}>Mất khoảng hai phút. Sau đó bạn vào thẳng khu làm việc để thêm ảnh và bài viết.</p>
          <SignupForm />
        </div>
      </div></section>
      <Foot />
    </>
  );
}
