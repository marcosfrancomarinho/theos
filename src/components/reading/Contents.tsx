import { Link } from 'react-router-dom';
import { chapterPath } from '../../content';
import type { Publication } from '../../content';

export function Contents({ post, current }: { post: Publication; current?: number }) {
  return (
    <nav aria-label='Capítulos da publicação'>
      <p className='eyebrow mb-5'>NESTA JORNADA</p>
      <ol className='space-y-1'>
        {post.chapters.map((chapter, i) => (
          <li key={chapter.slug}>
            <Link
              to={chapterPath(post, chapter)}
              aria-current={current === i ? 'page' : undefined}
              className={`flex gap-4 border-l py-3 pl-4 text-sm leading-relaxed ${current === i ? 'border-amber-100 bg-amber-100/5 text-amber-100' : 'border-white/10 text-stone-400 hover:text-white'}`}
            >
              <span className='text-xs opacity-60'>{String(i + 1).padStart(2, '0')}</span>
              {chapter.title}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
