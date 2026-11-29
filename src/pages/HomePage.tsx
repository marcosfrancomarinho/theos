import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { chapterPath, publications } from '../content';
import { Starfield } from '../components/effects/Starfield';

export function HomePage() {
  const featured = publications.filter((p) => p.featured);
  const [slide, setSlide] = useState(0);
  const post = featured[slide] ?? publications[0];
  useEffect(() => {
    document.title = 'Theos — Fé, pensamento e universo';
  }, []);
  return (
    <main id='conteudo' tabIndex={-1} className='home-page'>
      <section className='home-hero relative isolate min-h-[660px] overflow-hidden border-b border-white/10'>
        <img
          src={post.cover}
          alt={post.coverAlt ?? post.coverCaption}
          className='absolute inset-0 -z-20 h-full w-full object-cover opacity-70'
          fetchPriority='high'
        />
        <div className='hero-color-wash absolute inset-0 -z-10' />
        <div className='hero-content mx-auto max-w-7xl px-6 lg:px-12'>
          <Starfield />
          <header className='home-header'>
            <Link to='/' className='brand hero-brand' aria-label='Theos — página inicial'>
              theos
            </Link>
          </header>
          <h1 className='max-w-3xl font-serif text-5xl leading-[1.08] tracking-tight sm:text-7xl lg:text-8xl'>{post.title}</h1>
          <p className='mt-7 max-w-lg text-lg leading-relaxed text-stone-300'>E se a criação de Deus ainda tiver muito mais pra gente descobrir?</p>
          <div className='hero-meta mt-8 flex flex-wrap items-center gap-4 text-sm text-stone-300'>
            <span className='hero-author'>{post.author}</span>
            <span>{post.minutes} min de leitura · {post.chapters.length} capítulos</span>
          </div>
          <Link className='button mt-9 inline-block' to={chapterPath(post, post.chapters[0])}>
            Começar a leitura
          </Link>
          {featured.length > 1 && <div className='mt-12 flex items-center gap-4' aria-label='Publicações em destaque'>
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
          </div>}
        </div>
        <p className='absolute right-6 bottom-4 max-w-xs text-right text-[11px] text-stone-300'>Ilustração criada com IA</p>
      </section>
      {publications.length > 1 && <section id='publicacoes' className='mx-auto max-w-7xl px-6 pt-20 lg:px-12'>
        <div className='mb-10 flex items-end justify-between gap-5'>
          <div>
            <h2 className='font-serif text-4xl'>Mais reflexões</h2>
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
              <p className='mt-7 text-sm text-amber-100'>
                Ler os {p.chapters.length} capítulos · {p.minutes} min
              </p>
            </div>
          </Link>
        ))}
      </section>}
    </main>
  );
}
