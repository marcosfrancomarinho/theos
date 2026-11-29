import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { PublicationPage } from './pages/PublicationPage';
import { ChapterPage } from './pages/ChapterPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { Footer } from './components/layout/Footer';
import { RouteFocus } from './components/layout/RouteFocus';
import { MotionEffects } from './components/effects/MotionEffects';
import './App.css';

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
          <Route path='/' element={<HomePage />} />
          <Route path='/publicacoes/:slug' element={<PublicationPage />} />
          <Route path='/publicacoes/:slug/:chapterSlug' element={<ChapterPage />} />
          <Route path='*' element={<NotFoundPage />} />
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

