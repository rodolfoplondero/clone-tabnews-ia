'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

// Baixado só quando a animação vai aparecer. Se falhar, a página segue sem confete.
const Confetti = dynamic(
  () => import('react-confetti').catch(() => () => null),
  { ssr: false },
)

export default function Celebration() {
  const [size, setSize] = useState(null)
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    // Depois da animação não há mais nada para redimensionar.
    if (finished) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')

    function updateSize() {
      setSize(
        motion.matches
          ? null
          : {
              width: window.innerWidth,
              height: window.innerHeight,
            },
      )
    }

    updateSize()
    window.addEventListener('resize', updateSize)
    motion.addEventListener('change', updateSize)
    return () => {
      window.removeEventListener('resize', updateSize)
      motion.removeEventListener('change', updateSize)
    }
  }, [finished])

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
