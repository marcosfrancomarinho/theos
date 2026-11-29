import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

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
