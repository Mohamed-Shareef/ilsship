import { useState } from 'react'

export default function HeroVideo({ src, poster }) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) return null

  return (
    <video
      className="absolute inset-0 h-full w-full object-cover"
      autoPlay
      muted
      loop
      playsInline
      poster={poster}
      onError={() => setFailed(true)}
    >
      <source src={src} type="video/mp4" />
    </video>
  )
}
