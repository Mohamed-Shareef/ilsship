export default function Logo({ light = false, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img src="/images/logo-mark.png" alt="" className="h-9 w-auto flex-shrink-0" />
      <span className={`font-display text-xl font-extrabold leading-none ${light ? 'text-white' : 'text-ink-900 dark:text-white'}`}>
        ILS<span className="text-brand-500">Shipping</span>
      </span>
    </span>
  )
}
