'use client'

import { Paper, Typography, Box, Chip } from '@mui/material'
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet'
import CashflowIndicator from './CashflowIndicator'
import type { Player } from '@/types'
import { calculateCashflow } from '@/stores/gameStore'

interface PlayerCardProps {
  player: Player
  isSelected: boolean
  onSelect: () => void
}

export default function PlayerCard({ player, isSelected, onSelect }: PlayerCardProps) {
  const cashflow = calculateCashflow(player)

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <Paper
      elevation={isSelected ? 8 : 2}
      onClick={onSelect}
      sx={{
        p: 2.5,
        cursor: 'pointer',
        transition: 'all 0.2s ease-in-out',
        border: isSelected ? 3 : 1,
        borderColor: isSelected ? 'primary.main' : 'divider',
        bgcolor: isSelected ? 'primary.50' : 'background.paper',
        '&:hover': {
          elevation: 4,
          transform: 'translateY(-2px)',
          borderColor: isSelected ? 'primary.main' : 'primary.light',
        },
      }}
    >
      {/* Header: Name and Selection Indicator */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
        <Typography variant="h6" fontWeight={600} color={isSelected ? 'primary.main' : 'text.primary'}>
          {player.name}
        </Typography>
        {isSelected && (
          <Chip label="Selected" size="small" color="primary" />
        )}
      </Box>

      {/* Profession */}
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        {player.professionName}
      </Typography>

      {/* Cash on Hand */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
        <AccountBalanceWalletIcon sx={{ fontSize: 20, color: 'text.secondary' }} />
        <Typography variant="body1" fontWeight={500}>
          {formatCurrency(player.cash)}
        </Typography>
      </Box>

      {/* Monthly Cashflow */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="caption" color="text.secondary">
          Monthly Cashflow
        </Typography>
        <CashflowIndicator amount={cashflow} size="small" />
      </Box>

      {/* Quick Stats Row */}
      <Box sx={{ display: 'flex', gap: 1, mt: 2, flexWrap: 'wrap' }}>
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
    </Paper>
  )
}
