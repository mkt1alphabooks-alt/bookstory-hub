// Dữ liệu mẫu cho bản xem thử báo cáo. Tên, số điện thoại đều là giả, không phải khách thật.
const names = ['Nguyễn Minh An', 'Trần Thu Hà', 'Lê Hoàng Nam', 'Phạm Ngọc Lan', 'Vũ Đức Huy', 'Đỗ Thanh Tâm', 'Bùi Phương Linh', 'Hoàng Quốc Bảo', 'Ngô Mai Anh', 'Đặng Tuấn Kiệt', 'Phan Hải Yến', 'Trịnh Văn Long'];
export function demoOrders(a) {
  const tiers = a.tiers.map((t) => t.id);
  const picks = a.pickup.map((p) => p.id);
  const qty = [1, 2, 1, 3, 1, 5, 2, 1, 10, 1, 2, 4];
  const base = Date.UTC(2026, 11, 1, 3);
  return names.map((name, i) => ({
    id: `demo${i}`,
    code: `BS-MAU${String(i + 1).padStart(2, '0')}`,
    createdAt: new Date(base + i * 0.9 * 86400000 + (i % 3) * 3600000).toISOString(),
    name,
    phone: `09xx xxx ${String(100 + i * 7).slice(-3)}`,
    email: '',
    tier: tiers[i % tiers.length],
    quantity: qty[i],
    pickup: picks[i % picks.length],
    address: picks[i % picks.length] === 'giao-tan-nha' ? 'Dữ liệu mẫu' : '',
    note: '',
  })).sort((x, y) => (x.createdAt < y.createdAt ? 1 : -1));
}
export function demoB2B(a) {
  return [
    { id: 'mau01', createdAt: '2026-12-08T04:00:00.000Z', types: ['qua-tang'], company: 'Công ty mẫu A', contactName: 'Người liên hệ mẫu', role: 'Trưởng phòng Nhân sự', phone: '09xx xxx 201', email: '', quantity: 120, timing: 'Tết 2027', note: 'In logo, thiệp chúc Tết' },
    { id: 'mau02', createdAt: '2026-12-10T07:30:00.000Z', types: ['talk', 'qua-tang'], company: 'Công ty mẫu B', contactName: 'Người liên hệ mẫu', role: 'Giám đốc Marketing', phone: '09xx xxx 202', email: '', quantity: 60, timing: 'Quý 1/2027', note: 'Talk 60 phút cho đội ngũ' },
  ];
}
export function demoTalkSubs() {
  return ['Lý Thanh Mai', 'Cao Minh Đức', 'Tạ Bích Ngọc'].map((name, i) => ({ id: `t${i}`, name, contact: `09xx xxx 30${i}`, createdAt: `2026-12-1${i}T02:00:00.000Z` }));
}
