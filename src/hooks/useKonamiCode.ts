'use client'

import { useEffect, useCallback, useRef } from 'react'
import confetti from 'canvas-confetti'
import { toast } from 'sonner'

// Konami Code: ↑ ↑ ↓ ↓ ← → ← → B A
const KONAMI_CODE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'KeyB',
  'KeyA',
]

export function useKonamiCode() {
  const inputRef = useRef<string[]>([])

  const triggerEasterEgg = useCallback(() => {
    // Massive confetti explosion
    const duration = 3000
    const end = Date.now() + duration

    const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff']

    const frame = () => {
      confetti({
        particleCount: 7,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors,
      })
      confetti({
        particleCount: 7,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors,
      })

      if (Date.now() < end) {
        requestAnimationFrame(frame)
      }
    }

    frame()

    // Fun toast message
    toast.success('🎮 KONAMI CODE ACTIVATED! You found the secret!', {
      duration: 5000,
    })
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Add the key to our input buffer
      inputRef.current.push(e.code)

      // Keep only the last N keys (where N is the length of the Konami code)
      if (inputRef.current.length > KONAMI_CODE.length) {
        inputRef.current.shift()
      }

      // Check if the current sequence matches the Konami code
      if (inputRef.current.length === KONAMI_CODE.length) {
        const isMatch = inputRef.current.every((key, index) => key === KONAMI_CODE[index])
        if (isMatch) {
          triggerEasterEgg()
          inputRef.current = [] // Reset after successful match
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [triggerEasterEgg])
}
