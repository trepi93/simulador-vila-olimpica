import sys
sys.stdout.reconfigure(encoding='utf-8')

with open('_data.js', encoding='utf-8') as f:
    data = f.read()

logic = r"""
const PENDING_ROUNDS = new Set(["J29", "J30"]);

// Teams shown in the relegation probability table
const RELEGATION_WATCH = new Set([
  "SARRIA, C.P. C",
  "SANT ANDREU, U.E D",
  "VILA OLIMPICA CLUB ESP. C",
  "TECNOFUTBOL C.F A",
  "L'HOSPITALET, CENTRE ESPORTS E",
  "BUFALA, C.F. C",
  "POBLE NOU, AT. A",
  "TURO PEIRA, C.C.D. A",
  "Pª BARC. CINC COPES B",
  "Pª BARC. BARCINO, CE B"
]);

const state = { results: new Map() };
for (const [k, v] of Object.entries(OFFICIAL_RESULTS)) state.results.set(k, [...v]);

// ── DOM ──────────────────────────────────────────────────────────────────────
const fixturesRoot  = document.getElementById("fixtures-root");
const standingsBody = document.querySelector("#standings-table tbody");
const tiebreakRoot  = document.getElementById("tiebreak-root");
const probBody      = document.querySelector("#prob-table tbody");
const simCountInput = document.getElementById("sim-count");

// ── CORE HELPERS ─────────────────────────────────────────────────────────────
function keyFor(round, home, away) { return round + "|" + home + "|" + away; }
function sign(n) { return (n >= 0 ? "+" : "") + n; }
function parseScore(v) {
  const n = Number.parseInt(v, 10);
  return (v !== "" && Number.isFinite(n) && n >= 0) ? n : null;
}
function pct(n, total) { return (n / total * 100).toFixed(1) + "%"; }

function newRow(team) {
  return { team, pj: 0, pg: 0, pe: 0, pp: 0, gf: 0, ga: 0, dg: 0, pts: 0 };
}

function applyResult(table, home, away, hg, ag) {
  const h = table[home], a = table[away];
  h.pj++; a.pj++;
  h.gf += hg; h.ga += ag; h.dg = h.gf - h.ga;
  a.gf += ag; a.ga += hg; a.dg = a.gf - a.ga;
  if      (hg > ag) { h.pg++; a.pp++; h.pts += 3; }
  else if (hg < ag) { a.pg++; h.pp++; a.pts += 3; }
  else              { h.pe++; a.pe++; h.pts++;     a.pts++; }
}

// ── PRECOMPUTED STRUCTURES (built once, reused every simulation) ──────────────

// Base standings after official results (J1-J28)
const BASE_TABLE = (() => {
  const t = {};
  for (const tm of TEAMS) t[tm] = newRow(tm);
  for (const [k, v] of Object.entries(OFFICIAL_RESULTS)) {
    const parts = k.split("|");
    applyResult(t, parts[1], parts[2], v[0], v[1]);
  }
  return t;
})();

// H2H stats from official results, indexed [teamA][teamB]
const H2H_BASE = (() => {
  const b = {};
  for (const t of TEAMS) { b[t] = {}; for (const u of TEAMS) b[t][u] = { pts: 0, gf: 0, ga: 0 }; }
  for (const [k, v] of Object.entries(OFFICIAL_RESULTS)) {
    const parts = k.split("|");
    const home = parts[1], away = parts[2], hg = v[0], ag = v[1];
    b[home][away].gf += hg; b[home][away].ga += ag;
    b[away][home].gf += ag; b[away][home].ga += hg;
    if      (hg > ag) b[home][away].pts += 3;
    else if (hg < ag) b[away][home].pts += 3;
    else { b[home][away].pts++; b[away][home].pts++; }
  }
  return b;
})();

// Flat list of all pending match objects
const PENDING_LIST = ALL_FIXTURES
  .filter(r => PENDING_ROUNDS.has(r.round))
  .flatMap(r => r.matches.map(m => ({ home: m.home, away: m.away, key: keyFor(r.round, m.home, m.away) })));

// ── H2H COMPUTATION ──────────────────────────────────────────────────────────

// Full H2H over all fixtures (used for the live display tiebreak panel)
function computeH2H(groupNames, resultMap) {
  const inGroup = new Set(groupNames);
  const mini = {};
  for (const t of groupNames) mini[t] = { pts: 0, gf: 0, ga: 0, dg: 0 };
  for (const round of ALL_FIXTURES) {
    for (const m of round.matches) {
      if (!inGroup.has(m.home) || !inGroup.has(m.away)) continue;
      const score = resultMap.get(keyFor(round.round, m.home, m.away));
      if (!score) continue;
      const [hg, ag] = score;
      mini[m.home].gf += hg; mini[m.home].ga += ag;
      mini[m.away].gf += ag; mini[m.away].ga += hg;
      if      (hg > ag) mini[m.home].pts += 3;
      else if (hg < ag) mini[m.away].pts += 3;
      else { mini[m.home].pts++; mini[m.away].pts++; }
    }
  }
  for (const t of groupNames) mini[t].dg = mini[t].gf - mini[t].ga;
  return mini;
}

// Fast H2H using precomputed base + only pending matches (used inside simulation)
function computeH2HSim(groupNames, pendingMap) {
  const inGroup = new Set(groupNames);
  const mini = {};
  for (const t of groupNames) {
    let pts = 0, gf = 0, ga = 0;
    for (const u of groupNames) {
      if (u === t) continue;
      const b = H2H_BASE[t][u];
      pts += b.pts; gf += b.gf; ga += b.ga;
    }
    mini[t] = { pts, gf, ga, dg: gf - ga };
  }
  for (const m of PENDING_LIST) {
    if (!inGroup.has(m.home) || !inGroup.has(m.away)) continue;
    const score = pendingMap.get(m.key);
    if (!score) continue;
    const [hg, ag] = score;
    mini[m.home].gf += hg; mini[m.home].ga += ag;
    mini[m.away].gf += ag; mini[m.away].ga += hg;
    if      (hg > ag) mini[m.home].pts += 3;
    else if (hg < ag) mini[m.away].pts += 3;
    else { mini[m.home].pts++; mini[m.away].pts++; }
    for (const t of [m.home, m.away]) mini[t].dg = mini[t].gf - mini[t].ga;
  }
  return mini;
}

// ── SORTING ───────────────────────────────────────────────────────────────────

function sortComparator(a, b, h2h) {
  return (h2h[b.team].pts - h2h[a.team].pts) ||
         (h2h[b.team].dg  - h2h[a.team].dg)  ||
         (b.dg - a.dg) || (b.gf - a.gf) ||
         a.team.localeCompare(b.team);
}

function criterionLabel(group, h2h) {
  if (!group.every(r => r.pts          === group[0].pts))          return "Punts";
  if (!group.every(r => h2h[r.team].pts === h2h[group[0].team].pts)) return "Enfrontaments directes: punts";
  if (!group.every(r => h2h[r.team].dg  === h2h[group[0].team].dg))  return "Enfrontaments directes: dif. gols";
  if (!group.every(r => r.dg           === group[0].dg))           return "Diferència de gols general";
  if (!group.every(r => r.gf           === group[0].gf))           return "Gols a favor";
  return "S'apliquen altres criteris";
}

// Full sort with tiebreak details (for display)
function sortStandings(rows, resultMap, details) {
  const ordered = [...rows].sort((a, b) => b.pts - a.pts || a.team.localeCompare(b.team));
  const tieGroups = [];
  let i = 0;
  while (i < ordered.length) {
    let j = i + 1;
    while (j < ordered.length && ordered[j].pts === ordered[i].pts) j++;
    if (j - i > 1) {
      const group = ordered.slice(i, j);
      const h2h   = computeH2H(group.map(r => r.team), resultMap);
      if (details) tieGroups.push({
        teams: group.map(r => ({ team: r.team, pts: r.pts, dg: r.dg, gf: r.gf,
          h2hPts: h2h[r.team].pts, h2hDg: h2h[r.team].dg, h2hGf: h2h[r.team].gf })),
        order: group.map(r => r.team),
        label: criterionLabel(group, h2h)
      });
      group.sort((a, b) => sortComparator(a, b, h2h));
      ordered.splice(i, group.length, ...group);
    }
    i = j;
  }
  return { rows: ordered, tieGroups };
}

// Fast sort without details (for simulation — uses precomputed H2H)
function sortStandingsSim(rows, pendingMap) {
  rows.sort((a, b) => b.pts - a.pts || a.team.localeCompare(b.team));
  let i = 0;
  while (i < rows.length) {
    let j = i + 1;
    while (j < rows.length && rows[j].pts === rows[i].pts) j++;
    if (j - i > 1) {
      const group = rows.slice(i, j);
      const h2h   = computeH2HSim(group.map(r => r.team), pendingMap);
      group.sort((a, b) => sortComparator(a, b, h2h));
      rows.splice(i, group.length, ...group);
    }
    i = j;
  }
  return rows;
}

// ── STANDINGS COMPUTATION ────────────────────────────────────────────────────

// Full computation (for live display — called once per user action)
function computeStandings(resultMap, details) {
  const table = {};
  for (const t of TEAMS) table[t] = newRow(t);
  for (const round of ALL_FIXTURES) {
    for (const m of round.matches) {
      const score = resultMap.get(keyFor(round.round, m.home, m.away));
      if (score) applyResult(table, m.home, m.away, score[0], score[1]);
    }
  }
  return sortStandings(Object.values(table), resultMap, details);
}

// Fast simulation computation — starts from precomputed BASE_TABLE
function computeStandingsSim(pendingMap) {
  const table = {};
  for (const t of TEAMS) table[t] = { ...BASE_TABLE[t] };
  for (const m of PENDING_LIST) {
    const score = pendingMap.get(m.key);
    if (score) applyResult(table, m.home, m.away, score[0], score[1]);
  }
  return sortStandingsSim(Object.values(table), pendingMap);
}

// ── RENDER STANDINGS ─────────────────────────────────────────────────────────

function renderStandings() {
  const { rows, tieGroups } = computeStandings(state.results, true);
  standingsBody.innerHTML = "";
  rows.forEach((row, idx) => {
    const tr = document.createElement("tr");
    if (row.team === "VILA OLIMPICA CLUB ESP. C") tr.classList.add("highlight");
    tr.innerHTML =
      "<td class='num'>" + (idx + 1)      + "</td>" +
      "<td>"              + row.team        + "</td>" +
      "<td class='num'>" + row.pj          + "</td>" +
      "<td class='num'>" + row.pg          + "</td>" +
      "<td class='num'>" + row.pe          + "</td>" +
      "<td class='num'>" + row.pp          + "</td>" +
      "<td class='num'>" + row.gf          + "</td>" +
      "<td class='num'>" + row.ga          + "</td>" +
      "<td class='num'>" + sign(row.dg)    + "</td>" +
      "<td class='num'><strong>" + row.pts + "</strong></td>";
    standingsBody.appendChild(tr);
  });
  renderTieBreaks(tieGroups);
}

// ── RENDER TIEBREAKS ─────────────────────────────────────────────────────────

function renderTieBreaks(tieGroups) {
  tiebreakRoot.innerHTML = "";
  if (!tieGroups.length) {
    const p = document.createElement("p");
    p.className = "hint";
    p.textContent = "Ara mateix no hi ha equips empatats a punts.";
    tiebreakRoot.appendChild(p);
    return;
  }
  tieGroups.forEach((g, idx) => {
    const card = document.createElement("article");
    card.className = "tiebreak-card";
    card.innerHTML =
      "<h3>Empat " + (idx + 1) + ": " + g.teams.length + " equips</h3>" +
      "<p class='hint'>Ordre: " + g.order.join(" > ") + "</p>" +
      "<p class='hint'>Criteri: " + g.label + "</p>";
    const wrap = document.createElement("div");
    wrap.className = "table-wrap";
    const tbl = document.createElement("table");
    tbl.innerHTML =
      "<thead><tr>" +
      "<th>Equip</th><th class='num'>Pts</th>" +
      "<th class='num'>DG gen.</th><th class='num'>GF gen.</th>" +
      "<th class='num'>Pts dir.</th><th class='num'>DG dir.</th><th class='num'>GF dir.</th>" +
      "</tr></thead>";
    const tbody = document.createElement("tbody");
    g.teams.forEach(t => {
      const tr = document.createElement("tr");
      tr.innerHTML =
        "<td>"             + t.team            + "</td>" +
        "<td class='num'>" + t.pts             + "</td>" +
        "<td class='num'>" + sign(t.dg)        + "</td>" +
        "<td class='num'>" + t.gf              + "</td>" +
        "<td class='num'>" + t.h2hPts          + "</td>" +
        "<td class='num'>" + sign(t.h2hDg)     + "</td>" +
        "<td class='num'>" + t.h2hGf           + "</td>";
      tbody.appendChild(tr);
    });
    tbl.appendChild(tbody);
    wrap.appendChild(tbl);
    card.appendChild(wrap);
    tiebreakRoot.appendChild(card);
  });
}

// ── RENDER FIXTURES ──────────────────────────────────────────────────────────

function renderFixtures() {
  fixturesRoot.innerHTML = "";
  for (const round of ALL_FIXTURES) {
    if (!PENDING_ROUNDS.has(round.round)) continue;
    const card = document.createElement("article");
    card.className = "fixture-card";
    const title = document.createElement("h3");
    title.textContent = round.round.replace("J", "Jornada ");
    card.appendChild(title);
    for (const match of round.matches) {
      const k   = keyFor(round.round, match.home, match.away);
      const val = state.results.get(k);
      const row = document.createElement("div");
      row.className = "fixture-row pending";

      const homeEl = document.createElement("div");
      homeEl.className  = "team-home";
      homeEl.textContent = match.home;

      const box    = document.createElement("div");
      box.className = "score-box";
      const inHome = document.createElement("input");
      inHome.type = "number"; inHome.min = "0"; inHome.step = "1";
      inHome.value = val ? String(val[0]) : "";
      const dash   = document.createElement("span");
      dash.textContent = "-";
      const inAway = document.createElement("input");
      inAway.type = "number"; inAway.min = "0"; inAway.step = "1";
      inAway.value = val ? String(val[1]) : "";

      const awayEl = document.createElement("div");
      awayEl.className   = "team-away";
      awayEl.textContent = match.away;

      const quick = document.createElement("div");
      quick.className = "quick-picks";
      let btn1, btnX, btn2;

      const syncActive = () => {
        btn1.classList.remove("active"); btnX.classList.remove("active"); btn2.classList.remove("active");
        const hg = parseScore(inHome.value), ag = parseScore(inAway.value);
        if (hg === null || ag === null) return;
        if      (hg > ag) btn1.classList.add("active");
        else if (hg < ag) btn2.classList.add("active");
        else              btnX.classList.add("active");
      };

      const update = () => {
        const hg = parseScore(inHome.value), ag = parseScore(inAway.value);
        if (hg === null || ag === null) state.results.delete(k);
        else state.results.set(k, [hg, ag]);
        syncActive();
        renderStandings();
        renderProbabilities();
      };

      inHome.addEventListener("input", update);
      inAway.addEventListener("input", update);

      btn1 = document.createElement("button"); btn1.type = "button"; btn1.className = "quick-pick-btn"; btn1.textContent = "1";
      btn1.addEventListener("click", () => { inHome.value = "1"; inAway.value = "0"; update(); });
      btnX = document.createElement("button"); btnX.type = "button"; btnX.className = "quick-pick-btn"; btnX.textContent = "X";
      btnX.addEventListener("click", () => { inHome.value = "0"; inAway.value = "0"; update(); });
      btn2 = document.createElement("button"); btn2.type = "button"; btn2.className = "quick-pick-btn"; btn2.textContent = "2";
      btn2.addEventListener("click", () => { inHome.value = "0"; inAway.value = "1"; update(); });

      syncActive();
      quick.append(btn1, btnX, btn2);
      box.append(inHome, dash, inAway);
      row.append(homeEl, box, awayEl, quick);
      card.appendChild(row);
    }
    fixturesRoot.appendChild(card);
  }
}

// ── SIMULATION ───────────────────────────────────────────────────────────────

const NEUTRAL_LAMBDA = 2.3;

function poissonSample(lambda) {
  const L = Math.exp(-lambda);
  let k = 0, p = 1;
  do { k++; p *= Math.random(); } while (p > L);
  return k - 1;
}

function unplayedPending() {
  return PENDING_LIST.filter(m => !state.results.has(m.key));
}

function runSimulation(iterations) {
  const unplayed = unplayedPending();
  const counters = {};
  for (const t of TEAMS) counters[t] = 0;

  for (let i = 0; i < iterations; i++) {
    const pendingMap = new Map(
      PENDING_LIST
        .map(m => [m.key, state.results.get(m.key) || null])
        .filter(([, v]) => v)
    );
    for (const m of unplayed) {
      pendingMap.set(m.key, [poissonSample(NEUTRAL_LAMBDA), poissonSample(NEUTRAL_LAMBDA)]);
    }
    const ranked = computeStandingsSim(pendingMap);
    const n = ranked.length;
    ranked.forEach((r, pos) => { if (pos >= n - 4) counters[r.team]++; });
  }
  return counters;
}

function renderProbabilities() {
  const iters = Math.max(1000, Math.min(100000, Number.parseInt(simCountInput.value, 10) || 10000));
  const counters = runSimulation(iters);
  const order = computeStandings(state.results, false).rows.map(r => r.team);
  probBody.innerHTML = "";
  let any = false;
  for (const team of order) {
    if (!RELEGATION_WATCH.has(team) || counters[team] === 0) continue;
    any = true;
    const tr = document.createElement("tr");
    if (team === "VILA OLIMPICA CLUB ESP. C") tr.classList.add("highlight");
    tr.innerHTML =
      "<td>" + team + "</td>" +
      "<td class='num'>" + pct(counters[team], iters) + "</td>";
    probBody.appendChild(tr);
  }
  if (!any) {
    const tr = document.createElement("tr");
    tr.innerHTML = "<td colspan='2' class='hint'>Cap equip rellevant té opcions de descens.</td>";
    probBody.appendChild(tr);
  }
}

// ── EVENT LISTENERS ──────────────────────────────────────────────────────────

document.getElementById("reset-official").addEventListener("click", () => {
  state.results.clear();
  for (const [k, v] of Object.entries(OFFICIAL_RESULTS)) state.results.set(k, [...v]);
  renderFixtures();
  renderStandings();
  renderProbabilities();
});

document.getElementById("clear-pending").addEventListener("click", () => {
  const keep = new Map();
  for (const k of Object.keys(OFFICIAL_RESULTS)) {
    const cur = state.results.get(k);
    if (cur) keep.set(k, [...cur]);
  }
  state.results = keep;
  renderFixtures();
  renderStandings();
  renderProbabilities();
});

document.getElementById("run-sim").addEventListener("click", renderProbabilities);

// ── INIT ─────────────────────────────────────────────────────────────────────
renderFixtures();
renderStandings();
renderProbabilities();
"""

with open('app.js', 'w', encoding='utf-8') as f:
    f.write(data)
    f.write(logic)

print('app.js generat OK')
