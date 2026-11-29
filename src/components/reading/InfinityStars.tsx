

export function InfinityStars() {
  return (
    <figure
      className='infinity my-12 overflow-hidden rounded-sm border border-white/10 bg-[#0a1522] py-12 text-center'
      aria-label='Símbolo do infinito com estrelas e partículas em movimento'
    >
      <div aria-hidden='true' className='relative mx-auto h-44 max-w-md'>
        <svg viewBox='0 0 400 160' className='h-full w-full'>
          <path
            id='infinity-path'
            d='M200 80 C120 -35 15 0 25 80 C35 160 120 175 200 80 C280 -15 365 0 375 80 C385 160 280 195 200 80'
            fill='none'
            stroke='#ff8658'
            strokeWidth='1'
          />
          {Array.from({ length: 18 }, (_, i) => (
            <circle key={i} r={i % 3 === 0 ? 2 : 1} fill='#ffd3a2'>
              <animateMotion dur={`${12 + (i % 4)}s`} begin={`${-i}s`} repeatCount='indefinite'>
                <mpath href='#infinity-path' />
              </animateMotion>
            </circle>
          ))}
        </svg>
        <span className='absolute left-12 top-4 animate-pulse text-amber-100'>✦</span>
        <span className='absolute right-10 bottom-2 animate-pulse text-amber-100'>✧</span>
      </div>
    </figure>
  );
}
