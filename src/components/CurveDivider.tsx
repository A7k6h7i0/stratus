function CurveShape({ flip = false }: { flip?: boolean }) {
  return (
    <div
      className={`absolute left-0 w-full overflow-hidden leading-none ${flip ? 'bottom-0' : 'top-0'}`}
      style={{ height: '80px' }}
    >
      <svg
        viewBox="0 0 1000 100"
        preserveAspectRatio="none"
        className={`relative block h-full w-full ${flip ? 'rotate-180' : ''}`}
        aria-hidden
      >
        <path
          d="M615.2,96.7C240.2,97.8,0,18.9,0,0v100h1000V0C1000,19.2,989.8,96,615.2,96.7z"
          className="fill-stratus-light"
        />
      </svg>
    </div>
  )
}

export function CurveDivider({ position }: { position: 'top' | 'bottom' }) {
  return <CurveShape flip={position === 'bottom'} />
}
