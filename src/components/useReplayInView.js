import { useEffect, useRef, useState } from 'react'

// Scroll-reveal trigger that replays without flickering.
// It measures where the block sits in the layout, ignoring the block's own slide
// offset, and uses two different limits: show once it is a little way onto the
// screen, hide only after it has left completely. An observer that watched the
// moving block would hide it, see it slide back into view, show it, and loop.
export default function useReplayInView() {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let frame = 0
    const check = () => {
      frame = 0
      const rect = el.getBoundingClientRect()
      const { transform } = getComputedStyle(el)
      const offset = transform === 'none' ? 0 : new DOMMatrixReadOnly(transform).m42
      const top = rect.top - offset
      const bottom = top + rect.height
      const vh = window.innerHeight
      const visible = Math.min(bottom, vh) - Math.max(top, 0)
      if (visible >= Math.min(80, rect.height * 0.2)) setShown(true)
      else if (bottom <= 0 || top >= vh) setShown(false)
    }
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(check)
    }
    check()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    // Images and fonts loading above the block move it without any scrolling.
    const observer = new ResizeObserver(queue)
    observer.observe(document.body)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
      observer.disconnect()
    }
  }, [])

  return [ref, shown]
}
