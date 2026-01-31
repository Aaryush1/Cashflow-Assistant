# Cashflow Assistant — MVP PRD

> **Product Requirements Document**
> A digital banker companion for the Cashflow board game.

---

## Problem Statement

When playing the Cashflow board game, someone must act as the banker — managing money, processing paychecks, tracking loans, and maintaining financial statements on paper. This manual bookkeeping:

- Slows down gameplay
- Leads to calculation errors
- Makes it hard to see everyone's status at a glance
- Creates no record of what happened during the game

## Solution

A **Banker Terminal** app that runs on a single device (tablet/laptop). A designated player operates it, processing transactions as they happen on the physical board. The app automates calculations, maintains accurate financial statements, and logs all transactions.

## Target User

- Cashflow board game players (1-4 players per session)
- One player designated as "banker" operates the app
- All players can view the dashboard

## Success Criteria

1. Players can complete a full game using only the app for banking (no paper statements)
2. All calculations are accurate (cashflow, loan payments, etc.)
3. Transaction history provides clear audit trail
4. Setup takes under 2 minutes

---

## Features

### Player Management

- Support for 1-4 players
- Player names and profession selection
- Starting cash calculated automatically: `Savings + Monthly Cashflow`

### Professions

The app includes the **12 official professions** from Cashflow 101:

| Profession | Salary | Total Expenses | Example Liabilities |
|------------|--------|----------------|---------------------|
| Doctor (MD) | $13,200 | $9,650 | $200k mortgage, $150k school loans |
| Lawyer | High | High | School loans, mortgage |
| Airline Pilot | High | High | No school loans |
| Engineer | Mid-High | Mid-High | Mortgage, car loan |
| Business Manager | Mid | Mid | Mortgage |
| Nurse | Mid | Mid | School loans |
| Police Officer | Mid | Mid | Mortgage |
| Teacher (K-12) | Low-Mid | Low-Mid | School loans |
| Mechanic | Low-Mid | Low-Mid | Mortgage |
| Truck Driver | Low | Low | Car loan |
| Secretary | Low | Low | Mortgage |
| Janitor | $1,600 | $950 | $20k mortgage |

> **Note**: Exact values for all professions will be entered from physical game cards. The app also supports **custom professions** for house rules or different editions.

Each profession card defines:
- **Salary** (monthly income from job)
- **Expenses breakdown**:
  - Taxes
  - Home Mortgage Payment
  - School Loan Payment
  - Car Loan Payment
  - Credit Card Payment
  - Other Expenses
  - Per-Child Expense (applied when children are added)
- **Starting Liabilities**:
  - Home Mortgage
  - School Loans
  - Car Loans
  - Credit Card Debt
- **Starting Savings** (initial cash in savings)

### Financial Statement Tracking

Each player has a complete financial statement, mirroring the physical game sheet:

**Income Section**
| Field | Description |
|-------|-------------|
| Salary | Monthly job income (from profession) |
| Interest/Dividends | Income from stocks, CDs, savings |
| Real Estate Income | Cashflow from rental properties |
| Business Income | Cashflow from business investments |
| **Total Income** | Sum of all income sources |

**Expense Section**
| Field | Description |
|-------|-------------|
| Taxes | Monthly tax payment |
| Home Mortgage | Monthly mortgage payment |
| School Loan Payment | Monthly school loan payment |
| Car Loan Payment | Monthly car payment |
| Credit Card Payment | Monthly credit card payment |
| Other Expenses | Miscellaneous monthly costs |
| Bank Loan Payment | Payment on bank loans taken during game |
| Per-Child Expense | Cost per child (× number of children) |
| **Total Expenses** | Sum of all expenses |

**Cashflow Calculation**
```
Monthly Cashflow = Total Income - Total Expenses
```

**Balance Sheet — Assets**
| Asset Type | Tracks |
|------------|--------|
| Savings | Cash in savings account |
| Stocks/Funds/CDs | Shares owned, cost basis |
| Real Estate | Properties owned, cost, down payment, cashflow |
| Business | Businesses owned, cost, cashflow |

**Balance Sheet — Liabilities**
| Liability Type | Tracks |
|----------------|--------|
| Home Mortgage | Remaining balance |
| School Loans | Remaining balance |
| Car Loans | Remaining balance |
| Credit Card Debt | Remaining balance |
| Bank Loans | Loans taken during game (10% of loan = monthly payment) |

### Banker Actions

| Action | What It Does |
|--------|--------------|
| **Payday** | Add Monthly Cashflow to player's cash |
| **Take Bank Loan** | Add loan amount to cash, add liability (payment = 10% of loan) |
| **Repay Bank Loan** | Subtract cash, remove liability |
| **Pay Off Liability** | Pay down mortgage, school loans, car loans, or credit cards |
| **Receive Cash** | Add cash (selling assets, receiving money) |
| **Pay Cash** | Subtract cash (doodads, charity, down payments) |
| **Add Child** | Add per-child expense to monthly expenses |
| **Buy Asset** | Add asset with cost, down payment, and cashflow |
| **Sell Asset** | Remove asset, add proceeds to cash |

### Transaction History

Every action is logged with full context:

```
[12:34:05] Player 1 (Doctor) — PAYDAY +$3,550
[12:35:22] Player 3 (Teacher) — TOOK BANK LOAN +$10,000 (payment: $1,000/mo)
[12:36:01] Player 2 (Engineer) — BOUGHT ASSET: 3BR/2BA House for $65,000 (down: $5,000, CF: +$200)
[12:37:45] Player 1 (Doctor) — PAID DOODAD -$500 (Jet ski)
[12:38:12] Player 4 (Janitor) — SOLD ASSET: Stock XYZ +$2,500
```

Requirements:
- Timestamped entries
- Player identification
- Action type and amounts
- Relevant context (asset names, loan terms, etc.)
- Scrollable log visible on dashboard
- Full history preserved for game review

### Dashboard

Overview of all players at a glance:
- Player name and profession
- Cash on hand
- Monthly cashflow (with positive/negative indicator)
- Passive income total
- Quick-select to view full statement or process action

---

## User Experience

### Wireframe

```
┌──────────────────────────────────────────────────────────────┐
│  CASHFLOW BANKER                                     [≡ Menu]│
├───────────────┬───────────────┬───────────────┬──────────────┤
│ ● Alex        │   Jordan      │   Sam         │   Riley      │
│   Doctor      │   Teacher     │   Engineer    │   Janitor    │
│   $12,350     │   $3,200      │   $8,100      │   $2,450     │
│   CF: +$3,550 │   CF: +$450   │   CF: +$1,200 │   CF: +$650  │
├───────────────┴───────────────┴───────────────┴──────────────┤
│                                                              │
│  Selected: Alex (Doctor)                                     │
│                                                              │
│  [Payday] [Bank Loan] [Pay Cash] [Buy Asset] [Statement ➔]  │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│  Transaction History                                         │
│  ────────────────────────────────────────────────────────    │
│  12:38 │ Riley    │ PAYDAY           │ +$650                 │
│  12:37 │ Sam      │ BOUGHT ASSET     │ Duplex (-$10,000)     │
│  12:35 │ Alex     │ TOOK LOAN        │ +$20,000              │
│  12:34 │ Jordan   │ PAYDAY           │ +$450                 │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

### Workflow

1. **Game Setup**: Create game, add 1-4 players, assign professions
2. **Auto-populate**: Financial statements fill from profession data
3. **Calculate Starting Cash**: `Savings + Monthly Cashflow` per player
4. **During Play**:
   - Banker selects active player
   - Chooses appropriate action
   - Enters any required values (loan amount, asset details, etc.)
   - App updates statement and logs transaction
5. **Win Condition**: Player's passive income exceeds total expenses → Exit the Rat Race!

### Key Screens

| Screen | Purpose |
|--------|---------|
| **Dashboard** | All players overview + transaction log |
| **Player Statement** | Full income/expense/balance sheet for one player |
| **Action Modal** | Context-specific form for each banker action |
| **Game Setup** | Create game, add players, select professions |
| **Profession Manager** | View built-in + create custom professions |

---

## Exit the Rat Race (Win Condition)

The ultimate goal of Cashflow is to escape the "rat race" — when your passive income exceeds your total expenses, you achieve financial freedom.

### Detection

The app continuously monitors each player's financial status:
```
Passive Income = Sum of all asset cashflows
Total Expenses = All monthly expenses (including children)

WIN CONDITION: Passive Income ≥ Total Expenses
```

### Progress Tracking

Each player card displays a "Freedom Progress" indicator:
- Visual progress bar showing `Passive Income / Total Expenses`
- Percentage display (e.g., "75% to freedom")
- Color gradient from red (0%) → yellow (50%) → green (100%+)

### Victory Celebration

When a player exits the rat race:
1. **Confetti explosion** fills the screen
2. **Victory banner** announces the achievement
3. **Player card** receives permanent "WINNER" badge
4. **Sound effect** plays (if sounds enabled)
5. **Transaction log** records the historic moment

### Competitive Elements

- Players sorted by proximity to freedom (optional)
- Crown icon on player with highest passive income
- "Leading" indicator in dashboard header

---

## UI Delight Features

The app includes thoughtful touches that make financial tracking feel rewarding and fun.

### Micro-Animations

| Element | Animation |
|---------|-----------|
| Cash values | Numbers roll up/down like a slot machine |
| Card selection | Gentle bounce effect |
| Receiving money | Green pulse radiates outward |
| Paying money | Quick red flash fades out |
| All number changes | Smooth transition from old → new value |

### Visual Feedback

| State | Visual |
|-------|--------|
| Healthy cashflow | Green border glow on player card |
| Tight cashflow | Yellow/warning border |
| Negative cashflow | Red border + subtle pulse/tremble |
| Zero debt achieved | Trophy badge on player card |
| Liability progress | Small progress ring on each debt item |

### Celebration Moments

| Trigger | Celebration |
|---------|-------------|
| Exit rat race | Full confetti + banner + sound |
| First asset purchased | Sparkle effect + "First investment!" toast |
| Debt fully paid off | Checkmark animation + toast |
| All debt eliminated | Trophy badge appears |
| Positive cashflow achieved | Green flash + encouraging message |
| Cash milestones ($10k, $50k, $100k) | Achievement toast |

### Personality & Humor

The app speaks with personality through varied action messages:

**Example Payday messages:**
- "Payday! The 9-to-5 delivers"
- "Salary deposited. The grind continues"
- "Direct deposit hits different"

**Example Bank Loan messages:**
- "The bank approves. They always do... with strings attached"
- "Loan secured. Remember: debt is a tool, not a lifestyle"

**Example Debt Payoff messages:**
- "Take that, 24% APR!" (credit card)
- "🎉 PAID IN FULL! One chain broken"

**Example Exit Rat Race messages:**
- "🐀➡️🚀 FREEDOM! You've escaped the rat race!"
- "Your money now works harder than you do"

### Transaction Log Polish

- Emoji prefixes: 💰 income, 💸 expense, 🏠 asset, 👶 child
- Relative timestamps: "just now", "2 min ago"
- Color-coded amounts: green (+), red (-), neutral (info)

### Sound Design (Optional)

All sounds toggleable via settings:

| Action | Sound |
|--------|-------|
| Payday | Cash register "cha-ching" |
| Pay cash | Coins dropping |
| Buy asset | Satisfying "stamp" |
| Exit rat race | Victory fanfare |

### Hidden Easter Eggs

| Trigger | Effect |
|---------|--------|
| Konami code (↑↑↓↓←→←→BA) | Secret surprise |
| Click logo 5 times | Hidden animation |
| Reach $1,000,000 cash | "Millionaire" badge |

---

## Out of Scope (Future Features)

- Deal Tracking: Log deals offered, purchased, and passed
- Market Board: Passed deals available for others to buy
- Multi-device Sync: Players view their own statements on phones
- Fast Track Gameplay: Big deals and dream purchases after escaping rat race
- Export/Import: Save game state, export history to CSV
- Undo/Redo: Reverse accidental transactions

---

## Acceptance Criteria

1. [ ] Can create a new game with 1-4 players
2. [ ] Can assign any of 12 professions or create custom profession
3. [ ] Financial statements auto-populate from profession data
4. [ ] Starting cash calculates correctly
5. [ ] All 9 banker actions work correctly and update statements
6. [ ] Cashflow recalculates automatically after any change
7. [ ] Transaction history logs every action with timestamp and context
8. [ ] Dashboard shows all players with key metrics
9. [ ] Player statement shows complete financial picture
10. [ ] App works on tablet-sized screens (primary) and desktop (secondary)
11. [ ] Exit rat race detected when passive income ≥ expenses
12. [ ] Victory celebration displays with confetti and banner
13. [ ] Freedom progress visible on each player card
14. [ ] UI animations provide satisfying feedback on actions
15. [ ] Action messages display with varied, personality-filled text
