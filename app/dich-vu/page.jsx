import { Top, Foot } from '../_chrome';
import Icon from '../Icon';
import { alpha, services, journey, highlights, register } from '@/data/site';
import { authors } from '@/data/authors';

export const metadata = { title: 'Dịch vụ xuất bản', description: 'Chắp bút, biên tập, thiết kế, xin giấy phép, in ấn, phân phối, truyền thông và số hoá tri thức cùng Alpha Books.' };

export default function Services() {
  const special = authors[0]?.tiers.find((t) => t.special);
  return (
    <>
      <Top />
      <section className="hero"><div className="wrap">
        <div className="copy">
          <p className="eyebrow">Dịch vụ xuất bản · Alpha Books</p>
          <h1>Bạn kể câu chuyện. Chúng tôi làm thành&nbsp;sách.</h1>
          <p className="lead">Trung tâm Tư vấn &amp; Hợp tác xuất bản của Alpha Books đồng hành từ bản thảo, chắp bút, biên tập, in ấn đến phát hành và truyền thông. Thời gian trọn gói không quá 3 tháng.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <a className="btn" href="/gui-ban-thao">Gửi bản thảo hoặc ý tưởng</a>
            <a className="btn btn-ghost" href="#goi-dac-biet" style={{ color: '#fff' }}>Gói Đặc biệt</a>
          </div>
        </div>
        <div className="media"><img src="/img/tram/studio.jpg" alt="Studio ghi hình Book Story" width="1200" height="900" /></div>
      </div></section>

      <section className="block" id="dich-vu"><div className="wrap">
        <p className="eyebrow">4 nhóm dịch vụ</p>
        <h2>Trọn gói hoặc từng phần, tuỳ bạn cần</h2>
        <div className="sv-grid">
          {services.map((s) => (
            <div key={s.id} id={s.id} className="card sv-card"><i><Icon n={s.icon} /></i><h3>{s.name}</h3><p>{s.lead}</p>
              <ul>{s.items.map((x) => <li key={x}><Icon n="check" size={16} />{x}</li>)}</ul></div>
          ))}
        </div>
      </div></section>

      <section className="block tint" id="hanh-trinh"><div className="wrap">
        <p className="eyebrow">Hành trình xuất bản</p>
        <h2>7 bước, tổng thời gian không quá 3 tháng</h2>
        <ol className="sv-steps">{journey.map((j) => <li key={j.t}><b>{j.t}</b>{j.d && <span>{j.d}</span>}</li>)}</ol>
      </div></section>

      <section className="block dark"><div className="wrap">
        <p className="eyebrow">Vì sao chọn Alpha Books</p>
        <h2>20 năm làm sách cùng chuyên gia và doanh nhân</h2>
        <div className="sv-why">{alpha.why.map((w) => <div key={w.t}><b>{w.t}</b><span className="muted">{w.d}</span></div>)}</div>
        <div className="hm-stats" style={{ marginTop: 30 }}>{alpha.stats.map((s) => <div key={s.t} style={{ borderColor: '#FF7A80' }}><b style={{ color: '#fff' }}>{s.n}</b><span style={{ color: '#E3D6D6' }}>{s.t}</span></div>)}</div>
      </div></section>

      <section className="block"><div className="wrap">
        <p className="eyebrow">Dự án tiêu biểu</p>
        <h2>Sách của cá nhân, chuyên gia, doanh nhân và tổ chức</h2>
        <div className="hm-hl" style={{ marginTop: 22 }}>
          {highlights.map((h) => <div key={h.who} className="card hm-hlc"><b className="hm-btitle">{h.title}</b><span className="hm-who">{h.who}</span><span className="muted">{h.role}</span>{h.copies && <span className="hm-note"><b>{h.copies}</b></span>}</div>)}
        </div>
      </div></section>

      <section className="block" id="dang-ky"><div className="wrap sv-special">
        <div>
          <p className="eyebrow">Đăng ký Book Story</p>
          <h2>Có ý tưởng sách? Bắt đầu bằng một buổi tư vấn</h2>
          <p className="muted">Dành cho mọi cá nhân, gia đình, tổ chức, không cần là người viết chuyên nghiệp.</p>
          <ul className="gq-list">{register.items.map((x) => <li key={x}><Icon n="check" size={16} />{x}</li>)}</ul>
          <p style={{ margin: '14px 0 4px' }}><b>Phí: {register.fee}</b></p>
          <p className="muted" style={{ marginTop: 0, fontSize: 14 }}>{register.note}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <a className="btn" href={register.url} target="_blank" rel="noopener noreferrer">Đăng ký trên bookstory.alphabooks.vn</a>
            <a className="btn btn-ghost" style={{ color: 'var(--red)', borderColor: 'var(--red)' }} href="/gui-ban-thao">Gửi bản thảo</a>
          </div>
        </div>
        <div><img src="/img/dn/talk.jpg" alt="Buổi trò chuyện Book Story" loading="lazy" /></div>
      </div></section>

      <section className="block tint" id="goi-dac-biet"><div className="wrap sv-special">
        <div>
          <p className="eyebrow">Gói Đặc biệt</p>
          <h2>Cho cá nhân hoặc doanh nghiệp đặt số lượng lớn</h2>
          <p className="muted">{special?.desc || 'Đặt sách số lượng lớn làm quà tặng, kèm talk riêng với tác giả.'} Doanh nghiệp hay cá nhân đều là khách hàng của Book Story, chọn chung gói này.</p>
          <ul className="hm-awards" style={{ listStyle: 'none', display: 'grid', gap: 8 }}>
            {(special?.perks || []).map((p) => <li key={p} style={{ display: 'flex', gap: 8 }}><Icon n="check" size={16} />{p}</li>)}
          </ul>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 18 }}>
            <a className="btn" href="/dat-truoc">Chọn sách và đặt Gói Đặc biệt</a>
            <a className="btn btn-ghost" style={{ color: "var(--red)", borderColor: "var(--red)" }} href={`mailto:${alpha.contact.email}?subject=Gói Đặc biệt Book Story`}>Gửi yêu cầu báo giá</a>
          </div>
        </div>
        <div><img src="/img/dn/qua-tang-1.jpg" alt="Sách làm quà tặng" loading="lazy" /></div>
      </div></section>

      <section className="block cta" id="lien-he"><div className="wrap">
        <h2>Liên hệ Trung tâm Tư vấn &amp; Hợp tác xuất bản</h2>
        <ul className="sv-contact">
          <li><Icon n="mail" size={18} /><a href={`mailto:${alpha.contact.email}`} style={{ color: '#fff' }}>{alpha.contact.email}</a></li>
          <li><Icon n="chat" size={18} />{alpha.contact.hotline} ({alpha.contact.person})</li>
          <li><Icon n="bookopen" size={18} /><a href={alpha.contact.web} target="_blank" rel="noopener noreferrer" style={{ color: '#fff' }}>hoptacxuatban.alphabooks.vn</a></li>
        </ul>
        <a className="btn" href="/gui-ban-thao" style={{ marginTop: 20, display: 'inline-block' }}>Gửi bản thảo của bạn</a>
      </div></section>
      <Foot />
    </>
  );
}
