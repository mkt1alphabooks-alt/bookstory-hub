'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

function invite({ name, email, password, origin, slug }) {
  return `Tiêu đề: Thư mời từ Alpha Books: Đưa cuốn sách của Anh/Chị lên "Ngôi nhà chung" BookStory Hub

Kính gửi Anh/Chị ${name},

Thay mặt Alpha Books cùng hệ sinh thái Omega+, Sống, MedInsights và Gamma, chúng tôi trân trọng cảm ơn Anh/Chị đã đồng hành để đưa tác phẩm tâm huyết đến bạn đọc.

BookStory Hub là nền tảng kết nối trực tiếp Tác giả – Độc giả – Nhà tài trợ, phát triển từ chương trình Book Story. Chúng tôi đã khởi tạo sẵn trang tác giả của Anh/Chị cùng các đầu sách đã xuất bản:
${origin}/tac-gia/${slug}

Khi tham gia, Anh/Chị có thể:
• Tự sửa tiểu sử, ảnh, mạng xã hội; đăng bài, hậu trường viết sách, trích đoạn, video.
• Nhận thư và câu hỏi của độc giả, chọn thư để hiện công khai.
• Tự mở đặt trước sách mới hoặc tái bản giới hạn: đủ 50–100 cuốn là in và giao.
• Nhận đặt sách có chữ ký, tài trợ tặng sách cho thư viện, cộng đồng ngay trên trang của mình.

Thông tin đăng nhập:
Trang đăng nhập: ${origin}/dang-nhap
Email: ${email}
Mật khẩu khởi tạo: ${password}
(Vui lòng đổi mật khẩu sau lần đăng nhập đầu tiên.)

Rất mong sớm được đón Anh/Chị tại BookStory Hub.

Trân trọng,
Nguyễn Cảnh Bình
Chủ tịch HĐQT Công ty Cổ phần Sách Alpha (Alpha Books)`;
}

export function Grant({ people }) {
  const router = useRouter();
  const [st, setSt] = useState({ s: 'idle' });
  async function submit(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setSt({ s: 'sending' });
    const r = await fetch('/api/author-accounts', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: fd.get('email'), slug: fd.get('slug') }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return setSt({ s: 'err', m: j.error || 'Chưa cấp được.' });
    setSt({ s: 'ok', text: invite({ ...j, slug: fd.get('slug'), origin: location.origin }) });
    router.refresh();
  }
  return (
    <div>
      <form className="ap-form" onSubmit={submit}>
        <label>Tác giả<select name="slug" required defaultValue="">{[<option key="" value="" disabled>Chọn tác giả…</option>, ...people.map((p) => <option key={p.slug} value={p.slug}>{p.name}{p.n ? ` (${p.n} sách)` : ''}</option>)]}</select></label>
        <label>Email tác giả<input name="email" type="email" required placeholder="tacgia@email.com" /></label>
        <button className="btn" disabled={st.s === 'sending'}>{st.s === 'sending' ? 'Đang cấp…' : 'Cấp tài khoản & tạo thư mời'}</button>
        {st.s === 'err' && <p className="err" style={{ margin: 0 }}>{st.m}</p>}
      </form>
      {st.s === 'ok' && <Invite text={st.text} />}
    </div>
  );
}

function Invite({ text }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="inv-box">
      <p className="ok" style={{ margin: '14px 0 8px' }}>Đã cấp. Mật khẩu chỉ hiện một lần: hãy sao chép thư mời và gửi riêng cho tác giả.</p>
      <textarea readOnly value={text} rows={16} />
      <button type="button" className="btn btn-ghost sm-btn" onClick={() => { navigator.clipboard.writeText(text); setCopied(true); }}>{copied ? 'Đã sao chép' : 'Sao chép thư mời'}</button>
    </div>
  );
}

export function Act({ email, active }) {
  const router = useRouter();
  const [pw, setPw] = useState('');
  async function go(action) {
    const r = await fetch('/api/author-accounts', { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email, action }) });
    const j = await r.json().catch(() => ({}));
    if (j.password) setPw(j.password);
    router.refresh();
  }
  return (
    <span className="acc-act">
      <button type="button" className="btn btn-ghost sm-btn" onClick={() => go('reset')}>Cấp lại mật khẩu</button>
      <button type="button" className="btn btn-ghost sm-btn" onClick={() => go(active ? 'lock' : 'unlock')}>{active ? 'Khoá' : 'Mở khoá'}</button>
      {pw && <code className="pw-once">Mật khẩu mới: {pw}</code>}
    </span>
  );
}

// Duyệt, ẩn hồ sơ tác giả tự đăng ký.
export function MemberAct({ slug, status }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  async function set(s) {
    setBusy(true);
    await fetch('/api/members', { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ slug, status: s }) }).catch(() => null);
    setBusy(false); router.refresh();
  }
  return (
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {status !== 'da-duyet' && <button type="button" className="btn btn-sm" disabled={busy} onClick={() => set('da-duyet')}>Duyệt</button>}
      {status !== 'an' && <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => set('an')}>Ẩn</button>}
      {status === 'an' && <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => set('cho-duyet')}>Bỏ ẩn</button>}
    </div>
  );
}
