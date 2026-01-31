# Cashflow Assistant — MVP Technical Plan

> **Technical Implementation Plan**
> Translates the [PRD](./prd.md) into architecture, data models, and implementation steps.

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| Framework | Next.js 16 (App Router) | React framework with routing, builds, deployment |
| Language | TypeScript | Type safety, better tooling |
| UI Components | MUI (Material UI) v7 | Pre-built accessible components |
| State Management | Zustand | Simple, scalable state with persist middleware |
| Persistence | localStorage | Browser storage via Zustand persist |

---

## Project Structure (Layer-Based)

```
cashflow-assistant/
├── src/
│   ├── app/                      # Next.js App Router (routes)
│   │   ├── layout.tsx            # Root layout (MUI theme provider)
│   │   ├── page.tsx              # Home → redirects to /setup or /game
│   │   ├── setup/
│   │   │   └── page.tsx          # Game setup (add players, select professions)
│   │   ├── game/
│   │   │   └── page.tsx          # Main dashboard (banker terminal)
│   │   └── statement/
│   │       └── [playerId]/
│   │           └── page.tsx      # Individual player financial statement
│   │
│   ├── components/               # Reusable UI components
│   │   ├── PlayerCard.tsx        # Player summary card for dashboard
│   │   ├── ActionButtons.tsx     # Banker action button group
│   │   ├── ActionModal.tsx       # Modal for action forms (payday, loan, etc.)
│   │   ├── TransactionLog.tsx    # Transaction history list
│   │   ├── StatementView.tsx     # Full financial statement display
│   │   ├── ProfessionSelect.tsx  # Profession dropdown/selector
│   │   └── CashflowIndicator.tsx # Positive/negative cashflow display
│   │
│   ├── stores/                   # Zustand state management
│   │   └── gameStore.ts          # Central game state + actions
│   │
│   ├── hooks/                    # Custom React hooks
│   │   ├── usePlayer.ts          # Player-specific operations
│   │   └── useCalculations.ts    # Derived calculations (cashflow, totals)
│   │
│   ├── utils/                    # Pure utility functions
│   │   ├── calculations.ts       # Financial calculations
│   │   ├── formatting.ts         # Currency/number formatting
│   │   └── professions.ts        # Default profession data
│   │
│   ├── types/                    # TypeScript type definitions
│   │   └── index.ts              # All interfaces and types
│   │
│   └── theme/                    # MUI theme configuration
│       └── theme.ts              # Custom theme (colors, typography)
│
├── public/                       # Static assets
├── docs/                         # Documentation
│   └── mvp/
│       ├── prd.md
│       └── plan.md
├── package.json
├── tsconfig.json
├── next.config.js
└── README.md
```

---

## Setup & Configuration

### Initialize Project

```bash
npx create-next-app@latest cashflow-assistant --typescript --app --src-dir
cd cashflow-assistant
```

### Install Dependencies

```bash
# MUI and required dependencies
npm install @mui/material @mui/material-nextjs @emotion/react @emotion/cache @emotion/styled

# Zustand for state management
npm install zustand

# Utility for generating unique IDs
npm install uuid
npm install -D @types/uuid
```

### Root Layout (MUI + Next.js Integration)

Based on MUI docs, the root layout requires `AppRouterCacheProvider` and `ThemeProvider`:

```typescript
// src/app/layout.tsx
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import theme from '@/theme/theme'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <AppRouterCacheProvider>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  )
}
```

### Theme Configuration

```typescript
// src/theme/theme.ts
'use client'
import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    primary: {
      main: '#2e7d32', // Green - money theme
    },
    secondary: {
      main: '#1565c0', // Blue
    },
    error: {
      main: '#c62828', // Red for negative cashflow
    },
    success: {
      main: '#2e7d32', // Green for positive cashflow
    },
  },
  typography: {
    fontFamily: 'Roboto, Arial, sans-serif',
    h1: { fontSize: '2rem', fontWeight: 600 },
    h2: { fontSize: '1.5rem', fontWeight: 600 },
  },
})

export default theme
```

---

## Data Models

All type definitions live in `src/types/index.ts`:

```typescript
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
  salary: number  // Fixed from profession

  // Expenses (monthly payments - can change during game)
  expenses: {
    taxes: number
    mortgage: number
    schoolLoan: number
    carLoan: number
    creditCard: number
    otherExpenses: number
    perChildExpense: number
    bankLoan: number  // Added when taking loans
  }

  // Liabilities (balances - decrease when paid off)
  liabilities: {
    mortgage: number
    schoolLoan: number
    carLoan: number
    creditCard: number
    bankLoan: number  // Added when taking loans
  }

  // Assets (generate passive income)
  assets: Asset[]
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
  cashflow: number  // Monthly passive income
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

export interface Transaction {
  id: string
  timestamp: number  // Unix timestamp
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
```

---

## State Management (Zustand Store)

Central store with persist middleware for localStorage:

```typescript
// src/stores/gameStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { v4 as uuidv4 } from 'uuid'
import type { GameState, Player, Transaction, Asset, Profession } from '@/types'

interface GameStore extends GameState {
  // Game lifecycle
  startNewGame: () => void
  endGame: () => void

  // Player management
  addPlayer: (name: string, profession: Profession) => void
  removePlayer: (playerId: string) => void
  selectPlayer: (playerId: string) => void

  // Banker actions
  processPayday: (playerId: string) => void
  takeBankLoan: (playerId: string, amount: number) => void
  repayBankLoan: (playerId: string, amount: number) => void
  payOffLiability: (playerId: string, liabilityType: string, amount: number) => void
  payCash: (playerId: string, amount: number, description: string) => void
  receiveCash: (playerId: string, amount: number, description: string) => void
  addChild: (playerId: string) => void
  buyAsset: (playerId: string, asset: Omit<Asset, 'id'>) => void
  sellAsset: (playerId: string, assetId: string, salePrice: number) => void
}

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      // Initial state
      id: '',
      createdAt: 0,
      players: [],
      transactions: [],
      currentPlayerId: null,
      isActive: false,

      // === GAME LIFECYCLE ===

      startNewGame: () => set({
        id: uuidv4(),
        createdAt: Date.now(),
        players: [],
        transactions: [],
        currentPlayerId: null,
        isActive: true,
      }),

      endGame: () => set({
        isActive: false,
        currentPlayerId: null,
      }),

      // === PLAYER MANAGEMENT ===

      addPlayer: (name, profession) => {
        const startingCashflow = calculateStartingCashflow(profession)
        const newPlayer: Player = {
          id: uuidv4(),
          name,
          professionId: profession.id,
          professionName: profession.name,
          cash: profession.savings + startingCashflow,
          children: 0,
          salary: profession.salary,
          expenses: {
            taxes: profession.taxes,
            mortgage: profession.mortgagePayment,
            schoolLoan: profession.schoolLoanPayment,
            carLoan: profession.carLoanPayment,
            creditCard: profession.creditCardPayment,
            otherExpenses: profession.otherExpenses,
            perChildExpense: profession.perChildExpense,
            bankLoan: 0,
          },
          liabilities: {
            mortgage: profession.mortgageBalance,
            schoolLoan: profession.schoolLoanBalance,
            carLoan: profession.carLoanBalance,
            creditCard: profession.creditCardBalance,
            bankLoan: 0,
          },
          assets: [],
        }

        set((state) => ({
          players: [...state.players, newPlayer],
        }))
      },

      removePlayer: (playerId) => set((state) => ({
        players: state.players.filter((p) => p.id !== playerId),
        currentPlayerId: state.currentPlayerId === playerId ? null : state.currentPlayerId,
      })),

      selectPlayer: (playerId) => set({ currentPlayerId: playerId }),

      // === BANKER ACTIONS ===

      processPayday: (playerId) => {
        const player = get().players.find((p) => p.id === playerId)
        if (!player) return

        const cashflow = calculateCashflow(player)

        set((state) => ({
          players: state.players.map((p) =>
            p.id === playerId ? { ...p, cash: p.cash + cashflow } : p
          ),
          transactions: [
            ...state.transactions,
            createTransaction(player, 'payday', cashflow, `Payday: +$${cashflow.toLocaleString()}`),
          ],
        }))
      },

      takeBankLoan: (playerId, amount) => {
        const player = get().players.find((p) => p.id === playerId)
        if (!player) return

        const monthlyPayment = amount * 0.1  // 10% of loan amount

        set((state) => ({
          players: state.players.map((p) =>
            p.id === playerId
              ? {
                  ...p,
                  cash: p.cash + amount,
                  expenses: { ...p.expenses, bankLoan: p.expenses.bankLoan + monthlyPayment },
                  liabilities: { ...p.liabilities, bankLoan: p.liabilities.bankLoan + amount },
                }
              : p
          ),
          transactions: [
            ...state.transactions,
            createTransaction(player, 'takeLoan', amount, `Bank loan: +$${amount.toLocaleString()} (payment: $${monthlyPayment.toLocaleString()}/mo)`),
          ],
        }))
      },

      repayBankLoan: (playerId, amount) => {
        const player = get().players.find((p) => p.id === playerId)
        if (!player || player.cash < amount) return

        const paymentReduction = amount * 0.1

        set((state) => ({
          players: state.players.map((p) =>
            p.id === playerId
              ? {
                  ...p,
                  cash: p.cash - amount,
                  expenses: { ...p.expenses, bankLoan: Math.max(0, p.expenses.bankLoan - paymentReduction) },
                  liabilities: { ...p.liabilities, bankLoan: Math.max(0, p.liabilities.bankLoan - amount) },
                }
              : p
          ),
          transactions: [
            ...state.transactions,
            createTransaction(player, 'repayLoan', -amount, `Repaid bank loan: -$${amount.toLocaleString()}`),
          ],
        }))
      },

      payOffLiability: (playerId, liabilityType, amount) => {
        const player = get().players.find((p) => p.id === playerId)
        if (!player || player.cash < amount) return

        set((state) => ({
          players: state.players.map((p) => {
            if (p.id !== playerId) return p

            const newLiabilities = { ...p.liabilities }
            const newExpenses = { ...p.expenses }

            // Reduce liability balance
            const key = liabilityType as keyof typeof newLiabilities
            newLiabilities[key] = Math.max(0, newLiabilities[key] - amount)

            // If fully paid off, remove the expense payment
            if (newLiabilities[key] === 0) {
              const expenseKey = liabilityType as keyof typeof newExpenses
              if (expenseKey in newExpenses) {
                newExpenses[expenseKey] = 0
              }
            }

            return {
              ...p,
              cash: p.cash - amount,
              liabilities: newLiabilities,
              expenses: newExpenses,
            }
          }),
          transactions: [
            ...state.transactions,
            createTransaction(player, 'payOffLiability', -amount, `Paid off ${liabilityType}: -$${amount.toLocaleString()}`),
          ],
        }))
      },

      payCash: (playerId, amount, description) => {
        const player = get().players.find((p) => p.id === playerId)
        if (!player || player.cash < amount) return

        set((state) => ({
          players: state.players.map((p) =>
            p.id === playerId ? { ...p, cash: p.cash - amount } : p
          ),
          transactions: [
            ...state.transactions,
            createTransaction(player, 'payCash', -amount, description),
          ],
        }))
      },

      receiveCash: (playerId, amount, description) => {
        const player = get().players.find((p) => p.id === playerId)
        if (!player) return

        set((state) => ({
          players: state.players.map((p) =>
            p.id === playerId ? { ...p, cash: p.cash + amount } : p
          ),
          transactions: [
            ...state.transactions,
            createTransaction(player, 'receiveCash', amount, description),
          ],
        }))
      },

      addChild: (playerId) => {
        const player = get().players.find((p) => p.id === playerId)
        if (!player) return

        set((state) => ({
          players: state.players.map((p) =>
            p.id === playerId ? { ...p, children: p.children + 1 } : p
          ),
          transactions: [
            ...state.transactions,
            createTransaction(player, 'addChild', 0, `Added child (expenses +$${player.expenses.perChildExpense}/mo)`),
          ],
        }))
      },

      buyAsset: (playerId, assetData) => {
        const player = get().players.find((p) => p.id === playerId)
        if (!player || player.cash < assetData.downPayment) return

        const asset: Asset = { ...assetData, id: uuidv4() }

        set((state) => ({
          players: state.players.map((p) =>
            p.id === playerId
              ? {
                  ...p,
                  cash: p.cash - assetData.downPayment,
                  assets: [...p.assets, asset],
                }
              : p
          ),
          transactions: [
            ...state.transactions,
            createTransaction(
              player,
              'buyAsset',
              -assetData.downPayment,
              `Bought ${assetData.name} for $${assetData.cost.toLocaleString()} (down: $${assetData.downPayment.toLocaleString()}, CF: +$${assetData.cashflow}/mo)`
            ),
          ],
        }))
      },

      sellAsset: (playerId, assetId, salePrice) => {
        const player = get().players.find((p) => p.id === playerId)
        if (!player) return

        const asset = player.assets.find((a) => a.id === assetId)
        if (!asset) return

        set((state) => ({
          players: state.players.map((p) =>
            p.id === playerId
              ? {
                  ...p,
                  cash: p.cash + salePrice,
                  assets: p.assets.filter((a) => a.id !== assetId),
                }
              : p
          ),
          transactions: [
            ...state.transactions,
            createTransaction(player, 'sellAsset', salePrice, `Sold ${asset.name}: +$${salePrice.toLocaleString()}`),
          ],
        }))
      },
    }),
    {
      name: 'cashflow-game-storage',  // localStorage key
    }
  )
)

// === HELPER FUNCTIONS ===

function createTransaction(
  player: Player,
  type: Transaction['type'],
  amount: number,
  description: string
): Transaction {
  return {
    id: uuidv4(),
    timestamp: Date.now(),
    playerId: player.id,
    playerName: player.name,
    type,
    amount,
    description,
  }
}

function calculateStartingCashflow(profession: Profession): number {
  const totalExpenses =
    profession.taxes +
    profession.mortgagePayment +
    profession.schoolLoanPayment +
    profession.carLoanPayment +
    profession.creditCardPayment +
    profession.otherExpenses

  return profession.salary - totalExpenses
}

function calculateCashflow(player: Player): number {
  const passiveIncome = player.assets.reduce((sum, asset) => sum + asset.cashflow, 0)
  const totalIncome = player.salary + passiveIncome

  const totalExpenses =
    player.expenses.taxes +
    player.expenses.mortgage +
    player.expenses.schoolLoan +
    player.expenses.carLoan +
    player.expenses.creditCard +
    player.expenses.otherExpenses +
    player.expenses.bankLoan +
    (player.expenses.perChildExpense * player.children)

  return totalIncome - totalExpenses
}
```

---

## Utility Functions

### Calculations

```typescript
// src/utils/calculations.ts
import type { Player, Asset } from '@/types'

export function calculatePassiveIncome(assets: Asset[]): number {
  return assets.reduce((sum, asset) => sum + asset.cashflow, 0)
}

export function calculateTotalIncome(player: Player): number {
  return player.salary + calculatePassiveIncome(player.assets)
}

export function calculateTotalExpenses(player: Player): number {
  const { expenses, children } = player
  return (
    expenses.taxes +
    expenses.mortgage +
    expenses.schoolLoan +
    expenses.carLoan +
    expenses.creditCard +
    expenses.otherExpenses +
    expenses.bankLoan +
    (expenses.perChildExpense * children)
  )
}

export function calculateCashflow(player: Player): number {
  return calculateTotalIncome(player) - calculateTotalExpenses(player)
}

export function calculateTotalLiabilities(player: Player): number {
  const { liabilities } = player
  return (
    liabilities.mortgage +
    liabilities.schoolLoan +
    liabilities.carLoan +
    liabilities.creditCard +
    liabilities.bankLoan
  )
}

export function hasWon(player: Player): boolean {
  const passiveIncome = calculatePassiveIncome(player.assets)
  const totalExpenses = calculateTotalExpenses(player)
  return passiveIncome > totalExpenses
}
```

### Formatting

```typescript
// src/utils/formatting.ts

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatTime(timestamp: number): string {
  return new Date(timestamp).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function formatCashflow(amount: number): string {
  const prefix = amount >= 0 ? '+' : ''
  return `${prefix}${formatCurrency(amount)}`
}
```

### Action Messages

```typescript
// src/utils/actionMessages.ts

const PAYDAY_MESSAGES = [
  "Payday! The 9-to-5 delivers",
  "Another pay cycle complete",
  "Salary deposited. The grind continues",
  "Working for the man pays off... for now",
  "Direct deposit hits different",
]

const TAKE_LOAN_MESSAGES = [
  "The bank approves. They always do... with strings attached",
  "Borrowed money. The bank sends its regards",
  "Loan secured. Remember: debt is a tool, not a lifestyle",
  "The banker slides the cash across. Clock's ticking",
  "Credit approved! Interest starts... now",
]

// ... more message arrays for each action type

export function getActionMessage(type: TransactionType): string {
  const messages = MESSAGE_MAP[type]
  return messages[Math.floor(Math.random() * messages.length)]
}
```

### Sounds

```typescript
// src/utils/sounds.ts

const SOUNDS = {
  payday: '/sounds/cash-register.mp3',
  payCash: '/sounds/coins.mp3',
  buyAsset: '/sounds/stamp.mp3',
  victory: '/sounds/fanfare.mp3',
}

let soundEnabled = true

export function setSoundEnabled(enabled: boolean) {
  soundEnabled = enabled
  localStorage.setItem('soundEnabled', String(enabled))
}

export function playSound(sound: keyof typeof SOUNDS) {
  if (!soundEnabled) return
  const audio = new Audio(SOUNDS[sound])
  audio.play().catch(() => {}) // Ignore autoplay restrictions
}
```

### Freedom Calculation

```typescript
// src/utils/calculations.ts (additions)

export function calculateFreedomProgress(player: Player): number {
  const passiveIncome = calculatePassiveIncome(player.assets)
  const totalExpenses = calculateTotalExpenses(player)

  if (totalExpenses === 0) return 100 // Edge case: no expenses = free
  return Math.min(100, (passiveIncome / totalExpenses) * 100)
}

export function hasExitedRatRace(player: Player): boolean {
  const passiveIncome = calculatePassiveIncome(player.assets)
  const totalExpenses = calculateTotalExpenses(player)
  return passiveIncome >= totalExpenses
}
```

---

## Default Professions Data

```typescript
// src/utils/professions.ts
import type { Profession } from '@/types'

// Placeholder values - to be filled from physical game cards
export const DEFAULT_PROFESSIONS: Profession[] = [
  {
    id: 'doctor',
    name: 'Doctor (MD)',
    isCustom: false,
    salary: 13200,
    taxes: 3420,
    mortgagePayment: 1900,
    schoolLoanPayment: 750,
    carLoanPayment: 380,
    creditCardPayment: 270,
    otherExpenses: 2880,
    perChildExpense: 640,
    mortgageBalance: 202000,
    schoolLoanBalance: 150000,
    carLoanBalance: 19000,
    creditCardBalance: 9000,
    savings: 400,
  },
  {
    id: 'janitor',
    name: 'Janitor',
    isCustom: false,
    salary: 1600,
    taxes: 280,
    mortgagePayment: 200,
    schoolLoanPayment: 0,
    carLoanPayment: 60,
    creditCardPayment: 60,
    otherExpenses: 300,
    perChildExpense: 70,
    mortgageBalance: 20000,
    schoolLoanBalance: 0,
    carLoanBalance: 4000,
    creditCardBalance: 2000,
    savings: 560,
  },
  // TODO: Add remaining 10 professions from game cards
  // - Lawyer
  // - Airline Pilot
  // - Engineer
  // - Business Manager
  // - Nurse
  // - Police Officer
  // - Teacher (K-12)
  // - Mechanic
  // - Truck Driver
  // - Secretary
]

export function getProfessionById(id: string): Profession | undefined {
  return DEFAULT_PROFESSIONS.find((p) => p.id === id)
}
```

---

## Routes & Pages

| Route | Page | Purpose |
|-------|------|---------|
| `/` | `app/page.tsx` | Redirect to `/setup` or `/game` based on active game |
| `/setup` | `app/setup/page.tsx` | Create new game, add players, select professions |
| `/game` | `app/game/page.tsx` | Main dashboard (banker terminal) |
| `/statement/[playerId]` | `app/statement/[playerId]/page.tsx` | Full financial statement for one player |

---

## Component Breakdown

### Core Components

| Component | Props | Purpose |
|-----------|-------|---------|
| `PlayerCard` | `player: Player, isSelected: boolean, onSelect: () => void` | Summary card showing name, cash, cashflow, freedom progress |
| `ActionButtons` | `playerId: string` | Grid of banker action buttons |
| `ActionModal` | `action: ActionType, playerId: string, onClose: () => void` | Form modal for specific action |
| `TransactionLog` | `transactions: Transaction[], limit?: number` | Scrollable list of recent transactions |
| `StatementView` | `player: Player` | Complete financial statement display |
| `ProfessionSelect` | `value: string, onChange: (id: string) => void` | Dropdown to choose profession |
| `CashflowIndicator` | `amount: number` | Green/red display of cashflow value |

### Delight Components

| Component | Props | Purpose |
|-----------|-------|---------|
| `FreedomProgress` | `player: Player` | Progress bar showing % to financial freedom |
| `VictoryCelebration` | `player: Player, onDismiss: () => void` | Confetti + banner overlay for winners |
| `AnimatedNumber` | `value: number, format?: 'currency'` | Number that animates between values |
| `Toast` | Via toast system | Action feedback with varied messages |
| `WinnerBadge` | `size?: 'small' \| 'large'` | Trophy/winner indicator |
| `DebtProgress` | `current: number, original: number` | Circular progress for debt payoff |

---

## Implementation Phases

Each phase includes specific testing steps following our strategy:
- **TypeScript** — Compile-time type checking (runs continuously)
- **Manual testing** — Verify functionality in browser
- **Browser testing** — Cross-browser verification (Chrome, Safari, Firefox)
- **Device testing** — Tablet (primary) and desktop

---

### Phase 1: Foundation

**Build:**
1. Initialize Next.js 16 project with TypeScript
2. Install and configure MUI v7 with theme
3. Set up folder structure
4. Create type definitions (`src/types/index.ts`)
5. Implement Zustand store with persist middleware

**Test:**
| Test | Method | Expected Result |
|------|--------|-----------------|
| Project compiles | `npm run build` | No TypeScript errors |
| Dev server runs | `npm run dev` | App loads at localhost:3000 |
| MUI theme applies | Manual | Green primary color visible |
| Zustand persist works | Manual + DevTools | Refresh page → state persists in localStorage |
| Type definitions valid | TypeScript | No red squiggles in IDE |

**Browser check:** Open in Chrome, Safari, Firefox — blank page loads without console errors.

---

### Phase 2: Game Setup

**Build:**
1. Build `/setup` page layout
2. Create `ProfessionSelect` component (dropdown with 12 professions + custom)
3. Add player form (name input + profession select)
4. Display player list with remove button
5. "Start Game" button → navigate to `/game`

**Test:**
| Test | Method | Expected Result |
|------|--------|-----------------|
| Setup page renders | Navigate to `/setup` | Form and empty player list visible |
| Profession dropdown works | Click dropdown | All 12 professions listed |
| Add player | Enter name, select profession, submit | Player appears in list with correct data |
| Add 4 players | Repeat add | All 4 visible, button disabled after 4 |
| Remove player | Click remove button | Player removed from list |
| Start game navigates | Click "Start Game" | Redirects to `/game`, game state `isActive: true` |
| State persists | Add players, refresh page | Players still listed |

**Browser check:** Test full flow (add 2 players → start game) in Chrome, Safari, Firefox.

**Device check:** Test on tablet — form inputs usable with touch, buttons have adequate tap targets.

---

### Phase 3: Dashboard

**Build:**
1. Build `/game` page layout (grid of players + action area + transaction log)
2. Create `PlayerCard` component
3. Create `CashflowIndicator` component (green/red based on +/-)
4. Implement player selection (click card to select)
5. Display all players in responsive grid

**Test:**
| Test | Method | Expected Result |
|------|--------|-----------------|
| Dashboard renders | Navigate to `/game` | All players visible in cards |
| Player data correct | Visual inspection | Name, profession, cash, cashflow match store |
| Positive cashflow display | Player with CF > 0 | Green color, "+" prefix |
| Negative cashflow display | Player with CF < 0 | Red color, "-" prefix |
| Player selection | Click a player card | Card highlights, `currentPlayerId` updates |
| Selection persists | Select player, refresh | Same player still selected |
| Responsive layout | Resize window | Grid adjusts (4 cols → 2 cols → 1 col) |

**Browser check:** Verify card layout and colors render correctly across browsers.

**Device check:** Tablet in landscape and portrait — cards readable, selection works with touch.

---

### Phase 4: Banker Actions

**Build:**
1. Create `ActionButtons` component (grid of action buttons)
2. Build `ActionModal` with forms for each action:
   - Payday (one-click confirm)
   - Take Bank Loan (amount input)
   - Repay Bank Loan (amount input)
   - Pay Off Liability (type dropdown + amount)
   - Pay Cash (amount + description)
   - Receive Cash (amount + description)
   - Add Child (one-click confirm)
   - Buy Asset (type, name, cost, down payment, cashflow)
   - Sell Asset (select from owned assets + sale price)
3. Connect all actions to Zustand store

**Test:**
| Test | Method | Expected Result |
|------|--------|-----------------|
| Action buttons render | Select player | All 9 action buttons visible |
| Payday calculates correctly | Click Payday | Cash increases by exact cashflow amount |
| Take loan adds cash + liability | Take $10,000 loan | Cash +$10,000, liability +$10,000, expense +$1,000/mo |
| Repay loan reduces both | Repay $5,000 | Cash -$5,000, liability -$5,000, expense -$500/mo |
| Repay blocked if insufficient | Try repay more than cash | Action prevented or error shown |
| Pay off liability | Pay $20,000 on mortgage | Cash -$20,000, mortgage balance -$20,000 |
| Full payoff removes expense | Pay off entire car loan | Balance = 0, car payment = 0 |
| Pay cash | Pay $500 for "Doodad" | Cash -$500, transaction logged |
| Pay cash blocked if insufficient | Try pay more than cash | Action prevented or error shown |
| Receive cash | Receive $1,000 "Gift" | Cash +$1,000, transaction logged |
| Add child | Click Add Child | Children count +1, expenses increase by perChildExpense |
| Buy asset | Buy house ($50k cost, $5k down, $200 CF) | Cash -$5,000, asset added, passive income +$200 |
| Buy blocked if insufficient | Try buy with down > cash | Action prevented or error shown |
| Sell asset | Sell house for $60,000 | Cash +$60,000, asset removed, passive income -$200 |
| Modal closes after action | Complete any action | Modal closes, dashboard updates |

**Calculation verification (use Doctor profession):**
1. Starting cashflow = $13,200 - $9,650 = $3,550
2. After payday: cash increases by exactly $3,550
3. Take $10,000 loan → new cashflow = $3,550 - $1,000 = $2,550
4. Buy asset with +$500 cashflow → new cashflow = $2,550 + $500 = $3,050

**Browser check:** Test modal open/close, form inputs, and button interactions across browsers.

**Device check:** Modal usable on tablet — form inputs accessible, keyboard doesn't obscure fields.

---

### Phase 5: Transaction History

**Build:**
1. Create `TransactionLog` component
2. Add to dashboard layout (bottom section)
3. Format timestamps (HH:MM) and amounts (currency)
4. Auto-scroll to latest transaction

**Test:**
| Test | Method | Expected Result |
|------|--------|-----------------|
| Log renders | View dashboard | Transaction log section visible |
| Transactions display | Perform actions | Each action creates visible log entry |
| Timestamp format | Visual inspection | Shows "12:34" format |
| Amount format | Visual inspection | Shows "$1,000" or "-$500" format |
| Player name shown | Visual inspection | Entry shows which player |
| Description shown | Visual inspection | "Payday", "Bank loan: +$10,000", etc. |
| Auto-scroll | Add many transactions | Latest always visible at bottom |
| History persists | Refresh page | All transactions still visible |
| Chronological order | Visual inspection | Newest at bottom |

**Browser check:** Scrolling behavior works consistently across browsers.

**Device check:** Log readable on tablet, scrollable with touch.

---

### Phase 6: Financial Statement

**Build:**
1. Build `/statement/[playerId]` page
2. Create `StatementView` component
3. Display income section (salary + passive income + total)
4. Display expenses section (all line items + total)
5. Display assets list with cashflow per asset
6. Display liabilities with balances
7. Show calculated cashflow prominently
8. Back button to return to dashboard

**Test:**
| Test | Method | Expected Result |
|------|--------|-----------------|
| Statement page loads | Click player → View Statement | Full statement renders |
| Income section correct | Visual inspection | Salary + passive income = total income |
| Expense section correct | Visual inspection | All expenses sum to total expenses |
| Children expense calculated | Player with 2 children | perChildExpense × 2 shown |
| Assets listed | Player with assets | Each asset shows name, cost, cashflow |
| Liabilities listed | Visual inspection | Each liability shows type and balance |
| Cashflow calculated | Visual inspection | Total income - total expenses = cashflow |
| Cashflow matches dashboard | Compare to PlayerCard | Same value displayed |
| Back button works | Click back | Returns to `/game` |
| Dynamic route works | Different player IDs | Correct player data shown |

**Calculation verification:**
1. Manually sum all income sources → should match Total Income
2. Manually sum all expenses → should match Total Expenses
3. Total Income - Total Expenses → should match Cashflow

**Browser check:** Layout renders correctly, no overflow issues.

**Device check:** Statement readable on tablet without horizontal scroll.

---

### Phase 7: Exit the Rat Race

**Goal:** Detect and celebrate when a player achieves financial freedom.

**Build:**
1. Create freedom progress calculation utility
2. Add progress bar/indicator to PlayerCard
3. Create win detection hook that monitors all players
4. Build victory celebration overlay (confetti + banner)
5. Add "WINNER" badge state to player cards
6. Create celebration sound effect system (toggleable)

**Test:**
| Test | Method | Expected Result |
|------|--------|-----------------|
| Progress calculation | Player with 50% passive/expenses | Shows 50% progress |
| Progress display | View player cards | Progress bar visible on each |
| Win detection | Passive income = expenses | Victory triggers |
| Confetti displays | Trigger win | Confetti animation plays |
| Banner shows | Trigger win | "FREEDOM!" banner appears |
| Winner badge | After winning | Badge persists on card |
| Sound plays | Win with sound on | Victory sound plays |
| Sound toggle | Turn sounds off | No sound on win |
| Multiple winners | Two players win | Both get celebrations |

**Browser check:** Confetti animation works in Chrome, Safari, Firefox.

**Device check:** Celebration displays properly on tablet.

---

### Phase 8: Delight & Polish

**Goal:** Add micro-animations, personality, and hidden delights throughout the app.

**Build:**

**8.1 Toast System & Action Messages**
1. Install/create toast notification system
2. Create message variation arrays for each action type
3. Implement random message selection
4. Add emoji prefixes to transaction log entries
5. Style toasts with color coding (green/red/neutral)

**8.2 Micro-Animations**
1. Install Framer Motion (or use CSS transitions)
2. Cash value roll animation (counting up/down)
3. Card selection bounce effect
4. Money in/out pulse effects (green/red)
5. Smooth number transitions throughout app

**8.3 Visual Feedback**
1. Financial health border colors (green/yellow/red)
2. Negative cashflow card tremble/pulse
3. Liability progress rings
4. Zero debt trophy badge
5. Asset "shine" effect in statement view

**8.4 Celebration Moments**
1. Track "first time" events in store
2. First asset celebration (sparkle + toast)
3. Debt payoff animations (checkmark)
4. Cash milestone toasts ($10k, $50k, $100k)
5. Positive cashflow achievement (from negative)

**8.5 Sound Effects**
1. Create audio utility with toggle
2. Add sound files (cha-ching, coins, stamp, fanfare)
3. Settings toggle for sounds
4. Connect sounds to appropriate actions

**8.6 Easter Eggs**
1. Konami code listener + secret effect
2. Logo click counter + hidden animation
3. Millionaire badge for $1M cash

**8.7 Empty States & Personality**
1. Personality-filled empty state messages
2. Loading state messages ("Counting your money...")
3. Helpful tooltips on complex actions

**Test:**
| Test | Method | Expected Result |
|------|--------|-----------------|
| Toast displays | Perform any action | Toast with varied message appears |
| Message variety | Payday 5 times | Different messages shown |
| Cash animation | Receive money | Numbers roll up smoothly |
| Card bounce | Select card | Gentle bounce on selection |
| Green pulse | Receive cash | Green glow radiates |
| Red flash | Pay cash | Red tint flashes |
| Health colors | Various CF states | Correct border colors |
| Tremble effect | Negative CF player | Card subtly pulses red |
| First asset toast | Buy first asset | Special celebration toast |
| Debt payoff anim | Pay off car loan | Checkmark + toast |
| Sounds work | Enable sounds, payday | Cha-ching plays |
| Sounds toggle | Disable sounds | No sounds play |
| Konami code | Enter code | Easter egg triggers |
| Empty states | New game | Friendly messages shown |

**Browser check:** Animations smooth in Chrome, Safari, Firefox.

**Device check:** Animations performant on tablet, sounds work.

---

### Phase 9: Final QA & Polish

**Goal:** Final refinements, edge cases, and comprehensive testing.

**Build:**
1. Add profession manager (view built-in, create custom professions)
2. Confirmation dialogs for destructive actions (remove player, sell asset)
3. Responsive design refinements for tablet
4. Error handling and user feedback
5. Performance optimization (if needed)

**Test:**
| Test | Method | Expected Result |
|------|--------|-----------------|
| Custom profession creation | Create new profession | Appears in dropdown, usable for new player |
| Confirm dialog - remove player | Click remove | Dialog appears, must confirm |
| Confirm dialog - cancel | Click cancel in dialog | Action not taken, dialog closes |
| Error - invalid input | Enter text in number field | Validation error shown |
| Touch targets | Tablet testing | All buttons ≥ 44px tap target |
| Responsive breakpoints | Resize window | Smooth transitions, no broken layouts |

**Full game simulation:**
1. Create new game
2. Add 4 players with different professions
3. Start game
4. Process 2 rounds of paydays for all players
5. Take loans, buy assets, add children for various players
6. One player exits the rat race (verify celebration)
7. View each player's statement
8. Verify all calculations match expected values
9. Verify all animations and sounds work
10. Refresh page — all state preserved
11. End game

**Browser check:** Full simulation in Chrome, Safari, Firefox.

**Device check:** Full simulation on tablet.

---

## Testing Strategy Summary

| Type | When | Tools |
|------|------|-------|
| **TypeScript checking** | Continuous (IDE + build) | `tsc`, VS Code |
| **Manual functional testing** | After each build step | Browser DevTools |
| **Calculation verification** | Phase 4, 6 | Manual math + spreadsheet |
| **Cross-browser testing** | End of each phase | Chrome, Safari, Firefox |
| **Device testing** | End of each phase | Tablet (primary), Desktop |
| **Full game simulation** | Phase 7 (final) | End-to-end manual test |

---

## Deployment Path (Future)

When ready to deploy:
1. Push to GitHub
2. Connect to Vercel
3. Automatic deployments on push
4. Custom domain (optional)

The architecture supports this with zero changes — Next.js + Vercel is seamless.
