// The two meshes sit on either side of the portrait. Each node lists the
// earlier neighbors it connects to, so each segment is drawn just once.
type Node = { x: number; y: number; links: number[]; hub?: boolean }

const left: Node[] = [
  { x: 330, y: 545, links: [] },
  { x: 219, y: 501, links: [0] },
  { x: 115, y: 518, links: [1] },
  { x: 141, y: 424, links: [1, 2] },
  { x: 32, y: 449, links: [2, 3] },
  { x: 88, y: 353, links: [3, 4], hub: true },
  { x: 20, y: 262, links: [4, 5] },
  { x: 108, y: 231, links: [5, 6] },
  { x: 157, y: 131, links: [7] },
  { x: 54, y: 155, links: [6, 7, 8] },
  { x: 101, y: 65, links: [8, 9] },
  { x: 223, y: 72, links: [8, 10], hub: true },
  { x: 318, y: 20, links: [11] },
  { x: 202, y: 560, links: [0, 1, 2] },
  { x: 40, y: 339, links: [4, 5, 6] },
  { x: 308, y: 64, links: [11, 12] },
]

const right: Node[] = [
  { x: 318, y: 20, links: [] },
  { x: 427, y: 83, links: [0] },
  { x: 518, y: 46, links: [0, 1] },
  { x: 517, y: 139, links: [1, 2] },
  { x: 621, y: 88, links: [2, 3] },
  { x: 574, y: 199, links: [3, 4], hub: true },
  { x: 656, y: 244, links: [4, 5] },
  { x: 555, y: 319, links: [5, 6] },
  { x: 607, y: 411, links: [7] },
  { x: 634, y: 341, links: [6, 7, 8] },
  { x: 517, y: 419, links: [7, 8] },
  { x: 540, y: 508, links: [8, 10] },
  { x: 431, y: 494, links: [10, 11], hub: true },
  { x: 384, y: 561, links: [12] },
  { x: 330, y: 545, links: [12, 13] },
  { x: 462, y: 551, links: [11, 12, 13] },
]

function Mesh({ nodes, route, delay }: { nodes: Node[]; route: number[]; delay: number }) {
  return (
    <g>
      {nodes.map(({ x, y, links }, i) => links.length > 0 && (
        <path
          key={i}
          d={links.map((j) => `M${x} ${y} L${nodes[j].x} ${nodes[j].y}`).join(" ")}
          stroke="currentColor"
          strokeOpacity={i < 10 ? 0.32 : 0.22}
          className={i >= 10 ? "hidden md:block" : undefined}
        />
      ))}
      <polyline
        points={route.map((i) => `${nodes[i].x},${nodes[i].y}`).join(" ")}
        pathLength="100"
        stroke="var(--wave-highlight)"
        strokeWidth="3.5"
        strokeDasharray="2 102"
        className="neural-pulse"
        style={{ animationDelay: `${delay}s` }}
      />
      {nodes.map(({ x, y, hub }, i) => (
        <g key={i} className={i >= 10 ? "hidden md:block" : undefined}>
          {hub && (
            <circle
              cx={x}
              cy={y}
              r="19"
              fill="url(#node-glow)"
              className="neural-glow"
              style={{ animationDelay: `${delay - i}s` }}
            />
          )}
          <circle cx={x} cy={y} r={hub ? 5 : 3} fill={i % 3 ? "currentColor" : "var(--wave-edge)"} />
        </g>
      ))}
    </g>
  )
}

export function NeuralArt() {
  return (
    <svg
      viewBox="0 0 660 580"
      aria-hidden="true"
      className="neural-art pointer-events-none absolute inset-0 size-full"
      fill="none"
      strokeLinecap="round"
    >
      <defs>
        <linearGradient id="wave">
          <stop stopColor="var(--wave)" stopOpacity="0" />
          <stop offset=".2" stopColor="var(--wave)" />
          <stop offset=".55" stopColor="var(--wave-highlight)" />
          <stop offset=".87" stopColor="var(--wave)" />
          <stop offset="1" stopColor="var(--wave-edge)" />
        </linearGradient>
        <radialGradient id="node-glow">
          <stop stopColor="var(--wave-highlight)" />
          <stop offset="1" stopColor="var(--wave-highlight)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g className="neural-wave" stroke="url(#wave)">
        {Array.from({ length: 24 }, (_, i) => {
          const t = i / 23
          const bend = Math.sin(t * Math.PI)
          return (
            <path
              key={i}
              className={i % 2 ? "hidden md:block" : undefined}
              d={`M0 ${411 + 76 * t}
                C105 ${304 + 160 * t} 137 ${225 + 290 * t} 249 ${269 + 240 * t}
                S440 ${393 + 176 * t - 94 * bend} 515 ${234 + 198 * t}
                S601 ${124 + 255 * t - 99 * bend} 666 ${100 + 162 * t}`}
              strokeWidth={i % 4 === 0 ? 2 : 1.5}
              strokeDasharray={`0.1 ${6 + 3 * t}`}
            />
          )
        })}
      </g>
      <Mesh nodes={left} route={[11, 8, 7, 5, 3, 1]} delay={-1} />
      <Mesh nodes={right} route={[12, 10, 7, 5, 3, 2]} delay={-7} />
    </svg>
  )
}
