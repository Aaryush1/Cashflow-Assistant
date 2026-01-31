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
| 3. Dashboard | 🔄 In Progress | 0/5 |
| 4. Banker Actions | 🔲 Not Started | 0/3 |
| 5. Transaction History | 🔲 Not Started | 0/4 |
| 6. Financial Statement | 🔲 Not Started | 0/5 |
| 7. Polish | 🔲 Not Started | 0/5 |
| **Total** | | **10/32** |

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

- [ ] 🔄 **3.1** Build `/game` page layout
  - Create `src/app/game/page.tsx`
  - Layout: player grid (top), action area (middle), transaction log (bottom)
  - Redirect to `/setup` if no active game

- [ ] 🔲 **3.2** Create `PlayerCard` component
  - Create `src/components/PlayerCard.tsx`
  - Props: `player`, `isSelected`, `onSelect`
  - Display: name, profession, cash, cashflow
  - Visual highlight when selected

- [ ] 🔲 **3.3** Create `CashflowIndicator` component
  - Create `src/components/CashflowIndicator.tsx`
  - Props: `amount`
  - Green + "+" prefix for positive
  - Red for negative
  - Use MUI theme colors

- [ ] 🔲 **3.4** Implement player selection
  - Click card → update `currentPlayerId` in store
  - Selected card visually distinct (border, background)
  - Persist selection in store

- [ ] 🔲 **3.5** Display all players in responsive grid
  - MUI `Grid` component
  - 4 columns on desktop, 2 on tablet, 1 on mobile
  - Cards evenly sized

### Phase 3 Tests

| Test | Method | Expected |
|------|--------|----------|
| [ ] Dashboard renders | Navigate `/game` | Players visible |
| [ ] Player data correct | Visual check | Matches store |
| [ ] Positive CF green | Player with CF > 0 | Green, "+" prefix |
| [ ] Negative CF red | Player with CF < 0 | Red, no "+" |
| [ ] Selection works | Click card | Highlights, store updates |
| [ ] Selection persists | Select, refresh | Same player selected |
| [ ] Responsive grid | Resize window | Columns adjust |

### Phase 3 Completion Checklist

- [ ] All 5 tasks marked ✅
- [ ] All 7 tests passing
- [ ] Browser check: Card layout in Chrome, Safari, Firefox
- [ ] Device check: Tablet landscape + portrait
- [ ] Ready for Phase 4

---

## Phase 4: Banker Actions

**Goal**: All 9 banker actions functional with modal forms.

- [ ] 🔲 **4.1** Create `ActionButtons` component
  - Create `src/components/ActionButtons.tsx`
  - Grid of 9 buttons (one per action)
  - Disabled if no player selected
  - Each opens appropriate modal

- [ ] 🔲 **4.2** Build `ActionModal` with all forms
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

- [ ] 🔲 **4.3** Connect all actions to Zustand store
  - Wire each form submit to appropriate store action
  - Close modal on success
  - Show error if action fails (insufficient funds, etc.)
  - Verify calculations are correct

### Phase 4 Tests

| Test | Method | Expected |
|------|--------|----------|
| [ ] Buttons render | Select player | 9 buttons visible |
| [ ] Payday correct | Click Payday | Cash += cashflow |
| [ ] Take loan | $10k loan | Cash +$10k, liability +$10k, expense +$1k |
| [ ] Repay loan | Repay $5k | Cash -$5k, liability -$5k, expense -$500 |
| [ ] Repay blocked | Repay > cash | Error or prevented |
| [ ] Pay off liability | Pay $20k mortgage | Cash -$20k, balance -$20k |
| [ ] Full payoff | Pay entire car loan | Balance=0, payment=0 |
| [ ] Pay cash | $500 "Doodad" | Cash -$500, logged |
| [ ] Pay cash blocked | Pay > cash | Error or prevented |
| [ ] Receive cash | $1k "Gift" | Cash +$1k, logged |
| [ ] Add child | Click add | Children +1, expense increases |
| [ ] Buy asset | House $50k/$5k down/$200 CF | Cash -$5k, asset added |
| [ ] Buy blocked | Down > cash | Error or prevented |
| [ ] Sell asset | Sell for $60k | Cash +$60k, asset removed |
| [ ] Modal closes | Complete action | Modal closes, dashboard updates |

### Phase 4 Calculation Verification

Using Doctor profession ($13,200 salary, $9,650 expenses, $3,550 cashflow):

- [ ] Starting cashflow = $3,550 ✓
- [ ] After payday: cash increases by exactly $3,550 ✓
- [ ] Take $10k loan → cashflow = $2,550 ✓
- [ ] Buy asset +$500 CF → cashflow = $3,050 ✓

### Phase 4 Completion Checklist

- [ ] All 3 tasks marked ✅
- [ ] All 15 tests passing
- [ ] Calculation verification passing
- [ ] Browser check: Modal interactions in Chrome, Safari, Firefox
- [ ] Device check: Modal usable on tablet, keyboard doesn't obscure
- [ ] Ready for Phase 5

---

## Phase 5: Transaction History

**Goal**: Scrollable log of all game transactions.

- [ ] 🔲 **5.1** Create `TransactionLog` component
  - Create `src/components/TransactionLog.tsx`
  - Props: `transactions`, optional `limit`
  - MUI `List` or `Table` component
  - Each row: time, player, action, amount

- [ ] 🔲 **5.2** Add to dashboard layout
  - Position at bottom of `/game` page
  - Allocate appropriate height (scrollable)
  - Header: "Transaction History"

- [ ] 🔲 **5.3** Format timestamps and amounts
  - Create/use `src/utils/formatting.ts`
  - Time: "12:34" format
  - Amount: "$1,000" or "-$500" format
  - Apply formatting in component

- [ ] 🔲 **5.4** Implement auto-scroll to latest
  - Newest transactions at bottom
  - Auto-scroll when new transaction added
  - `useEffect` + `scrollIntoView` or ref

### Phase 5 Tests

| Test | Method | Expected |
|------|--------|----------|
| [ ] Log renders | View dashboard | Log section visible |
| [ ] Actions logged | Perform actions | Each creates entry |
| [ ] Time format | Visual check | "12:34" format |
| [ ] Amount format | Visual check | "$1,000" format |
| [ ] Player shown | Visual check | Entry shows player name |
| [ ] Description shown | Visual check | "Payday", "Bank loan", etc. |
| [ ] Auto-scroll | Add many transactions | Latest visible |
| [ ] History persists | Refresh page | All transactions still there |
| [ ] Chronological | Visual check | Newest at bottom |

### Phase 5 Completion Checklist

- [ ] All 4 tasks marked ✅
- [ ] All 9 tests passing
- [ ] Browser check: Scrolling in Chrome, Safari, Firefox
- [ ] Device check: Touch-scrollable on tablet
- [ ] Ready for Phase 6

---

## Phase 6: Financial Statement

**Goal**: Detailed view of individual player's finances.

- [ ] 🔲 **6.1** Build `/statement/[playerId]` page
  - Create `src/app/statement/[playerId]/page.tsx`
  - Dynamic route with player ID param
  - Fetch player from store by ID
  - 404 or redirect if player not found

- [ ] 🔲 **6.2** Create `StatementView` component
  - Create `src/components/StatementView.tsx`
  - Props: `player`
  - Structured layout matching physical game sheet

- [ ] 🔲 **6.3** Display income and expenses sections
  - Income: Salary, passive income (itemized), total
  - Expenses: All 8 categories, total
  - Use MUI `Table` or structured `List`

- [ ] 🔲 **6.4** Display assets and liabilities
  - Assets: List with name, cost, cashflow each
  - Liabilities: List with type, balance each
  - Show totals for each section

- [ ] 🔲 **6.5** Add navigation and cashflow display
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

## Phase 7: Polish

**Goal**: Final polish, edge cases, and full game test.

- [ ] 🔲 **7.1** Add profession manager
  - View all built-in professions
  - Create custom profession form
  - Save custom professions to store/localStorage

- [ ] 🔲 **7.2** Add confirmation dialogs
  - Confirm before: remove player, sell asset, end game
  - MUI `Dialog` with cancel/confirm
  - Prevent accidental destructive actions

- [ ] 🔲 **7.3** Add empty states
  - No players added: "Add players to begin"
  - No assets: "No assets yet"
  - No transactions: "No transactions yet"
  - Helpful, non-scary messaging

- [ ] 🔲 **7.4** Responsive design refinements
  - Test all screens at tablet breakpoints
  - Ensure touch targets ≥ 44px
  - Fix any overflow or layout issues
  - Test landscape and portrait

- [ ] 🔲 **7.5** Error handling
  - Form validation errors
  - Invalid state recovery
  - User-friendly error messages
  - No crashing on edge cases

### Phase 7 Tests

| Test | Method | Expected |
|------|--------|----------|
| [ ] Custom profession | Create one | In dropdown, usable |
| [ ] Confirm - remove | Click remove | Dialog appears |
| [ ] Confirm - cancel | Click cancel | Action prevented |
| [ ] Empty - no players | New game | Message shown |
| [ ] Empty - no assets | Player view | Message shown |
| [ ] Empty - no transactions | New game | Message shown |
| [ ] Invalid input | Text in number | Error shown |
| [ ] Touch targets | Tablet test | All buttons ≥ 44px |
| [ ] Responsive | Resize | Smooth, no breaks |

### Full Game Simulation

Complete end-to-end test:

- [ ] Create new game
- [ ] Add 4 players (different professions)
- [ ] Start game
- [ ] Round 1: Payday for all 4 players
- [ ] Round 2: Payday for all 4 players
- [ ] Player 1: Take $10,000 loan
- [ ] Player 2: Buy real estate asset
- [ ] Player 3: Add 2 children
- [ ] Player 4: Pay off car loan
- [ ] View each player's statement
- [ ] Verify all calculations match expected
- [ ] Refresh page — all state preserved
- [ ] Test in Chrome ✓
- [ ] Test in Safari ✓
- [ ] Test in Firefox ✓
- [ ] Test on tablet ✓

### Phase 7 Completion Checklist

- [ ] All 5 tasks marked ✅
- [ ] All 9 tests passing
- [ ] Full game simulation complete
- [ ] All browsers tested
- [ ] Tablet tested
- [ ] MVP COMPLETE 🎉

---

## Final Checklist

Before declaring MVP done:

- [ ] All 32 tasks marked ✅ DONE
- [ ] All phase completion checklists passed
- [ ] Full game simulation passed
- [ ] No console errors in any browser
- [ ] No TypeScript errors (`npm run build` clean)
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
