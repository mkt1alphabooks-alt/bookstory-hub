// Chạy: node tests/tro-ly.mjs  (dựng máy chủ Facebook và Claude giả, chạy app thật, không gọi ra ngoài)
import http from 'node:http';
import { spawn } from 'node:child_process';
import { createHmac } from 'node:crypto';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import assert from 'node:assert/strict';

const goi = [];
let traLoi = { hanh_dong: 'tra_loi', tin_nhan: 'Dạ có ạ.', binh_luan: 'Dạ có ạ, em đã nhắn chi tiết.', cau_so: [12], ghi_chu: 'Hỏi thể loại' };
let nhanLoi = false;
const gia = http.createServer((q, s) => {
  let b = ''; q.on('data', (d) => (b += d)); q.on('end', () => {
    const body = b ? JSON.parse(b) : null;
    goi.push({ url: q.url, method: q.method, body });
    s.setHeader('content-type', 'application/json');
    if (q.url.startsWith('/v1/messages')) return s.end(JSON.stringify({ id: 'm', type: 'message', role: 'assistant', model: 'x', stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify(traLoi) }], usage: { input_tokens: 1, output_tokens: 1 } }));
    if (nhanLoi && q.url.includes('/PAGE/messages')) { s.statusCode = 400; return s.end(JSON.stringify({ error: { message: 'ngoài 24 giờ' } })); }
    s.end(JSON.stringify(q.method === 'GET' ? { message: 'Bài giới thiệu Book Story' } : { id: '1' }));
  });
}).listen(4801);

const PORT = 4802, U = `http://localhost:${PORT}`;
const ngu = (ms) => new Promise((r) => setTimeout(r, ms));
let app;
async function chay(cheDo) {
  if (app) { process.kill(-app.pid); await ngu(800); }
  goi.length = 0;
  app = spawn('npx', ['next', 'start', '-p', PORT], { detached: true, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, NODE_OPTIONS: '--import ./tests/chuyen-huong.mjs', LOCAL_STORE_DIR: mkdtempSync(`${tmpdir()}/troly-`), ANTHROPIC_API_KEY: 'gia', ANTHROPIC_BASE_URL: 'http://localhost:4801', META_APP_SECRET: 'bi-mat', META_VERIFY_TOKEN: 'xac-minh', META_PAGE_TOKEN: 't', META_PAGE_ID: 'PAGE', META_APP_ID: 'APP', ADMIN_KEY: 'k', TRO_LY_CHE_DO: cheDo, TRO_LY_CHO_GOP_MS: '700' } });
  for (let i = 0; i < 60; i++) { try { await fetch(`${U}/api/meta/webhook`); return; } catch { await ngu(250); } }
  throw new Error('app không chạy');
}
const day = (entry, key = 'bi-mat') => { const raw = JSON.stringify({ object: 'page', entry: [{ id: 'PAGE', ...entry }] }); return fetch(`${U}/api/meta/webhook`, { method: 'POST', body: raw, headers: { 'x-hub-signature-256': `sha256=${createHmac('sha256', key).update(raw).digest('hex')}` } }); };
const tin = (mid, text, khach = 'A', them = {}) => day({ messaging: [{ sender: { id: khach }, recipient: { id: 'PAGE' }, timestamp: Date.now(), message: { mid, text, ...them } }] });
const echo = (mid, text, khach, app_id) => day({ messaging: [{ sender: { id: 'PAGE' }, recipient: { id: khach }, timestamp: Date.now(), message: { mid, text, is_echo: true, app_id } }] });
const bl = (id, text, from = { id: 'B', name: 'Khách B' }) => day({ changes: [{ field: 'feed', value: { item: 'comment', verb: 'add', comment_id: id, post_id: 'PAGE_1', from, message: text, created_time: Math.floor(Date.now() / 1000) } }] });
const gui = () => goi.filter((g) => g.method === 'POST' && !g.url.startsWith('/v1/'));
const claude = () => goi.filter((g) => g.url.startsWith('/v1/'));
const trang = async () => (await fetch(`${U}/quan-tri/tro-ly`, { headers: { cookie: 'bs_admin=k' } })).text();
const ok = (t) => console.log('đạt:', t);

try {
  await chay('tu_dong');
  assert.equal(await (await fetch(`${U}/api/meta/webhook?hub.mode=subscribe&hub.verify_token=xac-minh&hub.challenge=99`)).text(), '99');
  assert.equal((await fetch(`${U}/api/meta/webhook?hub.mode=subscribe&hub.verify_token=sai&hub.challenge=99`)).status, 403);
  assert.equal((await day({}, 'sai')).status, 401); ok('xác minh và chữ ký');

  await tin('m1', 'Mình viết tiểu thuyết hư cấu thì có nhận tư vấn ko ạ'); await ngu(150);
  await tin('m2', 'Hay chỉ nhận sách phi hư cấu.'); await tin('m2', 'Hay chỉ nhận sách phi hư cấu.'); await ngu(2000);
  assert.equal(claude().length, 1); assert.equal(gui().length, 1);
  const hoi = claude()[0].body.messages[0].content;
  assert.ok(hoi.includes('tiểu thuyết hư cấu') && hoi.includes('phi hư cấu'));
  assert.ok(gui()[0].body.message.text.includes('trả lời tự động')); ok('gộp tin liền nhau, không trả lời trùng, có tự giới thiệu');

  await bl('c1', 'Có nhận thơ không?'); await bl('c2', 'ad tự trả lời', { id: 'PAGE' }); await ngu(2000);
  assert.ok(goi.some((g) => g.url.includes('/c1/comments') && g.body?.message.includes('nhắn chi tiết')));
  assert.ok(goi.some((g) => g.body?.recipient?.comment_id === 'c1')); assert.ok(!goi.some((g) => g.url.includes('c2'))); ok('bình luận: trả lời công khai, nhắn riêng, bỏ qua page');

  goi.length = 0; await echo('e1', 'Chào anh, em là Xuyến', 'C', 'KHAC'); await tin('m3', 'Phí bao nhiêu?', 'C'); await ngu(2000);
  assert.equal(gui().length, 0); assert.ok((await trang()).includes('Người phụ trách đang trả lời')); ok('nhường khi người thật đang trả lời');

  goi.length = 0; traLoi = { ...traLoi, hanh_dong: 'chuyen_nguoi' }; await tin('m4', 'Tôi muốn hoàn phí', 'D'); await ngu(2000);
  assert.equal(gui().length, 0); assert.ok((await trang()).includes('hoàn phí')); ok('câu khó chờ người');
  goi.length = 0; traLoi = { ...traLoi, hanh_dong: 'tra_loi', tin_nhan: 'STK 0123456789012' }; await tin('m9', 'Cho xin số tài khoản', 'I'); await ngu(2000);
  assert.equal(gui().length, 0); traLoi.tin_nhan = 'STK 03101010147035'; await tin('m10', 'STK?', 'K'); await ngu(2000); assert.equal(gui().length, 1); ok('chặn số tài khoản lạ, cho qua số đúng');
  goi.length = 0; await day({ messaging: [{ sender: { id: 'E' }, timestamp: Date.now(), message: { mid: 'm5', attachments: [{ type: 'image' }] } }] }); await ngu(2000);
  assert.equal(claude().length + gui().length, 0); ok('khách gửi ảnh chờ người');
  goi.length = 0; nhanLoi = true; traLoi = { ...traLoi, hanh_dong: 'tra_loi' }; await tin('m6', 'Lỗi gửi', 'F'); await ngu(2000); nhanLoi = false;
  assert.ok((await trang()).includes('ngoài 24 giờ')); ok('gửi lỗi thì quay lại chờ duyệt');

  await chay('nhap'); await tin('m7', 'Phí?', 'G'); await ngu(2000);
  assert.equal(claude().length, 1); assert.equal(gui().length, 0); ok('chế độ nháp không gửi');
  assert.ok(!(await (await fetch(`${U}/quan-tri/tro-ly`)).text()).includes('Phí?')); ok('trang duyệt cần quyền quản trị');
  if (process.env.GIU) { console.log('giữ app'); await ngu(Number(process.env.GIU)); }
  await chay(''); await tin('m8', 'Phí?', 'H'); await ngu(1500);
  assert.equal(goi.length, 0); ok('mặc định tắt');
} finally { if (app) process.kill(-app.pid); gia.close(); }
