import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export const MotionLink = motion(Link)
export const MotionA = motion.a
export const MotionButton = motion.button

export const tapScale = { scale: 0.95 }
export const hoverScale = { scale: 1.05 }
export const springTransition = { type: 'spring', stiffness: 400, damping: 17 }
