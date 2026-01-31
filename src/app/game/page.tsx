'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState, useRef } from 'react'
import {
  Container,
  Typography,
  Paper,
  Box,
  Button,
  Grid,
  Divider,
} from '@mui/material'
import SettingsIcon from '@mui/icons-material/Settings'
import { useGameStore } from '@/stores/gameStore'
import PlayerCard from '@/components/PlayerCard'
import ActionButtons, { type ActionType } from '@/components/ActionButtons'
import ActionModal, { type ActionData } from '@/components/ActionModal'
import CashflowIndicator from '@/components/CashflowIndicator'
import TransactionLog from '@/components/TransactionLog'
import VictoryCelebration from '@/components/VictoryCelebration'
import { calculateCashflow, hasReachedFreedom } from '@/stores/gameStore'
import { formatCurrency } from '@/utils/formatting'
import { getActionMessage } from '@/utils/actionMessages'
import { toast } from 'sonner'
import { useKonamiCode } from '@/hooks/useKonamiCode'
import { useLogoEasterEgg } from '@/hooks/useLogoEasterEgg'
import type { Player } from '@/types'

export default function GamePage() {
  const router = useRouter()
  const {
    isActive,
    players,
    transactions,
    currentPlayerId,
    selectPlayer,
    processPayday,
    takeBankLoan,
    repayBankLoan,
    payOffLiability,
    payCash,
    receiveCash,
    addChild,
    buyAsset,
    sellAsset,
    markExitedRatRace,
  } = useGameStore()

  // Modal state
  const [activeAction, setActiveAction] = useState<ActionType | null>(null)

  // Victory celebration state
  const [celebratingPlayer, setCelebratingPlayer] = useState<Player | null>(null)
  const previousWinnersRef = useRef<Set<string>>(new Set())

  // Easter eggs
  useKonamiCode()
  const { handleLogoClick } = useLogoEasterEgg()

  // Redirect to setup if no active game
  useEffect(() => {
    if (!isActive || players.length === 0) {
      router.push('/setup')
    }
  }, [isActive, players.length, router])

  // Track cash milestone achievements
  const cashMilestonesRef = useRef<Map<string, number>>(new Map())

  // Check for cash milestones
  useEffect(() => {
    const milestones = [
      { amount: 10000, message: '💰 $10,000 cash! Building that stack!' },
      { amount: 50000, message: '💰 $50,000 cash! Serious money moves!' },
      { amount: 100000, message: '💵 $100,000 cash! Six figures baby!' },
      { amount: 500000, message: '🤑 $500,000 cash! Half a million!' },
      { amount: 1000000, message: '💎 MILLIONAIRE! $1,000,000+ cash!' },
    ]

    for (const player of players) {
      const lastMilestone = cashMilestonesRef.current.get(player.id) || 0

      for (const milestone of milestones) {
        if (player.cash >= milestone.amount && lastMilestone < milestone.amount) {
          cashMilestonesRef.current.set(player.id, milestone.amount)
          toast.success(`${player.name}: ${milestone.message}`, {
            duration: 4000,
          })
          break // Only show one milestone at a time
        }
      }
    }
  }, [players])

  // Check for new winners after each action
  useEffect(() => {
    // Initialize previousWinnersRef with existing winners on first load
    const currentWinners = new Set(
      players.filter((p) => p.hasExitedRatRace).map((p) => p.id)
    )

    // Check for new winners (reached freedom but not yet marked)
    for (const player of players) {
      if (
        !player.hasExitedRatRace &&
        !previousWinnersRef.current.has(player.id) &&
        hasReachedFreedom(player)
      ) {
        // New winner detected!
        markExitedRatRace(player.id)
        setCelebratingPlayer(player)
        previousWinnersRef.current.add(player.id)
        break // Only celebrate one at a time
      }
    }

    // Update the ref with current winners
    previousWinnersRef.current = currentWinners
  }, [players, markExitedRatRace])

  // Get selected player
  const selectedPlayer = players.find((p) => p.id === currentPlayerId)

  // Handle action button click
  const handleActionClick = (action: ActionType) => {
    setActiveAction(action)
  }

  // Handle action confirmation
  const handleActionConfirm = (data: ActionData) => {
    if (!selectedPlayer) return

    // Track if this is the player's first asset
    const isFirstAsset = data.type === 'buyAsset' && selectedPlayer.assets.length === 0

    switch (data.type) {
      case 'payday':
        processPayday(selectedPlayer.id)
        toast.success(getActionMessage('payday'))
        break
      case 'takeLoan':
        takeBankLoan(selectedPlayer.id, data.amount)
        toast.warning(getActionMessage('takeLoan'))
        break
      case 'repayLoan':
        repayBankLoan(selectedPlayer.id, data.amount)
        toast.success(getActionMessage('repayLoan'))
        break
      case 'payOffLiability':
        payOffLiability(selectedPlayer.id, data.liabilityType, data.amount)
        // Check if this fully pays off the liability
        const currentBalance = selectedPlayer.liabilities[data.liabilityType]
        if (data.amount >= currentBalance) {
          toast.success(getActionMessage('debtPayoff'))
        } else {
          toast.success(getActionMessage('payOffLiability'))
        }
        break
      case 'payCash':
        payCash(selectedPlayer.id, data.amount, data.description)
        toast(getActionMessage('payCash'))
        break
      case 'receiveCash':
        receiveCash(selectedPlayer.id, data.amount, data.description)
        toast.success(getActionMessage('receiveCash'))
        break
      case 'addChild':
        addChild(selectedPlayer.id)
        toast(getActionMessage('addChild'))
        break
      case 'buyAsset':
        buyAsset(selectedPlayer.id, data.asset)
        if (isFirstAsset) {
          toast.success(getActionMessage('firstAsset'))
        } else {
          toast.success(getActionMessage('buyAsset'))
        }
        break
      case 'sellAsset':
        sellAsset(selectedPlayer.id, data.assetId, data.salePrice, data.sharesToSell, data.pricePerShare)
        toast.success(getActionMessage('sellAsset'))
        break
    }

    setActiveAction(null)
  }

  // Don't render until we know we have an active game
  if (!isActive || players.length === 0) {
    return null
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'grey.100' }}>
      <Container maxWidth="xl" sx={{ py: 3 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography
            variant="h4"
            component="h1"
            color="primary"
            fontWeight={600}
            onClick={handleLogoClick}
            sx={{ cursor: 'pointer', userSelect: 'none' }}
          >
            Banker Dashboard
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              variant="outlined"
              startIcon={<SettingsIcon />}
              onClick={() => router.push('/setup')}
              size="small"
            >
              Setup
            </Button>
          </Box>
        </Box>

        {/* Main Layout: Players Grid + Action Panel */}
        <Grid container spacing={3}>
          {/* Left Column: Player Cards */}
          <Grid size={{ xs: 12, lg: 8 }}>
            <Paper elevation={1} sx={{ p: 2, mb: 3 }}>
              <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 2 }}>
                Select a player to perform banker actions
              </Typography>
              <Grid container spacing={2}>
                {players.map((player) => (
                  <Grid size={{ xs: 12, sm: 6 }} key={player.id}>
                    <PlayerCard
                      player={player}
                      isSelected={player.id === currentPlayerId}
                      onSelect={() => selectPlayer(player.id)}
                    />
                  </Grid>
                ))}
              </Grid>
            </Paper>

            {/* Transaction History */}
            <Paper elevation={1} sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                Transaction History
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <TransactionLog transactions={transactions} maxHeight={350} />
            </Paper>
          </Grid>

          {/* Right Column: Actions Panel */}
          <Grid size={{ xs: 12, lg: 4 }}>
            <Paper elevation={1} sx={{ p: 2, position: 'sticky', top: 16 }}>
              <Typography variant="h6" gutterBottom>
                Banker Actions
              </Typography>
              <Divider sx={{ mb: 2 }} />

              {selectedPlayer ? (
                <Box>
                  {/* Selected Player Info */}
                  <Box sx={{ mb: 3, p: 2, bgcolor: 'primary.50', borderRadius: 1 }}>
                    <Typography variant="subtitle1" fontWeight={600} color="primary.main">
                      {selectedPlayer.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      {selectedPlayer.professionName}
                    </Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1 }}>
                      <Typography variant="body2">Cash:</Typography>
                      <Typography variant="body1" fontWeight={600}>
                        {formatCurrency(selectedPlayer.cash)}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="body2">Cashflow:</Typography>
                      <CashflowIndicator amount={calculateCashflow(selectedPlayer)} size="small" />
                    </Box>
                  </Box>

                  {/* Action Buttons */}
                  <ActionButtons
                    onActionClick={handleActionClick}
                    hasAssets={selectedPlayer.assets.length > 0}
                    hasBankLoan={selectedPlayer.liabilities.bankLoan > 0}
                  />
                </Box>
              ) : (
                <Typography variant="body2" color="text.secondary" sx={{ py: 4, textAlign: 'center' }}>
                  Select a player to see available actions
                </Typography>
              )}
            </Paper>
          </Grid>
        </Grid>
      </Container>

      {/* Action Modal */}
      {selectedPlayer && (
        <ActionModal
          open={activeAction !== null}
          action={activeAction}
          player={selectedPlayer}
          onClose={() => setActiveAction(null)}
          onConfirm={handleActionConfirm}
        />
      )}

      {/* Victory Celebration */}
      {celebratingPlayer && (
        <VictoryCelebration
          player={celebratingPlayer}
          onDismiss={() => setCelebratingPlayer(null)}
        />
      )}
    </Box>
  )
}
