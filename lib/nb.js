// Giữ các từ ghép tiếng Việt không bị tách dòng trong tiêu đề.
const pairs = ['Công nghiệp', 'văn hóa', 'Văn hóa', 'Kinh tế', 'kinh tế', 'sáng tạo', 'Hỏi – đáp', 'Quản trị', 'hiệu suất', 'lãng mạn', 'Quyết liệt', 'chính mình', 'đang ấp ủ', 'đặt trước', 'ra đời', 'tác giả', 'cuốn sách', 'Diễm Hằng', 'Lê Quốc Vinh', 'Nguyễn Xuân Bách', 'Phan Ngọc Minh'];
export function nb(t = '') { return pairs.reduce((s, p) => s.split(p).join(p.replace(/ /g, '\u00A0')), t); }
