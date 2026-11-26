import { HERO_STATS, GDP_GROWTH, ECONOMY_CARDS, INFLATION, PEOPLE_CARDS, SOURCE_NOTES } from "./data.js";
import { barChart, bandChart } from "./charts.js";

function statCard(card) {
  return `<article class="stat-card">
    <p class="stat-label">${card.label}</p>
    <p class="stat-value">${card.value}</p>
    <p class="stat-detail">${card.detail}</p>
    <p class="stat-meta"><span class="chip">${card.year}</span><span class="chip chip-source">${card.source}</span></p>
  </article>`;
}

export function overviewView() {
  return `<section class="hero">
    <h1>The archipelago, measured.</h1>
    <p class="hero-lede">Indonesia's headline statistics in one place — growth, prices, jobs and people — each figure dated and sourced.</p>
    <div class="stat-grid">${HERO_STATS.map(statCard).join("")}</div>
  </section>
  <section class="panel">
    <div class="panel-head">
      <h2>Growth holds above five percent</h2>
      <a class="panel-link" href="#/economy">Open the economy section</a>
    </div>
    ${barChart(GDP_GROWTH, { max: 6, label: "Real GDP growth by year, percent" })}
    <p class="panel-note">Real GDP growth, percent year on year. Annual figures 2021–2025 and Q3 2026. Source: BPS.</p>
  </section>`;
}

export function economyView(state) {
  const rows = state.range === "recent" ? GDP_GROWTH.slice(2) : GDP_GROWTH;
  return `<section class="page-head">
    <h1>Economy</h1>
    <p class="hero-lede">Output, prices and work — the quarterly and monthly releases that set the tone.</p>
  </section>
  <section class="panel">
    <div class="panel-head">
      <h2>Real GDP growth (% y/y)</h2>
      <div class="segmented" role="group" aria-label="Chart range">
        <button type="button" data-range="all" class="${state.range === "all" ? "is-active" : ""}">2021–2026</button>
        <button type="button" data-range="recent" class="${state.range === "recent" ? "is-active" : ""}">2023–2026</button>
      </div>
    </div>
    ${barChart(rows, { max: 6, label: "Real GDP growth by year, percent" })}
    <p class="panel-note">Annual growth 2021–2025; Q3 2026 is the latest quarterly reading. Source: BPS.</p>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Inflation vs the BI target</h2></div>
    ${bandChart(INFLATION)}
    <p class="panel-note">Consumer price inflation, ${INFLATION.year}: ${INFLATION.value}% year on year, inside Bank Indonesia's ${INFLATION.bandLow}–${INFLATION.bandHigh}% target range. Source: ${INFLATION.source}.</p>
  </section>
  <section class="stat-grid">${ECONOMY_CARDS.map(statCard).join("")}</section>`;
}

export function peopleView() {
  return `<section class="page-head">
    <h1>People</h1>
    <p class="hero-lede">285.7 million residents — the world's fourth-largest population, living longer than a generation ago.</p>
  </section>
  <section class="stat-grid stat-grid-wide">${PEOPLE_CARDS.map(statCard).join("")}</section>
  <section class="panel">
    <div class="panel-head"><h2>What the numbers say</h2></div>
    <ul class="reading-list">
      <li><strong>Scale:</strong> at 285,721,236 people (2025, World Bank WDI), Indonesia is the 4th most populous country on Earth.</li>
      <li><strong>Longevity:</strong> life expectancy at birth reached 71.3 years in 2024 (World Bank WDI).</li>
      <li><strong>Hardship:</strong> 8.07% of the population — 22.93 million people — lived below the poverty line in March 2026 (BPS).</li>
      <li><strong>Work:</strong> open unemployment stood at 4.68% of the labour force in February 2026 (BPS).</li>
    </ul>
  </section>`;
}

export function sourcesView() {
  const rows = SOURCE_NOTES.map((s) => `<tr><td>${s.name}</td><td>${s.role}</td><td>${s.cadence}</td></tr>`).join("");
  return `<section class="page-head">
    <h1>Sources &amp; method</h1>
    <p class="hero-lede">Where every figure comes from, and how to read it.</p>
  </section>
  <section class="panel">
    <table class="source-table">
      <thead><tr><th>Source</th><th>Used for</th><th>Cadence</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <ul class="reading-list">
      <li>Each card prints its observation year next to its source, so a 2025 annual figure is never read as a 2026 one.</li>
      <li>Quarterly and monthly readings (Q3 2026 growth, October 2026 inflation) are labelled with their period, not the year alone.</li>
      <li>Figures were retrieved in November 2026 and are frozen into this page; nothing is fetched when the page opens.</li>
      <li>Estimates and survey-based releases keep the wording of their source release.</li>
    </ul>
  </section>`;
}
