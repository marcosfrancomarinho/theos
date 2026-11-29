

export function Starfield() {
  return <div className="starfield" aria-hidden="true">{Array.from({ length: 24 }, (_, i) => <span key={i} style={{ left: `${(i * 43 + 7) % 100}%`, top: `${(i * 31 + 11) % 100}%`, animationDelay: `${-i * .7}s`, animationDuration: `${5 + i % 5}s` }} />)}</div>
}
