import { Link } from 'react-router-dom';

export function NotFoundPage() {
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
