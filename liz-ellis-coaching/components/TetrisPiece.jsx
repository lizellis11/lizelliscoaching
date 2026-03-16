"use client";

const PIECES = {
  I: { color: "#00C2D4", cells: [[0,0],[1,0],[2,0],[3,0]] },
  O: { color: "#F5C800", cells: [[0,0],[1,0],[0,1],[1,1]] },
  T: { color: "#A855F7", cells: [[1,0],[0,1],[1,1],[2,1]] },
  S: { color: "#22C55E", cells: [[1,0],[2,0],[0,1],[1,1]] },
  Z: { color: "#EF4444", cells: [[0,0],[1,0],[1,1],[2,1]] },
  J: { color: "#3B82F6", cells: [[0,0],[0,1],[1,1],[2,1]] },
  L: { color: "#F97316", cells: [[2,0],[0,1],[1,1],[2,1]] },
};

const CELL = 28;

export default function TetrisPiece({ type, size = 1, style = {} }) {
  const p = PIECES[type];
  const maxX = Math.max(...p.cells.map(([x]) => x));
  const maxY = Math.max(...p.cells.map(([, y]) => y));
  const w = (maxX + 1) * CELL * size;
  const h = (maxY + 1) * CELL * size;
  return (
    <svg width={w} height={h} style={{ display: "block", ...style }}>
      {p.cells.map(([x, y], i) => (
        <g key={i} transform={`translate(${x * CELL * size}, ${y * CELL * size})`}>
          <rect width={CELL * size - 2} height={CELL * size - 2} rx={3 * size} fill={p.color} />
          <rect width={(CELL * size - 2) * 0.55} height={4 * size} rx={2} x={4 * size} y={4 * size} fill="rgba(255,255,255,0.45)" />
          <rect width={4 * size} height={(CELL * size - 2) * 0.45} rx={2} x={4 * size} y={4 * size} fill="rgba(255,255,255,0.25)" />
          <rect width={CELL * size - 2} height={CELL * size - 2} rx={3 * size} fill="none" stroke="rgba(0,0,0,0.15)" strokeWidth={1} />
        </g>
      ))}
    </svg>
  );
}

export { PIECES };
