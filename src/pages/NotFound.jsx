import { MotionLink, hoverScale, tapScale, springTransition } from '../components/Motion.jsx'

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center bg-white px-6 py-24 text-center transition-colors duration-300 dark:bg-ink-950">
      <p className="font-display text-6xl font-bold text-brand-600 dark:text-brand-400">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold text-ink-900 dark:text-white">Page not found</h1>
      <p className="mt-3 max-w-md text-ink-600 dark:text-ink-300">
        The page you're looking for doesn't exist or may have moved.
      </p>
      <MotionLink
        to="/"
        whileHover={hoverScale}
        whileTap={tapScale}
        transition={springTransition}
        className="mt-8 inline-block rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white"
      >
        Back to Home
      </MotionLink>
    </div>
  )
}
