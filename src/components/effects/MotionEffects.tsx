import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function MotionEffects() {
  const { pathname } = useLocation()
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const elements = [...document.querySelectorAll('main section > h2, main:not(.chapter-stage) figure, .publication-card, .publication-opening > p, .chapter-copy > .prose > p, .chapter-copy > .prose > ul, .chapter-copy > .prose > blockquote')]
    const revealAll = () => elements.forEach(element => { element.classList.remove('motion-pending'); element.classList.add('entered') })
    if (media.matches) { revealAll(); return }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('entered')
        observer.unobserve(entry.target)
      }
    }, { threshold: 0.05 })
    elements.forEach(element => {
      element.classList.remove('entered')
      element.classList.add('motion-pending')
      observer.observe(element)
    })
    const onMotionChange = () => { if (media.matches) { observer.disconnect(); revealAll() } }
    media.addEventListener('change', onMotionChange)
    return () => { observer.disconnect(); media.removeEventListener('change', onMotionChange); revealAll() }
  }, [pathname])
  return <div className="page-ambience" aria-hidden="true"><i /><i /><i /></div>
}
