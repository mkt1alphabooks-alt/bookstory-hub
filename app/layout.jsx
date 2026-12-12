import './globals.css';
import { Montserrat, Be_Vietnam_Pro, Playfair_Display } from 'next/font/google';

const heading = Montserrat({ subsets: ['latin', 'vietnamese'], weight: ['600', '700', '800'], variable: '--font-heading' });
const display = Playfair_Display({ subsets: ['latin', 'vietnamese'], weight: ['500', '600', '700'], style: ['normal', 'italic'], variable: '--font-display' });
const body = Be_Vietnam_Pro({ subsets: ['latin', 'vietnamese'], weight: ['400', '500', '600', '700'], variable: '--font-body' });

export const metadata = {
  title: { default: 'BookStory Hub – Đặt trước & Đồng hành Xuất bản', template: '%s · BookStory Hub' },
  description: 'Nền tảng Đặt trước & Đồng hành Xuất bản của Alpha Books. Nghe câu chuyện trên Book Story Podcast, đặt trước cuốn sách.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi" className={`${heading.variable} ${body.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
