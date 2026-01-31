'use client'

import { useEffect, useRef } from 'react'
import {
  Box,
  Typography,
  List,
  ListItem,
  Chip,
} from '@mui/material'
import type { Transaction } from '@/types'
import { formatCurrency, formatTime } from '@/utils/formatting'
import { getTransactionEmoji } from '@/utils/actionMessages'

interface TransactionLogProps {
  transactions: Transaction[]
  maxHeight?: number
}

// Action type to display label mapping
const ACTION_LABELS: Record<Transaction['type'], string> = {
  payday: 'Payday',
  takeLoan: 'Bank Loan',
  repayLoan: 'Repay Loan',
  payOffLiability: 'Pay Debt',
  buyAsset: 'Buy Asset',
  sellAsset: 'Sell Asset',
  payCash: 'Pay Cash',
  receiveCash: 'Receive',
  addChild: 'Add Child',
  exitRatRace: 'FREEDOM!',
}

// Action type to color mapping
const ACTION_COLORS: Record<Transaction['type'], 'success' | 'error' | 'warning' | 'info' | 'default'> = {
  payday: 'success',
  takeLoan: 'warning',
  repayLoan: 'info',
  payOffLiability: 'info',
  buyAsset: 'success',
  sellAsset: 'warning',
  payCash: 'error',
  receiveCash: 'success',
  addChild: 'default',
  exitRatRace: 'success',
}

export default function TransactionLog({ transactions, maxHeight = 300 }: TransactionLogProps) {
  const listEndRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom when new transactions are added
  useEffect(() => {
    if (listEndRef.current) {
      listEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [transactions.length])

  // Empty state messages with personality
  const emptyMessages = [
    "No transactions yet. The ledger awaits...",
    "Nothing here yet. Time to make some moves!",
    "Empty ledger. Let the deals begin!",
    "The books are clean. Start banking!",
  ]
  const randomEmptyMessage = emptyMessages[Math.floor(Math.random() * emptyMessages.length)]

  if (transactions.length === 0) {
    return (
      <Box sx={{ py: 4, textAlign: 'center' }}>
        <Typography variant="h5" sx={{ mb: 1, opacity: 0.3 }}>
          📒
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
          {randomEmptyMessage}
        </Typography>
      </Box>
    )
  }

  return (
    <Box sx={{ maxHeight, overflow: 'auto' }}>
      <List dense disablePadding>
        {transactions.map((transaction) => (
          <ListItem
            key={transaction.id}
            sx={{
              py: 1,
              px: 0,
              borderBottom: '1px solid',
              borderColor: 'divider',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
            }}
          >
            {/* Top row: Time, Player, Action Type */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, width: '100%', mb: 0.5 }}>
              <Typography variant="caption" color="text.secondary" sx={{ minWidth: 50 }}>
                {formatTime(transaction.timestamp)}
              </Typography>
              <Typography variant="body2" fontWeight={500} sx={{ flex: 1 }}>
                {getTransactionEmoji(transaction.type)} {transaction.playerName}
              </Typography>
              <Chip
                label={ACTION_LABELS[transaction.type]}
                size="small"
                color={ACTION_COLORS[transaction.type]}
                variant="outlined"
                sx={{ height: 20, fontSize: '0.7rem' }}
              />
            </Box>

            {/* Bottom row: Description and Amount */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', pl: '58px' }}>
              <Typography variant="body2" color="text.secondary" sx={{ flex: 1 }}>
                {transaction.description}
              </Typography>
              {transaction.amount !== 0 && (
                <Typography
                  variant="body2"
                  fontWeight={600}
                  color={transaction.amount > 0 ? 'success.main' : 'error.main'}
                >
                  {transaction.amount > 0 ? '+' : ''}{formatCurrency(transaction.amount)}
                </Typography>
              )}
            </Box>
          </ListItem>
        ))}
        <div ref={listEndRef} />
      </List>
    </Box>
  )
}
