import { NextResponse } from 'next/server';
import { handleUpload } from '@vercel/blob/client';
import { canEdit, isAuthorSlug } from '@/lib/profile';
import { newId } from '@/lib/store';
import { LOCAL, IMAGE_TYPES, VIDEO_TYPES, MAX_IMAGE, MAX_VIDEO, mediaPrefix } from '@/lib/media';

const EXT = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png', 'image/gif': 'gif', 'video/mp4': 'mp4', 'video/webm': 'webm', 'video/quicktime': 'mov' };

// Tải thẳng từ trình duyệt lên Vercel Blob (không qua giới hạn 4,5 MB của máy chủ).
export async function POST(req) {
  if (LOCAL) return localUpload(req);
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: 'Yêu cầu không hợp lệ.' }, { status: 400 });
  try {
    const res = await handleUpload({
      request: req, body,
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        const { slug } = JSON.parse(clientPayload || '{}');
        if (!(await isAuthorSlug(slug)) || !(await canEdit(slug))) throw new Error('Bạn cần đăng nhập đúng tài khoản tác giả.');
        if (!pathname.startsWith(mediaPrefix(slug)) || pathname.includes('..')) throw new Error('Đường dẫn không hợp lệ.');
        const isVideo = /\.(mp4|webm|mov)$/i.test(pathname);
        return {
          allowedContentTypes: isVideo ? VIDEO_TYPES : IMAGE_TYPES,
          maximumSizeInBytes: isVideo ? MAX_VIDEO : MAX_IMAGE,
          addRandomSuffix: true,
        };
      },
      onUploadCompleted: async () => {},
    });
    return NextResponse.json(res);
  } catch (e) {
    return NextResponse.json({ error: e.message || 'Chưa tải lên được.' }, { status: 400 });
  }
}

// Chạy thử trên máy: nhận file trực tiếp và ghi ra đĩa.
async function localUpload(req) {
  const fd = await req.formData().catch(() => null);
  const file = fd?.get('file'); const slug = String(fd?.get('slug') || '');
  if (!file || !(await isAuthorSlug(slug)) || !(await canEdit(slug))) return NextResponse.json({ error: 'Bạn cần đăng nhập đúng tài khoản tác giả.' }, { status: 401 });
  const ext = EXT[file.type];
  const isVideo = VIDEO_TYPES.includes(file.type);
  if (!ext || file.size > (isVideo ? MAX_VIDEO : MAX_IMAGE)) return NextResponse.json({ error: 'File không đúng định dạng hoặc quá lớn.' }, { status: 400 });
  const path = `${mediaPrefix(slug)}${Date.now()}-${newId()}.${ext}`;
  const fs = await import('node:fs/promises');
  const full = `${LOCAL}/_media/${path}`;
  await fs.mkdir(full.slice(0, full.lastIndexOf('/')), { recursive: true });
  await fs.writeFile(full, Buffer.from(await file.arrayBuffer()));
  return NextResponse.json({ pathname: path });
}
