'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Container,
  Typography,
  Paper,
  Box,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Divider,
  Alert,
  Chip,
  Stack,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import PersonAddIcon from '@mui/icons-material/PersonAdd'
import PlayArrowIcon from '@mui/icons-material/PlayArrow'
import { useGameStore } from '@/stores/gameStore'
import { DEFAULT_PROFESSIONS } from '@/utils/professions'
import ProfessionSelect from '@/components/ProfessionSelect'
import ConfirmDialog from '@/components/ConfirmDialog'

export default function SetupPage() {
  const router = useRouter()
  const { players, isActive, startNewGame, addPlayer, removePlayer } = useGameStore()

  const [playerName, setPlayerName] = useState('')
  const [selectedProfessionId, setSelectedProfessionId] = useState('')
  const [error, setError] = useState('')
  const [playerToRemove, setPlayerToRemove] = useState<{ id: string; name: string } | null>(null)

  // Start a new game if not already active
  const handleNewGame = () => {
    startNewGame()
  }

  // Add a player to the game
  const handleAddPlayer = () => {
    // Validation
    if (!playerName.trim()) {
      setError('Please enter a player name')
      return
    }
    if (!selectedProfessionId) {
      setError('Please select a profession')
      return
    }
    if (players.length >= 4) {
      setError('Maximum 4 players allowed')
      return
    }

    const profession = DEFAULT_PROFESSIONS.find((p) => p.id === selectedProfessionId)
    if (!profession) {
      setError('Invalid profession selected')
      return
    }

    // Add the player
    addPlayer(playerName.trim(), profession)

    // Reset form
    setPlayerName('')
    setSelectedProfessionId('')
    setError('')
  }

  // Start the game and navigate to dashboard
  const handleStartGame = () => {
    router.push('/game')
  }

  // Format currency for display
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      {/* Header */}
      <Typography variant="h4" component="h1" gutterBottom color="primary" fontWeight={600}>
        Game Setup
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Add players and select their professions to begin the game.
      </Typography>

      {/* Game Status */}
      {!isActive && (
        <Alert
          severity="info"
          sx={{ mb: 3 }}
          action={
            <Button color="inherit" size="small" onClick={handleNewGame}>
              Start New Game
            </Button>
          }
        >
          No active game. Click to start a new game session.
        </Alert>
      )}

      {isActive && (
        <Box sx={{ display: 'flex', gap: 4, flexDirection: { xs: 'column', md: 'row' } }}>
          {/* Left Column: Add Player Form */}
          <Paper elevation={2} sx={{ p: 3, flex: 1 }}>
            <Typography variant="h6" gutterBottom>
              Add Player
            </Typography>

            {error && (
              <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
                {error}
              </Alert>
            )}

            <Stack spacing={2}>
              <TextField
                fullWidth
                label="Player Name"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                disabled={players.length >= 4}
                placeholder="Enter player name"
              />

              <ProfessionSelect
                value={selectedProfessionId}
                onChange={setSelectedProfessionId}
                disabled={players.length >= 4}
                showPreview={true}
              />

              <Button
                variant="contained"
                startIcon={<PersonAddIcon />}
                onClick={handleAddPlayer}
                disabled={players.length >= 4}
                fullWidth
              >
                Add Player ({players.length}/4)
              </Button>
            </Stack>
          </Paper>

          {/* Right Column: Player List */}
          <Paper elevation={2} sx={{ p: 3, flex: 1 }}>
            <Typography variant="h6" gutterBottom>
              Players ({players.length}/4)
            </Typography>

            {players.length === 0 ? (
              <Box sx={{ py: 4, textAlign: 'center' }}>
                <Typography variant="h4" sx={{ mb: 1, opacity: 0.3 }}>
                  🎲
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ fontStyle: 'italic', mb: 1 }}>
                  The bank is ready.
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Add some players to begin!
                </Typography>
              </Box>
            ) : (
              <List>
                {players.map((player, index) => (
                  <Box key={player.id}>
                    {index > 0 && <Divider />}
                    <ListItem>
                      <ListItemText
                        primary={player.name}
                        secondary={
                          <Box component="span" sx={{ display: 'flex', gap: 1, mt: 0.5 }}>
                            <Chip label={player.professionName} size="small" />
                            <Chip
                              label={formatCurrency(player.cash)}
                              size="small"
                              color="success"
                              variant="outlined"
                            />
                          </Box>
                        }
                      />
                      <ListItemSecondaryAction>
                        <IconButton
                          edge="end"
                          aria-label="remove player"
                          onClick={() => setPlayerToRemove({ id: player.id, name: player.name })}
                          color="error"
                        >
                          <DeleteIcon />
                        </IconButton>
                      </ListItemSecondaryAction>
                    </ListItem>
                  </Box>
                ))}
              </List>
            )}

            {/* Start Game Button */}
            <Box sx={{ mt: 3 }}>
              <Button
                variant="contained"
                color="success"
                size="large"
                startIcon={<PlayArrowIcon />}
                onClick={handleStartGame}
                disabled={players.length === 0}
                fullWidth
              >
                Start Game
              </Button>
            </Box>
          </Paper>
        </Box>
      )}

      {/* Confirm Remove Player Dialog */}
      <ConfirmDialog
        open={playerToRemove !== null}
        title="Remove Player"
        message={`Are you sure you want to remove ${playerToRemove?.name || 'this player'}? This cannot be undone.`}
        confirmLabel="Remove"
        confirmColor="error"
        onConfirm={() => {
          if (playerToRemove) {
            removePlayer(playerToRemove.id)
            setPlayerToRemove(null)
          }
        }}
        onCancel={() => setPlayerToRemove(null)}
      />
    </Container>
  )
}
