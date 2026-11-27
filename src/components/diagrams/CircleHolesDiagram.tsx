import React from 'react';

interface CircleHolesDiagramProps {
  holeCount: number;
}

export const CircleHolesDiagram: React.FC<CircleHolesDiagramProps> = ({ holeCount }) => {
  const blue = '#2b6ba8';
  const stroke = '#4a4a4a';
  const cx = 280;
  const cy = 220;
  const R = 144;

  const safeCount = Math.max(2, Math.min(36, Math.round(Number.isFinite(holeCount) ? holeCount : 8)));
  const stepAngle = (2 * Math.PI) / safeCount;
  // Position first two holes symmetrically straddling 12 o'clock (-PI/2)
  const startAngle = -Math.PI / 2 - stepAngle / 2;

  const holes = Array.from({ length: safeCount }, (_, i) => {
    const theta = startAngle + i * stepAngle;
    return {
      x: cx + R * Math.cos(theta),
      y: cy + R * Math.sin(theta),
    };
  });

  // Top two holes (index 0 and index 1)
  const hLeft = holes[0];
  const hRight = holes[1];
  const holeRadius = safeCount <= 12 ? 11.5 : safeCount <= 20 ? 8.5 : 6;

  // Radius arrow pointing up-left at -135 deg (centered between holes for h=8)
  const rAngle = (-135 * Math.PI) / 180;
  const rx = cx + R * Math.cos(rAngle);
  const ry = cy + R * Math.sin(rAngle);

  // Dimension line y for 'd'
  const dY = Math.min(hLeft.y, hRight.y) - 42;

  return (
    <svg
      viewBox="0 0 560 400"
      className="w-full h-auto max-h-[340px] select-none"
      role="img"
      aria-label={`Bolt circle diagram with ${safeCount} holes, radius r, and distance between holes d`}
    >
      <defs>
        <marker
          id="hoc-arrow-end"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill={blue} />
        </marker>
        <marker
          id="hoc-arrow-start"
          viewBox="0 0 10 10"
          refX="1"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto"
        >
          <path d="M 10 1.5 L 0 5 L 10 8.5 z" fill={blue} />
        </marker>
      </defs>

      {/* Pitch circle */}
      <circle
        cx={cx}
        cy={cy}
        r={R}
        fill="none"
        stroke={stroke}
        strokeWidth="1"
        strokeDasharray="1.5 3.5"
      />

      {/* Holes */}
      {holes.map((hole, idx) => (
        <circle
          key={idx}
          cx={hole.x}
          cy={hole.y}
          r={holeRadius}
          fill="#ffffff"
          stroke={stroke}
          strokeWidth="1.1"
        />
      ))}

      {/* Radius leader line & label 'r' */}
      <polyline
        points={`${rx},${ry} ${cx},${cy} ${cx + 14},${cy}`}
        fill="none"
        stroke={blue}
        strokeWidth="0.95"
        markerStart="url(#hoc-arrow-start)"
      />
      <text x={cx + 21} y={cy + 5} fill={blue} fontSize="17" fontWeight="500">
        r
      </text>

      {/* Distance 'd' extension lines down to hole centers */}
      <line x1={hLeft.x} y1={hLeft.y} x2={hLeft.x} y2={dY - 12} stroke={blue} strokeWidth="0.75" />
      <line x1={hRight.x} y1={hRight.y} x2={hRight.x} y2={dY - 12} stroke={blue} strokeWidth="0.75" />

      {Math.abs(hRight.x - hLeft.x) > 46 ? (
        <>
          <line
            x1={hLeft.x}
            y1={dY}
            x2={cx - 14}
            y2={dY}
            stroke={blue}
            strokeWidth="0.95"
            markerStart="url(#hoc-arrow-start)"
          />
          <line
            x1={cx + 14}
            y1={dY}
            x2={hRight.x}
            y2={dY}
            stroke={blue}
            strokeWidth="0.95"
            markerEnd="url(#hoc-arrow-end)"
          />
          <text x={cx} y={dY + 5} fill={blue} fontSize="17" fontWeight="500" textAnchor="middle">
            d
          </text>
        </>
      ) : (
        <>
          <line
            x1={hLeft.x - 26}
            y1={dY}
            x2={hLeft.x}
            y2={dY}
            stroke={blue}
            strokeWidth="0.95"
            markerEnd="url(#hoc-arrow-end)"
          />
          <line
            x1={hRight.x}
            y1={dY}
            x2={hRight.x + 26}
            y2={dY}
            stroke={blue}
            strokeWidth="0.95"
            markerStart="url(#hoc-arrow-start)"
          />
          <text x={cx} y={dY - 10} fill={blue} fontSize="17" fontWeight="500" textAnchor="middle">
            d
          </text>
        </>
      )}
    </svg>
  );
};
