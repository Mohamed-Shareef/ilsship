import { useEffect, useRef, useState } from 'react'

// Safety net for scroll-reveal animations. If the in-view trigger never fires
// (interrupted reload, throttled tab, clipped element), anything that is on
// screen or already scrolled past gets shown after `delay` ms instead of
// staying invisible. Content further down still waits for its scroll reveal.
export default function useRevealFallback(delay = 1500) {
  const ref = useRef(null)
  const [forced, setForced] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      const el = ref.current
      if (!el) return
      if (el.getBoundingClientRect().top < window.innerHeight) setForced(true)
    }, delay)
    return () => clearTimeout(timer)
  }, [delay])

  return { ref, animate: forced ? 'show' : undefined }
}
