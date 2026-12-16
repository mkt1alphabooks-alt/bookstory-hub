import { Top, Foot } from '../_chrome';
import Icon from '../Icon';
import Campaigns from '../_campaigns';
import { authors } from '@/data/authors';
import { allOpenCampaigns, CAMPAIGN_KINDS } from '@/lib/authorContent';

const vnd = (n) => (n || 0).toLocaleString('vi-VN') + ' đ';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Sách đặt trước', description: 'Đặt trước sách sắp in của tác giả Book Story. Sách vào in khi đủ số bản đặt trước.' };

const steps = [
  { icon: 'headphones', t: 'Nghe câu chuyện', d: 'Tác giả kể hành trình viết sách trên Book Story Podcast.' },
  { icon: 'bookmark', t: 'Chọn gói đặt trước', d: 'Tiêu chuẩn, Tri kỷ, Đồng hành hoặc Đặc biệt.' },
  { icon: 'printer', t: 'Đủ số bản, sách vào in', d: 'Thanh tiến độ cập nhật theo từng đơn đặt.' },
  { icon: 'box', t: 'Nhận sách', d: 'Giao tận nhà hoặc nhận tại cửa hàng Alpha Books.' },
];

export default async function Preorder() {
  const tiers = authors[0]?.tiers || [];
  const opened = await allOpenCampaigns();
  return (
    <>
      <Top />
      <section className="hero"><div className="wrap">
        <div className="copy">
          <p className="eyebrow">Sách đặt trước</p>
          <h1>Đặt trước hôm nay, sách vào in khi đủ người&nbsp;đọc.</h1>
          <p className="lead">Những cuốn sách đã hoàn thiện bản thảo, đang chờ đủ số bản đặt trước để in lần đầu. Người đặt sớm có chữ ký tác giả, tên in trong sách và gặp riêng tác giả.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <a className="btn" href="#dang-mo">Xem sách đang mở</a>
            <a className="btn btn-ghost" href="/gay-quy" style={{ color: '#fff' }}>Dự án đang gây quỹ</a>
          </div>
        </div>
        <div className="media"><img className="cover" src={authors[0].book.cover} alt={`Bìa sách ${authors[0].book.title}`} style={{ maxWidth: 360, margin: '0 auto' }} /></div>
      </div></section>

      <section className="block" id="dang-mo"><div className="wrap">
        <p className="eyebrow">Đang mở đặt trước</p>
        <h2>Chọn cuốn sách bạn muốn góp phần đưa ra đời</h2>
        <div style={{ marginTop: 22 }}><Campaigns showUpcoming={false} /></div>
      </div></section>

      <section className="block tint" id="tac-gia-mo"><div className="wrap">
        <p className="eyebrow">Tác giả tự mở</p>
        <h2>Đặt trước tái bản và sách mới của tác giả</h2>
        <p className="muted" style={{ marginTop: 0 }}>Tác giả tự mở đợt in giới hạn: đủ 50–100 cuốn là Alpha Books in và giao, kèm chữ ký hoặc lời tựa mới.</p>
        {opened.length === 0 ? (
          <div className="ap-empty" style={{ marginTop: 16 }}><Icon n="printer" size={28} /><p>Chưa có đợt nào đang mở. Bạn là tác giả? <a href="/dang-nhap?next=/lms/dat-truoc">Đăng nhập để mở đặt trước tái bản</a>.</p></div>
        ) : (
          <div className="bookgrid" style={{ marginTop: 20 }}>{opened.map((c) => {
            const pc = Math.min(100, Math.round((c.copies / c.threshold) * 100));
            return (
              <a key={c.id} href={`/tac-gia/${c.slug}#c-${c.id}`} className="card bookcard">
                <div className="coverbox">{c.cover ? <img className="cover" src={c.cover} alt={`Bìa sách ${c.bookTitle}`} /> : <div className="cat-ph big"><b>{c.bookTitle}</b></div>}</div>
                <div className="bookbody">
                  <p className="bc-status" style={{ color: 'var(--red)' }}>{CAMPAIGN_KINDS[c.kind]}</p>
                  <h3 className="bc-title">{c.bookTitle}</h3>
                  <p className="bc-author">{c.authorName}</p>
                  <p className="bc-meta">{vnd(c.price)} / cuốn · Hạn {c.deadline.split('-').reverse().join('/')}</p>
                  <div className="bc-bottom"><div className="bar" style={{ height: 8 }}><div style={{ width: `${pc}%` }} /></div><span className="bc-cta" style={{ color: 'var(--ink)', fontWeight: 500 }}>{c.copies}/{c.threshold} cuốn để vào in</span></div>
                </div>
              </a>
            );
          })}</div>
        )}
      </div></section>

      <section className="block tint"><div className="wrap">
        <h2>Đặt trước hoạt động thế nào?</h2>
        <div className="gq-steps">{steps.map((s, i) => <div key={s.t} className="hm-goal"><i><Icon n={s.icon} /></i><b>{String(i + 1).padStart(2, '0')}. {s.t}</b><span>{s.d}</span></div>)}</div>
      </div></section>

      <section className="block dark" id="cac-goi"><div className="wrap">
        <h2>Bốn gói đặt trước</h2>
        <p className="muted" style={{ marginTop: 0 }}>Giá cụ thể hiển thị trên trang của từng cuốn sách.</p>
        <div className="packs packs4">
          {tiers.map((t) => (
            <div key={t.id} className={`pack${t.hot ? ' hot' : ''}`}>
              {t.hot && <span className="pk-badge">Được chọn nhiều</span>}
              <i><Icon n={t.special ? 'gift' : t.id === 'tri-ky' ? 'pen' : t.id === 'dong-hanh' ? 'users' : 'bookmark'} /></i>
              <h3>{t.name}</h3>
              <ul>{t.perks.map((p) => <li key={p}><Icon n="check" size={16} />{p}</li>)}</ul>
            </div>
          ))}
        </div>
      </div></section>

      <section className="block"><div className="wrap" style={{ maxWidth: 860 }}>
        <h2>Hỏi đáp</h2>
        <details><summary>Nếu sách không đủ số bản đặt trước thì sao?</summary><p>Chính sách xử lý đơn đang được Alpha Books hoàn thiện và sẽ công bố trước khi nhận thanh toán.</p></details>
        <details><summary>Khi nào tôi nhận được sách?</summary><p>Thời gian dự kiến ghi trên trang của từng cuốn sách. Bạn nhận thông báo ở từng mốc: đủ số bản, vào in, sẵn sàng giao.</p></details>
        <details><summary>Doanh nghiệp đặt số lượng lớn chọn gói nào?</summary><p>Gói Đặc biệt, từ 50 bản, dành cho cả cá nhân và doanh nghiệp. Xem <a href="/dich-vu#goi-dac-biet">quyền lợi Gói Đặc biệt</a>.</p></details>
      </div></section>
      <Foot />
    </>
  );
}
