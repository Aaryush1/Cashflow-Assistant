'use client'

import { Grid, Button } from '@mui/material'
import PaymentsIcon from '@mui/icons-material/Payments'
import AccountBalanceIcon from '@mui/icons-material/AccountBalance'
import CreditScoreIcon from '@mui/icons-material/CreditScore'
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline'
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline'
import ChildCareIcon from '@mui/icons-material/ChildCare'
import HomeWorkIcon from '@mui/icons-material/HomeWork'
import SellIcon from '@mui/icons-material/Sell'
import MoneyOffIcon from '@mui/icons-material/MoneyOff'

export type ActionType =
  | 'payday'
  | 'takeLoan'
  | 'repayLoan'
  | 'payOffLiability'
  | 'payCash'
  | 'receiveCash'
  | 'addChild'
  | 'buyAsset'
  | 'sellAsset'

interface ActionButtonsProps {
  onActionClick: (action: ActionType) => void
  disabled?: boolean
  hasAssets?: boolean
  hasBankLoan?: boolean
}

interface ActionConfig {
  type: ActionType
  label: string
  icon: React.ReactNode
  color: 'primary' | 'success' | 'error' | 'warning' | 'info'
}

const ACTIONS: ActionConfig[] = [
  { type: 'payday', label: 'Payday', icon: <PaymentsIcon />, color: 'success' },
  { type: 'takeLoan', label: 'Take Loan', icon: <AccountBalanceIcon />, color: 'warning' },
  { type: 'repayLoan', label: 'Repay Loan', icon: <CreditScoreIcon />, color: 'info' },
  { type: 'payOffLiability', label: 'Pay Off Debt', icon: <MoneyOffIcon />, color: 'info' },
  { type: 'payCash', label: 'Pay Cash', icon: <RemoveCircleOutlineIcon />, color: 'error' },
  { type: 'receiveCash', label: 'Receive Cash', icon: <AddCircleOutlineIcon />, color: 'success' },
  { type: 'addChild', label: 'Add Child', icon: <ChildCareIcon />, color: 'primary' },
  { type: 'buyAsset', label: 'Buy Asset', icon: <HomeWorkIcon />, color: 'success' },
  { type: 'sellAsset', label: 'Sell Asset', icon: <SellIcon />, color: 'warning' },
]

export default function ActionButtons({
  onActionClick,
  disabled = false,
  hasAssets = false,
  hasBankLoan = false,
}: ActionButtonsProps) {
  return (
    <Grid container spacing={1.5}>
      {ACTIONS.map((action) => {
        // Disable sell asset if no assets
        const isDisabled =
          disabled ||
          (action.type === 'sellAsset' && !hasAssets) ||
          (action.type === 'repayLoan' && !hasBankLoan)

        return (
          <Grid size={{ xs: 6 }} key={action.type}>
            <Button
              variant="outlined"
              color={action.color}
              startIcon={action.icon}
              onClick={() => onActionClick(action.type)}
              disabled={isDisabled}
              fullWidth
              sx={{
                justifyContent: 'flex-start',
                py: 1.5,
                textTransform: 'none',
              }}
            >
              {action.label}
            </Button>
          </Grid>
        )
      })}
    </Grid>
  )
}
