'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { Container, Typography, Paper, Box, Button, Chip, Stack } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { useGameStore } from '@/stores/gameStore'

export default function GamePage() {
  const router = useRouter()
  const { isActive, players } = useGameStore()

  // Redirect to setup if no active game
  useEffect(() => {
    if (!isActive || players.length === 0) {
      router.push('/setup')
    }
  }, [isActive, players.length, router])

  // Don't render until we know we have an active game
  if (!isActive || players.length === 0) {
    return null
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" component="h1" color="primary" fontWeight={600}>
          Banker Dashboard
        </Typography>
        <Button
          variant="outlined"
          startIcon={<ArrowBackIcon />}
          onClick={() => router.push('/setup')}
        >
          Back to Setup
        </Button>
      </Box>

      {/* Placeholder for Phase 3 */}
      <Paper elevation={2} sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h6" gutterBottom>
          Game in Progress
        </Typography>
        <Stack direction="row" spacing={1} justifyContent="center" sx={{ mb: 3 }}>
          {players.map((player) => (
            <Chip key={player.id} label={player.name} color="primary" variant="outlined" />
          ))}
        </Stack>
        <Typography variant="body2" color="text.secondary">
          Dashboard UI coming in Phase 3...
        </Typography>
      </Paper>
    </Container>
  )
}
