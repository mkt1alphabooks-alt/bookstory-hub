import { Top, Foot, PageHead } from '../_chrome';
import Icon from '../Icon';
import ManuscriptForm from './ManuscriptForm';
import Packages from './Packages';

export const metadata = { title: 'Gửi bản thảo' };
const steps = [
  ['Gửi bản thảo', 'Điền form, gửi link bản thảo hoặc đề cương.'],
  ['Đọc & chọn dòng sách', 'Biên tập viên đọc bản thảo, chọn dòng sách phù hợp: Sống, Omega+, MedInsights, Di sản, Alpha Books…'],
  ['Biên tập & thiết kế', 'Hoàn thiện nội dung, bìa, giấy phép xuất bản.'],
  ['Lên sóng & mở đặt trước', 'Book Story Podcast + chiến dịch đặt trước, W100 viết cảm nhận.'],
  ['In & ra mắt', 'Đủ ngưỡng thì in, giao sách và ra mắt tại Trạm BookStory.'],
];

const ICONS = ['mail', 'bookopen', 'palette', 'mic', 'rocket'];

export default function Submit() {
  return (
    <>
      <Top />
      <PageHead eyebrow="Dành cho tác giả cá nhân & tổ chức" title="Ai cũng có thể làm tác giả." aside={<div className="aw2"><div className="aw2-grid">{[['g-le-quoc-vinh-podcast', 'Lê Quốc Vinh', 4], ['g-tap3-nguyen-xuan-bach', 'Nguyễn Xuân Bách', 3], ['g-tap2-diem-hang', 'Diễm Hằng', 2], ['g-tap1-phan-ngoc-minh', 'Phan Ngọc Minh', 1]].map(([f, n, ep]) => <figure key={f}><img src={`/img/${f}.jpg`} alt={n} width="640" height="800" /><figcaption><span>Tập {ep}</span><b>{n}</b></figcaption></figure>)}</div><p className="aw2-note"><b>4 tác giả</b> đã kể câu chuyện cuốn sách của mình trên Book Story Podcast. Người tiếp theo có thể là bạn.</p></div>} lead="Alpha Books đồng hành từ bản thảo đến tay độc giả: biên tập, lên sóng Book Story Podcast, chiến dịch đặt trước và phân phối qua 4 Trạm BookStory." />
      <section className="block"><div className="wrap">
        <p className="eyebrow">Lộ trình xuất bản</p>
        <h2>5 bước từ bản thảo đến tay độc giả</h2>
        <ol className="flow five">{steps.map(([t, d], i) => (
          <li key={t} className={i === 3 ? 'hot' : ''}><i aria-hidden="true"><Icon n={ICONS[i]} /></i><span className="fn">{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p></li>
        ))}</ol>
      </div></section>
      <section className="block tint" id="goi"><div className="wrap">
        <p className="eyebrow">3 gói dịch vụ</p>
        <h2>Chọn gói phù hợp với cuốn sách của bạn</h2>
        <Packages />
        <div className="fair">
          <i aria-hidden="true"><Icon n="handshake" size={26} /></i>
          <div><h3>Minh bạch từ đầu</h3><p className="muted" style={{ margin: 0 }}>Nền tảng cung cấp hạ tầng, truyền thông nền và uy tín thương hiệu; tác giả là người bán hàng đầu tiên cho mạng lưới của chính mình. Nếu chiến dịch không đạt ngưỡng tối thiểu, hai bên chuyển sang phương án tác giả tự chi trả chi phí in.</p></div>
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
