'use client';
import { useState } from 'react';

const genres = [
  ['Hồi ký / tự truyện', 'Sống'], ['Học thuật / lịch sử', 'Omega+'], ['Y khoa', 'MedInsights'],
  ['Gia phả', 'Di sản'], ['Lịch sử doanh nghiệp, doanh nhân', 'Alpha Books'], ['Khác', null],
];

export default function ManuscriptForm() {
  const [st, setSt] = useState({ s: 'idle' });
  async function submit(e) {
    e.preventDefault();
    setSt({ s: 'sending' });
    const body = Object.fromEntries(new FormData(e.currentTarget).entries());
    const r = await fetch('/api/manuscripts', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (r.ok) setSt({ s: 'done', code: j.code, imprint: j.imprint }); else setSt({ s: 'error', msg: j.error || 'Chưa gửi được, vui lòng thử lại.' });
  }
  if (st.s === 'done') return (
    <div className="ok"><h3 style={{ marginBottom: 6 }}>Đã nhận bản thảo của bạn</h3>
      <p style={{ margin: 0 }}>Mã hồ sơ: <b>{st.code}</b>. Gợi ý ban đầu: dòng sách <b>{st.imprint}</b>. Đội ngũ biên tập Alpha Books sẽ liên hệ với bạn.</p></div>
  );
  return (
    <form className="order" onSubmit={submit}>
      <label>Họ và tên *<input name="name" required maxLength={120} /></label>
      <label>Bạn là<select name="kind"><option>Tác giả cá nhân</option><option>Tổ chức / doanh nghiệp</option></select></label>
      <label>Email<input name="email" type="email" maxLength={160} /></label>
      <label>Số điện thoại *<input name="phone" type="tel" required maxLength={20} /></label>
      <label>Thể loại<select name="genre">{genres.map(([g, i]) => <option key={g} value={g}>{g}{i ? ` (→ ${i})` : ''}</option>)}</select></label>
      <label>Tình trạng bản thảo<select name="stage"><option>Mới có ý tưởng / đề cương</option><option>Đang viết</option><option>Đã hoàn thành</option></select></label>
      <label className="full">Tên sách dự kiến<input name="title" maxLength={200} /></label>
      <label className="full">Giới thiệu ngắn về cuốn sách *<textarea name="summary" rows={4} required maxLength={2000} /></label>
      <label>Bạn dự kiến tự giới thiệu sách tới bao nhiêu người?<input name="network" placeholder="Ví dụ: 100–300 người" maxLength={100} /></label>
      <label>Gói quan tâm<select name="plan"><option>Chưa chọn</option><option>Gói 1</option><option>Gói 2</option><option>Gói 3</option></select></label>
      <label className="full">Link bản thảo / đề cương (Google Drive, Dropbox…)<input name="link" type="url" placeholder="https://" maxLength={500} /></label>
      <label className="full" style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontWeight: 400 }}>
        <input type="checkbox" required style={{ width: 'auto', margin: '4px 0 0' }} />
        <span>Tôi đồng ý để Alpha Books lưu thông tin này để liên hệ về bản thảo.</span>
      </label>
      {st.s === 'error' && <p className="err full">{st.msg}</p>}
      <button className="btn full" disabled={st.s === 'sending'}>{st.s === 'sending' ? 'Đang gửi…' : 'Gửi bản thảo'}</button>
    </form>
  );
}
