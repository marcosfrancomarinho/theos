import { useEffect, useId, useRef, useState } from 'react'
import type { PlanetCalculation } from './content'
import { totalPlanets } from './planetMath'

const SEXTILLION = 10n ** 21n

export function PlanetEstimate({ calculation }: { calculation: PlanetCalculation }) {
  const [selected, setSelected] = useState(calculation.galaxyOptions.length - 1)
  const [replay, setReplay] = useState(0)
  const option = calculation.galaxyOptions[selected]
  const total = totalPlanets(option.value, calculation.planetsPerGalaxy)
  const units = Number(total / SEXTILLION)
  const [animation, setAnimation] = useState({ phase: 2, count: units })
  const ref = useRef<HTMLDivElement>(null)
  const titleId = useId()

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    const finish = () => { cancelAnimationFrame(frame); setAnimation({ phase: 2, count: units }) }
    if (media.matches) { finish(); return }
    const observer = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const elapsed = now - start
        const phase = Math.min(2, Math.floor(elapsed / 800))
        const progress = Math.max(0, Math.min(1, (elapsed - 1600) / 1300))
        const count = Math.round(units * (1 - (1 - progress) ** 3))
        setAnimation(previous => previous.phase === phase && previous.count === count ? previous : { phase, count })
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      setAnimation({ phase: 0, count: 0 })
      frame = requestAnimationFrame(tick)
    }, { threshold: 0.65 })
    if (ref.current) observer.observe(ref.current)
    const onMotionChange = () => { if (media.matches) { observer.disconnect(); finish() } }
    media.addEventListener('change', onMotionChange)
    return () => { observer.disconnect(); cancelAnimationFrame(frame); media.removeEventListener('change', onMotionChange) }
  }, [units, replay])

  return <><section className="planet-estimate" aria-labelledby={titleId}>
    <p className="estimate-tag">Uma conta para imaginar</p>
    <h2 id={titleId}>{calculation.title}</h2>
    <p className="estimate-intro">{calculation.description}</p>
    <p className="estimate-choice-label">Quantas galáxias vamos imaginar?</p>
    <div className="estimate-options" role="group" aria-label="Escolha quantas galáxias imaginar">
      {calculation.galaxyOptions.map((item, index) => <button type="button" key={item.value} aria-pressed={selected === index} onClick={() => setSelected(index)}>{item.label}</button>)}
    </div>
    <div className="planet-equation" aria-hidden="true" data-phase={animation.phase}>
      <div className={`equation-part ${animation.phase === 0 ? 'is-counting' : ''}`}><strong>{option.label}</strong><span>de galáxias</span></div>
      <span className="equation-symbol">×</span>
      <div className={`equation-part ${animation.phase === 1 ? 'is-counting' : ''}`}><strong>{calculation.planetsPerGalaxyLabel}</strong><span>de planetas em cada galáxia</span></div>
      <span className="equation-symbol">=</span>
      <div ref={ref} className={`equation-result ${animation.phase === 2 ? 'is-counting' : ''}`}><strong>{animation.phase < 2 ? '…' : animation.count.toLocaleString('pt-BR')}</strong><span>sextilhões de planetas</span></div>
    </div>
    <p className="sr-only" role="status">{option.label} de galáxias vezes {calculation.planetsPerGalaxyLabel} de planetas por galáxia resulta em {units} sextilhões de planetas, nesta conta imaginada.</p>
    <div className="estimate-footer"><details><summary>Ver o número completo</summary><p className="full-planet-number">{total.toLocaleString('pt-BR')} planetas</p><p>Um sextilhão é um número tão grande que se escreve com 1 e mais 21 zeros.</p></details><button type="button" className="estimate-replay" onClick={() => setReplay(v => v + 1)} aria-label="Rever animação do cálculo">Rever a conta</button></div>
    <p className="estimate-note">{calculation.note}</p>
  </section>{calculation.conclusion && <p className="calculation-bridge">{calculation.conclusion}</p>}</>
}
