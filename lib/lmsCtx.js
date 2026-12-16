import { redirect } from 'next/navigation';
import { currentUser } from './session';
import { isAuthorSlug } from './profile';
import { people } from './people';
import { findPerson } from './members';
import { getAuthor, authors } from '@/data/authors';

// Tác giả chỉ làm việc trên hồ sơ của mình; quản trị, kinh doanh chọn tác giả bằng ?tg=
export async function lmsAuthor(sp, path) {
  const u = await currentUser();
  if (!u) redirect(`/dang-nhap?next=${path}`);
  const staff = u.role === 'quan-tri' || u.role === 'kinh-doanh';
  if (u.role !== 'tac-gia' && !staff) redirect('/lms');
  const slug = u.role === 'tac-gia' ? u.slug : ((await isAuthorSlug(sp?.tg)) ? sp.tg : authors[0].slug);
  const person = await findPerson(slug, { hidden: true });
  const name = getAuthor(slug)?.name || person?.name || slug;
  return { u, staff, slug, name, person, options: staff ? people : null };
}
