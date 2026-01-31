'use client'

import { Box, Chip, Tooltip } from '@mui/material'
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents'

interface WinnerBadgeProps {
  size?: 'small' | 'medium' | 'large'
  showText?: boolean
}

export default function WinnerBadge({ size = 'medium', showText = true }: WinnerBadgeProps) {
  const iconSize = size === 'small' ? 16 : size === 'medium' ? 20 : 24

  if (!showText) {
    return (
      <Tooltip title="Escaped the Rat Race!" arrow>
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: iconSize + 8,
            height: iconSize + 8,
            borderRadius: '50%',
            bgcolor: 'warning.light',
            animation: 'glow 2s ease-in-out infinite',
            '@keyframes glow': {
              '0%, 100%': { boxShadow: '0 0 5px rgba(255, 215, 0, 0.5)' },
              '50%': { boxShadow: '0 0 15px rgba(255, 215, 0, 0.8)' },
            },
          }}
        >
          <EmojiEventsIcon sx={{ fontSize: iconSize, color: '#ffd700' }} />
        </Box>
      </Tooltip>
    )
  }

  return (
    <Chip
      icon={<EmojiEventsIcon sx={{ color: '#ffd700 !important' }} />}
      label="WINNER"
      size={size === 'large' ? 'medium' : 'small'}
      sx={{
        bgcolor: 'warning.light',
        color: 'warning.dark',
        fontWeight: 700,
        letterSpacing: '0.05em',
        animation: 'glow 2s ease-in-out infinite',
        '@keyframes glow': {
          '0%, 100%': { boxShadow: '0 0 5px rgba(255, 215, 0, 0.5)' },
          '50%': { boxShadow: '0 0 15px rgba(255, 215, 0, 0.8)' },
        },
      }}
    />
  )
}
