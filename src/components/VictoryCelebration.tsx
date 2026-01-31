'use client'

import { useEffect, useCallback } from 'react'
import { Box, Typography, Paper, Button, IconButton } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents'
import confetti from 'canvas-confetti'
import type { Player } from '@/types'
import { calculatePassiveIncome, calculateTotalExpenses } from '@/stores/gameStore'
import { formatCurrency } from '@/utils/formatting'

interface VictoryCelebrationProps {
  player: Player
  onDismiss: () => void
}

export default function VictoryCelebration({ player, onDismiss }: VictoryCelebrationProps) {
  const passiveIncome = calculatePassiveIncome(player)
  const totalExpenses = calculateTotalExpenses(player)

  // Fire confetti on mount
  const fireConfetti = useCallback(() => {
    // Left side burst
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { x: 0.1, y: 0.6 },
      colors: ['#2e7d32', '#4caf50', '#81c784', '#ffd700', '#ffeb3b'],
    })

    // Right side burst
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { x: 0.9, y: 0.6 },
      colors: ['#2e7d32', '#4caf50', '#81c784', '#ffd700', '#ffeb3b'],
    })

    // Center burst with delay
    setTimeout(() => {
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { x: 0.5, y: 0.5 },
        colors: ['#2e7d32', '#4caf50', '#81c784', '#ffd700', '#ffeb3b'],
      })
    }, 300)

    // Continuous light confetti
    const interval = setInterval(() => {
      confetti({
        particleCount: 20,
        spread: 50,
        origin: { x: Math.random(), y: 0 },
        colors: ['#2e7d32', '#4caf50', '#ffd700'],
        gravity: 1.5,
      })
    }, 400)

    // Stop after 3 seconds
    setTimeout(() => clearInterval(interval), 3000)
  }, [])

  useEffect(() => {
    fireConfetti()
  }, [fireConfetti])

  // Victory messages - randomly pick one
  const messages = [
    "You've escaped the rat race!",
    "Financial freedom achieved!",
    "Your money now works for you!",
    "Welcome to the fast track!",
    "The 9-to-5 grind is over!",
  ]
  const randomMessage = messages[Math.floor(Math.random() * messages.length)]

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        bgcolor: 'rgba(0, 0, 0, 0.7)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        animation: 'fadeIn 0.3s ease-out',
        '@keyframes fadeIn': {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
      }}
      onClick={onDismiss}
    >
      <Paper
        elevation={24}
        onClick={(e) => e.stopPropagation()}
        sx={{
          p: 4,
          textAlign: 'center',
          maxWidth: 500,
          mx: 2,
          position: 'relative',
          overflow: 'hidden',
          background: 'linear-gradient(135deg, #1b5e20 0%, #2e7d32 50%, #388e3c 100%)',
          color: 'white',
          borderRadius: 3,
          animation: 'scaleIn 0.4s ease-out',
          '@keyframes scaleIn': {
            from: { transform: 'scale(0.8)', opacity: 0 },
            to: { transform: 'scale(1)', opacity: 1 },
          },
        }}
      >
        {/* Close button */}
        <IconButton
          onClick={onDismiss}
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
            color: 'rgba(255,255,255,0.7)',
            '&:hover': { color: 'white' },
          }}
        >
          <CloseIcon />
        </IconButton>

        {/* Trophy icon */}
        <Box
          sx={{
            width: 100,
            height: 100,
            borderRadius: '50%',
            bgcolor: 'rgba(255,215,0,0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mx: 'auto',
            mb: 3,
            animation: 'pulse 2s infinite',
            '@keyframes pulse': {
              '0%, 100%': { transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(255,215,0,0.4)' },
              '50%': { transform: 'scale(1.05)', boxShadow: '0 0 0 20px rgba(255,215,0,0)' },
            },
          }}
        >
          <EmojiEventsIcon sx={{ fontSize: 60, color: '#ffd700' }} />
        </Box>

        {/* Victory text */}
        <Typography
          variant="overline"
          sx={{
            letterSpacing: '0.2em',
            opacity: 0.9,
            display: 'block',
            mb: 1,
          }}
        >
          🐀 ➡️ 🚀
        </Typography>

        <Typography
          variant="h4"
          sx={{
            fontWeight: 800,
            mb: 2,
            textShadow: '0 2px 4px rgba(0,0,0,0.2)',
          }}
        >
          {player.name} Wins!
        </Typography>

        <Typography
          variant="h6"
          sx={{
            fontWeight: 400,
            opacity: 0.9,
            mb: 3,
          }}
        >
          {randomMessage}
        </Typography>

        {/* Stats */}
        <Box
          sx={{
            bgcolor: 'rgba(255,255,255,0.1)',
            borderRadius: 2,
            p: 2,
            mb: 3,
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2" sx={{ opacity: 0.8 }}>
              Passive Income
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: 700, fontFamily: '"Roboto Mono", monospace' }}>
              {formatCurrency(passiveIncome)}/mo
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="body2" sx={{ opacity: 0.8 }}>
              Total Expenses
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: 700, fontFamily: '"Roboto Mono", monospace' }}>
              {formatCurrency(totalExpenses)}/mo
            </Typography>
          </Box>
        </Box>

        <Button
          variant="contained"
          size="large"
          onClick={onDismiss}
          sx={{
            bgcolor: 'white',
            color: 'primary.main',
            fontWeight: 700,
            px: 4,
            '&:hover': {
              bgcolor: 'grey.100',
            },
          }}
        >
          Continue Playing
        </Button>
      </Paper>
    </Box>
  )
}
