import { useEffect, useRef } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import Markdown from 'react-markdown';
import { chapterPath, publications } from '../content';
import { NotFoundPage } from './NotFoundPage';
import { AstroFigure } from '../components/reading/AstroFigure';
import { ReadingTools } from '../components/reading/ReadingTools';
import { Contents } from '../components/reading/Contents';
import { CosmicScale } from '../components/reading/CosmicScale';
import { SufferingImages } from '../components/reading/SufferingImages';
import { PlanetEstimate } from '../components/reading/PlanetEstimate';
import { ReadingText } from '../components/reading/ReadingText';
import { InfinityStars } from '../components/reading/InfinityStars';
import { ChapterNavigation } from '../components/reading/ChapterNavigation';

export function ChapterPage() {
  const { slug, chapterSlug } = useParams();
  const navigate = useNavigate();
  const post = publications.find((p) => p.slug === slug);
  const resolvedSlug = post?.chapterRedirects?.[chapterSlug ?? ''] ?? chapterSlug;
  const index = post?.chapters.findIndex((c) => c.slug === resolvedSlug) ?? -1;
  const chapter = post?.chapters[index];
  const touch = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => {
    document.title = chapter && post ? `${chapter.title} — ${post.title} — Theos` : 'Página não encontrada — Theos';
  }, [chapter, post]);
  useEffect(() => {
    if (!post || !chapter) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || document.querySelector('dialog[open]')) return;
      if (
        event.target instanceof HTMLElement &&
        event.target.closest('input, textarea, select, button, a, summary, [contenteditable]')
      )
        return;
      const next = event.key === 'ArrowRight' ? index + 1 : event.key === 'ArrowLeft' ? index - 1 : -1;
      if (next >= 0 && next < post.chapters.length) {
        event.preventDefault();
        navigate(chapterPath(post, post.chapters[next]));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [chapter, post, index, navigate]);
  if (!post || !chapter) return <NotFoundPage />;
  if (resolvedSlug !== chapterSlug) return <Navigate to={chapterPath(post, chapter)} replace />;
  return (
    <main key={chapter.slug} id='conteudo' tabIndex={-1} className='chapter-stage'>
      <section
        className='chapter-visual'
        aria-label='Imagem do capítulo'
        onTouchStart={(event) => {
          touch.current = { x: event.changedTouches[0].clientX, y: event.changedTouches[0].clientY };
        }}
        onTouchEnd={(event) => {
          if (!touch.current) return;
          const dx = event.changedTouches[0].clientX - touch.current.x;
          const dy = event.changedTouches[0].clientY - touch.current.y;
          const next = dx < 0 ? index + 1 : index - 1;
          if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5 && next >= 0 && next < post.chapters.length)
            navigate(chapterPath(post, post.chapters[next]));
          touch.current = null;
        }}
      >
        <AstroFigure image={chapter.image} />
      </section>
      <section className='reader-panel' aria-label='Leitura do capítulo'>
        <div className='reader-heading'>
          <details key={chapter.slug} className='chapter-menu'>
            <summary>
              Explorar capítulos{' '}
              <span>
                {String(index + 1).padStart(2, '0')} / {String(post.chapters.length).padStart(2, '0')}
              </span>
            </summary>
            <div className='chapter-menu-content'>
              <Contents post={post} current={index} />
            </div>
          </details>
          <ReadingTools />
        </div>
        <div
          className='reading-scroll'
          key={chapter.slug}
          tabIndex={0}
          aria-label='Texto integral do capítulo, use a rolagem para continuar'
        >
          <article className='reading-article'>
            <Link className='series-link reader-brand' to='/'>theos</Link>
            {index === 0 && <div className="publication-opening prose"><Markdown>{post.introduction}</Markdown></div>}
            <div className='chapter-intro'>
              <p className='eyebrow'>
                Capítulo {String(index + 1).padStart(2, '0')}
              </p>
              {index === 0 ? <h2>{chapter.title}</h2> : <h1>{chapter.title}</h1>}
              {index === 0 && <p className='chapter-byline'>{post.author}</p>}
            </div>
            <div className='chapter-copy'>
              {index === 0 && <CosmicScale />}
              {index === 1 && <SufferingImages />}
              {chapter.calculation && <PlanetEstimate calculation={chapter.calculation} />}
              <ReadingText body={chapter.body} contemplative={index === post.chapters.length - 1} />
              {index === post.chapters.length - 1 && <InfinityStars />}
              {index === post.chapters.length - 1 && post.ending && (
                <section className='prose ending mt-14 border-t border-white/10 pt-10'>
                  <Markdown>{post.ending}</Markdown>
                </section>
              )}
            </div>

          </article>
        </div>
      </section>
      <ChapterNavigation post={post} index={index} />
    </main>
  );
}
