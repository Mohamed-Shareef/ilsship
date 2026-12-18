import { motion, useReducedMotion } from 'framer-motion'
import useRevealFallback from './useRevealFallback.js'

// The trigger lives on the outer element. The words start pushed down inside
// an overflow-hidden clip, so observing them directly would never see them
// as visible and the text would stay hidden forever.
export default function KineticText({
  text,
  as: Tag = 'span',
  className = '',
  delay = 0,
  stagger = 0.07,
  once = true,
  amount = 0.3,
}) {
  const reduceMotion = useReducedMotion()
  const fallback = useRevealFallback()
  const words = text.split(' ')

  if (reduceMotion) {
    return <Tag className={className}>{text}</Tag>
  }

  const Outer = motion[Tag] || motion.span

  return (
    <Outer
      {...fallback}
      className={className}
      variants={{ hidden: {}, show: {} }}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      aria-label={text}
    >
      {words.map((word, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={`inline-block overflow-hidden pb-[0.15em] align-bottom ${i < words.length - 1 ? 'mr-[0.28em]' : ''}`}
        >
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: '110%', opacity: 0 },
              show: { y: '0%', opacity: 1 },
            }}
            transition={{ duration: 0.7, delay: delay + i * stagger, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Outer>
  )
}
