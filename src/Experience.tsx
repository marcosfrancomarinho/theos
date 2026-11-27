import { useEffect, useId, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import type { AstroImage, Discovery } from './content'

export function MotionEffects() {
  const { pathname } = useLocation()
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const elements = [...document.querySelectorAll('main section > h2, main:not(.chapter-stage) figure, .publication-card, .chapter-nav, #sobre, .publication-opening > p, .chapter-copy > .prose > p, .chapter-copy > .prose > ul, .chapter-copy > .prose > blockquote')]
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
export function Starfield() {
  return <div className="starfield" aria-hidden="true">{Array.from({ length: 24 }, (_, i) => <span key={i} style={{ left: `${(i * 43 + 7) % 100}%`, top: `${(i * 31 + 11) % 100}%`, animationDelay: `${-i * .7}s`, animationDuration: `${5 + i % 5}s` }} />)}</div>
}
export function AstroFigure({ image }: { image: AstroImage }) {
  const dialog = useRef<HTMLDialogElement>(null)
  return <figure className="astro-figure my-10"><button className="image-trigger" type="button" aria-label={`Ampliar imagem: ${image.alt}`} onClick={() => dialog.current?.showModal()}><img src={image.src} alt={image.alt} className="aspect-[16/9] w-full object-cover" fetchPriority="high" /></button><figcaption><a href={image.source} target="_blank" rel="noreferrer">{image.caption}</a></figcaption><dialog ref={dialog} className="image-dialog" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}><div className="dialog-content"><button type="button" className="dialog-close" aria-label="Fechar imagem" onClick={() => dialog.current?.close()}>Fechar <span aria-hidden="true">×</span></button><img src={image.src} alt={image.alt} loading="lazy" /><p>{image.caption}</p></div></dialog></figure>
}
export function ReadingTools() {
  const [scale, setScale] = useState(0)
  const [focused, setFocused] = useState(false)
  const [message, setMessage] = useState('')
  const progress = useRef<HTMLDivElement>(null)
  const topButton = useRef<HTMLButtonElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const { pathname } = useLocation()
  useEffect(() => {
    document.documentElement.style.setProperty('--reading-scale', String(1 + scale * .1))
    return () => { document.documentElement.style.removeProperty('--reading-scale') }
  }, [scale])
  useEffect(() => {
    document.body.classList.toggle('focus-reading', focused)
    return () => document.body.classList.remove('focus-reading')
  }, [focused])
  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => {
    let frame = 0
    const update = () => {
      const reader = document.querySelector('.reading-scroll')
      if (!reader) return
      const distance = reader.scrollHeight - reader.clientHeight
      const value = Math.max(0, Math.min(1, reader.scrollTop / Math.max(1, distance)))
      if (progress.current) progress.current.style.transform = `scaleX(${value})`
      if (topButton.current) topButton.current.hidden = reader.scrollTop < 400
    }
    const onScroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update) }
    const resize = new ResizeObserver(onScroll)
    const article = document.querySelector('article')
    if (article) resize.observe(article)
    const reader = document.querySelector('.reading-scroll')
    reader?.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()
    return () => { reader?.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); resize.disconnect(); cancelAnimationFrame(frame) }
  }, [pathname])
  const copyLink = async () => {
    try { await navigator.clipboard.writeText(window.location.href); setMessage('Link copiado') }
    catch { setMessage('Não foi possível copiar. Use o endereço do navegador.') }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setMessage(''), 4000)
  }
  return <><div className="reading-progress" aria-hidden="true"><div ref={progress} /></div><details className="reading-settings"><summary aria-label="Ajustes de leitura">Aa</summary><div className="reading-tools" role="group" aria-label="Conforto de leitura"><div className="font-controls"><button type="button" disabled={scale <= -1} onClick={() => setScale(v => v - 1)} aria-label="Diminuir tamanho do texto">A−</button><button type="button" disabled={scale >= 3} onClick={() => setScale(v => v + 1)} aria-label="Aumentar tamanho do texto">A+</button></div><button type="button" aria-pressed={focused} onClick={() => setFocused(v => !v)}>{focused ? 'Sair do modo foco' : 'Modo foco'}</button><button type="button" onClick={copyLink}>Copiar link</button><span className="tool-feedback" role="status">{message}</span></div></details><button ref={topButton} type="button" hidden className="back-to-top" onClick={() => document.querySelector('.reading-scroll')?.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })} aria-label="Voltar ao início do capítulo">↑ <span>Voltar ao topo</span></button></>
}

export function ChapterDiscovery({ items }: { items: Discovery[] }) {
  const [selected, setSelected] = useState(0);
  const panelId = useId();
  return <details className="discovery-card"><summary><span>Explore esta ideia</span><span aria-hidden="true">+</span></summary><div className="discovery-content"><div className="discovery-choices" role="group" aria-label="Escolha uma forma de explorar">{items.map((item, index) => <button key={item.label} type="button" aria-pressed={selected === index} aria-controls={panelId} onClick={() => setSelected(index)}>{item.label}</button>)}</div><p id={panelId} key={selected} aria-live="polite">{items[selected].text}</p></div></details>;
}
