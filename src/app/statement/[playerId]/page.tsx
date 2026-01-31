'use client'

import { useRouter, useParams } from 'next/navigation'
import { useEffect } from 'react'
import {
  Container,
  Paper,
  Typography,
  Button,
  Box,
  Chip,
  IconButton,
  Tooltip,
} from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import PersonIcon from '@mui/icons-material/Person'
import WorkIcon from '@mui/icons-material/Work'
import ChildCareIcon from '@mui/icons-material/ChildCare'
import { useGameStore } from '@/stores/gameStore'
import StatementView from '@/components/StatementView'
import { formatCurrency } from '@/utils/formatting'

export default function StatementPage() {
  const router = useRouter()
  const params = useParams()
  const playerId = params.playerId as string

  const { players, isActive } = useGameStore()
  const player = players.find((p) => p.id === playerId)

  // Redirect if no active game or player not found
  useEffect(() => {
    if (!isActive || !player) {
      router.push('/game')
    }
  }, [isActive, player, router])

  if (!player) {
    return null
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'grey.100',
        py: 3,
      }}
    >
      <Container maxWidth="lg">
        {/* Header with back button */}
        <Paper
          elevation={1}
          sx={{
            mb: 3,
            p: 2.5,
            borderRadius: 2,
            background: 'linear-gradient(135deg, #1b5e20 0%, #2e7d32 50%, #388e3c 100%)',
            color: 'white',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Decorative pattern */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              right: 0,
              bottom: 0,
              width: '40%',
              background: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M54.627 0l.83.828-1.415 1.415L51.8 0h2.827zM5.373 0l-.83.828L5.96 2.243 8.2 0H5.374zM48.97 0l3.657 3.657-1.414 1.414L46.143 0h2.828zM11.03 0L7.372 3.657 8.787 5.07 13.857 0H11.03zm32.284 0L49.8 6.485 48.384 7.9l-7.9-7.9h2.83zM16.686 0L10.2 6.485 11.616 7.9l7.9-7.9h-2.83zM22.344 0L13.858 8.485 15.272 9.9l9.9-9.9h-2.828zM32 0l-3.486 3.485 1.414 1.414L searching 32 2.828V0zm0 5.657L28.515 9.142l1.414 1.414L32 8.485v-2.83zM32 12l-6.485 6.485 1.414 1.414L32 14.828V12z\' fill=\'%23ffffff\' fill-opacity=\'0.05\' fill-rule=\'evenodd\'/%3E%3C/svg%3E")',
              opacity: 0.5,
            }}
          />

          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, position: 'relative' }}>
            {/* Back button */}
            <Tooltip title="Back to Dashboard">
              <IconButton
                onClick={() => router.push('/game')}
                sx={{
                  color: 'white',
                  bgcolor: 'rgba(255,255,255,0.1)',
                  '&:hover': {
                    bgcolor: 'rgba(255,255,255,0.2)',
                  },
                }}
              >
                <ArrowBackIcon />
              </IconButton>
            </Tooltip>

            {/* Player info */}
            <Box sx={{ flex: 1 }}>
              <Typography
                variant="overline"
                sx={{
                  letterSpacing: '0.15em',
                  opacity: 0.8,
                  display: 'block',
                  mb: 0.5,
                }}
              >
                Financial Statement
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 700,
                    letterSpacing: '-0.01em',
                  }}
                >
                  {player.name}
                </Typography>
                <Chip
                  icon={<WorkIcon sx={{ fontSize: 16, color: 'inherit !important' }} />}
                  label={player.professionName}
                  size="small"
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    fontWeight: 500,
                    '& .MuiChip-icon': { color: 'white' },
                  }}
                />
                {player.children > 0 && (
                  <Chip
                    icon={<ChildCareIcon sx={{ fontSize: 16, color: 'inherit !important' }} />}
                    label={`${player.children} ${player.children === 1 ? 'child' : 'children'}`}
                    size="small"
                    sx={{
                      bgcolor: 'rgba(255,255,255,0.2)',
                      color: 'white',
                      fontWeight: 500,
                      '& .MuiChip-icon': { color: 'white' },
                    }}
                  />
                )}
              </Box>
            </Box>

            {/* Cash display */}
            <Box
              sx={{
                textAlign: 'right',
                bgcolor: 'rgba(255,255,255,0.1)',
                px: 2.5,
                py: 1.5,
                borderRadius: 2,
              }}
            >
              <Typography variant="caption" sx={{ opacity: 0.8, display: 'block' }}>
                Cash on Hand
              </Typography>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  fontFamily: '"Roboto Mono", monospace',
                }}
              >
                {formatCurrency(player.cash)}
              </Typography>
            </Box>
          </Box>
        </Paper>

        {/* Statement content */}
        <StatementView player={player} />

        {/* Back button at bottom */}
        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Button
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            onClick={() => router.push('/game')}
            sx={{
              px: 4,
              py: 1.5,
              borderWidth: 2,
              '&:hover': {
                borderWidth: 2,
              },
            }}
          >
            Back to Dashboard
          </Button>
        </Box>
      </Container>
    </Box>
  )
}
