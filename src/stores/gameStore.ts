import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { v4 as uuidv4 } from 'uuid'
import type { GameState, Player, Transaction, Asset, Profession } from '@/types'

// ============================================
// STORE INTERFACE
// ============================================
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
  payOffLiability: (playerId: string, liabilityType: keyof Player['liabilities'], amount: number) => void
  payCash: (playerId: string, amount: number, description: string) => void
  receiveCash: (playerId: string, amount: number, description: string) => void
  addChild: (playerId: string) => void
  buyAsset: (playerId: string, asset: Omit<Asset, 'id'>) => void
  sellAsset: (playerId: string, assetId: string, salePrice: number) => void
}

// ============================================
// HELPER FUNCTIONS
// ============================================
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
    player.expenses.perChildExpense * player.children

  return totalIncome - totalExpenses
}

// ============================================
// ZUSTAND STORE
// ============================================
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

      startNewGame: () =>
        set({
          id: uuidv4(),
          createdAt: Date.now(),
          players: [],
          transactions: [],
          currentPlayerId: null,
          isActive: true,
        }),

      endGame: () =>
        set({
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

      removePlayer: (playerId) =>
        set((state) => ({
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

        const monthlyPayment = amount * 0.1 // 10% of loan amount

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
            createTransaction(
              player,
              'takeLoan',
              amount,
              `Bank loan: +$${amount.toLocaleString()} (payment: $${monthlyPayment.toLocaleString()}/mo)`
            ),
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
                  expenses: {
                    ...p.expenses,
                    bankLoan: Math.max(0, p.expenses.bankLoan - paymentReduction),
                  },
                  liabilities: {
                    ...p.liabilities,
                    bankLoan: Math.max(0, p.liabilities.bankLoan - amount),
                  },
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

        // Map liability types to expense keys
        const expenseKeyMap: Record<keyof Player['liabilities'], keyof Player['expenses']> = {
          mortgage: 'mortgage',
          schoolLoan: 'schoolLoan',
          carLoan: 'carLoan',
          creditCard: 'creditCard',
          bankLoan: 'bankLoan',
        }

        set((state) => ({
          players: state.players.map((p) => {
            if (p.id !== playerId) return p

            const newLiabilities = { ...p.liabilities }
            const newExpenses = { ...p.expenses }

            // Reduce liability balance
            newLiabilities[liabilityType] = Math.max(0, newLiabilities[liabilityType] - amount)

            // If fully paid off, remove the expense payment
            if (newLiabilities[liabilityType] === 0) {
              const expenseKey = expenseKeyMap[liabilityType]
              newExpenses[expenseKey] = 0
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
            createTransaction(
              player,
              'payOffLiability',
              -amount,
              `Paid off ${liabilityType}: -$${amount.toLocaleString()}`
            ),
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
          transactions: [...state.transactions, createTransaction(player, 'payCash', -amount, description)],
        }))
      },

      receiveCash: (playerId, amount, description) => {
        const player = get().players.find((p) => p.id === playerId)
        if (!player) return

        set((state) => ({
          players: state.players.map((p) =>
            p.id === playerId ? { ...p, cash: p.cash + amount } : p
          ),
          transactions: [...state.transactions, createTransaction(player, 'receiveCash', amount, description)],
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
            createTransaction(
              player,
              'addChild',
              0,
              `Added child (expenses +$${player.expenses.perChildExpense}/mo)`
            ),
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
      name: 'cashflow-game-storage', // localStorage key
    }
  )
)

// Re-export the calculate function for use in components
export { calculateCashflow }
