import { createHash } from 'node:crypto';
import { listRecords, saveAt, readAt } from '../store';
import { soanTraLoi } from './claude';
import * as meta from './meta';

// tat: chỉ ghi nhận. nhap: soạn sẵn, chờ người bấm gửi. tu_dong: tự gửi câu chắc chắn, câu khó vẫn chờ người.
export function cheDo() {
  const c = process.env.TRO_LY_CHE_DO;
  return ['nhap', 'tu_dong'].includes(c) ? c : 'tat';
}

const NHUONG_NGUOI = 24 * 36e5; // người trong nhóm vừa trả lời thì công cụ không tự gửi trong 24 giờ
const TOI_DA_MOI_NGAY = 12;     // số tin tự gửi tối đa cho một khách trong 24 giờ
const CHO_GOP = Number(process.env.TRO_LY_CHO_GOP_MS || 8000); // chờ khách gõ hết các tin liền nhau
const GIOI_THIEU = 'Em là trợ lý tự động của Book Story, chuyên viên vẫn theo dõi hội thoại này ạ.';

const ma = (s) => createHash('sha256').update(String(s)).digest('hex').slice(0, 20);
const khoKhach = (k) => `tro-ly/khach/${ma(k)}`;
const viecPath = (ngay, id) => `tro-ly/viec/${ngay}/${id}.json`;
const ngayVN = (d = new Date()) => d.toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });

async function ghiLuot(khach, id, vai, text, t = new Date().toISOString(), them = {}) {
  await saveAt(`${khoKhach(khach)}/${ma(id)}.json`, { id, vai, text, createdAt: t, ...them });
}

// Ghi sự kiện. Trả về false nếu Meta gửi lại sự kiện đã có.
export async function ghiNhan(ev) {
  const p = `${khoKhach(ev.khach)}/${ma(ev.id)}.json`;
  if (await readAt(p)) return false;
  await ghiLuot(ev.khach, ev.id, ev.loai === 'nguoi' ? 'nguoi' : 'khach', ev.text || '[tệp đính kèm]', ev.t, { kenh: ev.loai });
  return true;
}

export async function xuLy(ev) {
  if (ev.loai === 'nguoi' || cheDo() === 'tat') return null;
  if (CHO_GOP) await new Promise((r) => setTimeout(r, CHO_GOP));
  const luot = (await listRecords(khoKhach(ev.khach))).reverse();
  if (ev.loai === 'tin_nhan') {
    const cuoi = luot.filter((l) => l.vai === 'khach' && l.kenh === 'tin_nhan').at(-1);
    if (cuoi && cuoi.id !== ev.id) return null; // tin sau cùng sẽ trả lời cho cả cụm
  }

  const viec = { id: ma(ev.id), ngay: ngayVN(), createdAt: ev.t, kenh: ev.loai, khach: ev.khach, ten: ev.ten || '', nguon: ev.id, hoi: ev.text, trangThai: 'cho_duyet' };
  try {
    if (!ev.text) {
      viec.kq = { hanh_dong: 'chuyen_nguoi', tin_nhan: '', binh_luan: '', cau_so: [], ghi_chu: 'Khách gửi tệp hoặc ảnh, cần người xem.' };
    } else {
      const baiViet = ev.loai === 'binh_luan' && ev.baiViet ? await meta.noiDungBai(ev.baiViet).catch(() => '') : '';
      viec.kq = await soanTraLoi({ kenh: ev.loai, baiViet, hoiThoai: luot.slice(-20) });
    }
  } catch (e) {
    console.error('Trợ lý soạn lỗi', e);
    viec.kq = { hanh_dong: 'chuyen_nguoi', tin_nhan: '', binh_luan: '', cau_so: [], ghi_chu: `Công cụ chưa soạn được: ${e.message}` };
  }

  if (viec.kq.hanh_dong === 'bo_qua') viec.trangThai = 'bo_qua';
  await saveAt(viecPath(viec.ngay, viec.id), viec);

  if (cheDo() === 'tu_dong' && viec.kq.hanh_dong === 'tra_loi') {
    const moc = Date.now() - NHUONG_NGUOI;
    const moi = (await listRecords(khoKhach(ev.khach))).filter((l) => Date.parse(l.createdAt) > moc);
    const nguoiDangTraLoi = moi.some((l) => l.vai === 'nguoi');
    const daGui = moi.filter((l) => l.vai === 'tro_ly').length;
    if (nguoiDangTraLoi || daGui >= TOI_DA_MOI_NGAY) {
      viec.kq.ghi_chu = `${nguoiDangTraLoi ? 'Người phụ trách đang trả lời khách này nên công cụ không tự gửi.' : 'Đã đạt số tin tự gửi tối đa trong ngày.'} ${viec.kq.ghi_chu}`;
      await saveAt(viecPath(viec.ngay, viec.id), viec);
    } else {
      const lanDau = !luot.some((l) => l.vai === 'tro_ly');
      await gui(viec, { tin_nhan: lanDau ? `${GIOI_THIEU}\n\n${viec.kq.tin_nhan}` : viec.kq.tin_nhan, binh_luan: viec.kq.binh_luan }, 'tự động');
    }
  }
  return viec;
}

// Gửi thật ra Facebook. Từng phần gửi xong được ghi lại ngay để lần bấm sau không gửi trùng.
export async function gui(viec, nd, nguoiGui) {
  viec.daGui ||= {};
  viec.loi = '';
  const luu = () => saveAt(viecPath(viec.ngay, viec.id), viec);
  try {
    if (viec.kenh === 'binh_luan' && nd.binh_luan && !viec.daGui.binh_luan) {
      await meta.traLoiBinhLuan(viec.nguon, nd.binh_luan);
      viec.daGui.binh_luan = nd.binh_luan;
      await luu();
    }
    if (nd.tin_nhan && !viec.daGui.tin_nhan) {
      if (viec.kenh === 'binh_luan') await meta.nhanRieng(viec.nguon, nd.tin_nhan);
      else await meta.guiTin(viec.khach, nd.tin_nhan);
      viec.daGui.tin_nhan = nd.tin_nhan;
      await ghiLuot(viec.khach, `${viec.id}-tl`, 'tro_ly', nd.tin_nhan);
    }
    viec.trangThai = 'da_gui';
    viec.nguoiGui = nguoiGui;
  } catch (e) {
    console.error('Trợ lý gửi lỗi', e);
    viec.trangThai = 'cho_duyet';
    viec.loi = e.message;
  }
  await luu();
  return viec;
}

export const docViec = (ngay, id) => (/^\d{4}-\d\d-\d\d$/.test(ngay) && /^[0-9a-f]{20}$/.test(id) ? readAt(viecPath(ngay, id)) : null);
export async function boQua(viec) { viec.trangThai = 'bo_qua'; await saveAt(viecPath(viec.ngay, viec.id), viec); }
export async function viecGanDay(soNgay = 7) {
  const ds = await Promise.all(Array.from({ length: soNgay }, (_, i) => listRecords(`tro-ly/viec/${ngayVN(new Date(Date.now() - i * 864e5))}`)));
  return ds.flat().sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}
