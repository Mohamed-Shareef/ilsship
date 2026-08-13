export default function Logo({ light = false, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width="34" height="34" viewBox="0 0 34 34" fill="none" className="flex-shrink-0">
        <rect
          x="3"
          y="3"
          width="28"
          height="28"
          rx="6"
          transform="rotate(45 17 17)"
          strokeWidth="2"
          className={light ? 'stroke-brand-400' : 'stroke-brand-600 dark:stroke-brand-400'}
        />
        <text
          x="17"
          y="21.5"
          textAnchor="middle"
          fontFamily="Poppins, sans-serif"
          fontWeight="700"
          fontSize="10"
          className={light ? 'fill-white' : 'fill-ink-900 dark:fill-white'}
        >
          ILS
        </text>
      </svg>
      <span className={`font-display text-xl font-extrabold leading-none ${light ? 'text-white' : 'text-ink-900 dark:text-white'}`}>
        ILS<span className="text-brand-500">Shipping</span>
      </span>
    </span>
  )
}
