'use client'

import { Typography, Box } from '@mui/material'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import TrendingDownIcon from '@mui/icons-material/TrendingDown'

interface CashflowIndicatorProps {
  amount: number
  size?: 'small' | 'medium' | 'large'
  showIcon?: boolean
}

export default function CashflowIndicator({
  amount,
  size = 'medium',
  showIcon = true,
}: CashflowIndicatorProps) {
  const isPositive = amount >= 0
  const color = isPositive ? 'success.main' : 'error.main'

  // Format the amount
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(Math.abs(amount))

  const displayValue = `${isPositive ? '+' : '-'}${formatted}`

  // Size variants
  const sizeStyles = {
    small: { fontSize: '0.875rem', iconSize: 16 },
    medium: { fontSize: '1.125rem', iconSize: 20 },
    large: { fontSize: '1.5rem', iconSize: 24 },
  }

  const { fontSize, iconSize } = sizeStyles[size]

  return (
    <Box
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 0.5,
        color,
      }}
    >
      {showIcon && (
        isPositive ? (
          <TrendingUpIcon sx={{ fontSize: iconSize }} />
        ) : (
          <TrendingDownIcon sx={{ fontSize: iconSize }} />
        )
      )}
      <Typography
        component="span"
        sx={{
          fontSize,
          fontWeight: 600,
          color: 'inherit',
        }}
      >
        {displayValue}
      </Typography>
    </Box>
  )
}
