// Drawings generated from data. Rules: 4.1–4.4 (clock), 8.2 (mobile clock), 8.4 (mobile timelines).

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const f = (n) => +n.toFixed(2);

/**
 * Clock hero from a data-clock tag: "YYYY-MM/Nmo".
 * Big ring = the year, ticks at 12/3/6/9, hand at the start month (January at 12).
 * Accent ring diameter = min(200, 40 + 10 × months). Thin centre rings = years since 2018 (2018 = year one).
 * Desktop values: cx 1150, cy 440, R 230. variant "side" = project pages (ring only, sized in CSS, above Year / Type).
 */
export function clock(tag, variant = "full") {
  const m = /^(\d{4})-(\d{2})\/(\d+)mo$/.exec(tag || "");
  if (!m) throw new Error(`Bad data-clock tag: ${tag}`);
  const year = +m[1], month = +m[2], months = +m[3];
  const cx = 1150, cy = 440, R = 230;
  const ang = ((month - 1) / 12) * 360 - 90;
  const rad = (ang * Math.PI) / 180;
  const tx = cx + R * Math.cos(rad), ty = cy + R * Math.sin(rad);
  const accentD = Math.min(200, 40 + 10 * months);
  const rings = Math.max(0, year - 2018 + 1);

  let s = "";
  for (let i = 0; i < rings; i++) s += `<circle class="ck-thin" cx="${cx}" cy="${cy}" r="${(36 + 32 * i) / 2}"/>`;
  s += `<circle class="ck-ring" cx="${cx}" cy="${cy}" r="${R}"/>`;
  for (const [x, y] of [[cx, cy - R], [cx + R, cy], [cx, cy + R], [cx - R, cy]]) s += `<circle class="ck-dot" cx="${x}" cy="${y}" r="3"/>`;
  s += `<line class="ck-hand" x1="${cx}" y1="${cy}" x2="${f(tx)}" y2="${f(ty)}"/>`;
  s += `<circle class="ck-dot" cx="${cx}" cy="${cy}" r="6"/>`;
  s += `<circle class="ck-acc" cx="${f(tx)}" cy="${f(ty)}" r="${accentD / 2}"/>`;
  s += `<circle class="ck-accdot" cx="${f(tx)}" cy="${f(ty)}" r="9"/>`;
  // How far the accent ring pokes above the big ring, as a share of its diameter (project pages shrink to fit it)
  const over = Math.max(0, accentD / 2 - (ty - (cy - R))) / (2 * R);
  return `<div class="clock clock--${variant}" aria-hidden="true" data-clock="${esc(tag)}"><svg viewBox="${variant === "side" ? `${cx - R} ${cy - R} ${2 * R} ${2 * R}` : "0 0 1440 900"}" focusable="false"${variant === "side" ? ` style="--over:${f(over)}"` : ""}>${s}</svg></div>`;
}

// ---------- 3-year roadmap (Fig. 03c) ----------

const ring = (cls = "") => `<span class="rm-ring ${cls}"></span>`;
const chip = (c) => `<span class="chip">${esc(c)}</span>`;

export function roadmap(d) {
  const n = d.quarters.length;
  const cell = (i, inner = "", extra = "") => `<span class="rm-cell${i >= d.openFrom ? " is-open" : ""} ${extra}">${inner}</span>`;
  const row = (label, cellFn, h, cls = "") =>
    `<div class="rm-row ${cls}" style="--h:${h}px"><span class="rm-lab">${esc(label)}</span>${d.quarters.map((_, i) => cellFn(i)).join("")}</div>`;

  const L = d.legend;
  const legend = `<div class="legend">
    <span class="lg"><span class="rm-ring rm-ring--s"></span>${esc(L.milestone)}</span>
    <span class="lg"><span class="bx"></span>${esc(L.benefit)}</span>
    <span class="lg lg--group"><span class="m dim">${esc(L.areaLabel)}</span>${L.areas.map((a) => `<span class="lg">${chip(a.code)}<span>${esc(a.name)}</span></span>`).join("")}</span>
    <span class="lg">${chip(L.migration.code)}<span>${esc(L.migration.name)}</span></span>
    <span class="lg"><span class="cut-key"></span>${esc(L.cutoff)}</span>
  </div>`;

  const years = `<div class="rm-years">${d.years.map((y, i) => `<span class="m" style="grid-column:span ${y.span}">${esc(y.label)}</span>`).join("")}</div>`;
  const qs = `<div class="rm-qs">${d.quarters.map((q) => `<span class="m dim">${esc(q)}</span>`).join("")}</div>`;

  const lanes = d.lanes;
  const moments = row(lanes.moments.label, (i) => {
    const mark = lanes.moments.marks[i];
    if (!mark) return cell(i);
    const glyph = mark === "Finish" ? `<span class="rm-fin"></span>` : `<span class="rm-rel"><span class="rm-ring rm-ring--l"></span><span class="rm-reldot"></span></span>`;
    return cell(i, `${glyph}<span class="m">${esc(mark)}</span>`, "rm-center");
  }, 64, "rm-row--m");
  const milestones = row(lanes.milestones.label, (i) => cell(i, ring("rm-ring--m").repeat(lanes.milestones.counts[i]), "rm-wrap"), 120);
  const benefit = row(lanes.benefit.label, (i) => cell(i, `<span class="bx"></span>`.repeat(lanes.benefit.counts[i]), "rm-wrap"), 64);
  const areas = row(lanes.areas.label, (i) => cell(i, (lanes.areas.cells[i] || []).map(chip).join(""), "rm-wrap"), 150);
  const migration = row(lanes.migration.label, (i) => cell(i, chip(L.migration.code).repeat(lanes.migration.counts[i]), "rm-wrap"), 72);
  const waves = `<div class="rm-row rm-row--waves" style="--h:40px"><span class="rm-lab"></span>${d.waves.map((w) => `<span class="wave" style="grid-column:${w.from + 2} / ${w.to + 2}">${esc(w.label)}</span>`).join("")}</div>`;
  const cut = `<span class="rm-cut" aria-hidden="true" style="--at:${d.cutoffAt}"></span><span class="rm-cutlab m" style="--at:${d.cutoffAt}">${esc(L.cutoff)}</span>`;

  // Mobile: a vertical timeline, one row per quarter, same content (rule 8.4)
  const yearOf = (i) => { let acc = 0; for (const y of d.years) { if (i < acc + y.span) return y.label; acc += y.span; } return ""; };
  const vt = [];
  d.quarters.forEach((q, i) => {
    if (i >= d.openFrom) return;
    const lines = [];
    const mark = lanes.moments.marks[i];
    if (mark) lines.push([lanes.moments.label, esc(mark)]);
    if (lanes.milestones.counts[i]) lines.push([lanes.milestones.label, ring("rm-ring--m").repeat(lanes.milestones.counts[i])]);
    if (lanes.benefit.counts[i]) lines.push([lanes.benefit.label, `<span class="bx"></span>`.repeat(lanes.benefit.counts[i])]);
    if ((lanes.areas.cells[i] || []).length) lines.push([lanes.areas.label, lanes.areas.cells[i].map(chip).join("")]);
    if (lanes.migration.counts[i]) lines.push([lanes.migration.label, chip(L.migration.code).repeat(lanes.migration.counts[i])]);
    const waveHere = d.waves.filter((w) => i >= w.from && i < w.to).map((w) => `<span class="wave wave--v">${esc(w.label)}</span>`).join("");
    if (waveHere) lines.push(["", waveHere]);
    if (i === d.cutoffQuarter) lines.push(["", `<span class="cut-key"></span><span>${esc(L.cutoff)}</span>`]);
    const when = i === 0 ? `${esc(d.years[0].label)} — ${esc(q)}` : `${esc(yearOf(i))} — ${esc(q)}`;
    vt.push(`<div class="vt-row"><span class="vt-when m">${when}</span>${lines.map(([l, h]) => `<div class="vt-lane"><span class="vt-lab">${esc(l)}</span><span class="vt-cell">${h}</span></div>`).join("")}</div>`);
  });
  vt.push(`<div class="vt-row"><span class="vt-when m">${esc(d.years[d.years.length - 1].label)}</span></div>`);

  return `<div class="rm-fig">
    <span class="m dim fig-sub">${esc(d.label)}</span>
    ${legend}
    <div class="rm rm-desktop" role="img" aria-label="${esc(d.alt)}">${years}${qs}<div class="rm-body">${moments}${milestones}${benefit}${areas}${migration}${waves}${cut}</div></div>
    <div class="vt" role="list" aria-label="${esc(d.alt)}">${vt.join("")}</div>
  </div>`;
}

// ---------- 6-month sprint plan (Fig. 03d) ----------

export function sprints(d) {
  const sp = Array.from({ length: d.sprints }, (_, i) => i + 1);
  const dot = (disc) => `<span class="sp-dot${disc ? " is-d" : ""}"></span>`;
  const legend = `<div class="legend"><span class="lg"><span class="pill pill--d"></span>${esc(d.legend.discovery)}</span><span class="lg"><span class="pill"></span>${esc(d.legend.refine)}</span></div>`;
  const head = `<div class="sp-row sp-head"><span></span>${sp.map((s) => `<span class="m dim">S${s}</span>`).join("")}</div>`;
  const lanes = d.lanes.map((l) => {
    const cols = sp.map((s) => `<span aria-hidden="true" class="sp-col" style="grid-column:${s + 1};grid-row:1 / span ${l.rows}"></span>`).join("");
    const items = l.items.map((it) => `<span class="sp-item${it.d ? " is-d" : ""}" style="grid-column:${it.from + 1} / ${it.to + 1};grid-row:${it.row}">${dot(it.d)}${esc(it.t)}</span>`).join("");
    return `<div class="sp-row sp-lane" style="--rows:${l.rows}"><span class="sp-lab" style="grid-row:1 / span ${l.rows}">${esc(l.label)}</span>${cols}${items}</div>`;
  }).join("");

  const vt = sp.map((s) => {
    const lines = d.lanes.map((l) => {
      const act = l.items.filter((it) => s >= it.from && s < it.to);
      return act.length ? `<div class="vt-lane"><span class="vt-lab">${esc(l.label)}</span><span class="vt-cell">${act.map((it) => `<span class="sp-item${it.d ? " is-d" : ""}">${dot(it.d)}${esc(it.t)}</span>`).join("")}</span></div>` : "";
    }).join("");
    return `<div class="vt-row"><span class="vt-when m">S${s}</span>${lines}</div>`;
  }).join("");

  return `<div class="rm-fig">
    <span class="m dim fig-sub">${esc(d.label)}</span>
    ${legend}
    <div class="sp rm-desktop" role="img" aria-label="${esc(d.alt)}">${head}${lanes}</div>
    <div class="vt" role="list" aria-label="${esc(d.alt)}">${vt}</div>
  </div>`;
}
