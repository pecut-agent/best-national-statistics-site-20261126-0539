// SVG chart builders: pure functions from data to markup strings.

export function barChart(rows, opts = {}) {
  const width = 640;
  const height = 300;
  const padL = 44;
  const padR = 12;
  const padT = 26;
  const padB = 40;
  const max = opts.max ?? Math.max(...rows.map((r) => r.value)) * 1.18;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const step = plotW / rows.length;
  const barW = Math.min(64, step * 0.58);
  const y = (v) => padT + plotH - (v / max) * plotH;

  let grid = "";
  for (let g = 0; g <= 3; g += 1) {
    const gv = (max / 3) * g;
    const gy = y(gv);
    grid += `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${width - padR}" y2="${gy.toFixed(1)}" class="grid-line"/>`;
    grid += `<text x="${padL - 8}" y="${(gy + 4).toFixed(1)}" class="axis-label" text-anchor="end">${gv.toFixed(1)}</text>`;
  }

  const bars = rows.map((r, i) => {
    const x = padL + step * i + (step - barW) / 2;
    const top = y(r.value);
    const cls = r.period.startsWith("Q") ? "bar bar-latest" : "bar";
    return `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${(padT + plotH - top).toFixed(1)}" rx="4" class="${cls}"/>`
      + `<text x="${(x + barW / 2).toFixed(1)}" y="${(top - 8).toFixed(1)}" class="bar-value" text-anchor="middle">${r.value.toFixed(2)}</text>`
      + `<text x="${(x + barW / 2).toFixed(1)}" y="${height - 14}" class="axis-label" text-anchor="middle">${r.period}</text>`;
  }).join("");

  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${opts.label ?? "Bar chart"}" class="chart">${grid}${bars}</svg>`;
}

export function bandChart(inf) {
  const width = 640;
  const height = 150;
  const padL = 44;
  const padR = 24;
  const plotW = width - padL - padR;
  const x = (v) => padL + (v / inf.scaleMax) * plotW;
  const bandX = x(inf.bandLow);
  const bandW = x(inf.bandHigh) - bandX;
  const markerX = x(inf.value);

  let ticks = "";
  for (let t = 0; t <= inf.scaleMax; t += 1) {
    ticks += `<text x="${x(t).toFixed(1)}" y="${height - 12}" class="axis-label" text-anchor="middle">${t}%</text>`;
  }

  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Inflation ${inf.value}% against the Bank Indonesia target band ${inf.bandLow} to ${inf.bandHigh} percent" class="chart">`
    + `<rect x="${padL}" y="52" width="${plotW}" height="26" rx="13" class="band-track"/>`
    + `<rect x="${bandX.toFixed(1)}" y="52" width="${bandW.toFixed(1)}" height="26" class="band-range"/>`
    + `<text x="${(bandX + bandW / 2).toFixed(1)}" y="40" class="band-label" text-anchor="middle">BI target ${inf.bandLow}–${inf.bandHigh}%</text>`
    + `<line x1="${markerX.toFixed(1)}" y1="44" x2="${markerX.toFixed(1)}" y2="88" class="band-marker"/>`
    + `<text x="${markerX.toFixed(1)}" y="30" class="bar-value" text-anchor="middle">${inf.value.toFixed(2)}%</text>`
    + ticks
    + `</svg>`;
}
