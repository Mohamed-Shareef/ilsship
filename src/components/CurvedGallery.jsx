import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

// Wrapped distance from the active index, so the row loops forever.
function wrapOffset(i, active, n) {
  let d = i - active
  if (d > n / 2) d -= n
  if (d < -n / 2) d += n
  return d
}

// A row of large cards bent like the inside of a curve: the centre card faces
// you, the side cards turn in toward it. Arrows, swipe/drag, dots and arrow keys.
// Plays by itself: the bar in the active dot is the timer, and pausing it (hover,
// keyboard focus, drag, off screen) pauses the picture's slow zoom as well.
export default function CurvedGallery({ items, className = '' }) {
  const n = items.length
  const [active, setActive] = useState(0)
  const [width, setWidth] = useState(1200)
  const wrapRef = useRef(null)
  const reduce = useReducedMotion()
  const inView = useInView(wrapRef, { amount: 0.3 })
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [dragging, setDragging] = useState(false)
  const playState = hovered || focused || dragging || !inView ? 'paused' : 'running'

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const go = useCallback((dir) => setActive((a) => (a + dir + n) % n), [n])

  const mobile = width < 640
  const cardW = mobile ? width * 0.78 : Math.min(560, width * 0.4)
  const cardH = cardW * 0.78
  const gap = mobile ? 16 : 28
  const step = cardW + gap
  const reach = mobile ? 1 : 2

  return (
    <div
      ref={wrapRef}
      className={`relative select-none ${className}`}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Dry bulk cargoes"
      onFocus={(e) => e.target.matches(':focus-visible') && setFocused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(-1)
        if (e.key === 'ArrowRight') go(1)
      }}
    >
      <div
        className="relative overflow-hidden"
        style={{ height: cardH + 80, perspective: 1600 }}
        // Mouse only: a tap on a phone must not leave the carousel stuck paused.
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        <motion.div
          className="absolute inset-0 cursor-grab active:cursor-grabbing"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.15}
          onDragStart={() => setDragging(true)}
          onDragEnd={(_, info) => {
            setDragging(false)
            if (info.offset.x < -60 || info.velocity.x < -400) go(1)
            else if (info.offset.x > 60 || info.velocity.x > 400) go(-1)
          }}
        >
          {items.map((it, i) => {
            const d = wrapOffset(i, active, n)
            const near = Math.abs(d) <= reach
            const on = d === 0
            return (
              <motion.figure
                key={it.title}
                aria-hidden={!on}
                initial={false}
                animate={{
                  x: d * step,
                  rotateY: reduce ? 0 : -d * 16,
                  scale: on ? 1 : 0.92,
                  opacity: near ? (on ? 1 : 0.85) : 0,
                  zIndex: 10 - Math.abs(d),
                }}
                transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 140, damping: 22 }}
                onClick={() => !on && near && setActive(i)}
                style={{
                  width: cardW,
                  height: cardH,
                  left: '50%',
                  top: 24,
                  marginLeft: -cardW / 2,
                  transformStyle: 'preserve-3d',
                  pointerEvents: near ? 'auto' : 'none',
                }}
                className="absolute m-0 overflow-hidden rounded-2xl bg-ink-950 shadow-[0_20px_50px_-20px_rgba(8,17,33,0.55)]"
              >
                <img
                  src={it.src}
                  alt={it.alt}
                  draggable={false}
                  loading="lazy"
                  className={`h-full w-full object-cover ${on && !reduce ? 'cargo-zoom' : ''}`}
                  style={{ animationPlayState: playState }}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/95 via-ink-950/45 via-40% to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className={`font-display font-bold ${on ? 'cargo-rise text-2xl' : 'text-xl'}`}>{it.title}</p>
                  {on && <p className="cargo-rise mt-1 max-w-sm text-lg text-white [animation-delay:150ms]">{it.subtitle}</p>}
                </figcaption>
              </motion.figure>
            )
          })}
        </motion.div>
      </div>

      <div className="flex items-center justify-center gap-4">
        {[
          { dir: -1, label: 'Previous cargo', d: 'M19 12H5m6-6-6 6 6 6' },
          { dir: 1, label: 'Next cargo', d: 'M5 12h14m-6-6 6 6-6 6' },
        ].map((b) => (
          <button
            key={b.dir}
            type="button"
            onClick={() => go(b.dir)}
            aria-label={b.label}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-ink-400 text-ink-900 transition-colors hover:border-brand-600 hover:bg-brand-600 hover:text-white dark:border-ink-200 dark:text-white dark:hover:border-brand-500 dark:hover:bg-brand-500"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d={b.d} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-center gap-2">
        {items.map((it, i) => (
          <button
            key={it.title}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Show ${it.title}`}
            aria-current={i === active}
            className={`h-2.5 overflow-hidden rounded-full bg-ink-200 transition-[width] duration-300 dark:bg-white/25 ${i === active ? 'w-12' : 'w-2.5'}`}
          >
            {i === active && (
              <span
                className={`block h-full bg-brand-500 dark:bg-brand-400 ${reduce ? 'w-full' : 'cargo-timer'}`}
                style={{ animationPlayState: playState }}
                onAnimationEnd={() => go(1)}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
