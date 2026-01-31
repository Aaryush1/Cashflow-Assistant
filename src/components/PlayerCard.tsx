'use client'

import { useRouter } from 'next/navigation'
import { Paper, Typography, Box, Chip, IconButton, Tooltip } from '@mui/material'
import { motion } from 'framer-motion'
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet'
import DescriptionIcon from '@mui/icons-material/Description'
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents'
import CashflowIndicator from './CashflowIndicator'
import FreedomProgress from './FreedomProgress'
import WinnerBadge from './WinnerBadge'
import AnimatedNumber from './AnimatedNumber'
import type { Player } from '@/types'
import { calculateCashflow, calculateTotalExpenses } from '@/stores/gameStore'

// Motion-enhanced Paper component
const MotionPaper = motion.create(Paper)

interface PlayerCardProps {
  player: Player
  isSelected: boolean
  onSelect: () => void
}

export default function PlayerCard({ player, isSelected, onSelect }: PlayerCardProps) {
  const router = useRouter()
  const cashflow = calculateCashflow(player)
  const totalExpenses = calculateTotalExpenses(player)

  const handleViewStatement = (e: React.MouseEvent) => {
    e.stopPropagation() // Prevent card selection when clicking button
    router.push(`/statement/${player.id}`)
  }

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount)
  }

  // Calculate financial health status
  const getHealthStatus = () => {
    if (cashflow <= 0) return 'danger'
    if (totalExpenses > 0 && cashflow < totalExpenses * 0.2) return 'warning'
    return 'healthy'
  }

  const healthStatus = getHealthStatus()

  // Check if completely debt-free (all liabilities are 0)
  const isDebtFree =
    player.liabilities.mortgage === 0 &&
    player.liabilities.schoolLoan === 0 &&
    player.liabilities.carLoan === 0 &&
    player.liabilities.creditCard === 0 &&
    player.liabilities.bankLoan === 0

  // Get border color based on selection and health
  const getBorderColor = () => {
    if (isSelected) return 'primary.main'
    if (player.hasExitedRatRace) return 'success.main'
    switch (healthStatus) {
      case 'danger': return 'error.main'
      case 'warning': return 'warning.main'
      case 'healthy': return 'success.light'
      default: return 'divider'
    }
  }

  // Get background glow for different states
  const getBoxShadow = () => {
    if (isSelected) return undefined
    if (player.hasExitedRatRace) return '0 0 12px rgba(46, 125, 50, 0.3)'
    switch (healthStatus) {
      case 'danger': return '0 0 8px rgba(211, 47, 47, 0.2)'
      case 'healthy': return '0 0 8px rgba(46, 125, 50, 0.15)'
      default: return undefined
    }
  }

  return (
    <MotionPaper
      elevation={isSelected ? 8 : 2}
      onClick={onSelect}
      initial={false}
      animate={{
        scale: isSelected ? 1.02 : 1,
      }}
      whileHover={{ scale: 1.01, y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      sx={{
        p: 2.5,
        cursor: 'pointer',
        border: isSelected ? 3 : 2,
        borderColor: getBorderColor(),
        bgcolor: isSelected ? 'primary.50' : 'background.paper',
        boxShadow: getBoxShadow(),
        // Subtle pulse animation for negative cashflow
        ...(healthStatus === 'danger' && !isSelected && {
          animation: 'pulse-danger 2s ease-in-out infinite',
          '@keyframes pulse-danger': {
            '0%, 100%': { boxShadow: '0 0 8px rgba(211, 47, 47, 0.2)' },
            '50%': { boxShadow: '0 0 16px rgba(211, 47, 47, 0.4)' },
          },
        }),
      }}
    >
      {/* Header: Name and Selection Indicator */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="h6" fontWeight={600} color={isSelected ? 'primary.main' : 'text.primary'}>
            {player.name}
          </Typography>
          {player.hasExitedRatRace && <WinnerBadge size="small" showText={false} />}
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Tooltip title="View Full Statement">
            <IconButton
              size="small"
              onClick={handleViewStatement}
              sx={{
                color: 'text.secondary',
                '&:hover': { color: 'primary.main', bgcolor: 'primary.50' },
              }}
            >
              <DescriptionIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          {isSelected && (
            <Chip label="Selected" size="small" color="primary" />
          )}
        </Box>
      </Box>

      {/* Profession */}
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        {player.professionName}
      </Typography>

      {/* Cash on Hand */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
        <AccountBalanceWalletIcon sx={{ fontSize: 20, color: 'text.secondary' }} />
        <AnimatedNumber
          value={player.cash}
          format="currency"
          variant="body1"
          fontWeight={500}
          duration={400}
        />
      </Box>

      {/* Monthly Cashflow */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
        <Typography variant="caption" color="text.secondary">
          Monthly Cashflow
        </Typography>
        <CashflowIndicator amount={cashflow} size="small" />
      </Box>

      {/* Freedom Progress */}
      <FreedomProgress player={player} size="small" />

      {/* Quick Stats Row */}
      <Box sx={{ display: 'flex', gap: 1, mt: 2, flexWrap: 'wrap' }}>
        {isDebtFree && (
          <Tooltip title="Debt Free!">
            <Chip
              icon={<EmojiEventsIcon sx={{ fontSize: 16, color: '#ffd700 !important' }} />}
              label="Debt Free"
              size="small"
              sx={{
                bgcolor: 'warning.light',
                color: 'warning.dark',
                fontWeight: 600,
              }}
            />
          </Tooltip>
        )}
        {player.assets.length > 0 && (
          <Chip
            label={`${player.assets.length} asset${player.assets.length !== 1 ? 's' : ''}`}
            size="small"
            variant="outlined"
            color="success"
          />
        )}
        {player.children > 0 && (
          <Chip
            label={`${player.children} child${player.children !== 1 ? 'ren' : ''}`}
            size="small"
            variant="outlined"
          />
        )}
        {player.liabilities.bankLoan > 0 && (
          <Chip
            label="Bank Loan"
            size="small"
            variant="outlined"
            color="warning"
          />
        )}
      </Box>
    </MotionPaper>
  )
}
