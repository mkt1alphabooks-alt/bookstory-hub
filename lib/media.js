// Ảnh, video tác giả tải lên cho bài đăng. Lưu trong Vercel Blob (private), phục vụ qua /api/media.
export const LOCAL = process.env.LOCAL_STORE_DIR;
export const IMAGE_TYPES = ['image/webp', 'image/jpeg', 'image/png', 'image/gif'];
export const VIDEO_TYPES = ['video/mp4', 'video/webm', 'video/quicktime'];
export const MAX_IMAGE = 8 * 1024 * 1024;
// Trên Cloudflare, file đi qua máy chủ (giới hạn 100 MB mỗi yêu cầu) nên video tối đa 95 MB.
export const DIRECT_UPLOAD = !!LOCAL || process.env.STORAGE === 'r2';
export const MAX_VIDEO = (process.env.STORAGE === 'r2' ? 95 : 200) * 1024 * 1024;
export const MAX_IMAGES = 10;

export const mediaPrefix = (slug) => `postmedia/${slug}/`;
export const mediaUrl = (path) => `/api/media?p=${encodeURIComponent(path)}`;
export const isMediaPath = (p, slug) => typeof p === 'string' && p.startsWith(mediaPrefix(slug)) && /^[\w\-./]+$/.test(p) && !p.includes('..');

// Lọc danh sách media client gửi lên: đúng thư mục của tác giả, tối đa 10 ảnh và 1 video.
export function cleanMedia(list, slug) {
  if (!Array.isArray(list)) return [];
  const out = [];
  let imgs = 0, vids = 0;
  for (const m of list.slice(0, 12)) {
    if (!m || !isMediaPath(m.path, slug)) continue;
    if (m.type === 'image' && imgs < MAX_IMAGES) { imgs++; out.push({ type: 'image', path: m.path, w: +m.w || null, h: +m.h || null }); }
    else if (m.type === 'video' && vids < 1) { vids++; out.push({ type: 'video', path: m.path }); }
  }
  return out;
}
