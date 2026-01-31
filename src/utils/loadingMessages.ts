/**
 * Fun loading messages with personality
 */

const loadingMessages = [
  "Counting your money...",
  "Consulting the ledger...",
  "Crunching the numbers...",
  "Balancing the books...",
  "Calculating cashflow...",
  "Reviewing investments...",
  "Checking the vault...",
  "Tallying the totals...",
]

/**
 * Get a random loading message
 */
export function getLoadingMessage(): string {
  return loadingMessages[Math.floor(Math.random() * loadingMessages.length)]
}

/**
 * Get all loading messages (for testing/preview)
 */
export function getAllLoadingMessages(): string[] {
  return loadingMessages
}
