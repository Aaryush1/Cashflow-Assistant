'use client'

import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Divider,
  Chip,
} from '@mui/material'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import TrendingDownIcon from '@mui/icons-material/TrendingDown'
import AccountBalanceIcon from '@mui/icons-material/AccountBalance'
import HomeIcon from '@mui/icons-material/Home'
import BusinessIcon from '@mui/icons-material/Business'
import ShowChartIcon from '@mui/icons-material/ShowChart'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import type { Player } from '@/types'
import { formatCurrency } from '@/utils/formatting'

interface StatementViewProps {
  player: Player
}

// Ledger-style section header
function SectionHeader({ title, icon }: { title: string; icon?: React.ReactNode }) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        py: 1.5,
        px: 2,
        bgcolor: 'primary.main',
        color: 'white',
        borderRadius: '4px 4px 0 0',
        mb: 0,
      }}
    >
      {icon}
      <Typography
        variant="subtitle1"
        sx={{
          fontWeight: 700,
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
          fontSize: '0.85rem',
        }}
      >
        {title}
      </Typography>
    </Box>
  )
}

// Ledger row with alternating background
function LedgerRow({
  label,
  value,
  isTotal = false,
  index = 0,
}: {
  label: string
  value: number
  isTotal?: boolean
  index?: number
}) {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        py: 1.25,
        px: 2,
        bgcolor: isTotal ? 'grey.100' : index % 2 === 0 ? 'transparent' : 'rgba(46, 125, 50, 0.03)',
        borderBottom: isTotal ? 'none' : '1px solid',
        borderColor: 'grey.200',
        ...(isTotal && {
          borderTop: '2px solid',
          borderTopColor: 'primary.main',
          mt: 0.5,
        }),
      }}
    >
      <Typography
        variant="body2"
        sx={{
          fontWeight: isTotal ? 700 : 400,
          color: isTotal ? 'primary.dark' : 'text.primary',
          fontSize: isTotal ? '0.95rem' : '0.875rem',
        }}
      >
        {label}
      </Typography>
      <Typography
        variant="body2"
        sx={{
          fontWeight: isTotal ? 700 : 500,
          fontFamily: '"Roboto Mono", monospace',
          color: isTotal ? 'primary.dark' : 'text.secondary',
          fontSize: isTotal ? '0.95rem' : '0.875rem',
        }}
      >
        {formatCurrency(value)}
      </Typography>
    </Box>
  )
}

// Asset type icon mapping
function getAssetIcon(type: string) {
  switch (type) {
    case 'realEstate':
      return <HomeIcon fontSize="small" color="primary" />
    case 'business':
      return <BusinessIcon fontSize="small" color="primary" />
    case 'stock':
      return <ShowChartIcon fontSize="small" color="primary" />
    default:
      return <AccountBalanceIcon fontSize="small" color="primary" />
  }
}

// Format asset type for display
function formatAssetType(type: string) {
  switch (type) {
    case 'realEstate':
      return 'Real Estate'
    case 'business':
      return 'Business'
    case 'stock':
      return 'Stock/Fund'
    default:
      return type
  }
}

export default function StatementView({ player }: StatementViewProps) {
  // Calculate passive income
  const passiveIncome = player.assets.reduce((sum, asset) => sum + asset.cashflow, 0)
  const totalIncome = player.salary + passiveIncome

  // Calculate child expenses
  const childExpenses = player.expenses.perChildExpense * player.children

  // Calculate total expenses
  const totalExpenses =
    player.expenses.taxes +
    player.expenses.mortgage +
    player.expenses.schoolLoan +
    player.expenses.carLoan +
    player.expenses.creditCard +
    player.expenses.otherExpenses +
    player.expenses.bankLoan +
    childExpenses

  // Calculate monthly cashflow
  const monthlyCashflow = totalIncome - totalExpenses

  // Filter liabilities with balance > 0
  const activeLiabilities = [
    { type: 'Home Mortgage', balance: player.liabilities.mortgage, payment: player.expenses.mortgage },
    { type: 'School Loans', balance: player.liabilities.schoolLoan, payment: player.expenses.schoolLoan },
    { type: 'Car Loan', balance: player.liabilities.carLoan, payment: player.expenses.carLoan },
    { type: 'Credit Card', balance: player.liabilities.creditCard, payment: player.expenses.creditCard },
    { type: 'Bank Loan', balance: player.liabilities.bankLoan, payment: player.expenses.bankLoan },
  ].filter((l) => l.balance > 0)

  const isDebtFree = activeLiabilities.length === 0

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {/* === CASHFLOW HERO === */}
      <Paper
        elevation={0}
        sx={{
          p: 3,
          textAlign: 'center',
          background: monthlyCashflow >= 0
            ? 'linear-gradient(135deg, rgba(46, 125, 50, 0.08) 0%, rgba(76, 175, 80, 0.12) 100%)'
            : 'linear-gradient(135deg, rgba(211, 47, 47, 0.08) 0%, rgba(239, 83, 80, 0.12) 100%)',
          border: '2px solid',
          borderColor: monthlyCashflow >= 0 ? 'success.light' : 'error.light',
          borderRadius: 2,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Decorative corner accent */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: 80,
            height: 80,
            background: monthlyCashflow >= 0 ? 'success.main' : 'error.main',
            opacity: 0.1,
            clipPath: 'polygon(100% 0, 0 0, 100% 100%)',
          }}
        />

        <Typography
          variant="overline"
          sx={{
            letterSpacing: '0.15em',
            color: 'text.secondary',
            fontWeight: 600,
            display: 'block',
            mb: 1,
          }}
        >
          Monthly Cashflow
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.5 }}>
          {monthlyCashflow >= 0 ? (
            <TrendingUpIcon sx={{ fontSize: 40, color: 'success.main' }} />
          ) : (
            <TrendingDownIcon sx={{ fontSize: 40, color: 'error.main' }} />
          )}
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              fontFamily: '"Roboto Mono", monospace',
              color: monthlyCashflow >= 0 ? 'success.dark' : 'error.dark',
              letterSpacing: '-0.02em',
            }}
          >
            {monthlyCashflow >= 0 ? '+' : ''}
            {formatCurrency(monthlyCashflow)}
          </Typography>
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
          {formatCurrency(totalIncome)} income − {formatCurrency(totalExpenses)} expenses
        </Typography>
      </Paper>

      {/* === INCOME & EXPENSES GRID === */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
        {/* INCOME SECTION */}
        <Paper elevation={1} sx={{ overflow: 'hidden', borderRadius: 2 }}>
          <SectionHeader
            title="Income"
            icon={<TrendingUpIcon fontSize="small" />}
          />
          <Box sx={{ py: 0.5 }}>
            <LedgerRow label="Salary" value={player.salary} index={0} />
            <LedgerRow label="Passive Income (Assets)" value={passiveIncome} index={1} />
            <LedgerRow label="Total Income" value={totalIncome} isTotal />
          </Box>
        </Paper>

        {/* EXPENSES SECTION */}
        <Paper elevation={1} sx={{ overflow: 'hidden', borderRadius: 2 }}>
          <SectionHeader
            title="Expenses"
            icon={<TrendingDownIcon fontSize="small" />}
          />
          <Box sx={{ py: 0.5 }}>
            <LedgerRow label="Taxes" value={player.expenses.taxes} index={0} />
            <LedgerRow label="Home Mortgage Payment" value={player.expenses.mortgage} index={1} />
            <LedgerRow label="School Loan Payment" value={player.expenses.schoolLoan} index={2} />
            <LedgerRow label="Car Loan Payment" value={player.expenses.carLoan} index={3} />
            <LedgerRow label="Credit Card Payment" value={player.expenses.creditCard} index={4} />
            <LedgerRow label="Other Expenses" value={player.expenses.otherExpenses} index={5} />
            <LedgerRow label="Bank Loan Payment" value={player.expenses.bankLoan} index={6} />
            {player.children > 0 && (
              <LedgerRow
                label={`Child Expenses (${player.children} × ${formatCurrency(player.expenses.perChildExpense)})`}
                value={childExpenses}
                index={7}
              />
            )}
            <LedgerRow label="Total Expenses" value={totalExpenses} isTotal />
          </Box>
        </Paper>
      </Box>

      <Divider sx={{ my: 1 }}>
        <Chip
          label="BALANCE SHEET"
          size="small"
          sx={{
            fontWeight: 700,
            letterSpacing: '0.1em',
            bgcolor: 'primary.main',
            color: 'white',
          }}
        />
      </Divider>

      {/* === ASSETS & LIABILITIES GRID === */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
        {/* ASSETS SECTION */}
        <Paper elevation={1} sx={{ overflow: 'hidden', borderRadius: 2 }}>
          <SectionHeader
            title="Assets"
            icon={<AccountBalanceIcon fontSize="small" />}
          />
          {player.assets.length === 0 ? (
            <Box sx={{ py: 4, px: 2, textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                No assets yet. Time to invest!
              </Typography>
            </Box>
          ) : (
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow sx={{ bgcolor: 'grey.50' }}>
                    <TableCell sx={{ fontWeight: 600, fontSize: '0.75rem' }}>Name</TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: '0.75rem' }}>Type</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 600, fontSize: '0.75rem' }}>Cost</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 600, fontSize: '0.75rem' }}>Cashflow</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {player.assets.map((asset, idx) => (
                    <TableRow
                      key={asset.id}
                      sx={{
                        bgcolor: idx % 2 === 0 ? 'transparent' : 'rgba(46, 125, 50, 0.03)',
                        '&:last-child td': { borderBottom: 0 },
                      }}
                    >
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          {getAssetIcon(asset.type)}
                          <Typography variant="body2" sx={{ fontWeight: 500 }}>
                            {asset.name}
                            {asset.numberOfShares && (
                              <Typography component="span" variant="caption" color="text.secondary" sx={{ ml: 0.5 }}>
                                ({asset.numberOfShares} shares)
                              </Typography>
                            )}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography variant="caption" color="text.secondary">
                          {formatAssetType(asset.type)}
                        </Typography>
                      </TableCell>
                      <TableCell align="right">
                        <Typography variant="body2" sx={{ fontFamily: '"Roboto Mono", monospace' }}>
                          {formatCurrency(asset.cost)}
                        </Typography>
                      </TableCell>
                      <TableCell align="right">
                        <Typography
                          variant="body2"
                          sx={{
                            fontFamily: '"Roboto Mono", monospace',
                            fontWeight: 600,
                            color: asset.cashflow >= 0 ? 'success.main' : 'error.main',
                          }}
                        >
                          {asset.cashflow >= 0 ? '+' : ''}
                          {formatCurrency(asset.cashflow)}/mo
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))}
                  {/* Totals row */}
                  <TableRow sx={{ bgcolor: 'grey.100' }}>
                    <TableCell colSpan={2}>
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                        Total ({player.assets.length} asset{player.assets.length !== 1 ? 's' : ''})
                      </Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Typography variant="body2" sx={{ fontWeight: 700, fontFamily: '"Roboto Mono", monospace' }}>
                        {formatCurrency(player.assets.reduce((sum, a) => sum + a.cost, 0))}
                      </Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 700,
                          fontFamily: '"Roboto Mono", monospace',
                          color: passiveIncome >= 0 ? 'success.main' : 'error.main',
                        }}
                      >
                        +{formatCurrency(passiveIncome)}/mo
                      </Typography>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Paper>

        {/* LIABILITIES SECTION */}
        <Paper elevation={1} sx={{ overflow: 'hidden', borderRadius: 2 }}>
          <SectionHeader
            title="Liabilities"
            icon={<TrendingDownIcon fontSize="small" />}
          />
          {isDebtFree ? (
            <Box sx={{ py: 4, px: 2, textAlign: 'center' }}>
              <CheckCircleIcon sx={{ fontSize: 40, color: 'success.main', mb: 1 }} />
              <Typography
                variant="body1"
                sx={{ fontWeight: 600, color: 'success.main' }}
              >
                Debt Free!
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                All liabilities have been paid off
              </Typography>
            </Box>
          ) : (
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow sx={{ bgcolor: 'grey.50' }}>
                    <TableCell sx={{ fontWeight: 600, fontSize: '0.75rem' }}>Type</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 600, fontSize: '0.75rem' }}>Balance</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 600, fontSize: '0.75rem' }}>Payment</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {activeLiabilities.map((liability, idx) => (
                    <TableRow
                      key={liability.type}
                      sx={{
                        bgcolor: idx % 2 === 0 ? 'transparent' : 'rgba(211, 47, 47, 0.03)',
                        '&:last-child td': { borderBottom: 0 },
                      }}
                    >
                      <TableCell>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {liability.type}
                        </Typography>
                      </TableCell>
                      <TableCell align="right">
                        <Typography
                          variant="body2"
                          sx={{
                            fontFamily: '"Roboto Mono", monospace',
                            color: 'error.main',
                          }}
                        >
                          {formatCurrency(liability.balance)}
                        </Typography>
                      </TableCell>
                      <TableCell align="right">
                        <Typography variant="body2" sx={{ fontFamily: '"Roboto Mono", monospace' }}>
                          {formatCurrency(liability.payment)}/mo
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))}
                  {/* Totals row */}
                  <TableRow sx={{ bgcolor: 'grey.100' }}>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                        Total Debt
                      </Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 700,
                          fontFamily: '"Roboto Mono", monospace',
                          color: 'error.main',
                        }}
                      >
                        {formatCurrency(activeLiabilities.reduce((sum, l) => sum + l.balance, 0))}
                      </Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Typography
                        variant="body2"
                        sx={{ fontWeight: 700, fontFamily: '"Roboto Mono", monospace' }}
                      >
                        {formatCurrency(activeLiabilities.reduce((sum, l) => sum + l.payment, 0))}/mo
                      </Typography>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Paper>
      </Box>

      {/* CASH ON HAND */}
      <Paper
        elevation={1}
        sx={{
          p: 2,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          bgcolor: 'grey.50',
          borderRadius: 2,
          border: '1px solid',
          borderColor: 'grey.200',
        }}
      >
        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
          Cash on Hand
        </Typography>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            fontFamily: '"Roboto Mono", monospace',
            color: 'primary.main',
          }}
        >
          {formatCurrency(player.cash)}
        </Typography>
      </Paper>
    </Box>
  )
}
