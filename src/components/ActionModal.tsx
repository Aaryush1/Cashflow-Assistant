'use client'

import { useState } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
  Box,
  Alert,
  InputAdornment,
} from '@mui/material'
import type { Player, Asset } from '@/types'
import type { ActionType } from './ActionButtons'
import { formatCurrency } from '@/utils/formatting'
import { calculateCashflow } from '@/stores/gameStore'

interface ActionModalProps {
  open: boolean
  action: ActionType | null
  player: Player
  onClose: () => void
  onConfirm: (data: ActionData) => void
}

// Data types for each action
export type ActionData =
  | { type: 'payday' }
  | { type: 'takeLoan'; amount: number }
  | { type: 'repayLoan'; amount: number }
  | { type: 'payOffLiability'; liabilityType: keyof Player['liabilities']; amount: number }
  | { type: 'payCash'; amount: number; description: string }
  | { type: 'receiveCash'; amount: number; description: string }
  | { type: 'addChild' }
  | { type: 'buyAsset'; asset: Omit<Asset, 'id'> }
  | { type: 'sellAsset'; assetId: string; salePrice: number; sharesToSell?: number; pricePerShare?: number }

// Action titles
const ACTION_TITLES: Record<ActionType, string> = {
  payday: 'Process Payday',
  takeLoan: 'Take Bank Loan',
  repayLoan: 'Repay Bank Loan',
  payOffLiability: 'Pay Off Liability',
  payCash: 'Pay Cash',
  receiveCash: 'Receive Cash',
  addChild: 'Add Child',
  buyAsset: 'Buy Asset',
  sellAsset: 'Sell Asset',
}

export default function ActionModal({
  open,
  action,
  player,
  onClose,
  onConfirm,
}: ActionModalProps) {
  // Form state
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [liabilityType, setLiabilityType] = useState<keyof Player['liabilities']>('mortgage')
  const [assetType, setAssetType] = useState<Asset['type']>('realEstate')
  const [assetName, setAssetName] = useState('')
  const [assetCost, setAssetCost] = useState('')
  const [downPayment, setDownPayment] = useState('')
  const [assetCashflow, setAssetCashflow] = useState('')
  // Stock-specific fields (buying)
  const [numberOfShares, setNumberOfShares] = useState('')
  const [costPerShare, setCostPerShare] = useState('')
  // Stock-specific fields (selling)
  const [sharesToSell, setSharesToSell] = useState('')
  const [sellPricePerShare, setSellPricePerShare] = useState('')
  const [selectedAssetId, setSelectedAssetId] = useState('')
  const [salePrice, setSalePrice] = useState('')
  const [error, setError] = useState('')

  // Reset form when modal opens
  const handleClose = () => {
    setAmount('')
    setDescription('')
    setLiabilityType('mortgage')
    setAssetType('realEstate')
    setAssetName('')
    setAssetCost('')
    setDownPayment('')
    setAssetCashflow('')
    setNumberOfShares('')
    setCostPerShare('')
    setSharesToSell('')
    setSellPricePerShare('')
    setSelectedAssetId('')
    setSalePrice('')
    setError('')
    onClose()
  }

  // Validate and submit
  const handleSubmit = () => {
    setError('')

    if (!action) return

    try {
      switch (action) {
        case 'payday':
          onConfirm({ type: 'payday' })
          break

        case 'takeLoan': {
          const loanAmount = parseFloat(amount)
          if (isNaN(loanAmount) || loanAmount <= 0) {
            setError('Please enter a valid loan amount')
            return
          }
          onConfirm({ type: 'takeLoan', amount: loanAmount })
          break
        }

        case 'repayLoan': {
          const repayAmount = parseFloat(amount)
          if (isNaN(repayAmount) || repayAmount <= 0) {
            setError('Please enter a valid amount')
            return
          }
          if (repayAmount > player.cash) {
            setError('Insufficient cash')
            return
          }
          if (repayAmount > player.liabilities.bankLoan) {
            setError('Amount exceeds loan balance')
            return
          }
          onConfirm({ type: 'repayLoan', amount: repayAmount })
          break
        }

        case 'payOffLiability': {
          const payoffAmount = parseFloat(amount)
          if (isNaN(payoffAmount) || payoffAmount <= 0) {
            setError('Please enter a valid amount')
            return
          }
          if (payoffAmount > player.cash) {
            setError('Insufficient cash')
            return
          }
          const balance = player.liabilities[liabilityType]
          if (payoffAmount > balance) {
            setError('Amount exceeds liability balance')
            return
          }
          onConfirm({ type: 'payOffLiability', liabilityType, amount: payoffAmount })
          break
        }

        case 'payCash': {
          const payAmount = parseFloat(amount)
          if (isNaN(payAmount) || payAmount <= 0) {
            setError('Please enter a valid amount')
            return
          }
          if (payAmount > player.cash) {
            setError('Insufficient cash')
            return
          }
          onConfirm({ type: 'payCash', amount: payAmount, description: description || 'Payment' })
          break
        }

        case 'receiveCash': {
          const receiveAmount = parseFloat(amount)
          if (isNaN(receiveAmount) || receiveAmount <= 0) {
            setError('Please enter a valid amount')
            return
          }
          onConfirm({ type: 'receiveCash', amount: receiveAmount, description: description || 'Received cash' })
          break
        }

        case 'addChild':
          onConfirm({ type: 'addChild' })
          break

        case 'buyAsset': {
          if (!assetName.trim()) {
            setError('Please enter an asset name')
            return
          }

          // Stocks work differently - shares × price per share, no down payment concept
          if (assetType === 'stock') {
            const shares = parseInt(numberOfShares)
            const pricePerShare = parseFloat(costPerShare)

            if (isNaN(shares) || shares <= 0) {
              setError('Please enter a valid number of shares')
              return
            }
            if (isNaN(pricePerShare) || pricePerShare <= 0) {
              setError('Please enter a valid cost per share')
              return
            }

            const totalCost = shares * pricePerShare
            if (totalCost > player.cash) {
              setError('Insufficient cash to purchase shares')
              return
            }

            onConfirm({
              type: 'buyAsset',
              asset: {
                type: 'stock',
                name: assetName.trim(),
                cost: totalCost,
                downPayment: totalCost, // Full payment for stocks
                cashflow: 0, // Stocks don't generate monthly cashflow
                numberOfShares: shares,
                costPerShare: pricePerShare,
              },
            })
          } else {
            // Real Estate and Business - traditional cost/down payment/cashflow
            const cost = parseFloat(assetCost)
            const down = parseFloat(downPayment)
            const cf = parseFloat(assetCashflow)

            if (isNaN(cost) || cost <= 0) {
              setError('Please enter a valid cost')
              return
            }
            if (isNaN(down) || down < 0) {
              setError('Please enter a valid down payment')
              return
            }
            if (down > player.cash) {
              setError('Insufficient cash for down payment')
              return
            }
            if (isNaN(cf)) {
              setError('Please enter a valid cashflow')
              return
            }

            onConfirm({
              type: 'buyAsset',
              asset: {
                type: assetType,
                name: assetName.trim(),
                cost,
                downPayment: down,
                cashflow: cf,
              },
            })
          }
          break
        }

        case 'sellAsset': {
          if (!selectedAssetId) {
            setError('Please select an asset to sell')
            return
          }

          const selectedAsset = player.assets.find((a) => a.id === selectedAssetId)
          if (!selectedAsset) {
            setError('Asset not found')
            return
          }

          // Stocks: use shares and price per share
          if (selectedAsset.type === 'stock' && selectedAsset.numberOfShares) {
            const shares = parseInt(sharesToSell)
            const pricePerShareNum = parseFloat(sellPricePerShare)

            if (isNaN(shares) || shares <= 0) {
              setError('Please enter a valid number of shares')
              return
            }
            if (shares > selectedAsset.numberOfShares) {
              setError(`You only have ${selectedAsset.numberOfShares} shares`)
              return
            }
            if (isNaN(pricePerShareNum) || pricePerShareNum < 0) {
              setError('Please enter a valid price per share')
              return
            }

            const totalSalePrice = shares * pricePerShareNum
            onConfirm({
              type: 'sellAsset',
              assetId: selectedAssetId,
              salePrice: totalSalePrice,
              sharesToSell: shares,
              pricePerShare: pricePerShareNum,
            })
          } else {
            // Real estate/business: use total sale price
            const price = parseFloat(salePrice)
            if (isNaN(price) || price < 0) {
              setError('Please enter a valid sale price')
              return
            }
            onConfirm({ type: 'sellAsset', assetId: selectedAssetId, salePrice: price })
          }
          break
        }
      }

      handleClose()
    } catch (err) {
      setError('An error occurred')
    }
  }

  if (!action) return null

  const cashflow = calculateCashflow(player)

  // Liability options with balances
  const allLiabilityOptions: { key: keyof Player['liabilities']; label: string }[] = [
    { key: 'mortgage', label: 'Home Mortgage' },
    { key: 'schoolLoan', label: 'School Loan' },
    { key: 'carLoan', label: 'Car Loan' },
    { key: 'creditCard', label: 'Credit Card' },
    { key: 'bankLoan', label: 'Bank Loan' },
  ]
  const liabilityOptions = allLiabilityOptions.filter((opt) => player.liabilities[opt.key] > 0)

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>{ACTION_TITLES[action]}</DialogTitle>
      <DialogContent>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box sx={{ pt: 1 }}>
          {/* PAYDAY */}
          {action === 'payday' && (
            <Box>
              <Typography variant="body1" gutterBottom>
                Add monthly cashflow to {player.name}'s cash:
              </Typography>
              <Typography variant="h4" color={cashflow >= 0 ? 'success.main' : 'error.main'}>
                {cashflow >= 0 ? '+' : ''}{formatCurrency(cashflow)}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Current cash: {formatCurrency(player.cash)} → {formatCurrency(player.cash + cashflow)}
              </Typography>
            </Box>
          )}

          {/* TAKE LOAN */}
          {action === 'takeLoan' && (
            <Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Bank loans have a 10% monthly payment. A $10,000 loan = $1,000/mo expense.
              </Typography>
              <TextField
                fullWidth
                label="Loan Amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                InputProps={{
                  startAdornment: <InputAdornment position="start">$</InputAdornment>,
                }}
              />
              {amount && !isNaN(parseFloat(amount)) && (
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  Monthly payment: {formatCurrency(parseFloat(amount) * 0.1)}
                </Typography>
              )}
            </Box>
          )}

          {/* REPAY LOAN */}
          {action === 'repayLoan' && (
            <Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Current bank loan: {formatCurrency(player.liabilities.bankLoan)}
              </Typography>
              <TextField
                fullWidth
                label="Repayment Amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                InputProps={{
                  startAdornment: <InputAdornment position="start">$</InputAdornment>,
                }}
                helperText={`Available cash: ${formatCurrency(player.cash)}`}
              />
            </Box>
          )}

          {/* PAY OFF LIABILITY */}
          {action === 'payOffLiability' && (
            <Box>
              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Liability Type</InputLabel>
                <Select
                  value={liabilityType}
                  label="Liability Type"
                  onChange={(e) => setLiabilityType(e.target.value as keyof Player['liabilities'])}
                >
                  {liabilityOptions.map((opt) => (
                    <MenuItem key={opt.key} value={opt.key}>
                      {opt.label} ({formatCurrency(player.liabilities[opt.key])})
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <TextField
                fullWidth
                label="Payment Amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                InputProps={{
                  startAdornment: <InputAdornment position="start">$</InputAdornment>,
                }}
                helperText={`Balance: ${formatCurrency(player.liabilities[liabilityType])} | Cash: ${formatCurrency(player.cash)}`}
              />
            </Box>
          )}

          {/* PAY CASH */}
          {action === 'payCash' && (
            <Box>
              <TextField
                fullWidth
                label="Amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                sx={{ mb: 2 }}
                InputProps={{
                  startAdornment: <InputAdornment position="start">$</InputAdornment>,
                }}
                helperText={`Available cash: ${formatCurrency(player.cash)}`}
              />
              <TextField
                fullWidth
                label="Description (e.g., Doodad, Charity)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </Box>
          )}

          {/* RECEIVE CASH */}
          {action === 'receiveCash' && (
            <Box>
              <TextField
                fullWidth
                label="Amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                sx={{ mb: 2 }}
                InputProps={{
                  startAdornment: <InputAdornment position="start">$</InputAdornment>,
                }}
              />
              <TextField
                fullWidth
                label="Description (e.g., Sold item, Gift)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </Box>
          )}

          {/* ADD CHILD */}
          {action === 'addChild' && (
            <Box>
              <Typography variant="body1" gutterBottom>
                Add a child to {player.name}'s family:
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Current children: {player.children}
              </Typography>
              <Typography variant="h6" color="error.main">
                Monthly expense increase: +{formatCurrency(player.expenses.perChildExpense)}
              </Typography>
            </Box>
          )}

          {/* BUY ASSET */}
          {action === 'buyAsset' && (
            <Box>
              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Asset Type</InputLabel>
                <Select
                  value={assetType}
                  label="Asset Type"
                  onChange={(e) => setAssetType(e.target.value as Asset['type'])}
                >
                  <MenuItem value="realEstate">Real Estate</MenuItem>
                  <MenuItem value="stock">Stock / Fund / CD</MenuItem>
                  <MenuItem value="business">Business</MenuItem>
                </Select>
              </FormControl>

              {/* Stock-specific fields */}
              {assetType === 'stock' ? (
                <>
                  <TextField
                    fullWidth
                    label="Stock/Fund Name"
                    value={assetName}
                    onChange={(e) => setAssetName(e.target.value)}
                    sx={{ mb: 2 }}
                    placeholder="e.g., MYT4U, OK4U"
                  />
                  <TextField
                    fullWidth
                    label="Number of Shares"
                    type="number"
                    value={numberOfShares}
                    onChange={(e) => setNumberOfShares(e.target.value)}
                    sx={{ mb: 2 }}
                  />
                  <TextField
                    fullWidth
                    label="Cost Per Share"
                    type="number"
                    value={costPerShare}
                    onChange={(e) => setCostPerShare(e.target.value)}
                    sx={{ mb: 2 }}
                    InputProps={{
                      startAdornment: <InputAdornment position="start">$</InputAdornment>,
                    }}
                  />
                  {numberOfShares && costPerShare && (
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                      Total cost: {formatCurrency(parseInt(numberOfShares) * parseFloat(costPerShare) || 0)}
                    </Typography>
                  )}
                  <Typography variant="caption" color="text.secondary">
                    Available cash: {formatCurrency(player.cash)}
                  </Typography>
                </>
              ) : (
                /* Real Estate / Business fields */
                <>
                  <TextField
                    fullWidth
                    label="Asset Name"
                    value={assetName}
                    onChange={(e) => setAssetName(e.target.value)}
                    sx={{ mb: 2 }}
                    placeholder={assetType === 'realEstate' ? 'e.g., 3BR/2BA House, Duplex' : 'e.g., Pizza Franchise, Laundromat'}
                  />
                  <TextField
                    fullWidth
                    label="Total Cost"
                    type="number"
                    value={assetCost}
                    onChange={(e) => setAssetCost(e.target.value)}
                    sx={{ mb: 2 }}
                    InputProps={{
                      startAdornment: <InputAdornment position="start">$</InputAdornment>,
                    }}
                  />
                  <TextField
                    fullWidth
                    label="Down Payment"
                    type="number"
                    value={downPayment}
                    onChange={(e) => setDownPayment(e.target.value)}
                    sx={{ mb: 2 }}
                    InputProps={{
                      startAdornment: <InputAdornment position="start">$</InputAdornment>,
                    }}
                    helperText={`Available cash: ${formatCurrency(player.cash)}`}
                  />
                  <TextField
                    fullWidth
                    label="Monthly Cashflow"
                    type="number"
                    value={assetCashflow}
                    onChange={(e) => setAssetCashflow(e.target.value)}
                    InputProps={{
                      startAdornment: <InputAdornment position="start">$</InputAdornment>,
                    }}
                    helperText="Net monthly income from this asset"
                  />
                </>
              )}
            </Box>
          )}

          {/* SELL ASSET */}
          {action === 'sellAsset' && (
            <Box>
              {player.assets.length === 0 ? (
                <Typography color="text.secondary">No assets to sell</Typography>
              ) : (
                <>
                  <FormControl fullWidth sx={{ mb: 2 }}>
                    <InputLabel>Select Asset</InputLabel>
                    <Select
                      value={selectedAssetId}
                      label="Select Asset"
                      onChange={(e) => {
                        setSelectedAssetId(e.target.value)
                        // Reset sale fields when asset changes
                        setSalePrice('')
                        setSharesToSell('')
                        setSellPricePerShare('')
                      }}
                    >
                      {player.assets.map((asset) => (
                        <MenuItem key={asset.id} value={asset.id}>
                          {asset.type === 'stock' && asset.numberOfShares
                            ? `${asset.name} (${asset.numberOfShares} shares @ ${formatCurrency(asset.costPerShare || 0)})`
                            : `${asset.name} (Cost: ${formatCurrency(asset.cost)}, CF: ${formatCurrency(asset.cashflow)}/mo)`
                          }
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>

                  {/* Dynamic form based on asset type */}
                  {selectedAssetId && (() => {
                    const selectedAsset = player.assets.find((a) => a.id === selectedAssetId)
                    if (!selectedAsset) return null

                    // Stock sale: shares and price per share
                    if (selectedAsset.type === 'stock' && selectedAsset.numberOfShares) {
                      const sharesToSellNum = parseInt(sharesToSell) || 0
                      const sellPriceNum = parseFloat(sellPricePerShare) || 0
                      const totalSalePrice = sharesToSellNum * sellPriceNum
                      const costBasis = sharesToSellNum * (selectedAsset.costPerShare || 0)
                      const profit = totalSalePrice - costBasis

                      return (
                        <>
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                            You own {selectedAsset.numberOfShares} shares (bought @ {formatCurrency(selectedAsset.costPerShare || 0)}/share)
                          </Typography>
                          <TextField
                            fullWidth
                            label="Shares to Sell"
                            type="number"
                            value={sharesToSell}
                            onChange={(e) => setSharesToSell(e.target.value)}
                            sx={{ mb: 2 }}
                            helperText={`Max: ${selectedAsset.numberOfShares} shares`}
                          />
                          <TextField
                            fullWidth
                            label="Price Per Share"
                            type="number"
                            value={sellPricePerShare}
                            onChange={(e) => setSellPricePerShare(e.target.value)}
                            sx={{ mb: 2 }}
                            InputProps={{
                              startAdornment: <InputAdornment position="start">$</InputAdornment>,
                            }}
                          />
                          {sharesToSell && sellPricePerShare && (
                            <Box sx={{ p: 2, bgcolor: 'grey.100', borderRadius: 1 }}>
                              <Typography variant="body2" gutterBottom>
                                Selling {sharesToSellNum} shares @ {formatCurrency(sellPriceNum)}
                              </Typography>
                              <Typography variant="body2" gutterBottom>
                                Total Sale: {formatCurrency(totalSalePrice)}
                              </Typography>
                              <Typography variant="body2" gutterBottom>
                                Cost Basis: {formatCurrency(costBasis)}
                              </Typography>
                              <Typography variant="body1" fontWeight={600} color={profit >= 0 ? 'success.main' : 'error.main'}>
                                {profit >= 0 ? 'Profit' : 'Loss'}: {profit >= 0 ? '+' : ''}{formatCurrency(profit)}
                              </Typography>
                            </Box>
                          )}
                        </>
                      )
                    }

                    // Real estate / business sale: total sale price with mortgage payoff
                    const mortgagePayoff = selectedAsset.cost - selectedAsset.downPayment
                    const salePriceNum = parseFloat(salePrice) || 0
                    const netProceeds = salePriceNum - mortgagePayoff

                    return (
                      <>
                        <TextField
                          fullWidth
                          label="Sale Price"
                          type="number"
                          value={salePrice}
                          onChange={(e) => setSalePrice(e.target.value)}
                          sx={{ mb: 2 }}
                          InputProps={{
                            startAdornment: <InputAdornment position="start">$</InputAdornment>,
                          }}
                        />
                        {salePrice && (
                          <Box sx={{ p: 2, bgcolor: 'grey.100', borderRadius: 1 }}>
                            <Typography variant="body2" gutterBottom>
                              Sale Price: {formatCurrency(salePriceNum)}
                            </Typography>
                            {mortgagePayoff > 0 && (
                              <Typography variant="body2" color="error.main" gutterBottom>
                                Mortgage Payoff: -{formatCurrency(mortgagePayoff)}
                              </Typography>
                            )}
                            <Typography variant="body1" fontWeight={600} color={netProceeds >= 0 ? 'success.main' : 'error.main'}>
                              Net Proceeds: {netProceeds >= 0 ? '+' : ''}{formatCurrency(netProceeds)}
                            </Typography>
                          </Box>
                        )}
                      </>
                    )
                  })()}
                </>
              )}
            </Box>
          )}
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          color="primary"
        >
          Confirm
        </Button>
      </DialogActions>
    </Dialog>
  )
}
