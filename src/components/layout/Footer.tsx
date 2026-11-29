import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className='site-footer mx-auto mt-24 flex max-w-7xl flex-wrap items-center justify-between gap-6 border-t border-white/10 px-6 py-10 text-sm text-stone-400 lg:px-12'>
      <Link to='/' className='brand text-white'>
        theos
      </Link>
      <p>Entre a fé, o pensamento e a imensidão.</p>
      <p>© {new Date().getFullYear()} Theos</p>
    </footer>
  );
}
