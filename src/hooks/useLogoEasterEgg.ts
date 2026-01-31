'use client'

import { useRef, useCallback } from 'react'
import confetti from 'canvas-confetti'
import { toast } from 'sonner'

export function useLogoEasterEgg() {
  const clickCountRef = useRef(0)
  const lastClickRef = useRef(0)

  const handleLogoClick = useCallback(() => {
    const now = Date.now()

    // Reset count if more than 2 seconds since last click
    if (now - lastClickRef.current > 2000) {
      clickCountRef.current = 0
    }

    lastClickRef.current = now
    clickCountRef.current++

    if (clickCountRef.current === 5) {
      // Trigger easter egg!
      clickCountRef.current = 0

      // Money rain effect
      const end = Date.now() + 2000

      const frame = () => {
        confetti({
          particleCount: 3,
          angle: 90,
          spread: 60,
          origin: { x: Math.random(), y: -0.1 },
          colors: ['#85bb65', '#2e7d32', '#ffd700'], // Money colors
          shapes: ['circle'],
          gravity: 1.2,
          drift: 0,
          ticks: 300,
        })

        if (Date.now() < end) {
          requestAnimationFrame(frame)
        }
      }

      frame()

      toast('💵 Make it rain! 💵', {
        duration: 3000,
      })
    }
  }, [])

  return { handleLogoClick, clickCount: clickCountRef.current }
}
