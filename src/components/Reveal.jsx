import { Children, cloneElement, isValidElement } from 'react'
import { motion } from 'framer-motion'
import useRevealFallback from './useRevealFallback.js'

// Text fades in sliding up; side-by-side blocks and cards come in from the left
// and right. Everything replays each time it scrolls back into view.
const up = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, x: 0, y: 0 } }
const fromRight = { hidden: { opacity: 0, x: 80 }, show: { opacity: 1, x: 0, y: 0 } }
const fromLeft = { hidden: { opacity: 0, x: -80 }, show: { opacity: 1, x: 0, y: 0 } }
// "left" means moving leftwards (enters from the right), and the reverse for "right".
const variants = { up, down: up, scale: up, left: fromRight, right: fromLeft }

export default function Reveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.6,
  className = '',
  once = false,
  amount = 0.2,
}) {
  const fallback = useRevealFallback()
  return (
    <motion.div
      {...fallback}
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      variants={variants[direction]}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Stagger({ children, className = '', staggerDelay = 0.12, once = false, amount = 0.2 }) {
  const fallback = useRevealFallback()
  return (
    <motion.div
      {...fallback}
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: staggerDelay } },
      }}
    >
      {Children.map(children, (child, i) =>
        // Cards take turns: first from the left, next from the right, and so on.
        isValidElement(child) && child.type === StaggerItem && !child.props.direction
          ? cloneElement(child, { direction: i % 2 === 0 ? 'right' : 'left' })
          : child,
      )}
    </motion.div>
  )
}

export function StaggerItem({ children, className = '', direction }) {
  return (
    <motion.div className={className} variants={variants[direction || 'up']} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  )
}
