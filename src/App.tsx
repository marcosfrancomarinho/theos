import { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import Markdown from 'react-markdown';
import { chapterPath, publications } from './content';
import type { Publication } from './content';
import { AstroFigure, MotionEffects, ReadingTools, Starfield } from './Experience';
import { PlanetEstimate } from './PlanetEstimate';
import './App.css';

function RouteFocus() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.querySelector<HTMLElement>('main')?.focus({ preventScroll: true });
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [pathname, hash]);
  return null;
}
function Footer() {
  return (
    <footer className='mx-auto mt-24 flex max-w-7xl flex-wrap items-center justify-between gap-6 border-t border-white/10 px-6 py-10 text-sm text-stone-400 lg:px-12'>
      <Link to='/' className='brand text-white'>
        theos
      </Link>
      <p>Entre a fé, o pensamento e a imensidão.</p>
      <p>© {new Date().getFullYear()} Theos</p>
    </footer>
  );
}
function Home() {
  const featured = publications.filter((p) => p.featured);
  const [slide, setSlide] = useState(0);
  const post = featured[slide] ?? publications[0];
  useEffect(() => {
    document.title = 'Theos — Fé, pensamento e universo';
  }, []);
  return (
    <main id='conteudo' tabIndex={-1}>
      <section className='home-hero relative isolate min-h-[660px] overflow-hidden border-b border-white/10'>
        <img
          src={post.cover}
          alt={post.coverAlt ?? post.coverCaption}
          className='absolute inset-0 -z-20 h-full w-full object-cover opacity-70'
          fetchPriority='high'
        />
        <div className='absolute inset-0 -z-10 bg-gradient-to-r from-[#080d15] via-[#080d15]/75 to-[#080d15]/10' />
        <div className='mx-auto max-w-7xl px-6 py-20 lg:px-12 lg:py-28'>
          <Starfield />
          <Link to='/' className='brand hero-brand' aria-label='Theos — página inicial'>
            theos
          </Link>
          <p className='eyebrow mb-8'>FÉ. PENSAMENTO. UNIVERSO.</p>
          <div className='mb-6 flex items-center gap-4 text-xs tracking-widest text-amber-100'>
            <span className='rounded-full border border-amber-100/40 px-3 py-1.5'>EM DESTAQUE</span>
            <span>{post.category}</span>
          </div>
          <h1 className='max-w-3xl font-serif text-5xl leading-[1.08] tracking-tight sm:text-7xl lg:text-8xl'>{post.title}</h1>
          <p className='mt-7 max-w-lg text-lg leading-relaxed text-stone-300'>{post.subtitle}</p>
          <div className='mt-8 flex flex-wrap items-center gap-4 text-sm text-stone-300'>
            <span>{post.author}</span>
            <span aria-hidden='true'>·</span>
            <span>{post.minutes} min de leitura</span>
            <span aria-hidden='true'>·</span>
            <span>{post.chapters.length} capítulos</span>
          </div>
          <Link className='button mt-9 inline-block' to={chapterPath(post, post.chapters[0])}>
            Começar a leitura
          </Link>
          <div className='mt-12 flex items-center gap-4' aria-label='Publicações em destaque'>
            {featured.map((p, i) => (
              <button
                key={p.slug}
                type='button'
                onClick={() => setSlide(i)}
                aria-label={`Exibir ${p.title}`}
                aria-pressed={slide === i}
                className={`h-1 rounded-full ${slide === i ? 'w-12 bg-amber-100' : 'w-6 bg-white/30'}`}
              />
            ))}
            <span className='text-xs text-stone-400'>
              {String(slide + 1).padStart(2, '0')} / {String(featured.length).padStart(2, '0')}
            </span>
          </div>
        </div>
        <p className='absolute right-6 bottom-4 max-w-xs text-right text-[11px] text-stone-300'>{post.coverCaption}</p>
      </section>
      <section id='publicacoes' className='mx-auto max-w-7xl px-6 pt-20 lg:px-12'>
        <div className='mb-10 flex items-end justify-between gap-5'>
          <div>
            <p className='eyebrow mb-3'>UM CONVITE À CONTEMPLAÇÃO</p>
            <h2 className='font-serif text-4xl'>Explore nossas reflexões</h2>
          </div>
          <span className='text-sm text-stone-400'>{publications.length} publicação</span>
        </div>
        {publications.map((p) => (
          <Link
            to={chapterPath(p, p.chapters[0])}
            key={p.slug}
            className='publication-card group grid overflow-hidden rounded-sm border border-white/10 bg-white/[.02] md:grid-cols-2'
          >
            <img
              src={p.cover}
              alt={p.coverAlt ?? p.coverCaption}
              loading='lazy'
              className='h-64 w-full object-cover transition duration-700 group-hover:scale-[1.02] md:h-80'
            />
            <div className='p-8 lg:p-12'>
              <p className='eyebrow'>{p.category}</p>
              <h3 className='mt-5 font-serif text-3xl lg:text-4xl'>{p.title}</h3>
              <p className='mt-4 leading-relaxed text-stone-400'>{p.subtitle}</p>
              <p className='mt-7 text-sm text-amber-100'>
                Ler os {p.chapters.length} capítulos · {p.minutes} min
              </p>
            </div>
          </Link>
        ))}
      </section>
      <section id='sobre' className='mx-auto max-w-3xl px-6 pt-24 text-center'>
        <span className='text-2xl text-amber-100'>✦</span>
        <h2 className='mt-5 font-serif text-3xl'>Há perguntas que abrem universos.</h2>
        <p className='mt-5 leading-relaxed text-stone-400'>
          O Theos é um espaço para contemplar a criação, explorar ideias e refletir sobre a fé. Um convite a olhar para além do
          que conhecemos.
        </p>
      </section>
    </main>
  );
}
function Contents({ post, current }: { post: Publication; current?: number }) {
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
function Post() {
  const { slug } = useParams();
  const post = publications.find((p) => p.slug === slug);
  useEffect(() => {
    document.title = post ? `${post.title} — Theos` : 'Página não encontrada — Theos';
  }, [post]);
  if (!post) return <NotFound />;
  return (
    <main id='conteudo' tabIndex={-1} className='mx-auto max-w-6xl px-6 py-14 lg:px-12'>
      <Link className='text-sm text-stone-400' to='/'>
        Início / Publicações
      </Link>
      <p className='eyebrow mt-12'>
        {post.category} · {post.status}
      </p>
      <h1 className='mt-5 max-w-4xl font-serif text-5xl leading-tight sm:text-7xl'>{post.title}</h1>
      <p className='mt-6 max-w-2xl text-xl leading-relaxed text-stone-300'>{post.subtitle}</p>
      <p className='mt-7 text-sm text-stone-400'>
        {post.author} · {post.minutes} min de leitura · {post.chapters.length} capítulos
      </p>
      <figure className='my-12'>
        <img src={post.cover} alt={post.coverAlt ?? post.coverCaption} className='max-h-[480px] w-full object-cover' />
        <figcaption>{post.coverCaption}</figcaption>
      </figure>
      <div className='grid gap-12 md:grid-cols-2'>
        <Contents post={post} />
        <div>
          <div className='prose mb-7'>
            <Markdown>{post.ending}</Markdown>
          </div>
          <Link className='button inline-block' to={chapterPath(post, post.chapters[0])}>
            Ler o primeiro capítulo
          </Link>
          <div className='mt-8 flex flex-wrap gap-2'>
            {post.tags.map((tag) => (
              <span key={tag} className='rounded-full border border-white/15 px-3 py-1 text-xs text-stone-400'>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
function InfinityStars() {
  return (
    <figure
      className='infinity my-12 overflow-hidden rounded-sm border border-white/10 bg-[#0a1522] py-12 text-center'
      aria-label='Símbolo do infinito com estrelas e partículas em movimento'
    >
      <div aria-hidden='true' className='relative mx-auto h-44 max-w-md'>
        <svg viewBox='0 0 400 160' className='h-full w-full'>
          <path
            id='infinity-path'
            d='M200 80 C120 -35 15 0 25 80 C35 160 120 175 200 80 C280 -15 365 0 375 80 C385 160 280 195 200 80'
            fill='none'
            stroke='#ff8658'
            strokeWidth='1'
          />
          {Array.from({ length: 18 }, (_, i) => (
            <circle key={i} r={i % 3 === 0 ? 2 : 1} fill='#ffd3a2'>
              <animateMotion dur={`${12 + (i % 4)}s`} begin={`${-i}s`} repeatCount='indefinite'>
                <mpath href='#infinity-path' />
              </animateMotion>
            </circle>
          ))}
        </svg>
        <span className='absolute left-12 top-4 animate-pulse text-amber-100'>✦</span>
        <span className='absolute right-10 bottom-2 animate-pulse text-amber-100'>✧</span>
      </div>
    </figure>
  );
}
function ReadingText({ body, contemplative }: { body: string; contemplative: boolean }) {
  return (
    <div className={`prose ${contemplative ? 'contemplative' : ''}`}>
      <Markdown>{body}</Markdown>
    </div>
  );
}
function ChapterPage() {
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
  if (!post || !chapter) return <NotFound />;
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
            {index === 0 && <div className="publication-opening prose"><Markdown>{post.introduction}</Markdown></div>}
            <div className='chapter-intro'>
              <Link className='series-link' to='/'>
                theos 
              </Link>
              <p className='eyebrow'>
                Capítulo {String(index + 1).padStart(2, '0')}
              </p>
              {index === 0 ? <h2>{chapter.title}</h2> : <h1>{chapter.title}</h1>}
              {index === 0 && <p className='chapter-byline'>{post.author}</p>}
            </div>
            <div className='chapter-copy'>
              <ReadingText body={chapter.body} contemplative={index === post.chapters.length - 1} />
              {chapter.calculation && <PlanetEstimate calculation={chapter.calculation} />}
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
    </main>
  );
}
function NotFound() {
  return (
    <main id='conteudo' tabIndex={-1} className='mx-auto max-w-3xl px-6 py-24'>
      <p className='eyebrow'>404</p>
      <h1 className='my-6 font-serif text-5xl'>Um horizonte ainda desconhecido.</h1>
      <p className='mb-8 text-stone-400'>Esta página não foi encontrada.</p>
      <Link className='button inline-block' to='/'>
        Voltar ao início
      </Link>
    </main>
  );
}
export function Site() {
  const { pathname } = useLocation();
  const isChapter = pathname.split('/').filter(Boolean).length === 3 && pathname.startsWith('/publicacoes/');
  return (
    <>
      <a className='skip-link' href='#conteudo'>
        Pular para o conteúdo
      </a>
      <RouteFocus />
      <MotionEffects />
      <div className='page-transition' key={pathname}>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/publicacoes/:slug' element={<Post />} />
          <Route path='/publicacoes/:slug/:chapterSlug' element={<ChapterPage />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </div>
      {!isChapter && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Site />
    </BrowserRouter>
  );
}
