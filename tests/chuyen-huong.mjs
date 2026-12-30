// Chỉ dùng khi kiểm thử: chuyển lời gọi Facebook sang máy chủ giả.
const f = globalThis.fetch;
globalThis.fetch = (u, o) => f(typeof u === 'string' ? u.replace('https://graph.facebook.com', 'http://localhost:4801') : u, o);
