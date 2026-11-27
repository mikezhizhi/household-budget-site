# Nest Egg — Household Budget Planner

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/mikezhizhi/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/mikezhizhi/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

A complete household budget site, built as plain static files that run in a browser with no network requests — on desktop and on a phone. The Rivera household's November 2026 budget is the worked example; every number is editable.

## What it covers

- **Overview** — income, spending, savings and what's left, a donut of spending by category, a 12-month income-vs-spending chart, savings-goal progress and bills still to pay.
- **Budget planner** — sliders and typed amounts per category, live totals, the 50 / 30 / 20 split, planned-vs-spent bars, a one-click reset to 50 / 30 / 20, and saving to the browser.
- **Expenses** — add a transaction in seconds, filter by category, delete mistakes, category totals.
- **Savings goals** — four goals with progress bars, monthly contributions and a form to add savings to any goal.
- **Bills** — every November bill with due date; tick one off when paid and the totals update.
- **Guides** — six short, practical budgeting guides in plain language.

All charts are drawn on canvas from the site's own data files — no libraries, no external requests, no placeholders. Every control does what it says.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/bounty/best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
