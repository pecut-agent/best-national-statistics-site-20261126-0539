// Every figure on the site, each with its observation year and source label.
// Sources named as plain text only; this site makes no network requests.
export const HERO_STATS = [
  { label: "Population", value: "285.7 million", detail: "4th most populous country", year: "2025", source: "World Bank WDI" },
  { label: "GDP", value: "$1.45 trillion", detail: "17th largest economy", year: "2025", source: "World Bank WDI" },
  { label: "GDP growth", value: "5.47% y/y", detail: "Third quarter", year: "Q3 2026", source: "BPS" },
  { label: "Inflation", value: "3.23% y/y", detail: "Inside the BI target range", year: "Oct 2026", source: "BPS" },
];

export const GDP_GROWTH = [
  { period: "2021", value: 3.69 },
  { period: "2022", value: 5.31 },
  { period: "2023", value: 5.05 },
  { period: "2024", value: 5.03 },
  { period: "2025", value: 5.11 },
  { period: "Q3 2026", value: 5.47 },
];

export const ECONOMY_CARDS = [
  { label: "GDP per capita", value: "$5,060", detail: "Current US dollars", year: "2025", source: "World Bank WDI" },
  { label: "Full-year growth", value: "5.11%", detail: "Real GDP growth", year: "2025", source: "BPS" },
  { label: "Open unemployment", value: "4.68%", detail: "Share of labour force", year: "Feb 2026", source: "BPS" },
  { label: "Poverty rate", value: "8.07%", detail: "22.93 million people", year: "Mar 2026", source: "BPS" },
];

export const INFLATION = {
  value: 3.23,
  bandLow: 1.5,
  bandHigh: 3.5,
  scaleMax: 5,
  year: "Oct 2026",
  source: "BPS; target Bank Indonesia",
};

export const PEOPLE_CARDS = [
  { label: "Population", value: "285,721,236", detail: "Total residents", year: "2025", source: "World Bank WDI" },
  { label: "World rank", value: "4th", detail: "Most populous country", year: "2025", source: "World Bank WDI" },
  { label: "Life expectancy", value: "71.3 years", detail: "At birth", year: "2024", source: "World Bank WDI" },
  { label: "Poverty headcount", value: "22.93 million", detail: "8.07% of population", year: "Mar 2026", source: "BPS" },
];

export const SOURCE_NOTES = [
  { name: "BPS — Statistics Indonesia", role: "Quarterly GDP growth, monthly inflation, labour force and poverty releases.", cadence: "Monthly to quarterly" },
  { name: "World Bank WDI", role: "Population, GDP, GDP per capita and life expectancy series.", cadence: "Annual" },
  { name: "Bank Indonesia", role: "Inflation target range of 1.5–3.5% used as the reference band.", cadence: "Policy framework" },
];
