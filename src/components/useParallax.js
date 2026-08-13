import { useScroll, useTransform, useReducedMotion } from 'framer-motion'

// Background layer drifts opposite to scroll, giving a sense of depth.
// Pair with a wrapper that is `overflow-hidden` and slightly oversized (scale-110+)
// so the drift never reveals empty edges.
export function useParallaxY(ref, distance = 40) {
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance])
  return reduceMotion ? 0 : y
}

// Foreground hero content fades and eases out as the section scrolls past —
// a subtle "camera pushes through" exit instead of an abrupt cut.
export function useHeroExit(ref) {
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const opacity = useTransform(scrollYProgress, [0, 0.75, 1], [1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.06])
  const y = useTransform(scrollYProgress, [0, 1], [0, -40])
  return reduceMotion ? { opacity: 1, scale: 1, y: 0 } : { opacity, scale, y }
}

// Drives a progress line/fill as its section scrolls through the viewport.
export function useScrollFill(ref) {
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 30%'] })
  return reduceMotion ? 1 : scrollYProgress
}
