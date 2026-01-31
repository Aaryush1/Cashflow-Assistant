'use client'

import { useRouter } from 'next/navigation'
import { Container, Typography, Button, Box, Paper, Stack, Chip } from '@mui/material'
import PlayArrowIcon from '@mui/icons-material/PlayArrow'
import AddIcon from '@mui/icons-material/Add'
import { useGameStore } from '@/stores/gameStore'

export default function Home() {
  const router = useRouter()
  const { isActive, players } = useGameStore()

  const handleNewGame = () => {
    router.push('/setup')
  }

  const handleContinue = () => {
    router.push('/game')
  }

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Paper elevation={3} sx={{ p: 5 }}>
        <Stack spacing={4} alignItems="center">
          <Typography variant="h3" component="h1" color="primary" fontWeight={600}>
            Cashflow Assistant
          </Typography>

          <Typography variant="body1" color="text.secondary" textAlign="center">
            Digital banker companion for the Cashflow board game by Robert Kiyosaki
          </Typography>

          {/* Game status */}
          {isActive && players.length > 0 && (
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: 'center' }}>
              <Chip label="Game in Progress" color="success" />
              <Chip label={`${players.length} player${players.length !== 1 ? 's' : ''}`} variant="outlined" />
            </Box>
          )}

          {/* Action buttons */}
          <Stack spacing={2} sx={{ width: '100%', maxWidth: 300 }}>
            {isActive && players.length > 0 ? (
              <>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<PlayArrowIcon />}
                  onClick={handleContinue}
                  fullWidth
                >
                  Continue Game
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<AddIcon />}
                  onClick={handleNewGame}
                  fullWidth
                >
                  New Game
                </Button>
              </>
            ) : (
              <Button
                variant="contained"
                size="large"
                startIcon={<AddIcon />}
                onClick={handleNewGame}
                fullWidth
              >
                Start New Game
              </Button>
            )}
          </Stack>

          <Typography variant="caption" color="text.secondary">
            Your game progress is automatically saved
          </Typography>
        </Stack>
      </Paper>
    </Container>
  )
}
