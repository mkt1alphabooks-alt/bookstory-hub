import { redirect } from 'next/navigation';
import { Top, Foot } from '../_chrome';
import { verify, ROLES } from '@/lib/accounts';
import { startSession, currentUser } from '@/lib/session';
import { verifyAuthor, asUser } from '@/lib/authorAccounts';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Đăng nhập', robots: { index: false, follow: false } };

const safeNext = (n) => (typeof n === 'string' && /^\/(?!\/)[\w\-/?=&#.%]*$/.test(n) ? n : '/lms');

async function login(fd) {
  'use server';
  const next = safeNext(String(fd.get('next') || ''));
  const id = String(fd.get('u') || '');
  const a = id.includes('@') ? await verifyAuthor(id, fd.get('p')) : null;
  const acc = a ? asUser(a) : verify(id, fd.get('p'));
  if (!acc) redirect(`/dang-nhap?sai=1&next=${encodeURIComponent(next)}`);
  await startSession(acc);
  redirect(next);
}

export default async function Login({ searchParams }) {
  const sp = await searchParams;
  const next = safeNext(sp?.next);
  if (await currentUser()) redirect(next);
  return (
    <>
      <Top />
      <section className="login-wrap"><div className="wrap login-box">
        <div className="login-side">
          <p className="eyebrow">BookStory Hub · Khu làm việc</p>
          <h1>Một tài khoản, đúng phần việc của bạn</h1>
          <p className="login-lead">Mỗi vai trò chỉ thấy phần nội dung của mình. Tác giả đăng nhập bằng email Alpha Books cấp để sửa hồ sơ, đăng bài, mở đặt trước, kiểm thử viên thấy ca kiểm thử, quản trị thấy toàn bộ.</p>
          <ul className="role-list">
            {Object.entries(ROLES).map(([k, r]) => (
              <li key={k}><b>{r.label}</b><span>{r.desc}</span></li>
            ))}
          </ul>
        </div>
        <div className="login-form">
          <h2>Đăng nhập</h2>
          <p className="muted" style={{ marginTop: 0 }}>Dùng tài khoản Alpha Books cấp hoặc tài khoản bạn tự đăng ký.</p>
          <form action={login} style={{ display: 'grid', gap: 14 }}>
            <input type="hidden" name="next" value={next} />
            <label>Email hoặc tên đăng nhập<input name="u" required autoComplete="username" autoCapitalize="none" spellCheck={false} /></label>
            <label>Mật khẩu<input name="p" type="password" required autoComplete="current-password" /></label>
            {sp?.sai && <p className="err" style={{ margin: 0 }}>Email/tên đăng nhập hoặc mật khẩu không đúng.</p>}
            <button className="btn">Đăng nhập</button>
          </form>
          <p className="note">Quên mật khẩu? Nhắn Alpha Books để được cấp lại.</p>
          <p className="note" style={{ marginTop: 6 }}>Bạn là tác giả nhưng chưa có tài khoản? <a href="/dang-ky-tac-gia">Tự đăng ký hồ sơ tác giả</a></p>
        </div>
      </div></section>
      <Foot />
    </>
  );
}
