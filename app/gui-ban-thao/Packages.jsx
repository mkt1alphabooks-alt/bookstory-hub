'use client';
import { useState } from 'react';

const feats = [
  ['Biên tập nội dung', 1], ['Thiết kế bìa & dàn trang', 1], ['Giấy phép xuất bản', 1],
  ['Lên sóng Book Story Podcast', 2], ['Trang đặt trước riêng cho tác giả', 2], ['Báo cáo đặt hàng riêng', 2],
  ['Sự kiện ra mắt sách', 3], ['Phân phối tại 4 Trạm BookStory', 3],
];
const packs = [
  { id: 1, name: 'Gói 1', sub: 'Xuất bản', d: 'Cho tác giả đã có kênh riêng, cần một cuốn sách chỉn chu, đúng chuẩn xuất bản.' },
  { id: 2, name: 'Gói 2', sub: 'Xuất bản + Lên sóng', d: 'Thêm câu chuyện trên Book Story Podcast, trang đặt trước và báo cáo đặt hàng riêng.', hot: true },
  { id: 3, name: 'Gói 3', sub: 'Trọn hành trình', d: 'Thêm sự kiện ra mắt và phân phối tại 4 Trạm BookStory ở Hà Nội và TP.HCM.' },
];

export default function Packages() {
  const [sel, setSel] = useState(2);
  const p = packs.find((x) => x.id === sel);
  function choose() {
    const s = document.querySelector('select[name="plan"]');
    if (s) { s.value = p.name; s.dispatchEvent(new Event('change', { bubbles: true })); }
    document.getElementById('form')?.scrollIntoView({ behavior: 'smooth' });
  }
  return (
    <div className="pk">
      <div className="pk-tabs" role="tablist">
        {packs.map((x) => (
          <button key={x.id} role="tab" aria-selected={sel === x.id} className={`pk-tab${sel === x.id ? ' on' : ''}`} onClick={() => setSel(x.id)}>
            {x.hot && <span className="pk-hot">Được chọn nhiều</span>}
            <b>{x.name}</b><span>{x.sub}</span>
            <em>{feats.filter(([, lv]) => lv <= x.id).length} hạng mục</em>
          </button>
        ))}
      </div>
      <div className="pk-panel" role="tabpanel">
        <div className="pk-head">
          <div><p className="eyebrow" style={{ margin: '0 0 6px' }}>{p.name} · {p.sub}</p><p className="pk-d">{p.d}</p></div>
          <button className="btn" onClick={choose}>Chọn {p.name} và gửi bản thảo</button>
        </div>
        <ul className="pk-list">
          {feats.map(([f, lv]) => (
            <li key={f} className={lv <= sel ? 'yes' : 'no'}><i aria-hidden="true">{lv <= sel ? '✓' : '–'}</i>{f}{lv > sel && <small>có từ Gói {lv}</small>}</li>
          ))}
        </ul>
        <p className="note" style={{ margin: '14px 0 0' }}>Tên và giá từng gói đang được Alpha Books hoàn thiện. Gửi bản thảo để nhận tư vấn và báo giá.</p>
      </div>
    </div>
  );
}
