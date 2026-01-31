// ============================================
// PROFESSION - Starting configuration template
// ============================================
export interface Profession {
  id: string
  name: string
  isCustom: boolean

  // Income
  salary: number

  // Expense payments (monthly)
  taxes: number
  mortgagePayment: number
  schoolLoanPayment: number
  carLoanPayment: number
  creditCardPayment: number
  otherExpenses: number
  perChildExpense: number

  // Liability balances (starting)
  mortgageBalance: number
  schoolLoanBalance: number
  carLoanBalance: number
  creditCardBalance: number

  // Starting savings
  savings: number
}

// ============================================
// PLAYER - Runtime state during game
// ============================================
export interface Player {
  id: string
  name: string
  professionId: string
  professionName: string

  // Cash on hand
  cash: number

  // Children (affects expenses)
  children: number

  // Income
  salary: number // Fixed from profession

  // Expenses (monthly payments - can change during game)
  expenses: {
    taxes: number
    mortgage: number
    schoolLoan: number
    carLoan: number
    creditCard: number
    otherExpenses: number
    perChildExpense: number
    bankLoan: number // Added when taking loans
  }

  // Liabilities (balances - decrease when paid off)
  liabilities: {
    mortgage: number
    schoolLoan: number
    carLoan: number
    creditCard: number
    bankLoan: number // Added when taking loans
  }

  // Assets (generate passive income)
  assets: Asset[]

  // Win condition tracking
  hasExitedRatRace: boolean
  exitedRatRaceAt?: number // Timestamp when they won
}

// ============================================
// ASSET - Investments that generate cashflow
// ============================================
export interface Asset {
  id: string
  type: 'realEstate' | 'stock' | 'business'
  name: string
  cost: number
  downPayment: number
  cashflow: number // Monthly passive income
  // Stock-specific fields
  numberOfShares?: number
  costPerShare?: number
}

// ============================================
// TRANSACTION - Immutable log entry
// ============================================
export type TransactionType =
  | 'payday'
  | 'takeLoan'
  | 'repayLoan'
  | 'payOffLiability'
  | 'buyAsset'
  | 'sellAsset'
  | 'payCash'
  | 'receiveCash'
  | 'addChild'
  | 'exitRatRace'

export interface Transaction {
  id: string
  timestamp: number // Unix timestamp
  playerId: string
  playerName: string
  type: TransactionType
  amount: number
  description: string
}

// ============================================
// GAME STATE - Top-level container
// ============================================
export interface GameState {
  id: string
  createdAt: number
  players: Player[]
  transactions: Transaction[]
  currentPlayerId: string | null
  isActive: boolean
}
