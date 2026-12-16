import "./style.css";
import * as d3 from "d3";
import { immigrationRate, stockingProbability } from "./models.js";

const main = document.querySelector("main");
const dialog = document.querySelector("#source-dialog");
let data;
let state = {
  route: "compare",
  selected: new Set(["drake", "korsu", "acosta"]),
  lens: "all",
  design: "all",
  evidence: "all",
  study: "drake",
  dimension: "all",
  pair: "meaning",
};
const dimensions = {
  H: "Hypothesis",
  O: "Operationalization",
  C: "Context",
  E: "Evidence",
};
const escape = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const pill = (s) =>
  `<span class="pill" style="--study:${s.color}"><span aria-hidden="true">●</span> ${escape(s.short)} · ${s.year}</span>`;
const sourceButton = (s, c) =>
  `<button class="source-button" data-source="${s.id}:${c.id}" aria-label="View sources for ${escape(dimensions[c.dimension])}: ${escape(s.short)}">Trace to source <span aria-hidden="true">↗</span></button>`;
const status = (c) =>
  c.status
    ? `<span class="status ${c.status}">${c.status === "support" ? "Supports this formulation" : "Neutral on a narrower test"}</span>`
    : "";
const allClaims = () =>
  data.studies.flatMap((s) => s.claims.map((c) => ({ ...c, study: s })));
function banner(label, title, description) {
  return `<div class="page-title"><div class="eyebrow">${label}</div><h1>${title}</h1><p>${description}</p></div>`;
}
function routeFromHash() {
  const p = new URLSearchParams(
    location.hash
      .slice(1)
      .replace(/^([^?]+)\??/, (_, route) => `view=${route}&`),
  );
  state.route = ["compare", "explore", "interpret"].includes(p.get("view"))
    ? p.get("view")
    : "compare";
  if (data?.studies.some((s) => s.id === p.get("study")))
    state.study = p.get("study");
  if (["all", "H", "O", "C", "E"].includes(p.get("dimension")))
    state.dimension = p.get("dimension");
}
function announce(text) {
  document.querySelector("#announcement").textContent = text;
}
function render() {
  document.querySelectorAll("[data-route]").forEach((a) => {
    if (a.dataset.route === state.route) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  if (state.route === "compare") renderCompare();
  if (state.route === "explore") renderExplore();
  if (state.route === "interpret") renderInterpret();
  bindCommon();
}
function renderCompare() {
  const selected = data.studies.filter(
    (s) =>
      state.selected.has(s.id) &&
      (state.design === "all" || s.design === state.design),
  );
  const activeDims =
    state.lens === "all" ? Object.keys(dimensions) : [state.lens];
  main.innerHTML = `<section class="hero"><div class="hero-copy"><div class="eyebrow"><span class="live-dot"></span> ONE HYPOTHESIS · THREE FRESHWATER STUDIES</div><h1>Does more arrival<br>mean more <em>success?</em></h1><p class="hero-deck">Explore how the <strong>propagule pressure hypothesis</strong> changes when arrival is measured as a rate, a stocking history, or an inoculation.</p><div class="hero-actions"><a class="button primary" href="#explore">Explore the evidence <span aria-hidden="true">↗</span></a><a class="text-link" href="#interpret">What makes these tests different? →</a></div><div class="hero-foot"><span>H → O → C → E</span> Hypothesis · Operationalization · Context · Evidence</div></div><div class="hero-art" aria-label="Three distinct tests of arrival pressure"><div class="art-top">A SHARED IDEA, DIFFERENT TESTS <span>FIG. 01</span></div><svg viewBox="0 0 470 340" role="img" aria-labelledby="river-title river-desc"><title id="river-title">Three paths from arrivals to outcomes</title><desc id="river-desc">Daphnia: immigration rate to persistence. Brook trout: cumulative stocking to establishment. Golden alga: inoculation density to final cell density. Lines are conceptual, not measured effects.</desc><defs><pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="0.7" fill="#315c63" opacity=".22"/></pattern></defs><rect width="470" height="340" fill="url(#grid)"/><path d="M-30 110 C100 40 130 220 270 130 S400 40 510 140M-20 125 C100 55 145 245 290 150 S410 60 500 160M-20 145 C100 75 155 265 310 170 S430 80 510 180" fill="none" stroke="#b6c9c1" stroke-width="1" opacity=".6"/><g font-family="system-ui" font-size="12" fill="#123e46">${data.studies.map((s, i) => `<g transform="translate(25 ${35 + i * 100})"><circle cx="17" cy="24" r="17" fill="${s.color}"/><text x="17" y="28" text-anchor="middle" fill="white" font-size="10">${s.number}</text><text x="47" y="18" font-weight="600">${escape(s.pressure)}</text><text x="47" y="38" font-size="10" fill="#52676a">${escape(s.common)}</text><path d="M220 24H260" stroke="${s.color}" stroke-width="1.5"/><path d="m254 20 6 4-6 4" fill="none" stroke="${s.color}"/><text x="280" y="28" font-size="11">${i === 0 ? "Persistence" : i === 1 ? "Establishment" : "Cell density"}</text></g>`).join("")}</g></svg><div class="art-bottom">Conceptual pathways <span>Lines do not encode effect size</span></div></div></section>
 <section class="hypothesis-strip"><div class="eyebrow">THE FOCAL HYPOTHESIS <span>PP</span></div><p>Greater arrival pressure can increase establishment success. <strong>How we define arrival, success, and conditions matters.</strong></p><a href="https://v2020.hi-knowledge.org/invasion-biology/" target="_blank" rel="noopener noreferrer">Explore the hypothesis network ↗</a></section>
 <section class="compare-section" aria-labelledby="comparison-heading"><div class="section-heading"><div><div class="eyebrow">01 / COMPARE</div><h2 id="comparison-heading">Follow the claim, not just the label.</h2></div><p>Choose studies and a comparison lens.<br>Every finding links back to its source.</p></div>
 <div class="controls"><fieldset class="study-select"><legend>Studies to compare</legend>${data.studies.map((s) => `<label style="--study:${s.color}"><input type="checkbox" name="studies" value="${s.id}" ${state.selected.has(s.id) ? "checked" : ""}> ${escape(s.short)} <span>${s.year}</span></label>`).join("")}</fieldset><label class="select-label">Study design<select id="design-filter"><option value="all">All designs</option>${["Experimental", "Observational"].map((d) => `<option ${state.design === d ? "selected" : ""}>${d}</option>`).join("")}</select></label></div>
 <div class="lens-row"><div class="segmented" role="group" aria-label="Comparison lens">${[["all", "All four dimensions"], ...Object.entries(dimensions)].map(([id, label]) => `<button data-lens="${id}" aria-label="${id === "all" ? label : id + " " + label}" aria-pressed="${state.lens === id}">${id === "all" ? "" : `<span>${id}</span>`}${label}</button>`).join("")}</div><div class="result-count" role="status">${selected.length} ${selected.length === 1 ? "study" : "studies"} in view</div></div>
 ${
   selected.length
     ? `<div class="study-grid" style="--columns:${selected.length}">${selected
         .map(
           (s) =>
             `<article class="study-card" style="--study:${s.color}"><div class="card-head"><span class="study-number">${s.number} / ${s.year}</span><span class="design">${s.design}</span><h3>${escape(s.short)}</h3><p class="species"><i>${escape(s.organism)}</i></p><p class="card-setting">${escape(s.setting)}</p></div><div class="card-body">${activeDims
               .map(
                 (dim) =>
                   `<section class="dimension"><h4><span>${dim}</span> ${dimensions[dim]}</h4>${s.claims
                     .filter((c) => c.dimension === dim)
                     .map(
                       (c) =>
                         `<div class="claim">${status(c)}<p>${escape(c.text)}</p>${sourceButton(s, c)}</div>`,
                     )
                     .join("")}</section>`,
               )
               .join(
                 "",
               )}</div><div class="card-limit"><strong>Read with this limit</strong><p>${escape(s.limitation)}</p></div><a class="card-link" href="#explore?study=${s.id}">Explore this study <span aria-hidden="true">→</span></a></article>`,
         )
         .join("")}</div>`
     : `<div class="empty"><h3>No studies match these choices.</h3><p>Select a study above or reset the comparison.</p><button class="button primary" data-reset>Show all three studies</button></div>`
 }
 <div class="comparison-note"><span aria-hidden="true">↳</span><p><strong>These results are not a shared effect size.</strong> Compatible directions across different outcomes do not make the exposures, endpoints, or causal claims interchangeable. <a href="#interpret">Examine the differences →</a></p></div></section>`;
  document.querySelectorAll("input[name=studies]").forEach((el) =>
    el.addEventListener("change", () => {
      el.checked
        ? state.selected.add(el.value)
        : state.selected.delete(el.value);
      render();
      document.querySelector(`input[value="${el.value}"]`)?.focus();
    }),
  );
  document.querySelector("#design-filter").addEventListener("change", (e) => {
    state.design = e.target.value;
    render();
    document.querySelector("#design-filter").focus();
  });
  document.querySelectorAll("[data-lens]").forEach((b) =>
    b.addEventListener("click", () => {
      state.lens = b.dataset.lens;
      render();
      document.querySelector(`[data-lens="${state.lens}"]`).focus();
    }),
  );
  document.querySelector("[data-reset]")?.addEventListener("click", () => {
    state.selected = new Set(data.studies.map((s) => s.id));
    state.design = "all";
    render();
  });
}
function renderExplore() {
  const s = data.studies.find((s) => s.id === state.study);
  const claims = s.claims.filter(
    (c) =>
      (state.dimension === "all" || state.dimension === c.dimension) &&
      (state.evidence === "all" || c.status === state.evidence),
  );
  main.innerHTML = `${banner("02 / STUDY EXPLORER", "From a finding to its source.", "Inspect what each paper measured, what it found, and the boundary of its claim. Source links open the relevant section, table, or PDF page.")}<div class="explorer-layout"><aside class="study-sidebar"><div class="eyebrow">SELECT A PUBLICATION</div>${data.studies.map((st) => `<button data-study="${st.id}" aria-pressed="${st.id === s.id}" style="--study:${st.color}"><span class="sidebar-number">${st.number}</span><span><strong>${escape(st.short)}</strong><small>${st.year} · ${escape(st.common)}</small></span><span aria-hidden="true">↗</span></button>`).join("")}<div class="sidebar-help"><strong>Source traceability</strong><p>H/O/C/E records are paraphrases. Evidence labels and cross-study interpretations are project assessments.</p><a href="./data/studies.json" download>Download all records ↓</a></div></aside><div class="study-detail"><div class="detail-heading">${pill(s)}<h2>${escape(s.title)}</h2><p>${escape(s.authors)}</p><div class="publication-meta">${escape(s.journal)} <a href="https://doi.org/${s.doi}" target="_blank" rel="noopener noreferrer">DOI ↗</a></div><p class="detail-summary">${escape(s.summary)}</p></div><dl class="study-facts"><div><dt>Design</dt><dd>${s.design}</dd></div><div><dt>Scope</dt><dd>${escape(s.sample)}</dd></div><div><dt>Observation window</dt><dd>${escape(s.timescale)}</dd></div><div><dt>Ecological setting</dt><dd>${escape(s.location)}</dd></div></dl><div class="figure-panel"><div class="eyebrow">READ THE OPERATIONALIZATION</div><div id="study-chart"></div></div><div class="detail-filters"><label>H/O/C/E dimension<select id="dimension-filter">${[["all", "All dimensions"], ...Object.entries(dimensions)].map(([v, t]) => `<option value="${v}" ${state.dimension === v ? "selected" : ""}>${t}</option>`).join("")}</select></label><label>Evidence assessment<select id="evidence-filter">${[
    ["all", "All records"],
    ["support", "Support"],
    ["neutral", "Neutral / no detected effect"],
  ]
    .map(
      ([v, t]) =>
        `<option value="${v}" ${state.evidence === v ? "selected" : ""}>${t}</option>`,
    )
    .join(
      "",
    )}</select></label><span role="status">${claims.length} records</span></div><div class="evidence-records">${claims.length ? claims.map((c) => `<article class="record"><div class="dimension-marker">${c.dimension}</div><div><div class="record-top"><h3>${dimensions[c.dimension]}</h3>${status(c)}</div><p>${escape(c.text)}</p>${sourceButton(s, c)}</div></article>`).join("") : '<div class="empty"><p>No records match both filters. Choose “All dimensions” or “All records”.</p></div>'}</div><div class="limit-panel"><div class="eyebrow">BOUNDARY OF THE CLAIM</div><p>${escape(s.limitation)}</p></div><details class="crosswalk"><summary>How this relates to the expert annotations</summary><p>${escape(s.crosswalk.note)}</p><a href="./data/hi-knowledge-crosswalk.json" target="_blank">Inspect the workbook crosswalk ↗</a></details><div class="detail-end"><button class="button" id="share-study">Copy link to this view</button><a href="${s.url}" target="_blank" rel="noopener noreferrer">Read the full publication ↗</a></div></div></div>`;
  document.querySelectorAll("[data-study]").forEach((b) =>
    b.addEventListener("click", () => {
      state.study = b.dataset.study;
      location.hash = `explore?study=${state.study}`;
      render();
      document.querySelector(`[data-study="${state.study}"]`).focus();
    }),
  );
  for (const [id, key] of [
    ["dimension-filter", "dimension"],
    ["evidence-filter", "evidence"],
  ])
    document.querySelector("#" + id).addEventListener("change", (e) => {
      state[key] = e.target.value;
      render();
      document.querySelector("#" + id).focus();
    });
  document.querySelector("#share-study").addEventListener("click", async () => {
    const u = new URL(location.href);
    u.hash = `explore?study=${s.id}&dimension=${state.dimension}`;
    try {
      await navigator.clipboard.writeText(u.href);
      announce("Link copied.");
      document.querySelector("#share-study").textContent = "Link copied ✓";
    } catch {
      announce("Copy this link from your address bar.");
      location.hash = u.hash;
    }
  });
  if (s.id === "drake") drawDrake(s);
  if (s.id === "korsu") drawKorsu(s);
  if (s.id === "acosta") drawAcosta(s);
}
function drawDrake(s) {
  const el = d3.select("#study-chart");
  el.html(
    `<h3>One immigration rate, several schedules</h3><p>Each cell is the <strong>planned individuals per day</strong>, calculated from the treatment design. Select a cell to inspect its schedule.</p><div class="heatmap" role="group" aria-label="Immigration rate treatment matrix"><div class="heat-label">Days between events ↓ / Individuals per event →</div><div class="heat-grid"><span></span>${s.numbers.sizes.map((n) => `<span class="heat-axis">${n}</span>`).join("")}${s.numbers.intervals.map((t) => `<span class="heat-axis">${t}</span>${s.numbers.sizes.map((n) => `<button data-size="${n}" data-interval="${t}" style="background:${d3.interpolateLab("#e6eee6", s.color)(immigrationRate(n, t) / 4)};color:${immigrationRate(n, t) > 2 ? "white" : "#153d44"}" aria-label="${n} individuals every ${t} days: ${immigrationRate(n, t).toFixed(2)} individuals per day">${d3.format(".2~f")(immigrationRate(n, t))}</button>`).join("")}`).join("")}</div><p id="schedule-detail" class="chart-readout" aria-live="polite">Select a schedule. Equal rates need not mean equal timing.</p></div><p class="chart-caption">Reconstructed treatment design, not observed population outcomes. Source: <a href="${s.references[0].url}" target="_blank" rel="noopener noreferrer">Methods §2(a), Table 1 ↗</a>. Introductions ceased after extinction.</p>`,
  );
  el.selectAll("[data-size]").on("click", function () {
    el.selectAll("[data-size]").attr("aria-pressed", "false");
    d3.select(this).attr("aria-pressed", "true");
    document.querySelector("#schedule-detail").textContent =
      `${this.dataset.size} individuals every ${this.dataset.interval} days = ${d3.format(".3~f")(immigrationRate(+this.dataset.size, +this.dataset.interval))} individuals/day while introductions continue. Seven replicate populations received this treatment.`;
  });
}
function drawKorsu(s) {
  const el = d3.select("#study-chart");
  el.html(
    `<h3>A stocking association, not a release threshold</h3><p>The fitted logistic relationship can be reconstructed from the published coefficients. Move the slider to inspect model predictions.</p><div class="plot-container"></div><label class="slider-label" for="release-count">Total fish released <output id="release-output">8,000</output></label><input type="range" id="release-count" min="4" max="13" step="0.05" value="${Math.log(8000)}" aria-describedby="stocking-readout"><p id="stocking-readout" class="chart-readout" aria-live="polite"></p><p class="chart-caption">Model reconstruction: logit(p) = −4.493 + 0.493 × ln(released fish), from <a href="${s.references.find((r) => r.id === "k-result").url}" target="_blank" rel="noopener noreferrer">Table 2 and Figure 1, p. 622 ↗</a>. The x-range approximately follows Figure 1; raw catchment points and uncertainty bands are not reproduced. Predictions are illustrative within this historical sample.</p>`,
  );
  const w = 640,
    h = 255,
    m = { left: 52, right: 24, top: 16, bottom: 50 };
  const svg = el
    .select(".plot-container")
    .append("svg")
    .attr("viewBox", `0 0 ${w} ${h}`)
    .attr("role", "img")
    .attr(
      "aria-label",
      "Reconstructed probability curve increases with cumulative releases; this is an observational fitted model, not a causal prediction.",
    );
  const x = d3
    .scaleLinear()
    .domain([4, 13])
    .range([m.left, w - m.right]);
  const y = d3
    .scaleLinear()
    .domain([0, 1])
    .range([h - m.bottom, m.top]);
  svg
    .append("g")
    .attr("class", "gridlines")
    .attr("transform", `translate(${m.left},0)`)
    .call(
      d3
        .axisLeft(y)
        .ticks(4)
        .tickSize(-(w - m.left - m.right))
        .tickFormat(""),
    );
  svg
    .append("g")
    .attr("transform", `translate(0,${h - m.bottom})`)
    .call(
      d3
        .axisBottom(x)
        .tickValues([4, 6, 8, 10, 12])
        .tickFormat((v) => d3.format("~s")(Math.exp(v))),
    );
  svg
    .append("g")
    .attr("transform", `translate(${m.left},0)`)
    .call(d3.axisLeft(y).ticks(4).tickFormat(d3.format(".0%")));
  svg
    .append("text")
    .attr("x", w / 2)
    .attr("y", h - 8)
    .attr("text-anchor", "middle")
    .attr("class", "axis-label")
    .text("Cumulative individuals released (logarithmic spacing)");
  svg
    .append("path")
    .datum(d3.range(4, 13.01, 0.05))
    .attr("fill", "none")
    .attr("stroke", s.color)
    .attr("stroke-width", 3)
    .attr(
      "d",
      d3
        .line()
        .x((v) => x(v))
        .y((v) => y(stockingProbability(Math.exp(v), s.numbers))),
    );
  const marker = svg
    .append("circle")
    .attr("r", 6)
    .attr("fill", s.color)
    .attr("stroke", "white")
    .attr("stroke-width", 2);
  function update(v) {
    const n = Math.round(Math.exp(v)),
      p = stockingProbability(n, s.numbers);
    marker.attr("cx", x(v)).attr("cy", y(p));
    document.querySelector("#release-output").value = d3.format(",")(n);
    document.querySelector("#stocking-readout").textContent =
      `${d3.format(",")(n)} releases → ${d3.format(".1%")(p)} fitted probability. About 8,000 was the median at successful sites; it was not a demonstrated minimum or a 100% success threshold.`;
  }
  document
    .querySelector("#release-count")
    .addEventListener("input", (e) => update(+e.target.value));
  update(Math.log(8000));
}
function drawAcosta(s) {
  const el = d3.select("#study-chart");
  el.html(
    `<h3>Short-term density is the measured endpoint</h3><p>Compare initial inoculation density with the reported final density, seven days later. Select a treatment to see its interpretation.</p><div class="dose-buttons" role="group" aria-label="Algal inoculation treatment">${["Low", "Medium", "High"].map((t, i) => `<button data-dose="${i}" aria-pressed="${i === 2}">${t}<small>${d3.format(",")(s.numbers.initialDensity[i])} cells/mL</small></button>`).join("")}</div><div id="dose-result" class="dose-result" aria-live="polite"></div><p class="chart-caption">Reported summaries, not digitized raw data. Source: <a href="${s.references.find((r) => r.id === "a-success").url}" target="_blank" rel="noopener noreferrer">Invasion Success, Figure 1 ↗</a>. Density is pooled across nutrient treatments (six microcosms per dose); ± values are SD. The text gives 643 cells/mL for the middle inoculation, while the figure caption rounds it to 640.</p>`,
  );
  const descriptions = [
    [
      "Undetectable",
      "By day 15, cells were undetectable in all six low-dose microcosms. Undetectable is not a measurement of exact zero.",
    ],
    [
      "14 ± 34 cells/mL",
      "At day 15, cells remained in only one of six medium-dose microcosms. This is a pooled mean ± SD.",
    ],
    [
      "7,764 ± 1,616 cells/mL",
      "High-dose microcosms retained a substantial population. This is evidence about seven-day cell density under the tested conditions.",
    ],
  ];
  function update(i) {
    el.selectAll("[data-dose]").attr("aria-pressed", function () {
      return +this.dataset.dose === i ? "true" : "false";
    });
    document.querySelector("#dose-result").innerHTML =
      `<span class="eyebrow">DAY 15 · SEVEN DAYS AFTER INOCULATION</span><strong>${descriptions[i][0]}</strong><p>${descriptions[i][1]}</p><span class="dose-context">15 °C · 2.3 ppt salinity · nutrient treatments pooled</span>`;
  }
  el.selectAll("[data-dose]").on("click", function () {
    update(+this.dataset.dose);
  });
  update(2);
}
function renderInterpret() {
  const selected =
    data.interpretations.find((i) => i.id === state.pair) ||
    data.interpretations[0];
  main.innerHTML = `${banner("03 / INTERPRETATION", "The same label can hide a different claim.", "Separate changes in measurement from changes in what a hypothesis means. Each comparison below is an interpretation grounded in specific H/O/C/E records.")}<section class="interpret-intro"><div class="eyebrow">THE CENTRAL DISTINCTION</div><h2>Different units are a measurement issue.<br>Different meanings of “success” change the claim.</h2><p>All three studies are compatible with a positive role for arrival pressure. They do not test identical propositions, and their results cannot be pooled simply by counting support labels.</p></section><div class="interpret-tabs" role="group" aria-label="Interpretation lens">${data.interpretations.map((i) => `<button data-interpret="${i.id}" aria-pressed="${i.id === selected.id}">${i.label}</button>`).join("")}</div><section class="interpret-detail"><div class="eyebrow">${selected.label}</div><h2>${selected.title}</h2><p class="interpret-text">${selected.text}</p><div class="interpret-evidence">${data.studies
    .map((s) => {
      const cs = s.claims.filter((c) => selected.claims.includes(c.id));
      return `<article style="--study:${s.color}">${pill(s)}${cs.map((c) => `<p>${escape(c.text)}</p>${sourceButton(s, c)}`).join("")}</article>`;
    })
    .join(
      "",
    )}</div></section><section class="translation-table"><div class="section-heading"><div><div class="eyebrow">A COMPARABILITY CHECK</div><h2>Before calling results contradictory…</h2></div></div><div class="table-scroll" tabindex="0" role="region" aria-label="Comparison table; scroll horizontally on narrow screens"><table><caption class="sr-only">What differs and what would make the studies more comparable</caption><thead><tr><th scope="col">Difference</th><th scope="col">What it changes</th><th scope="col">What is needed to align it</th></tr></thead><tbody><tr><th scope="row">Rate / total / density</th><td>The exposure being measured</td><td>Shared time, volume and survival information; totals alone lose timing.</td></tr><tr><th scope="row">Continued / historical / pulse arrivals</th><td>The temporal process under test</td><td>Comparable immigration regimes, including whether rescue after extinction is allowed.</td></tr><tr><th scope="row">Persistence / establishment / concentration</th><td>The meaning of success</td><td>A common endpoint and observation window, preferably including reproduction without further inputs.</td></tr><tr><th scope="row">Experiment / observational records</th><td>The strength of causal attribution</td><td>Comparable control of confounding, allocation and detection.</td></tr></tbody></table></div></section><section class="scope-panel"><div><div class="eyebrow">SCOPE OF THIS EXPLORATION</div><h2>A comparison, not a vote.</h2></div><div><p>These three publications were selected for contrasts in exposure, endpoint and context. They are not a systematic sample, and the proportion of supporting findings here is not an estimate of support across ecology.</p><p>Support and neutral labels refer to individual tests. No selected record directly contradicts the broad hypothesis. Unmeasured mechanisms, non-significant effects, and long-term outcomes are left unresolved.</p><a href="./docs/paper-selection.md" target="_blank">Read the selection rationale ↗</a></div></section><details class="crosswalk"><summary>Expert annotations and provenance</summary><p>The Hi Knowledge workbook was inspected as a starting point. Drake appears in rows 32 and 33 of “Relevant papers”; both are labeled Supported. They refer to two outcomes from one publication. Korsu & Huusko and Acosta were selected through supplementary searching and were not found in the retrieved workbook. The app preserves that distinction.</p><a href="./data/hi-knowledge-crosswalk.json" target="_blank">Inspect the crosswalk ↗</a></details>`;
  document.querySelectorAll("[data-interpret]").forEach((b) =>
    b.addEventListener("click", () => {
      state.pair = b.dataset.interpret;
      render();
      document.querySelector(`[data-interpret="${state.pair}"]`).focus();
    }),
  );
}
function bindCommon() {
  document
    .querySelectorAll("[data-source]")
    .forEach((b) =>
      b.addEventListener("click", () => openSource(b.dataset.source)),
    );
}
function openSource(key) {
  const [sid, cid] = key.split(":");
  const s = data.studies.find((s) => s.id === sid),
    c = s.claims.find((c) => c.id === cid);
  document.querySelector("#source-content").innerHTML =
    `<div class="eyebrow">SOURCE TRACE / ${c.dimension}</div>${pill(s)}<h2 id="source-title">${dimensions[c.dimension]}</h2>${status(c)}<p class="source-claim">${escape(c.text)}</p><div class="source-label">PROJECT PARAPHRASE · RECORD ${c.id.toUpperCase()}</div><h3>Locate the evidence</h3>${c.refs
      .map((id) => {
        const r = s.references.find((r) => r.id === id);
        return `<a class="source-location" href="${r.url}" target="_blank" rel="noopener noreferrer"><span>${escape(r.label)}</span><span aria-hidden="true">↗</span></a>`;
      })
      .join(
        "",
      )}<p class="source-help">For a PDF, the link opens the relevant PDF page; printed page numbers are included above. Browser PDF viewers may handle page fragments differently.</p><div class="source-publication"><strong>${escape(s.title)}</strong><p>${escape(s.authors)} (${s.year})<br>${escape(s.journal)}</p><a href="https://doi.org/${s.doi}" target="_blank" rel="noopener noreferrer">doi:${s.doi} ↗</a></div><div class="limit-panel"><strong>Interpretation boundary</strong><p>${escape(s.limitation)}</p></div>`;
  dialog.showModal();
  document.querySelector(".dialog-close").focus();
}
let previousFocus;
dialog.addEventListener("close", () => previousFocus?.focus());
document.addEventListener("click", (e) => {
  if (e.target.closest("[data-source]"))
    previousFocus = e.target.closest("[data-source]");
});
document
  .querySelector(".dialog-close")
  .addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      dialog.close();
  }
});
window.addEventListener("hashchange", () => {
  if (location.hash === "#main") {
    main.focus();
    return;
  }
  routeFromHash();
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
});
async function initialize() {
  try {
    const response = await fetch("./data/studies.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    data = await response.json();
    routeFromHash();
    render();
  } catch (error) {
    main.innerHTML =
      '<div class="empty"><h1>The evidence could not load.</h1><p>Serve this folder with <code>npm run dev</code>, or use the hosted GitHub Pages application.</p><button class="button" onclick="location.reload()">Try again</button></div>';
    console.error(error);
  }
}
initialize();
