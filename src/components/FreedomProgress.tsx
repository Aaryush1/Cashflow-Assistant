'use client'

import { Box, Typography, LinearProgress, Tooltip } from '@mui/material'
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents'
import type { Player } from '@/types'
import { calculateFreedomProgress, calculatePassiveIncome, calculateTotalExpenses } from '@/stores/gameStore'
import { formatCurrency } from '@/utils/formatting'

interface FreedomProgressProps {
  player: Player
  showLabel?: boolean
  size?: 'small' | 'medium'
}

export default function FreedomProgress({ player, showLabel = true, size = 'medium' }: FreedomProgressProps) {
  const progress = calculateFreedomProgress(player)
  const passiveIncome = calculatePassiveIncome(player)
  const totalExpenses = calculateTotalExpenses(player)
  const hasWon = player.hasExitedRatRace || progress >= 100

  // Clamp progress for the visual bar (0-100), but show actual % in text
  const barProgress = Math.min(progress, 100)

  // Color based on progress
  const getColor = () => {
    if (hasWon) return 'success'
    if (progress >= 75) return 'success'
    if (progress >= 50) return 'warning'
    if (progress >= 25) return 'info'
    return 'error'
  }

  // Get gradient color for the bar
  const getGradientColor = () => {
    if (hasWon) return 'linear-gradient(90deg, #2e7d32, #4caf50, #81c784)'
    if (progress >= 75) return 'linear-gradient(90deg, #388e3c, #4caf50)'
    if (progress >= 50) return 'linear-gradient(90deg, #f57c00, #ffa726)'
    if (progress >= 25) return 'linear-gradient(90deg, #1976d2, #42a5f5)'
    return 'linear-gradient(90deg, #c62828, #ef5350)'
  }

  const tooltipContent = (
    <Box sx={{ p: 0.5 }}>
      <Typography variant="caption" sx={{ display: 'block', fontWeight: 600, mb: 0.5 }}>
        {hasWon ? '🎉 Financial Freedom Achieved!' : 'Progress to Financial Freedom'}
      </Typography>
      <Typography variant="caption" sx={{ display: 'block' }}>
        Passive Income: {formatCurrency(passiveIncome)}/mo
      </Typography>
      <Typography variant="caption" sx={{ display: 'block' }}>
        Total Expenses: {formatCurrency(totalExpenses)}/mo
      </Typography>
      {!hasWon && (
        <Typography variant="caption" sx={{ display: 'block', mt: 0.5, color: 'warning.light' }}>
          Need {formatCurrency(totalExpenses - passiveIncome)}/mo more passive income
        </Typography>
      )}
    </Box>
  )

  const height = size === 'small' ? 6 : 8

  return (
    <Tooltip title={tooltipContent} arrow placement="top">
      <Box sx={{ width: '100%' }}>
        {showLabel && (
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
            <Typography
              variant="caption"
              sx={{
                color: hasWon ? 'success.main' : 'text.secondary',
                fontWeight: hasWon ? 600 : 400,
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
              }}
            >
              {hasWon && <EmojiEventsIcon sx={{ fontSize: 14 }} />}
              {hasWon ? 'FREE!' : 'To Freedom'}
            </Typography>
            <Typography
              variant="caption"
              sx={{
                fontWeight: 600,
                color: hasWon ? 'success.main' : 'text.secondary',
              }}
            >
              {Math.round(progress)}%
            </Typography>
          </Box>
        )}
        <LinearProgress
          variant="determinate"
          value={barProgress}
          color={getColor()}
          sx={{
            height,
            borderRadius: height / 2,
            bgcolor: 'grey.200',
            '& .MuiLinearProgress-bar': {
              borderRadius: height / 2,
              background: getGradientColor(),
            },
          }}
        />
      </Box>
    </Tooltip>
  )
}
