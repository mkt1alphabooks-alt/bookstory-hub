import Icon from '../Icon';
import AuthorPicker from './AuthorPicker';

// Đầu trang chung cho các phần việc của tác giả trong LMS.
export default function LmsHead({ eyebrow, title, sub, slug, staff, options, path }) {
  return (
    <section className="dash-hero lms-hero"><div className="wrap">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="dh-title">{title}</h1>
      {sub && <p className="dh-sub">{sub}</p>}
      {staff && options && (
        <AuthorPicker options={options} slug={slug} path={path} />
      )}
      <nav className="ed-tabs">
        <a href={`/lms/ho-so${staff ? `?tg=${slug}` : ''}`}><Icon n="pen" size={16} /> Hồ sơ</a>
        <a href={`/lms/bai-viet${staff ? `?tg=${slug}` : ''}`}><Icon n="list" size={16} /> Bài viết</a>
        <a href={`/lms/dat-truoc${staff ? `?tg=${slug}` : ''}`}><Icon n="printer" size={16} /> Đặt trước & tái bản</a>
        <a href="/lms/cong-dong"><Icon n="users" size={16} /> Tường tác giả khác</a>
        <a href={`/tac-gia/${slug}`} target="_blank" rel="noopener noreferrer"><Icon n="bookopen" size={16} /> Trang công khai</a>
        <a href="/lms"><Icon n="list" size={16} /> Khu làm việc</a>
      </nav>
    </div></section>
  );
}
