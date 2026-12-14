// Sample a terrain surface in perspective, painting nearer ridges last.
const rows = Array.from({ length: 46 }, (_, row) => {
  const z = row / 45;
  const points = Array.from({ length: 81 }, (_, i) => {
    const x = i / 80;
    const peak = (cx: number, cz: number, width: number) =>
      Math.exp(-(((x - cx) / width) ** 2 + ((z - cz) / 0.24) ** 2));
    const h =
      106 * peak(0.33, 0.32, 0.16) +
      84 * peak(0.79, 0.48, 0.21) +
      38 * peak(0.55, 0.67, 0.21) +
      26 * peak(0.08, 0.62, 0.15);
    const y =
      183 +
      z * 130 -
      h *
        (1 +
          0.09 * Math.sin(38 * x + 8 * z) +
          0.05 * Math.sin(77 * x - 5 * z)) +
      6 * Math.sin(x * 16 + z * 9);
    return [Math.round(260 + (x - 0.5) * (520 + z * 160)), Math.round(y)];
  });
  return points;
});

export default function Landscape() {
  return (
    <svg viewBox="0 0 520 320" aria-hidden="true" className="landscape">
      <defs>
        <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r=".9" fill="currentColor" opacity=".4" />
        </pattern>
        <linearGradient id="sun" x2="0" y2="1">
          <stop stopColor="currentColor" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".05" />
        </linearGradient>
        <radialGradient id="fade">
          <stop offset=".58" stopColor="white" />
          <stop offset="1" stopColor="black" />
        </radialGradient>
        <mask id="edges">
          <rect width="520" height="320" fill="url(#fade)" />
        </mask>
      </defs>
      <g mask="url(#edges)">
        <rect width="520" height="320" fill="url(#dots)" />
        <circle cx="302" cy="136" r="84" fill="url(#sun)" />
        {rows.map((row, j) => (
          <g key={j}>
            <polygon
              points={row.join(" ") + " 620,350 -100,350"}
              fill="var(--bg)"
            />
            <path
              d={
                "M" +
                row.join(" L") +
                (j
                  ? row
                      .map(([x, y], i) =>
                        i % 2 ? "" : " M" + x + "," + y + " L" + rows[j - 1][i]
                      )
                      .join("")
                  : "")
              }
              stroke="currentColor"
              strokeWidth=".85"
              strokeOpacity={1 - j / 65}
              fill="none"
            />
          </g>
        ))}
      </g>
    </svg>
  );
}
