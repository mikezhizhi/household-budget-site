// Nest Egg — router and interactions. The site is a single page with hash
// routes; state (plan, transactions, bills, goal savings) lives in
// localStorage on the visitor's own device and starts from the worked example.
import { CATEGORIES, SPENT, GOALS, BILLS, TRANSACTIONS, money, totalIncome } from "./data.js";
import { drawDonut, drawTrend, drawPlanBars } from "./charts.js";
import { viewOverview, viewPlanner, viewExpenses, viewGoals, viewBills, viewGuides } from "./views.js";

const app = document.getElementById("app");
const navLinks = [...document.querySelectorAll("nav a")];

const store = {
  load(key, fallback) {
    try {
      const raw = localStorage.getItem("nestegg:" + key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  },
  save(key, value) {
    try { localStorage.setItem("nestegg:" + key, JSON.stringify(value)); } catch { /* private mode */ }
  },
};

const state = {
  planned: store.load("planned", Object.fromEntries(CATEGORIES.map((c) => [c.id, c.planned]))),
  transactions: store.load("transactions", TRANSACTIONS),
  bills: store.load("bills", BILLS),
  goalSaved: store.load("goalSaved", Object.fromEntries(GOALS.map((g) => [g.id, g.saved]))),
  filter: "all",
};

const ROUTES = {
  "": () => viewOverview(state),
  "planner": () => viewPlanner(state),
  "expenses": () => viewExpenses(state),
  "goals": () => viewGoals(state),
  "bills": () => viewBills(state),
  "guides": () => viewGuides(state),
};

function route() {
  const hash = location.hash.replace(/^#\/?/, "").split("?")[0];
  const render = ROUTES[hash] || ROUTES[""];
  app.innerHTML = render();
  navLinks.forEach((a) => {
    const target = a.getAttribute("href").replace(/^#\/?/, "");
    a.classList.toggle("active", target === hash || (target === "" && hash === ""));
    if (target === hash || (target === "" && hash === "")) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  afterRender(hash);
  window.scrollTo(0, 0);
}

function afterRender(hash) {
  if (hash === "" || hash === undefined) {
    const donut = document.getElementById("donut");
    if (donut) drawDonut(donut, SPENT);
    const trend = document.getElementById("trend");
    if (trend) drawTrend(trend);
  }
  if (hash === "planner") {
    drawPlanBars(document.getElementById("plan-bars"), state.planned, SPENT);
    wirePlanner();
  }
  if (hash === "expenses") wireExpenses();
  if (hash === "goals") wireGoals();
  if (hash === "bills") wireBills();
}

function wirePlanner() {
  const sync = () => {
    const total = Object.values(state.planned).reduce((s, v) => s + v, 0);
    const remaining = totalIncome() - total;
    const stats = document.querySelectorAll(".stats .stat-value");
    if (stats[1]) stats[1].textContent = money(total);
    if (stats[2]) stats[2].textContent = money(remaining);
    const verdict = document.getElementById("plan-verdict");
    if (verdict) {
      verdict.textContent = remaining >= totalIncome() * 0.2
        ? "This plan saves 20% or more — right on target."
        : remaining >= 0
          ? "This plan saves under 20%. Try trimming eating out or fun first — small cuts there hurt least."
          : "This plan spends more than the family earns. Bring a category down until savings turn positive.";
    }
    drawPlanBars(document.getElementById("plan-bars"), state.planned, SPENT);
  };
  document.querySelectorAll("input[type=range][data-cat]").forEach((slider) => {
    slider.addEventListener("input", () => {
      state.planned[slider.dataset.cat] = Number(slider.value);
      const num = document.querySelector(`input[type=number][data-cat="${slider.dataset.cat}"]`);
      if (num) num.value = slider.value;
      sync();
    });
  });
  document.querySelectorAll("input[type=number][data-cat]").forEach((num) => {
    num.addEventListener("change", () => {
      state.planned[num.dataset.cat] = Math.max(0, Number(num.value) || 0);
      const slider = document.querySelector(`input[type=range][data-cat="${num.dataset.cat}"]`);
      if (slider) slider.value = state.planned[num.dataset.cat];
      sync();
    });
  });
  document.getElementById("save-plan").addEventListener("click", () => {
    store.save("planned", state.planned);
    document.getElementById("plan-status").textContent = "Saved — this plan is now the family's plan.";
  });
  document.getElementById("reset-plan").addEventListener("click", () => {
    const income = totalIncome();
    const needs = ["housing", "groceries", "transport", "health", "kids"];
    const wants = ["dining", "fun", "other"];
    const base = { housing: 1650, groceries: 720, transport: 480, health: 210, kids: 430, dining: 260, fun: 180, other: 220 };
    const scale = (income * 0.5) / needs.reduce((s, id) => s + base[id], 0);
    const wscale = (income * 0.3) / wants.reduce((s, id) => s + base[id], 0);
    for (const id of needs) state.planned[id] = Math.round(base[id] * scale / 10) * 10;
    for (const id of wants) state.planned[id] = Math.round(base[id] * wscale / 10) * 10;
    store.save("planned", state.planned);
    route();
    document.getElementById("plan-status").textContent = "Reset to the 50 / 30 / 20 split and saved.";
  });
}

function wireExpenses() {
  document.getElementById("add-expense").addEventListener("submit", (e) => {
    e.preventDefault();
    const desc = document.getElementById("tx-desc").value.trim();
    const cat = document.getElementById("tx-cat").value;
    const amount = Number(document.getElementById("tx-amount").value);
    if (!desc || !(amount > 0)) return;
    state.transactions.unshift({ date: "Nov 27", desc, cat, amount });
    store.save("transactions", state.transactions);
    document.getElementById("tx-status").textContent = `Added ${money(amount)} — ${desc}.`;
    route();
  });
  document.getElementById("tx-filter").addEventListener("change", (e) => {
    state.filter = e.target.value;
    route();
  });
  document.querySelectorAll(".tx-del").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.transactions.splice(Number(btn.dataset.i), 1);
      store.save("transactions", state.transactions);
      route();
    });
  });
}

function wireGoals() {
  document.querySelectorAll(".add-saving").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const amount = Number(form.querySelector("input").value);
      if (!(amount > 0)) return;
      const id = form.dataset.goal;
      state.goalSaved[id] = (state.goalSaved[id] || 0) + amount;
      store.save("goalSaved", state.goalSaved);
      route();
    });
  });
}

function wireBills() {
  document.querySelectorAll("input[data-bill]").forEach((box) => {
    box.addEventListener("change", () => {
      const i = Number(box.dataset.bill);
      state.bills[i].status = box.checked ? "paid" : "due";
      store.save("bills", state.bills);
      route();
    });
  });
}

window.addEventListener("hashchange", route);
window.addEventListener("resize", () => {
  const donut = document.getElementById("donut");
  if (donut) drawDonut(donut, SPENT);
  const trend = document.getElementById("trend");
  if (trend) drawTrend(trend);
  const bars = document.getElementById("plan-bars");
  if (bars) drawPlanBars(bars, state.planned, SPENT);
});

route();
window.__shotReady = true;
