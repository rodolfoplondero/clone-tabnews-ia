'use client'

import { useEffect, useState } from 'react'
import Confetti from 'react-confetti'

export default function Celebration() {
  const [size, setSize] = useState(null)
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')

    function updateSize() {
      setSize(motion.matches ? null : {
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    updateSize()
    window.addEventListener('resize', updateSize)
    motion.addEventListener('change', updateSize)
    return () => {
      window.removeEventListener('resize', updateSize)
      motion.removeEventListener('change', updateSize)
    }
  }, [])

  if (!size || finished) return null

  return (
    <Confetti
      {...size}
      aria-hidden="true"
      className="confetti"
      numberOfPieces={140}
      recycle={false}
      onConfettiComplete={() => setFinished(true)}
    />
  )
}
