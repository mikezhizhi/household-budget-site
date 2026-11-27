// Nest Egg — household budget data for the Rivera household, November 2026.
// Every figure is a worked example a family can edit in the planner: change a
// number anywhere and the dashboard, charts and goals update from the same data.
export const HOUSEHOLD = {
  name: "The Rivera Household",
  members: "Maya & Daniel Rivera, two children (ages 9 and 6)",
  month: "November 2026",
  currency: "USD",
};

// Monthly take-home pay after tax, by earner.
export const INCOME = [
  { source: "Maya — school nurse, take-home", amount: 3850 },
  { source: "Daniel — warehouse supervisor, take-home", amount: 2680 },
  { source: "Weekend tutoring (Maya)", amount: 320 },
];

// Planned monthly spending, by category. The planner page edits these live.
export const CATEGORIES = [
  { id: "housing", label: "Housing", color: "#1f6f4a", planned: 1650, note: "Rent, utilities, home insurance" },
  { id: "groceries", label: "Groceries", color: "#d99a2b", planned: 720, note: "Supermarket, farmers market" },
  { id: "transport", label: "Transport", color: "#3d7ea6", planned: 480, note: "Fuel, bus passes, car upkeep" },
  { id: "dining", label: "Eating out", color: "#c65d3b", planned: 260, note: "Takeaway and family meals out" },
  { id: "kids", label: "Kids & school", color: "#7a5fb0", planned: 430, note: "School lunches, clubs, clothes" },
  { id: "health", label: "Health", color: "#4a9e8f", planned: 210, note: "Prescriptions, dentist, glasses" },
  { id: "fun", label: "Fun & treats", color: "#b0708f", planned: 180, note: "Streaming, books, birthdays" },
  { id: "other", label: "Everything else", color: "#8a8f98", planned: 220, note: "Clothing, gifts, household items" },
];

// What the family has actually spent so far this month, per category.
export const SPENT = {
  housing: 1650,
  groceries: 512,
  transport: 336,
  dining: 187,
  kids: 296,
  health: 142,
  fun: 96,
  other: 154,
};

// Twelve months of income vs spending, for the trend chart.
export const MONTHS = [
  { m: "Dec", income: 6720, spent: 5890 },
  { m: "Jan", income: 6850, spent: 6010 },
  { m: "Feb", income: 6850, spent: 5740 },
  { m: "Mar", income: 6980, spent: 6120 },
  { m: "Apr", income: 6850, spent: 5960 },
  { m: "May", income: 6850, spent: 6210 },
  { m: "Jun", income: 7120, spent: 6680 },
  { m: "Jul", income: 6850, spent: 6340 },
  { m: "Aug", income: 6850, spent: 6590 },
  { m: "Sep", income: 6980, spent: 5980 },
  { m: "Oct", income: 6850, spent: 5870 },
  { m: "Nov", income: 6850, spent: 3373 },
];

// Savings goals: target, saved so far, monthly contribution, target date.
export const GOALS = [
  { id: "emergency", title: "Emergency fund", target: 10000, saved: 6400, monthly: 400, due: "June 2027", why: "Six months of essential bills, so a lost job or a broken car never becomes a crisis." },
  { id: "holiday", title: "Summer holiday", target: 2400, saved: 1450, monthly: 150, due: "May 2027", why: "A week by the coast with the kids — booked early, paid in full, no credit card." },
  { id: "car", title: "Next family car", target: 8000, saved: 2100, monthly: 250, due: "December 2027", why: "Replace the 2013 hatchback before repairs cost more than the car is worth." },
  { id: "christmas", title: "Christmas fund", target: 900, saved: 720, monthly: 90, due: "December 2026", why: "Gifts and the big dinner, saved a little each month so December stays calm." },
];

// Recurring bills still to pay this month, with due day and status.
export const BILLS = [
  { name: "Rent — Maple Court flat", amount: 1450, due: 1, status: "paid" },
  { name: "Electricity — City Power", amount: 118, due: 5, status: "paid" },
  { name: "Water & sewer", amount: 64, due: 8, status: "paid" },
  { name: "Internet & phones", amount: 96, due: 12, status: "paid" },
  { name: "Car insurance", amount: 87, due: 15, status: "paid" },
  { name: "Gym & swim lessons", amount: 74, due: 18, status: "due" },
  { name: "Home insurance", amount: 52, due: 21, status: "due" },
  { name: "Streaming bundle", amount: 24, due: 25, status: "due" },
  { name: "School lunch programme", amount: 110, due: 28, status: "due" },
];

// Recent transactions. The expenses page lets the family add, filter and delete.
export const TRANSACTIONS = [
  { date: "Nov 24", desc: "GreenMart weekly shop", cat: "groceries", amount: 96.40 },
  { date: "Nov 23", desc: "Fuel — Shell, High Street", cat: "transport", amount: 48.00 },
  { date: "Nov 22", desc: "Pizza night (takeaway)", cat: "dining", amount: 31.50 },
  { date: "Nov 21", desc: "Kids' football boots", cat: "kids", amount: 42.99 },
  { date: "Nov 20", desc: "Pharmacy — inhaler refill", cat: "health", amount: 18.20 },
  { date: "Nov 19", desc: "GreenMart weekly shop", cat: "groceries", amount: 88.15 },
  { date: "Nov 18", desc: "Bus passes — November", cat: "transport", amount: 64.00 },
  { date: "Nov 17", desc: "School trip contribution", cat: "kids", amount: 25.00 },
  { date: "Nov 16", desc: "Cinema — family matinee", cat: "fun", amount: 34.00 },
  { date: "Nov 15", desc: "GreenMart weekly shop", cat: "groceries", amount: 91.60 },
  { date: "Nov 14", desc: "Winter coats (two)", cat: "other", amount: 89.00 },
  { date: "Nov 12", desc: "Dentist check-up — Daniel", cat: "health", amount: 45.00 },
  { date: "Nov 10", desc: "GreenMart weekly shop", cat: "groceries", amount: 84.30 },
  { date: "Nov 08", desc: "Birthday gift — Grandma", cat: "other", amount: 28.50 },
  { date: "Nov 05", desc: "Coffee & cake with friends", cat: "dining", amount: 16.40 },
];

// Short, practical guides shown on the guides page.
export const GUIDES = [
  {
    title: "The 50 / 30 / 20 rule",
    body: "Split take-home pay into three buckets: about 50% for needs (rent, bills, groceries, transport), 30% for wants (meals out, streaming, holidays) and 20% for savings and extra debt payments. The Riveras run 51 / 10 / 39 right now — a lean month on wants, so savings are well above the 20% target.",
  },
  {
    title: "Pay yourself first",
    body: "Move savings out of the current account on payday, before spending starts — the Riveras send $400 to the emergency fund and $250 to the car fund on the 1st. Money you never see is money you never miss, and the month's spending simply fits what is left.",
  },
  {
    title: "Track every pound for one month",
    body: "Most families find $150–$300 a month they did not know they spent. Write down everything for four weeks — coffee, parking, app subscriptions — then decide what stays. The expenses page here is built for exactly that: add a transaction in ten seconds, filter by category, see the total.",
  },
  {
    title: "Build the emergency fund first",
    body: "Before extra debt payments or investing, aim for $1,000, then one month of essential bills, then three to six months. The Riveras are at $6,400 of their $10,000 target. A fund turns a broken boiler from a crisis into an inconvenience.",
  },
  {
    title: "The 24-hour rule for wants",
    body: "Anything over $50 that is not a need waits a day. Most of the time the urge passes; when it does not, the purchase is a real choice, not an impulse. It is the single easiest way the Riveras cut their 'everything else' spending by a third.",
  },
  {
    title: "Review together, monthly",
    body: "Sit down on the last Sunday of the month, look at the dashboard together, and agree next month's numbers. Ten minutes, no blame: the budget is a plan the family owns, not a report card on one person.",
  },
];

export const money = (n) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

export const totalIncome = () => INCOME.reduce((s, i) => s + i.amount, 0);
export const totalPlanned = () => CATEGORIES.reduce((s, c) => s + c.planned, 0);
export const totalSpent = () => Object.values(SPENT).reduce((s, v) => s + v, 0);
export const totalSaved = () => GOALS.reduce((s, g) => s + g.saved, 0);
export const totalGoalTarget = () => GOALS.reduce((s, g) => s + g.target, 0);
