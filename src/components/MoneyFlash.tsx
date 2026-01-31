'use client'

import { useEffect, useState } from 'react'
import { Box } from '@mui/material'
import { motion, AnimatePresence } from 'framer-motion'

interface MoneyFlashProps {
  trigger: number // Changes to this value trigger the flash
  type: 'positive' | 'negative' | 'neutral'
  children: React.ReactNode
}

export default function MoneyFlash({ trigger, type, children }: MoneyFlashProps) {
  const [flash, setFlash] = useState(false)
  const [prevTrigger, setPrevTrigger] = useState(trigger)

  useEffect(() => {
    if (trigger !== prevTrigger) {
      setFlash(true)
      setPrevTrigger(trigger)
      const timer = setTimeout(() => setFlash(false), 600)
      return () => clearTimeout(timer)
    }
  }, [trigger, prevTrigger])

  const flashColor = type === 'positive'
    ? 'rgba(46, 125, 50, 0.3)'
    : type === 'negative'
    ? 'rgba(211, 47, 47, 0.3)'
    : 'rgba(25, 118, 210, 0.3)'

  return (
    <Box sx={{ position: 'relative' }}>
      <AnimatePresence>
        {flash && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1.05 }}
            exit={{ opacity: 0, scale: 1 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'absolute',
              inset: -4,
              borderRadius: 8,
              background: flashColor,
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />
        )}
      </AnimatePresence>
      {children}
    </Box>
  )
}
