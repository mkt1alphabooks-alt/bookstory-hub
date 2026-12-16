// Đường dẫn công khai về tác giả, theo slug hồ sơ. Chỉ đưa link đã mở kiểm tra được: trang chính thức, bài báo về tác giả và cuốn sách.
// kind: 'web' (trang chính thức) | 'bao' (bài báo) | 'facebook' | 'instagram' | 'youtube' | 'tiktok' | 'linkedin'
// Tác giả tự bổ sung mạng xã hội của mình trong khu làm việc.
export const links = {
  'le-quoc-vinh': [{ kind: 'web', t: 'Hồ sơ giảng viên VinUni', u: 'https://vinuni.edu.vn/people/le-quoc-vinh-phd/' }],
  'nguyen-xuan-bach': [{ kind: 'web', t: 'Gitiho', u: 'https://gitiho.com/' }],
  'diem-hang': [
    { kind: 'bao', t: 'Báo Nhân Dân: Nữ diễn viên Diễm Hằng và lớp học vẽ', u: 'https://nhandan.vn/nu-dien-vien-diem-hang-va-lop-hoc-ve-truyen-cam-hung-cho-tre-em-post922930.html' },
    { kind: 'bao', t: 'Báo Quốc tế: Diễm Hằng giúp trẻ em kể chuyện bằng sắc màu', u: 'https://baoquocte.vn/diem-hang-nhat-ky-vang-anh-giup-tre-em-ke-chuyen-bang-sac-mau-va-ngon-ngu-the-gioi-408285.html' },
  ],
  'doan-van-binh': [
    { kind: 'web', t: 'CEO Group: Ra mắt sách “Từ Việt Nam đến 90° Nam”', u: 'https://ceogroup.com.vn/ra-mat-sach-tu-viet-nam-den-90-nam-cua-tac-gia-doan-van-binh/' },
    { kind: 'bao', t: 'Báo Đầu tư: Ra mắt sách “Từ Việt Nam đến 90° Nam”', u: 'https://baodautu.vn/ra-mat-sach-tu-viet-nam-den-90-nam-cua-doanh-nhan-doan-van-binh-d589318.html' },
    { kind: 'bao', t: 'Reatimes: Ai cũng cần một “90° Nam” cho riêng mình', u: 'https://reatimes.vn/ts-ls-doan-van-binh-ra-mat-cuon-sach-tu-viet-nam-den-90-nam-ai-cung-can-mot-90-nam-cho-rieng-minh-202260507151754089.htm' },
    { kind: 'bao', t: 'VTC News: Chiêm nghiệm ở Nam Cực', u: 'https://vtcnews.vn/doanh-nhan-doan-van-binh-va-chiem-nghiem-o-nam-cuc-goi-mo-cach-hanh-xu-voi-thien-nhien-ar1016791.html' },
    { kind: 'bao', t: 'Tiền Phong: Mang cờ Tổ quốc đến hai địa cực', u: 'https://tienphong.vn/nguoi-viet-nam-mang-co-to-quoc-den-hai-dia-cuc-khong-co-noi-nao-la-tan-cung-doi-voi-mot-giac-mo-post1864678.tpo' },
    { kind: 'bao', t: 'TheLeader: Chủ tịch CEO Group viết sách về hang động lớn nhất thế giới', u: 'https://theleader.vn/chu-tich-ceo-group-viet-sach-ve-hang-dong-lon-nhat-the-gioi-va-bay-bai-hoc-quan-tri-rut-ra-tu-long-dat-d48075.html' },
  ],
  'dzongsar-jamyang-khyentse': [
    { kind: 'web', t: 'Siddhartha’s Intent: tiểu sử', u: 'https://siddharthasintent.org/rinpoche-bio' },
    { kind: 'web', t: 'Khyentse Foundation: nhà sáng lập', u: 'https://khyentsefoundation.org/who-we-are/our-founder/' },
  ],
  'luong-thi-van': [
    { kind: 'web', t: 'Netabooks: Tự lãnh đạo', u: 'https://www.netabooks.vn/tu-lanh-dao-lam-chu-ban-than-tao-gia-tri-xay-dung-cuoc-doi-ben-vung-luong-thi-van' },
    { kind: 'web', t: 'Netabooks: Cẩm nang tự học tài chính cá nhân', u: 'https://www.netabooks.vn/cam-nang-tu-hoc-tai-chinh-ca-nhan-luong-thi-van' },
  ],
};
export const linksOf = (slug) => links[slug] || [];
