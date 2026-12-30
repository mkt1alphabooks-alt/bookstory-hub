// Dựng trang dùng thử từ cùng bộ hướng dẫn và 99 câu hỏi với webhook: node scripts/tao-trang-thu.mjs <file ra>
import { readFileSync, writeFileSync } from 'node:fs';
const doc = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
const faq = JSON.stringify(JSON.parse(doc('../data/tro-ly/faq.json'))).replace(/</g, '\\u003c');
const nv = doc('../lib/tro-ly/nhacViec.js').replace(/^export /gm, '');
const logo = `data:image/png;base64,${readFileSync(new URL('logo-trang.png', import.meta.url)).toString('base64')}`;
writeFileSync(process.argv[2], doc('trang-thu.html').replace('__LOGO__', () => logo).replace('__FAQ__', () => faq).replace('__NHACVIEC__', () => nv));
