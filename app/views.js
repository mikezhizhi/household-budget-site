// Nest Egg — page views. Each route renders its section from the household
// data; main.js wires up the controls after the HTML lands in the page.
import {
  HOUSEHOLD, INCOME, CATEGORIES, SPENT, MONTHS, GOALS, BILLS,
  TRANSACTIONS, GUIDES, money, totalIncome, totalPlanned, totalSpent,
  totalSaved, totalGoalTarget,
} from "./data.js";

const pct = (a, b) => Math.round((a / b) * 100);

function statCard(label, value, sub, tone) {
  return `<div class="stat ${tone || ""}"><span class="stat-label">${label}</span>
    <strong class="stat-value">${value}</strong><span class="stat-sub">${sub}</span></div>`;
}

function categoryKey(cats) {
  return `<ul class="key">` + cats.map((c) =>
    `<li><span class="swatch" style="background:${c.color}"></span>${c.label}
     <b>${money(SPENT[c.id])}</b> of ${money(c.planned)}</li>`).join("") + `</ul>`;
}

export function viewOverview(state) {
  const income = totalIncome();
  const planned = totalPlanned();
  const spent = totalSpent();
  const left = income - spent;
  const saved = income - planned;
  const goalPct = pct(totalSaved(), totalGoalTarget());
  return `
  <section class="hero">
    <div>
      <p class="eyebrow">${HOUSEHOLD.month} · ${HOUSEHOLD.name}</p>
      <h1>Every dollar has a job.</h1>
      <p class="lede">The Riveras' November budget at a glance: what came in, what went out,
      what is left, and what the family is saving for — all in one place, updated
      as the month goes on.</p>
      <p class="hero-actions"><a class="btn primary" href="#/planner">Plan this month</a>
      <a class="btn" href="#/expenses">Add an expense</a></p>
    </div>
    <div class="hero-card">
      <span class="stat-label">Left to spend</span>
      <strong class="hero-left">${money(left)}</strong>
      <span class="stat-sub">of ${money(income)} income · ${pct(left, income)}% unspent</span>
      <div class="meter"><span style="width:${pct(spent, income)}%"></span></div>
      <p class="fine">Spent ${money(spent)} of ${money(planned)} planned · on track</p>
    </div>
  </section>

  <section class="stats">
    ${statCard("Income this month", money(income), INCOME.length + " sources", "good")}
    ${statCard("Spent so far", money(spent), pct(spent, planned) + "% of plan used")}
    ${statCard("Planned savings", money(saved), pct(saved, income) + "% of income", "good")}
    ${statCard("Saved for goals", money(totalSaved()), goalPct + "% of " + money(totalGoalTarget()) + " target", "good")}
  </section>

  <section class="grid two">
    <article class="card">
      <h2>Where the money went</h2>
      <p class="card-sub">Spending so far in November, by category.</p>
      <canvas id="donut" aria-label="Donut chart of spending by category"></canvas>
      ${categoryKey(CATEGORIES)}
    </article>
    <article class="card">
      <h2>Income vs spending — 12 months</h2>
      <p class="card-sub">The family has spent less than it earned in every month this year.</p>
      <canvas id="trend" aria-label="Bar chart of monthly income against spending"></canvas>
      <p class="callout">Best month: <b>February</b> — ${money(6850 - 5740)} saved.
      Tightest: <b>June</b> — holiday spending pushed costs to ${money(6680)}.</p>
    </article>
  </section>

  <section class="grid two">
    <article class="card">
      <h2>Savings goals</h2>
      <p class="card-sub">${money(totalSaved())} saved across ${GOALS.length} goals.</p>
      ${GOALS.slice(0, 3).map((g) => `
        <div class="goal">
          <div class="goal-head"><strong>${g.title}</strong><span>${money(g.saved)} of ${money(g.target)}</span></div>
          <div class="meter"><span style="width:${pct(g.saved, g.target)}%"></span></div>
          <p class="fine">${pct(g.saved, g.target)}% · ${money(g.monthly)}/month · due ${g.due}</p>
        </div>`).join("")}
      <p><a class="btn" href="#/goals">All savings goals →</a></p>
    </article>
    <article class="card">
      <h2>Bills still to pay</h2>
      <p class="card-sub">${BILLS.filter((b) => b.status === "due").length} of ${BILLS.length} bills left this month.</p>
      <ul class="bills">
        ${BILLS.filter((b) => b.status === "due").map((b) => `
          <li><span>${b.name}</span><b>${money(b.amount)}</b><em>due ${b.due} Nov</em></li>`).join("")}
      </ul>
      <p><a class="btn" href="#/bills">All bills &amp; reminders →</a></p>
    </article>
  </section>

  <section class="card wide">
    <h2>Start with the 50 / 30 / 20 rule</h2>
    <p>Needs about 50% of take-home pay, wants about 30%, savings and debt about 20%.
    The Riveras currently run <b>51% needs / 10% wants / 39% savings</b> — a tight month
    on wants, so the savings rate is strong. <a href="#/guides">Six short guides →</a></p>
  </section>`;
}

export function viewPlanner(state) {
  const income = totalIncome();
  const planned = state.planned;
  const total = Object.values(planned).reduce((s, v) => s + v, 0);
  const remaining = income - total;
  return `
  <section class="page-head">
    <p class="eyebrow">Budget planner</p>
    <h1>Plan November, dollar by dollar.</h1>
    <p class="lede">Move the sliders or type a number. The totals, the 50 / 30 / 20 split
    and the chart update as you go. Nothing is saved until you press
    <b>Save this plan</b> — your plan lives in this browser.</p>
  </section>

  <section class="stats">
    ${statCard("Monthly income", money(income), "after tax, all earners", "good")}
    ${statCard("Planned spending", money(total), pct(total, income) + "% of income")}
    ${statCard("Left for savings", money(remaining), pct(Math.max(remaining, 0), income) + "% of income", remaining >= 0 ? "good" : "bad")}
  </section>

  <section class="grid two">
    <article class="card">
      <h2>Set each category</h2>
      <p class="card-sub">Drag a slider or type an amount. The red tick on the chart is what you have spent so far.</p>
      ${CATEGORIES.map((c) => `
        <div class="plan-row">
          <label for="plan-${c.id}"><span class="swatch" style="background:${c.color}"></span>${c.label}
            <span class="fine">${c.note}</span></label>
          <div class="plan-controls">
            <input type="range" id="plan-${c.id}" data-cat="${c.id}" min="0" max="2000" step="10" value="${planned[c.id]}">
            <span class="plan-amount">$<input type="number" data-cat="${c.id}" value="${planned[c.id]}" min="0" step="10" aria-label="${c.label} planned amount"></span>
          </div>
          <p class="fine">Spent so far: ${money(SPENT[c.id])} · ${money(Math.max(planned[c.id] - SPENT[c.id], 0))} left in this category</p>
        </div>`).join("")}
      <p class="plan-actions">
        <button class="btn primary" id="save-plan">Save this plan</button>
        <button class="btn" id="reset-plan">Reset to 50 / 30 / 20</button>
        <span class="fine" id="plan-status" role="status"></span>
      </p>
    </article>
    <article class="card">
      <h2>Planned vs spent</h2>
      <p class="card-sub">Bars are the plan; the red tick is what is already spent.</p>
      <canvas id="plan-bars" aria-label="Bar chart of planned spending against spending so far"></canvas>
      <h3>The 50 / 30 / 20 split</h3>
      <p class="fine">Needs (housing, groceries, transport, health, kids): <b>${money(planned.housing + planned.groceries + planned.transport + planned.health + planned.kids)}</b> ·
      Wants (eating out, fun, other): <b>${money(planned.dining + planned.fun + planned.other)}</b> ·
      Savings: <b>${money(remaining)}</b></p>
      <p class="callout" id="plan-verdict">${remaining >= income * 0.2
        ? "This plan saves 20% or more — right on target."
        : remaining >= 0
          ? "This plan saves under 20%. Try trimming eating out or fun first — small cuts there hurt least."
          : "This plan spends more than the family earns. Bring a category down until savings turn positive."}</p>
    </article>
  </section>`;
}

export function viewExpenses(state) {
  const txs = state.transactions;
  const total = txs.reduce((s, t) => s + t.amount, 0);
  const cats = [{ id: "all", label: "All categories" }, ...CATEGORIES];
  return `
  <section class="page-head">
    <p class="eyebrow">Expenses</p>
    <h1>Every dollar, written down.</h1>
    <p class="lede">Add what the family spends as it happens. Filter by category, delete a
    mistake, and watch the month's total stay honest. ${txs.length} transactions
    recorded, ${money(total)} in total.</p>
  </section>

  <section class="grid two">
    <article class="card">
      <h2>Add an expense</h2>
      <form id="add-expense">
        <label>Description <input type="text" id="tx-desc" required maxlength="60" placeholder="e.g. GreenMart weekly shop"></label>
        <label>Category
          <select id="tx-cat">${CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join("")}</select>
        </label>
        <label>Amount ($) <input type="number" id="tx-amount" required min="0.01" step="0.01" placeholder="0.00"></label>
        <button class="btn primary" type="submit">Add expense</button>
        <span class="fine" id="tx-status" role="status"></span>
      </form>
      <h3>Spending by category</h3>
      <ul class="key">
        ${CATEGORIES.map((c) => {
          const sum = txs.filter((t) => t.cat === c.id).reduce((s, t) => s + t.amount, 0);
          return `<li><span class="swatch" style="background:${c.color}"></span>${c.label}<b>${money(sum)}</b></li>`;
        }).join("")}
      </ul>
    </article>
    <article class="card">
      <h2>November transactions</h2>
      <p class="card-sub">Newest first. <label class="filter">Show
        <select id="tx-filter">${cats.map((c) => `<option value="${c.id}" ${state.filter === c.id ? "selected" : ""}>${c.label}</option>`).join("")}</select></label></p>
      <ul class="tx-list">
        ${txs.filter((t) => state.filter === "all" || t.cat === state.filter).map((t, i) => {
          const cat = CATEGORIES.find((c) => c.id === t.cat);
          return `<li><span class="swatch" style="background:${cat.color}"></span>
            <span class="tx-desc">${t.desc}<em>${t.date} · ${cat.label}</em></span>
            <b>${money(t.amount)}</b>
            <button class="tx-del" data-i="${i}" aria-label="Delete ${t.desc}">×</button></li>`;
        }).join("") || `<li class="fine">No transactions in this category yet.</li>`}
      </ul>
      <p class="fine">Tip: a transaction you delete here is gone for good — the monthly total updates at once.</p>
    </article>
  </section>`;
}

export function viewGoals(state) {
  const goals = GOALS.map((g) => ({ ...g, saved: state.goalSaved[g.id] ?? g.saved }));
  const saved = goals.reduce((s, g) => s + g.saved, 0), target = totalGoalTarget();
  return `
  <section class="page-head">
    <p class="eyebrow">Savings goals</p>
    <h1>What the family is saving for.</h1>
    <p class="lede">${money(saved)} saved of a ${money(target)} target — ${pct(saved, target)}% of the way there.
    Add a contribution to any goal and the progress bar moves at once.</p>
  </section>

  <section class="stats">
    ${statCard("Total saved", money(saved), pct(saved, target) + "% of all goals", "good")}
    ${statCard("Monthly contributions", money(goals.reduce((s, g) => s + g.monthly, 0)), "across " + goals.length + " goals")}
    ${statCard("Next goal due", "Christmas fund", money(900 - 720) + " to go by December")}
  </section>

  <section class="grid two">
    ${GOALS.map((g) => ({ ...g, saved: state.goalSaved[g.id] ?? g.saved })).map((g) => `
    <article class="card goal-card">
      <h2>${g.title}</h2>
      <p class="card-sub">${g.why}</p>
      <div class="goal-head"><strong>${money(g.saved)}</strong><span>of ${money(g.target)} · due ${g.due}</span></div>
      <div class="meter big"><span style="width:${pct(g.saved, g.target)}%"></span></div>
      <p class="fine">${pct(g.saved, g.target)}% saved · ${money(g.target - g.saved)} to go · ${money(g.monthly)} a month</p>
      <form class="add-saving" data-goal="${g.id}">
        <label>Add to this goal ($) <input type="number" min="1" step="1" required placeholder="50"></label>
        <button class="btn" type="submit">Add saving</button>
      </form>
    </article>`).join("")}
  </section>
  <section class="card wide">
    <h2>How the goals are funded</h2>
    <p>On the 1st of every month, payday moves ${money(goals.reduce((s, g) => s + g.monthly, 0))} out of the
    current account automatically — ${goals.map((g) => `${money(g.monthly)} to ${g.title.toLowerCase()}`).join(", ")}.
    The emergency fund comes first: once it reaches ${money(10000)}, its ${money(400)} a month rolls into the car fund.</p>
  </section>`;
}

export function viewBills(state) {
  const bills = state.bills;
  const due = bills.filter((b) => b.status === "due");
  const dueTotal = due.reduce((s, b) => s + b.amount, 0);
  const paidTotal = bills.filter((b) => b.status === "paid").reduce((s, b) => s + b.amount, 0);
  return `
  <section class="page-head">
    <p class="eyebrow">Bills &amp; reminders</p>
    <h1>Nothing due gets missed.</h1>
    <p class="lede">${money(dueTotal)} still to pay in November, across ${due.length} bills.
    Tick a bill off when it is paid and the totals update.</p>
  </section>

  <section class="stats">
    ${statCard("Still to pay", money(dueTotal), due.length + " bills left")}
    ${statCard("Already paid", money(paidTotal), (bills.length - due.length) + " bills paid", "good")}
    ${statCard("Next bill due", "Gym & swim lessons", money(74) + " · 18 November")}
  </section>

  <section class="card wide">
    <h2>November bills</h2>
    <ul class="bills big">
      ${bills.map((b, i) => `
        <li class="${b.status}">
          <input type="checkbox" data-bill="${i}" ${b.status === "paid" ? "checked" : ""} aria-label="Mark ${b.name} as paid">
          <span class="bill-name">${b.name}<em>due ${b.due} November</em></span>
          <b>${money(b.amount)}</b>
          <span class="bill-status">${b.status === "paid" ? "Paid ✓" : "Due"}</span>
        </li>`).join("")}
    </ul>
    <p class="fine">Rent, electricity and water are paid by direct debit on the 1st, 5th and 8th.
    The rest are marked here by hand so the family always knows what is left.</p>
  </section>`;
}

export function viewGuides() {
  return `
  <section class="page-head">
    <p class="eyebrow">Guides</p>
    <h1>Budgeting, in plain language.</h1>
    <p class="lede">Six short guides the Riveras actually use — no jargon, no lectures,
    just what works for a family keeping its budget.</p>
  </section>
  <section class="grid two">
    ${GUIDES.map((g) => `
    <article class="card"><h2>${g.title}</h2><p>${g.body}</p></article>`).join("")}
  </section>
  <section class="card wide">
    <h2>About this site</h2>
    <p><b>Nest Egg</b> is a household budget planner built as plain static files — it runs
    entirely in your browser, stores your plan and transactions on your own device,
    and sends nothing anywhere. The Rivera household is a worked example: edit the
    numbers in the planner, add your own expenses, set your own goals, and the whole
    site follows your figures. Figures shown are November 2026.</p>
  </section>`;
}
