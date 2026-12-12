import { Top, Foot, PageHead } from '../_chrome';
import ManuscriptForm from './ManuscriptForm';

export const metadata = { title: 'Gửi bản thảo' };
const steps = [
  ['Gửi bản thảo', 'Điền form, gửi link bản thảo hoặc đề cương.'],
  ['Đọc & chọn dòng sách', 'Biên tập viên đọc bản thảo, chọn dòng sách phù hợp: Sống, Omega+, MedInsights, Di sản, Alpha Books…'],
  ['Biên tập & thiết kế', 'Hoàn thiện nội dung, bìa, giấy phép xuất bản.'],
  ['Lên sóng & mở đặt trước', 'Book Story Podcast + chiến dịch đặt trước, W100 viết cảm nhận.'],
  ['In & ra mắt', 'Đủ ngưỡng thì in, giao sách và ra mắt tại Trạm BookStory.'],
];

export default function Submit() {
  return (
    <>
      <Top />
      <PageHead eyebrow="Dành cho tác giả cá nhân & tổ chức" title="Ai cũng có thể làm tác giả." aside={<ol className="miniroad">{steps.map(([t], i) => <li key={t}><i>{i + 1}</i>{t}</li>)}</ol>} lead="Alpha Books đồng hành từ bản thảo đến tay độc giả: biên tập, lên sóng Book Story Podcast, chiến dịch đặt trước và phân phối qua 4 Trạm BookStory." />
      <section className="block"><div className="wrap">
        <h2>Lộ trình xuất bản</h2>
        <div className="steps">{steps.map(([t, d], i) => (
          <div className="step" key={t}><span className="n">{String(i + 1).padStart(2, '0')}</span><h3 style={{ fontSize: 17, margin: '4px 0' }}>{t}</h3><p className="muted" style={{ margin: 0, fontSize: 15 }}>{d}</p></div>
        ))}</div>
      </div></section>
      <section className="block tint"><div className="wrap">
        <h2>3 gói dịch vụ</h2>
        <p className="muted" style={{ marginTop: 0 }}>Tên, phạm vi và giá từng gói đang được Alpha Books hoàn thiện.</p>
        <div className="grid">
          <div className="card"><h3>Gói 1</h3><p className="muted">Biên tập, thiết kế, xuất bản.</p></div>
          <div className="card" style={{ borderColor: 'var(--red)', borderWidth: 2 }}><h3>Gói 2</h3><p className="muted">Gói 1 + lên sóng Book Story Podcast + trang đặt trước riêng và báo cáo đặt hàng riêng.</p></div>
          <div className="card"><h3>Gói 3</h3><p className="muted">Gói 2 + sự kiện ra mắt + phân phối tại 4 Trạm BookStory.</p></div>
        </div>
        <div className="card" style={{ marginTop: 20 }}>
          <h3 style={{ fontSize: 18, marginBottom: 6 }}>Minh bạch từ đầu</h3>
          <p className="muted" style={{ margin: 0 }}>Nền tảng cung cấp hạ tầng, truyền thông nền và uy tín thương hiệu; tác giả là người bán hàng đầu tiên cho mạng lưới của chính mình. Nếu chiến dịch không đạt ngưỡng tối thiểu, hai bên chuyển sang phương án tác giả tự chi trả chi phí in.</p>
        </div>
      </div></section>
      <section className="block" id="form"><div className="wrap" style={{ maxWidth: 860 }}>
        <h2>Gửi bản thảo của bạn</h2>
        <ManuscriptForm />
      </div></section>
      <Foot />
    </>
  );
}
