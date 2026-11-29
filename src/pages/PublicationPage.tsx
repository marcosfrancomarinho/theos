import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import Markdown from 'react-markdown';
import { chapterPath, publications } from '../content';
import { Contents } from '../components/reading/Contents';
import { NotFoundPage } from './NotFoundPage';

export function PublicationPage() {
  const { slug } = useParams();
  const post = publications.find((p) => p.slug === slug);
  useEffect(() => {
    document.title = post ? `${post.title} — Theos` : 'Página não encontrada — Theos';
  }, [post]);
  if (!post) return <NotFoundPage />;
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
