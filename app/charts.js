// Nest Egg — canvas charts. No libraries: every chart is drawn from the
// household data with plain 2D canvas calls, and redraws when data changes.
import { CATEGORIES, SPENT, MONTHS, money } from "./data.js";

function setupCanvas(canvas, height) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.height = height + "px";
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, width, height };
}

// Donut of spending by category, with a centre total and a colour key.
export function drawDonut(canvas, spentByCat) {
  const { ctx, width, height } = setupCanvas(canvas, 260);
  const total = Object.values(spentByCat).reduce((s, v) => s + v, 0);
  const cx = width / 2, cy = height / 2, r = 92, inner = 58;
  let angle = -Math.PI / 2;
  for (const cat of CATEGORIES) {
    const value = spentByCat[cat.id] || 0;
    const sweep = (value / total) * Math.PI * 2;
    if (sweep <= 0) continue;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = cat.color;
    ctx.fill();
    angle += sweep;
  }
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = "#fffdf7";
  ctx.fill();
  ctx.fillStyle = "#22301f";
  ctx.font = "700 22px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText(money(total), cx, cy - 2);
  ctx.fillStyle = "#6b7268";
  ctx.font = "13px system-ui, sans-serif";
  ctx.fillText("spent so far", cx, cy + 20);
}

// Twelve-month grouped bars: income (green) against spending (amber).
export function drawTrend(canvas) {
  const { ctx, width, height } = setupCanvas(canvas, 280);
  const padL = 52, padB = 28, padT = 18, padR = 10;
  const plotW = width - padL - padR, plotH = height - padT - padB;
  const max = Math.max(...MONTHS.flatMap((m) => [m.income, m.spent])) * 1.08;
  const bw = plotW / MONTHS.length;
  const barW = Math.min(16, (bw - 8) / 2);

  ctx.strokeStyle = "#e3ddd0";
  ctx.fillStyle = "#6b7268";
  ctx.font = "12px system-ui, sans-serif";
  ctx.textAlign = "right";
  for (let g = 0; g <= 4; g++) {
    const y = padT + (plotH * g) / 4;
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(width - padR, y);
    ctx.stroke();
    const val = Math.round(max * (1 - g / 4));
    ctx.fillText("$" + val.toLocaleString("en-US"), padL - 8, y + 4);
  }

  MONTHS.forEach((m, i) => {
    const x0 = padL + i * bw + (bw - barW * 2 - 4) / 2;
    const hI = (m.income / max) * plotH;
    const hS = (m.spent / max) * plotH;
    ctx.fillStyle = "#1f6f4a";
    ctx.fillRect(x0, padT + plotH - hI, barW, hI);
    ctx.fillStyle = "#d99a2b";
    ctx.fillRect(x0 + barW + 4, padT + plotH - hS, barW, hS);
    ctx.fillStyle = "#22301f";
    ctx.textAlign = "center";
    ctx.fillText(m.m, padL + i * bw + bw / 2, height - 8);
  });

  // Legend, drawn above the chart.
  ctx.textAlign = "left";
  ctx.fillStyle = "#1f6f4a";
  ctx.fillRect(padL, 2, 12, 12);
  ctx.fillStyle = "#22301f";
  ctx.fillText("Income", padL + 18, 12);
  ctx.fillStyle = "#d99a2b";
  ctx.fillRect(padL + 90, 2, 12, 12);
  ctx.fillStyle = "#22301f";
  ctx.fillText("Spending", padL + 108, 12);
}

// Horizontal bars: planned vs spent per category, for the planner page.
export function drawPlanBars(canvas, plannedByCat, spentByCat) {
  const rowH = 44;
  const { ctx, width, height } = setupCanvas(canvas, CATEGORIES.length * rowH + 10);
  const labelW = 110, padR = 60;
  const plotW = width - labelW - padR;
  const max = Math.max(...CATEGORIES.map((c) => Math.max(plannedByCat[c.id] || 0, spentByCat[c.id] || 0))) * 1.05;
  ctx.font = "13px system-ui, sans-serif";
  CATEGORIES.forEach((cat, i) => {
    const y = 8 + i * rowH;
    const planned = plannedByCat[cat.id] || 0;
    const spent = spentByCat[cat.id] || 0;
    ctx.fillStyle = "#22301f";
    ctx.textAlign = "right";
    ctx.fillText(cat.label, labelW - 10, y + 15);
    ctx.fillStyle = "#e3ddd0";
    ctx.fillRect(labelW, y, plotW, 12);
    ctx.fillStyle = cat.color;
    ctx.fillRect(labelW, y, (planned / max) * plotW, 12);
    ctx.fillStyle = "#22301f";
    ctx.textAlign = "left";
    const planLabel = money(planned);
    const spentLabel = "spent " + money(spent);
    let lx = labelW + (planned / max) * plotW + 6;
    const widest = Math.max(ctx.measureText(planLabel).width, ctx.measureText(spentLabel).width);
    if (lx + widest > width - 4) lx = Math.max(labelW, width - 4 - widest);
    ctx.fillText(planLabel, lx, y + 11);
    ctx.fillStyle = "#8a6d1f";
    ctx.fillText(spentLabel, lx, y + 27);
    ctx.strokeStyle = "#c65d3b";
    ctx.lineWidth = 2;
    const sx = labelW + (spent / max) * plotW;
    ctx.beginPath();
    ctx.moveTo(sx, y - 2);
    ctx.lineTo(sx, y + 14);
    ctx.stroke();
    ctx.lineWidth = 1;
  });
}
