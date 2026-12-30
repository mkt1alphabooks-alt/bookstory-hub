import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { Top, Foot } from '../../_chrome';
import { isAdmin } from '@/lib/admin';
import { cheDo, viecGanDay, docViec, gui, boQua } from '@/lib/tro-ly/xuLy';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;
export const metadata = { title: 'Trợ lý tư vấn', robots: { index: false, follow: false } };

const CHE_DO = {
  tat: 'Đang tắt: chỉ ghi nhận, không soạn và không gửi.',
  nhap: 'Chờ duyệt: công cụ soạn sẵn, chỉ gửi khi bạn bấm Gửi.',
  tu_dong: 'Tự động: câu chắc chắn được gửi ngay, câu khó nằm ở đây chờ bạn.',
};
const KENH = { tin_nhan: 'Tin nhắn', binh_luan: 'Bình luận' };
const TT = { da_gui: 'Đã gửi', bo_qua: 'Bỏ qua' };
const fmt = (iso) => new Date(iso).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hour12: false });

async function xuLyForm(fd) {
  'use server';
  if (!(await isAdmin())) redirect('/quan-tri');
  const viec = await docViec(String(fd.get('ngay')), String(fd.get('id')));
  if (viec && viec.trangThai === 'cho_duyet') {
    if (fd.get('viec') === 'gui') {
      const nd = { tin_nhan: String(fd.get('tin_nhan') || '').trim(), binh_luan: String(fd.get('binh_luan') || '').trim() };
      if (nd.tin_nhan || nd.binh_luan) await gui(viec, nd, 'người duyệt');
    } else await boQua(viec);
  }
  revalidatePath('/quan-tri/tro-ly');
}

export default async function TroLy() {
  if (!(await isAdmin())) redirect('/quan-tri');
  const ds = await viecGanDay();
  const cho = ds.filter((v) => v.trangThai === 'cho_duyet');
  const xong = ds.filter((v) => v.trangThai !== 'cho_duyet');
  const o = { width: '100%', font: 'inherit', padding: 12, border: '1px solid var(--line)', borderRadius: 8, resize: 'vertical' };
  return (
    <>
      <Top />
      <section className="block"><div className="wrap" style={{ maxWidth: 860 }}>
        <h1 style={{ fontSize: 32, marginBottom: 8 }}>Trợ lý tư vấn khách</h1>
        <p className="muted">{CHE_DO[cheDo()]}</p>
        <h2 style={{ marginTop: 32 }}>Chờ bạn xem ({cho.length})</h2>
        {cho.length === 0 && <p className="muted">Không có câu nào đang chờ trong 7 ngày gần nhất.</p>}
        {cho.map((v) => (
          <form key={v.id} action={xuLyForm} className="card" style={{ marginBottom: 20, display: 'grid', gap: 12 }}>
            <input type="hidden" name="id" value={v.id} /><input type="hidden" name="ngay" value={v.ngay} />
            <div className="muted" style={{ fontSize: 14 }}>{KENH[v.kenh]}{v.ten ? ` · ${v.ten}` : ''} · {fmt(v.createdAt)}{v.kq.hanh_dong === 'chuyen_nguoi' ? ' · Cần người trả lời' : ''}</div>
            <p style={{ margin: 0, fontWeight: 600, whiteSpace: 'pre-wrap' }}>{v.hoi || '[Khách gửi tệp hoặc ảnh]'}</p>
            {v.kenh === 'binh_luan' && (v.daGui?.binh_luan ? <p className="muted" style={{ margin: 0 }}>Đã trả lời công khai: {v.daGui.binh_luan}</p>
              : <label>Trả lời công khai<textarea name="binh_luan" rows={2} defaultValue={v.kq.binh_luan} style={o} /></label>)}
            <label>Tin nhắn riêng<textarea name="tin_nhan" rows={6} maxLength={1900} defaultValue={v.kq.tin_nhan} style={o} /></label>
            {v.kq.ghi_chu && <p className="muted" style={{ margin: 0, fontSize: 14 }}>{v.kq.ghi_chu}{v.kq.cau_so.length ? ` Dựa trên câu ${v.kq.cau_so.join(', ')}.` : ''}</p>}
            {v.loi && <p className="err" style={{ margin: 0 }}>Chưa gửi được. {v.loi}</p>}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button className="btn" name="viec" value="gui">Gửi cho khách</button>
              <button className="btn btn-ghost" name="viec" value="bo">Bỏ qua</button>
            </div>
          </form>
        ))}
        <h2 style={{ marginTop: 32 }}>Đã xử lý ({xong.length})</h2>
        {xong.map((v) => (
          <div key={v.id} className="card" style={{ marginBottom: 12 }}>
            <div className="muted" style={{ fontSize: 14 }}>{TT[v.trangThai]}{v.nguoiGui ? ` (${v.nguoiGui})` : ''} · {KENH[v.kenh]} · {fmt(v.createdAt)}</div>
            <p style={{ margin: '8px 0', fontWeight: 600, whiteSpace: 'pre-wrap' }}>{v.hoi}</p>
            {v.daGui?.binh_luan && <p style={{ margin: '0 0 8px', whiteSpace: 'pre-wrap' }}>Công khai: {v.daGui.binh_luan}</p>}
            {v.daGui?.tin_nhan && <p style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{v.daGui.tin_nhan}</p>}
          </div>
        ))}
      </div></section>
      <Foot />
    </>
  );
}
