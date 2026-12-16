'use client';
import { useEffect, useState } from 'react';

// Báo đợt đặt trước tái bản đang mở cho cuốn sách này (tác giả tự mở trong khu làm việc).
export default function BookCampaign({ book }) {
  const [c, setC] = useState(null);
  useEffect(() => {
    fetch(`/api/campaigns?book=${encodeURIComponent(book)}`).then((r) => r.json()).then((j) => setC(j.campaigns?.[0] || null)).catch(() => {});
  }, [book]);
  if (!c) return null;
  return (
    <a className="bk-camp" href={`/tac-gia/${c.slug}#c-${c.id}`}>
      <b>Tác giả đang mở đặt trước tái bản</b>
      <span>{c.copies}/{c.threshold} cuốn · {c.price.toLocaleString('vi-VN')} đ · có quyền lợi riêng →</span>
    </a>
  );
}
