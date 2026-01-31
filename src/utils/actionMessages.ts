/**
 * Action message variations for toasts and transaction log
 * Each action type has multiple messages for personality and variety
 */

export type ActionMessageType =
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
  | 'firstAsset'
  | 'debtPayoff'
  | 'allDebtFree'
  | 'cashMilestone'

// Message variations for each action type
const messages: Record<ActionMessageType, string[]> = {
  payday: [
    "Payday! The 9-to-5 delivers 💰",
    "Salary deposited. The grind continues.",
    "Direct deposit hits different.",
    "Another month, another paycheck.",
    "Cha-ching! Payday is here.",
    "The rat race pays its dues.",
    "Paycheck secured. Bills incoming.",
    "Monthly income: processed.",
  ],
  takeLoan: [
    "The bank approves. They always do... with strings attached.",
    "Loan secured. Remember: debt is a tool, not a lifestyle.",
    "Cash injection! (Terms and conditions apply)",
    "Borrowed money in hand. Use it wisely.",
    "The bank says yes. Your cashflow says maybe.",
    "Leverage acquired. Time to make it work.",
    "Bank loan approved. The interest clock starts now.",
  ],
  repayLoan: [
    "Debt reduced! One step closer to freedom.",
    "Paying down the banker. Smart move.",
    "Less debt, more cashflow. Math checks out.",
    "Loan balance shrinking. Keep it up!",
    "Bye bye interest payments.",
    "Debt destroyer mode: activated.",
  ],
  payOffLiability: [
    "Liability crushed! That's how it's done.",
    "One less bill to worry about.",
    "Debt? Deleted.",
    "Financial baggage: lightened.",
    "That liability just got liability'd.",
    "Payments down, freedom up.",
    "Another chain broken.",
  ],
  buyAsset: [
    "Asset acquired! Passive income incoming.",
    "Investment made. Let the cashflow begin.",
    "New asset on the books. Smart money move.",
    "Building that portfolio, one asset at a time.",
    "Asset purchased. Your money's going to work.",
    "Investment secured. Future you says thanks.",
    "Another income stream: online.",
  ],
  sellAsset: [
    "Sold! Cash in hand.",
    "Asset liquidated. Profits realized.",
    "Exit strategy: executed.",
    "Cashing out. Well played.",
    "Asset sold. On to the next deal.",
    "Money in the bank. Literally.",
  ],
  payCash: [
    "Money out. Life happens.",
    "Cash deployed.",
    "Expense logged. Moving on.",
    "Paid up.",
    "Money spent. Hopefully worth it.",
    "Outflow recorded.",
  ],
  receiveCash: [
    "Money in! Nice.",
    "Cash received. Love to see it.",
    "Incoming funds detected.",
    "Extra cash secured.",
    "Money magnet: activated.",
    "Funds acquired.",
  ],
  addChild: [
    "Congratulations! Also, RIP your cashflow.",
    "Baby on board! Expenses up.",
    "New family member = new expenses. Worth it though!",
    "Kids are expensive. But also priceless.",
    "Child added. College fund: pending.",
    "Growing family, growing expenses.",
    "Little one arrives. Budget adjusts.",
  ],
  exitRatRace: [
    "🐀➡️🚀 FREEDOM! You've escaped the rat race!",
    "🎉 FINANCIAL FREEDOM ACHIEVED!",
    "🏆 You did it! Passive income wins!",
    "🚀 Goodbye 9-to-5. Hello freedom!",
    "🎊 The dream is real. You're financially free!",
    "🥇 Winner winner, passive income dinner!",
  ],
  firstAsset: [
    "🎉 First investment! The journey begins.",
    "✨ Your first asset! Welcome to investing.",
    "🌱 First seed planted. Watch it grow!",
    "📈 Investment #1 in the books!",
    "🎯 First asset acquired. Many more to come!",
  ],
  debtPayoff: [
    "🎉 PAID IN FULL! One chain broken.",
    "✅ Debt eliminated!",
    "💪 Debt crushed. Feels good.",
    "🔓 Freedom from that payment!",
    "🎊 Zero balance achieved!",
  ],
  allDebtFree: [
    "🏆 DEBT FREE! All liabilities: GONE!",
    "🎉 Zero debt! You're crushing it!",
    "✨ Completely debt free! Legendary status.",
    "💎 No more liabilities. Financial boss mode.",
  ],
  cashMilestone: [
    "💰 Cash milestone reached!",
    "🎯 Big money energy!",
    "📈 Stack growing nicely!",
    "💵 That's a lot of zeros!",
  ],
}

/**
 * Get a random message for the given action type
 */
export function getActionMessage(type: ActionMessageType): string {
  const typeMessages = messages[type]
  const randomIndex = Math.floor(Math.random() * typeMessages.length)
  return typeMessages[randomIndex]
}

/**
 * Get all messages for a given action type (for testing/preview)
 */
export function getAllMessages(type: ActionMessageType): string[] {
  return messages[type]
}

// Emoji prefixes for transaction log
export const TRANSACTION_EMOJIS: Record<string, string> = {
  payday: '💰',
  takeLoan: '🏦',
  repayLoan: '💳',
  payOffLiability: '✂️',
  buyAsset: '🏠',
  sellAsset: '💵',
  payCash: '💸',
  receiveCash: '💰',
  addChild: '👶',
  exitRatRace: '🚀',
}

/**
 * Get emoji prefix for a transaction type
 */
export function getTransactionEmoji(type: string): string {
  return TRANSACTION_EMOJIS[type] || '📝'
}
