import { Link } from 'react-router-dom';
import { chapterPath } from '../../content';
import type { Publication } from '../../content';

export function ChapterNavigation({ post, index }: { post: Publication; index: number }) {
  return (
    <nav
        aria-label='Navegação entre capítulos'
        className='slide-navigation'
        title='Use as teclas esquerda e direita para trocar de capítulo'
      >
        {index > 0 ? (
          <Link className='slide-prev' to={chapterPath(post, post.chapters[index - 1])}>
            <span>Anterior</span>
          </Link>
        ) : (
          <Link className='slide-prev' to='/'>
            <span>Voltar ao Theos</span>
            
          </Link>
        )}
        <div className='slide-dots' aria-label='Escolher capítulo'>
          {post.chapters.map((c, i) => (
            <Link
              key={c.slug}
              to={chapterPath(post, c)}
              aria-label={`Capítulo ${i + 1}: ${c.title}`}
              aria-current={index === i ? 'page' : undefined}
            >
              <span />
              <small>{String(i + 1).padStart(2, '0')}</small>
            </Link>
          ))}
        </div>
        {index < post.chapters.length - 1 ? (
          <Link className='slide-next' to={chapterPath(post, post.chapters[index + 1])}>
            <span>Próximo capítulo <b aria-hidden="true">✦</b></span>
          </Link>
        ) : (
          <Link className='slide-next' to='/'>
            <span>Concluir a jornada <b aria-hidden="true">✦</b></span>
            
          </Link>
        )}
      </nav>
  );
}
