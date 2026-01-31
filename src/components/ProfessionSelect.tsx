'use client'

import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  Typography,
  Box,
  Chip,
} from '@mui/material'
import { DEFAULT_PROFESSIONS, calculateProfessionCashflow, calculateStartingCash } from '@/utils/professions'
import type { Profession } from '@/types'

interface ProfessionSelectProps {
  value: string
  onChange: (professionId: string) => void
  disabled?: boolean
  showPreview?: boolean
}

// Format currency for display
function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(amount)
}

export default function ProfessionSelect({
  value,
  onChange,
  disabled = false,
  showPreview = true,
}: ProfessionSelectProps) {
  const selectedProfession = DEFAULT_PROFESSIONS.find((p) => p.id === value)

  return (
    <Box>
      <FormControl fullWidth disabled={disabled}>
        <InputLabel>Profession</InputLabel>
        <Select
          value={value}
          label="Profession"
          onChange={(e) => onChange(e.target.value)}
        >
          {DEFAULT_PROFESSIONS.map((profession) => (
            <MenuItem key={profession.id} value={profession.id}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                <span>{profession.name}</span>
                <Typography variant="caption" color="text.secondary" sx={{ ml: 2 }}>
                  {formatCurrency(profession.salary)}/mo
                </Typography>
              </Box>
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Profession Preview */}
      {showPreview && selectedProfession && (
        <Paper variant="outlined" sx={{ p: 2, mt: 2, bgcolor: 'grey.50' }}>
          <Typography variant="subtitle2" color="text.secondary" gutterBottom>
            {selectedProfession.name} - Financial Summary
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            <Chip
              label={`Salary: ${formatCurrency(selectedProfession.salary)}`}
              size="small"
              color="primary"
              variant="outlined"
            />
            <Chip
              label={`Cashflow: ${formatCurrency(calculateProfessionCashflow(selectedProfession))}`}
              size="small"
              color="success"
              variant="outlined"
            />
            <Chip
              label={`Starting Cash: ${formatCurrency(calculateStartingCash(selectedProfession))}`}
              size="small"
              variant="outlined"
            />
          </Box>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
            Total Expenses: {formatCurrency(
              selectedProfession.taxes +
              selectedProfession.mortgagePayment +
              selectedProfession.schoolLoanPayment +
              selectedProfession.carLoanPayment +
              selectedProfession.creditCardPayment +
              selectedProfession.otherExpenses
            )}/mo
          </Typography>
        </Paper>
      )}
    </Box>
  )
}

// Export the professions list for external use
export { DEFAULT_PROFESSIONS }
