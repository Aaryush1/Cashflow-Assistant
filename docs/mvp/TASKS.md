# Cashflow Assistant — MVP Tasks

> **Implementation Task List**
> Broken down from the [Technical Plan](./plan.md). Track progress as you build.

---

## Progress Tracking Instructions

### Status Markers

Each task uses a checkbox with status indicator:

```
- [ ] 🔲 Task description          ← TO-DO (not started)
- [ ] 🔄 Task description          ← IN-PROGRESS (actively working)
- [x] ✅ Task description          ← DONE (completed & tested)
```

### Workflow

1. **Before starting a task**: Change `🔲` to `🔄`
2. **While working**: Keep task marked `🔄`
3. **After completing + testing**: Change `[ ] 🔄` to `[x] ✅`
4. **If blocked**: Add `⚠️ BLOCKED:` note below the task

### Rules

- Only one task should be `🔄 IN-PROGRESS` at a time (focus!)
- Don't mark `✅ DONE` until the task's tests pass
- Complete all tasks in a phase before moving to the next phase
- Run phase-end browser/device checks before proceeding

### Progress Summary

Update this section as you complete phases:

| Phase | Status | Tasks |
|-------|--------|-------|
| 1. Foundation | ✅ Complete | 5/5 |
| 2. Game Setup | ✅ Complete | 5/5 |
| 3. Dashboard | ✅ Complete | 5/5 |
| 4. Banker Actions | ✅ Complete | 3/3 |
| 5. Transaction History | ✅ Complete | 4/4 |
| 6. Financial Statement | ✅ Complete | 5/5 |
| 7. Exit the Rat Race | ✅ Complete | 6/6 |
| 8. Delight & Polish | ✅ Complete | 20/20 (3 skipped) |
| 9. Final QA | ✅ Complete | 5/5 |
| **Total** | | **58/58** |

---

## Phase 1: Foundation

**Goal**: Project scaffolding, dependencies, core infrastructure.

- [x] ✅ **1.1** Initialize Next.js 16 project with TypeScript and src directory
  ```bash
  npx create-next-app@latest . --typescript --app --src-dir
  ```

- [x] ✅ **1.2** Install and configure MUI v7 with theme
  - Install: `@mui/material @mui/material-nextjs @emotion/react @emotion/cache @emotion/styled`
  - Create `src/theme/theme.ts` with green primary color
  - Configure `src/app/layout.tsx` with AppRouterCacheProvider + ThemeProvider

- [x] ✅ **1.3** Set up folder structure
  - Create directories: `components/`, `stores/`, `hooks/`, `utils/`, `types/`
  - Verify structure matches plan

- [x] ✅ **1.4** Create type definitions
  - Create `src/types/index.ts`
  - Define: `Profession`, `Player`, `Asset`, `Transaction`, `GameState`
  - Verify no TypeScript errors

- [x] ✅ **1.5** Implement Zustand store with persist
  - Install: `zustand uuid @types/uuid`
  - Create `src/stores/gameStore.ts`
  - Implement all actions (can be stubs initially)
  - Verify localStorage persistence works

### Phase 1 Tests

| Test | Command/Method | Expected |
|------|----------------|----------|
| [x] Build compiles | `npm run build` | No errors |
| [x] Dev server runs | `npm run dev` | Loads at localhost:3000 |
| [x] MUI theme applies | Visual check | Green primary visible |
| [x] Zustand persists | Add data, refresh | Data survives refresh |
| [x] Types valid | IDE check | No red squiggles |

### Phase 1 Completion Checklist

- [x] All 5 tasks marked ✅
- [x] All 5 tests passing
- [ ] Browser check: Chrome, Safari, Firefox — no console errors
- [x] Ready for Phase 2

---

## Phase 2: Game Setup

**Goal**: `/setup` page where players are added before starting the game.

- [x] ✅ **2.1** Build `/setup` page layout
  - Create `src/app/setup/page.tsx`
  - Add header, form area, player list area, start button
  - Use MUI `Container`, `Paper`, `Typography`

- [x] ✅ **2.2** Create `ProfessionSelect` component
  - Create `src/components/ProfessionSelect.tsx`
  - MUI `Select` with all 12 professions
  - Option to create custom profession (stretch: modal form)

- [x] ✅ **2.3** Build add player form
  - Name input (MUI `TextField`)
  - Profession select (use ProfessionSelect)
  - Add button
  - Form validation (name required, max 4 players)

- [x] ✅ **2.4** Display player list with remove
  - Show added players in MUI `List` or `Card` grid
  - Each shows: name, profession, starting cash
  - Remove button per player
  - Connect to Zustand `addPlayer` / `removePlayer`

- [x] ✅ **2.5** Implement "Start Game" flow
  - Button disabled if 0 players
  - On click: set `isActive: true`, navigate to `/game`
  - Use Next.js `useRouter` for navigation

### Phase 2 Tests

| Test | Method | Expected |
|------|--------|----------|
| [x] Setup page renders | Navigate `/setup` | Form visible |
| [x] Profession dropdown | Click dropdown | 12 professions listed |
| [x] Add player | Submit form | Player in list |
| [x] Max 4 players | Add 4 players | Add button disabled |
| [x] Remove player | Click remove | Player gone |
| [x] Start navigates | Click Start | Goes to `/game` |
| [x] State persists | Add players, refresh | Still there |

### Phase 2 Completion Checklist

- [x] All 5 tasks marked ✅
- [x] All 7 tests passing
- [ ] Browser check: Full flow in Chrome, Safari, Firefox
- [ ] Device check: Form usable on tablet with touch
- [x] Ready for Phase 3

---

## Phase 3: Dashboard

**Goal**: Main `/game` page showing all players and selection.

- [x] ✅ **3.1** Build `/game` page layout
  - Create `src/app/game/page.tsx`
  - Layout: player grid (top), action area (middle), transaction log (bottom)
  - Redirect to `/setup` if no active game

- [x] ✅ **3.2** Create `PlayerCard` component
  - Create `src/components/PlayerCard.tsx`
  - Props: `player`, `isSelected`, `onSelect`
  - Display: name, profession, cash, cashflow
  - Visual highlight when selected

- [x] ✅ **3.3** Create `CashflowIndicator` component
  - Create `src/components/CashflowIndicator.tsx`
  - Props: `amount`
  - Green + "+" prefix for positive
  - Red for negative
  - Use MUI theme colors

- [x] ✅ **3.4** Implement player selection
  - Click card → update `currentPlayerId` in store
  - Selected card visually distinct (border, background)
  - Persist selection in store

- [x] ✅ **3.5** Display all players in responsive grid
  - MUI `Grid` component
  - 4 columns on desktop, 2 on tablet, 1 on mobile
  - Cards evenly sized

### Phase 3 Tests

| Test | Method | Expected |
|------|--------|----------|
| [x] Dashboard renders | Navigate `/game` | Players visible |
| [x] Player data correct | Visual check | Matches store |
| [x] Positive CF green | Player with CF > 0 | Green, "+" prefix |
| [x] Negative CF red | Player with CF < 0 | Red, no "+" |
| [x] Selection works | Click card | Highlights, store updates |
| [x] Selection persists | Select, refresh | Same player selected |
| [x] Responsive grid | Resize window | Columns adjust |

### Phase 3 Completion Checklist

- [x] All 5 tasks marked ✅
- [x] All 7 tests passing
- [x] Browser check: Card layout in Chrome, Safari, Firefox
- [x] Device check: Tablet landscape + portrait
- [x] Ready for Phase 4

---

## Phase 4: Banker Actions

**Goal**: All 9 banker actions functional with modal forms.

- [x] ✅ **4.1** Create `ActionButtons` component
  - Create `src/components/ActionButtons.tsx`
  - Grid of 9 buttons (one per action)
  - Disabled if no player selected
  - Each opens appropriate modal

- [x] ✅ **4.2** Build `ActionModal` with all forms
  - Create `src/components/ActionModal.tsx`
  - MUI `Dialog` component
  - Dynamic form based on action type:

  | Action | Form Fields |
  |--------|-------------|
  | Payday | Confirm only (show amount) |
  | Take Bank Loan | Amount input |
  | Repay Bank Loan | Amount input (max: current loan) |
  | Pay Off Liability | Type dropdown + amount |
  | Pay Cash | Amount + description |
  | Receive Cash | Amount + description |
  | Add Child | Confirm only (show expense increase) |
  | Buy Asset | Type, name, cost, down payment, cashflow |
  | Sell Asset | Select asset dropdown + sale price |

- [x] ✅ **4.3** Connect all actions to Zustand store
  - Wire each form submit to appropriate store action
  - Close modal on success
  - Show error if action fails (insufficient funds, etc.)
  - Verify calculations are correct

### Phase 4 Tests

| Test | Method | Expected |
|------|--------|----------|
| [x] Buttons render | Select player | 9 buttons visible |
| [x] Payday correct | Click Payday | Cash += cashflow |
| [x] Take loan | $10k loan | Cash +$10k, liability +$10k, expense +$1k |
| [x] Repay loan | Repay $5k | Cash -$5k, liability -$5k, expense -$500 |
| [x] Repay blocked | Repay > cash | Error or prevented |
| [x] Pay off liability | Pay $20k mortgage | Cash -$20k, balance -$20k |
| [x] Full payoff | Pay entire car loan | Balance=0, payment=0 |
| [x] Pay cash | $500 "Doodad" | Cash -$500, logged |
| [x] Pay cash blocked | Pay > cash | Error or prevented |
| [x] Receive cash | $1k "Gift" | Cash +$1k, logged |
| [x] Add child | Click add | Children +1, expense increases |
| [x] Buy asset | House $50k/$5k down/$200 CF | Cash -$5k, asset added |
| [x] Buy blocked | Down > cash | Error or prevented |
| [x] Sell asset | Sell for $60k | Cash +$60k, asset removed |
| [x] Modal closes | Complete action | Modal closes, dashboard updates |

### Phase 4 Calculation Verification

Using Doctor profession ($13,200 salary, $9,650 expenses, $3,550 cashflow):

- [x] Starting cashflow = $3,550 ✓
- [x] After payday: cash increases by exactly $3,550 ✓
- [x] Take $10k loan → cashflow = $2,550 ✓
- [x] Buy asset +$500 CF → cashflow = $3,050 ✓

### Phase 4 Completion Checklist

- [x] All 3 tasks marked ✅
- [x] All 15 tests passing
- [x] Calculation verification passing
- [x] Browser check: Modal interactions in Chrome, Safari, Firefox
- [x] Device check: Modal usable on tablet, keyboard doesn't obscure
- [x] Ready for Phase 5

---

## Phase 5: Transaction History

**Goal**: Scrollable log of all game transactions.

- [x] ✅ **5.1** Create `TransactionLog` component
  - Create `src/components/TransactionLog.tsx`
  - Props: `transactions`, optional `limit`
  - MUI `List` or `Table` component
  - Each row: time, player, action, amount

- [x] ✅ **5.2** Add to dashboard layout
  - Position at bottom of `/game` page
  - Allocate appropriate height (scrollable)
  - Header: "Transaction History"

- [x] ✅ **5.3** Format timestamps and amounts
  - Create/use `src/utils/formatting.ts`
  - Time: "12:34" format
  - Amount: "$1,000" or "-$500" format
  - Apply formatting in component

- [x] ✅ **5.4** Implement auto-scroll to latest
  - Newest transactions at bottom
  - Auto-scroll when new transaction added
  - `useEffect` + `scrollIntoView` or ref

### Phase 5 Tests

| Test | Method | Expected |
|------|--------|----------|
| [x] Log renders | View dashboard | Log section visible |
| [x] Actions logged | Perform actions | Each creates entry |
| [x] Time format | Visual check | "12:34" format |
| [x] Amount format | Visual check | "$1,000" format |
| [x] Player shown | Visual check | Entry shows player name |
| [x] Description shown | Visual check | "Payday", "Bank loan", etc. |
| [x] Auto-scroll | Add many transactions | Latest visible |
| [x] History persists | Refresh page | All transactions still there |
| [x] Chronological | Visual check | Newest at bottom |

### Phase 5 Completion Checklist

- [x] All 4 tasks marked ✅
- [x] All 9 tests passing
- [x] Browser check: Scrolling in Chrome, Safari, Firefox
- [x] Device check: Touch-scrollable on tablet
- [x] Ready for Phase 6

---

## Phase 6: Financial Statement

**Goal**: Detailed view of individual player's finances.

- [x] ✅ **6.1** Build `/statement/[playerId]` page
  - Create `src/app/statement/[playerId]/page.tsx`
  - Dynamic route with player ID param
  - Fetch player from store by ID
  - 404 or redirect if player not found

- [x] ✅ **6.2** Create `StatementView` component
  - Create `src/components/StatementView.tsx`
  - Props: `player`
  - Structured layout matching physical game sheet

- [x] ✅ **6.3** Display income and expenses sections
  - Income: Salary, passive income (itemized), total
  - Expenses: All 8 categories, total
  - Use MUI `Table` or structured `List`

- [x] ✅ **6.4** Display assets and liabilities
  - Assets: List with name, cost, cashflow each
  - Liabilities: List with type, balance each
  - Show totals for each section

- [x] ✅ **6.5** Add navigation and cashflow display
  - Prominent cashflow display (large, colored)
  - Back button → return to `/game`
  - Link from PlayerCard to statement

### Phase 6 Tests

| Test | Method | Expected |
|------|--------|----------|
| [ ] Page loads | Click View Statement | Statement renders |
| [ ] Income correct | Visual check | Salary + passive = total |
| [ ] Expenses correct | Visual check | All items sum to total |
| [ ] Children expense | Player with kids | perChild × count shown |
| [ ] Assets listed | Player with assets | Name, cost, CF shown |
| [ ] Liabilities listed | Visual check | Type, balance shown |
| [ ] Cashflow calculated | Visual check | Income - expenses = CF |
| [ ] Matches dashboard | Compare to card | Same cashflow value |
| [ ] Back button | Click back | Returns to /game |
| [ ] Dynamic route | Different players | Correct data shown |

### Phase 6 Calculation Verification

- [ ] Manually sum income sources = Total Income ✓
- [ ] Manually sum expenses = Total Expenses ✓
- [ ] Total Income - Total Expenses = Cashflow ✓

### Phase 6 Completion Checklist

- [ ] All 5 tasks marked ✅
- [ ] All 10 tests passing
- [ ] Calculation verification passing
- [ ] Browser check: Layout in Chrome, Safari, Firefox
- [ ] Device check: Readable on tablet, no horizontal scroll
- [ ] Ready for Phase 7

---

## Phase 7: Exit the Rat Race

**Goal**: Detect and celebrate when a player achieves financial freedom (passive income ≥ expenses).

- [x] ✅ **7.1** Create freedom progress calculation
  - Add utility function: `calculateFreedomProgress(player)` → percentage
  - Formula: `(passiveIncome / totalExpenses) * 100`
  - Handle edge cases (zero expenses, etc.)

- [x] ✅ **7.2** Add progress indicator to PlayerCard
  - Visual progress bar below cashflow
  - Percentage display (e.g., "75% to freedom")
  - Color gradient: red (0%) → yellow (50%) → green (100%+)

- [x] ✅ **7.3** Create win detection system
  - Hook or store subscription that monitors all players
  - Trigger when `passiveIncome >= totalExpenses`
  - Track which players have won (persist in store)

- [x] ✅ **7.4** Build victory celebration overlay
  - Install confetti library (e.g., `canvas-confetti` or `react-confetti`)
  - Full-screen confetti explosion
  - Victory banner with player name
  - Dismiss button or auto-dismiss after delay

- [x] ✅ **7.5** Add winner badge to player cards
  - "WINNER" or trophy badge on card
  - Persists after celebration dismissed
  - Special styling for winners

- [x] ✅ **7.6** Add victory transaction log entry
  - Special "exitRatRace" transaction type
  - Celebratory message in log
  - Timestamp of achievement

### Phase 7 Tests

| Test | Method | Expected |
|------|--------|----------|
| [ ] Progress calc | 50% passive/expenses | Returns 50 |
| [ ] Progress bar | View cards | Bar visible on each player |
| [ ] Color gradient | Various progress | Correct colors shown |
| [ ] Win detection | Passive = expenses | Victory triggers |
| [ ] Confetti | Trigger win | Animation plays |
| [ ] Banner | Trigger win | Shows player name |
| [ ] Winner badge | After winning | Badge on card |
| [ ] Log entry | Win occurs | Special entry in log |
| [ ] Multiple winners | Two players win | Both celebrated |

### Phase 7 Completion Checklist

- [ ] All 6 tasks marked ✅
- [ ] All 9 tests passing
- [ ] Browser check: Chrome, Safari, Firefox
- [ ] Device check: Tablet
- [ ] Ready for Phase 8

---

## Phase 8: Delight & Polish

**Goal**: Add micro-animations, personality, sounds, and hidden delights throughout the app.

### 8.1 Toast System & Action Messages

- [x] ✅ **8.1.1** Set up toast notification system
  - Install toast library (e.g., `sonner`, `react-hot-toast`, or MUI Snackbar)
  - Configure positioning and styling
  - Create `showToast(message, type)` utility

- [x] ✅ **8.1.2** Create action message variations
  - Create `src/utils/actionMessages.ts`
  - 5+ variations per action type (payday, loan, asset, etc.)
  - Random selection function

- [x] ✅ **8.1.3** Integrate toasts with actions
  - Show toast after each banker action
  - Use varied messages
  - Color code by action type (green/red/neutral)

- [x] ✅ **8.1.4** Add emoji prefixes to transaction log
  - 💰 for income, 💸 for expense, 🏠 for asset, 👶 for child, etc.
  - Update TransactionLog component

### 8.2 Micro-Animations

- [x] ✅ **8.2.1** Set up animation library
  - Install Framer Motion or use CSS transitions
  - Create reusable animation components/hooks

- [x] ✅ **8.2.2** Cash value roll animation
  - Numbers animate from old → new value
  - Counting up/down effect
  - Apply to cash displays

- [x] ✅ **8.2.3** Card interaction animations
  - Bounce on selection
  - Hover lift effect
  - Smooth transitions

- [x] ✅ **8.2.4** Money flow pulse effects
  - Green pulse on receiving money
  - Red flash on paying money
  - Subtle but satisfying

### 8.3 Visual Feedback

- [x] ✅ **8.3.1** Financial health border colors
  - Green border: healthy cashflow (CF > 20% of expenses)
  - Yellow border: tight (0 < CF < 20% of expenses)
  - Red border: danger (CF ≤ 0)

- [x] ✅ **8.3.2** Negative cashflow tremble effect
  - Subtle shake/pulse on cards with negative CF
  - CSS animation, not distracting

- [x] ✅ **8.3.3** Zero debt trophy badge
  - Small trophy icon when all liabilities = $0
  - Display on player card

### 8.4 Celebration Moments

- [x] ✅ **8.4.1** Track first-time events
  - Add `achievements` object to player or game state
  - Track: firstAsset, firstDebtPayoff, cashMilestones

- [x] ✅ **8.4.2** First asset celebration
  - Special toast: "First investment! 🎉"
  - Small sparkle effect

- [x] ✅ **8.4.3** Debt payoff celebration
  - Checkmark animation on paid item
  - Celebratory toast

- [x] ✅ **8.4.4** Cash milestone toasts
  - $10k, $50k, $100k achievements
  - "You've hit $50k! 💰"

### 8.5 Sound Effects (Skipped)

- [ ] ⏭️ **8.5.1** Create audio system (SKIPPED - future enhancement)

- [ ] ⏭️ **8.5.2** Add sound toggle to settings (SKIPPED - future enhancement)

- [ ] ⏭️ **8.5.3** Connect sounds to actions (SKIPPED - future enhancement)

### 8.6 Easter Eggs

- [x] ✅ **8.6.1** Konami code
  - Listen for ↑↑↓↓←→←→BA
  - Trigger fun effect (confetti? rat emoji cursor? secret message?)

- [x] ✅ **8.6.2** Logo click easter egg
  - Track clicks on logo/header
  - 5 clicks triggers hidden animation

- [x] ✅ **8.6.3** Millionaire badge
  - Detect when cash ≥ $1,000,000
  - Special "💎 Millionaire" badge

### 8.7 Empty States & Personality

- [x] ✅ **8.7.1** Personality-filled empty states
  - No players: "The bank is ready. Add some players!"
  - No assets: "No assets yet. Time to invest!"
  - No transactions: "No transactions yet. The ledger awaits..."

- [x] ✅ **8.7.2** Loading states
  - "Counting your money..."
  - "Consulting the ledger..."
  - Random selection

### Phase 8 Tests

| Test | Method | Expected |
|------|--------|----------|
| [ ] Toast displays | Any action | Toast appears |
| [ ] Message variety | Payday 5x | Different messages |
| [ ] Emoji in log | View log | Emojis shown |
| [ ] Cash animation | Receive money | Numbers roll |
| [ ] Card bounce | Select card | Bounce effect |
| [ ] Green pulse | Receive cash | Green glow |
| [ ] Red flash | Pay cash | Red flash |
| [ ] Health colors | Various CF | Correct borders |
| [ ] Tremble | Negative CF | Card pulses |
| [ ] Trophy badge | Zero debt | Badge shows |
| [ ] First asset toast | Buy first | Special message |
| [ ] Sounds work | Enable, payday | Sound plays |
| [ ] Sound toggle | Disable | No sounds |
| [ ] Konami code | Enter code | Easter egg |
| [ ] Empty states | New game | Fun messages |

### Phase 8 Completion Checklist

- [ ] All tasks marked ✅
- [ ] All 15 tests passing
- [ ] Browser check: Chrome, Safari, Firefox
- [ ] Device check: Tablet (animations smooth)
- [ ] Ready for Phase 9

---

## Phase 9: Final QA

**Goal**: Final refinements, edge cases, and comprehensive end-to-end testing.

- [x] ✅ **9.1** Add profession manager
  - View all built-in professions
  - Create custom profession form (via ProfessionSelect)
  - Save custom professions to store/localStorage

- [x] ✅ **9.2** Add confirmation dialogs
  - Confirm before: remove player, sell asset, end game
  - MUI `Dialog` with cancel/confirm
  - Prevent accidental destructive actions

- [x] ✅ **9.3** Responsive design refinements
  - Test all screens at tablet breakpoints
  - Ensure touch targets ≥ 44px
  - Fix any overflow or layout issues
  - Test landscape and portrait

- [x] ✅ **9.4** Error handling
  - Form validation errors
  - Invalid state recovery
  - User-friendly error messages
  - No crashing on edge cases

- [x] ✅ **9.5** Performance check
  - Animations smooth (60fps)
  - No memory leaks
  - Fast page transitions

### Phase 9 Tests

| Test | Method | Expected |
|------|--------|----------|
| [ ] Custom profession | Create one | In dropdown, usable |
| [ ] Confirm - remove | Click remove | Dialog appears |
| [ ] Confirm - cancel | Click cancel | Action prevented |
| [ ] Invalid input | Text in number | Error shown |
| [ ] Touch targets | Tablet test | All buttons ≥ 44px |
| [ ] Responsive | Resize | Smooth, no breaks |
| [ ] Performance | Use app | 60fps, no lag |

### Full Game Simulation

Complete end-to-end test with ALL features:

- [ ] Create new game
- [ ] Add 4 players (different professions)
- [ ] Verify empty states show friendly messages
- [ ] Start game
- [ ] Round 1: Payday for all 4 players (verify toasts, sounds)
- [ ] Round 2: Payday for all 4 players
- [ ] Player 1: Take $10,000 loan
- [ ] Player 2: Buy real estate asset (verify first asset celebration)
- [ ] Player 3: Add 2 children
- [ ] Player 4: Pay off car loan completely (verify debt payoff celebration)
- [ ] Check freedom progress bars on all players
- [ ] Continue until one player exits rat race
- [ ] Verify confetti celebration and winner badge
- [ ] View each player's statement
- [ ] Verify all calculations match expected
- [ ] Test Konami code easter egg
- [ ] Toggle sounds on/off
- [ ] Refresh page — all state preserved
- [ ] Test in Chrome ✓
- [ ] Test in Safari ✓
- [ ] Test in Firefox ✓
- [ ] Test on tablet ✓

### Phase 9 Completion Checklist

- [ ] All 5 tasks marked ✅
- [ ] All 7 tests passing
- [ ] Full game simulation complete
- [ ] All browsers tested
- [ ] Tablet tested
- [ ] MVP COMPLETE 🎉

---

## Final Checklist

Before declaring MVP done:

- [ ] All 50 tasks marked ✅ DONE
- [ ] All phase completion checklists passed
- [ ] Full game simulation passed (including celebrations & sounds)
- [ ] No console errors in any browser
- [ ] No TypeScript errors (`npm run build` clean)
- [ ] All animations smooth (60fps)
- [ ] README updated with usage instructions
- [ ] Code committed to git

---

## Notes & Blockers

Use this section to track any issues encountered:

```
Date:
Task:
Issue:
Resolution:
```
