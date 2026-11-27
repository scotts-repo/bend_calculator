import React from 'react';

interface BendDiagramProps {
  angleDeg?: number;
}

export const BendDiagram: React.FC<BendDiagramProps> = () => {
  // Exact CAD geometry matching Screenshot 2:
  // Center C = (195, 177), inner radius R_in = 38, thickness t = 9, outer radius R_out = 47
  // Neutral axis R_mid = 42.5
  // Bottom leg runs horizontally right from x = 195 (y_in = 215, y_out = 224)
  // Upward flange bends at 120 deg from bottom leg (dir = (0.5, -0.866025))
  // Outer mold line intersection: x_int = 195 - 47 * tan(60 deg) = 113.60, y_int = 224
  const blue = '#2b6ba8';
  const stroke = '#3f3f3f';

  // Angle 'a' arc centered at (113.60, 224) with radius 78.6, split cleanly around label 'a'
  // 180 deg (left) = (35.0, 224)
  // 147 deg (bottom of gap) = (113.6 + 78.6*cos(147), 224 - 78.6*sin(147)) = (47.68, 181.19) -> wait in SVG -y is up:
  // Using angle theta from +x upward (CCW in standard math):
  // Left horizontal = 180 deg -> (35.0, 224)
  // Gap center = 150 deg -> (45.5, 184.7)
  // Gap bottom (160 deg) = (113.6 - 78.6*0.9397, 224 - 78.6*0.3420) = (39.74, 197.12)
  // Gap top (140 deg)    = (113.6 - 78.6*0.7660, 224 - 78.6*0.6428) = (53.39, 173.48)
  // Mold line (60 deg)   = (113.6 + 78.6*0.5, 224 - 78.6*0.8660)    = (152.90, 155.93)

  return (
    <svg
      viewBox="0 0 560 280"
      className="w-full h-auto max-h-[260px] select-none"
      role="img"
      aria-label="Sheet metal bend diagram showing thickness t, bend radius r, bend angle a, bend allowance ba, and set back sb"
    >
      <defs>
        <marker
          id="bend-arrow-end"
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
          id="bend-arrow-start"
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

      {/* Outer mold line extensions meeting exactly at (113.6, 224) */}
      <line x1="24" y1="224" x2="195" y2="224" stroke={blue} strokeWidth="0.75" />
      <line x1="113.6" y1="224" x2="154.3" y2="153.5" stroke={blue} strokeWidth="0.75" />

      {/* Sheet metal cross-section */}
      <path
        d={[
          'M 526 215',
          'L 195 215',
          'A 38 38 0 0 1 162.09 158',
          'L 239.59 23.77',
          'L 231.80 19.27',
          'L 154.30 153.5',
          'A 47 47 0 0 0 195 224',
          'L 526 224',
          'Z',
        ].join(' ')}
        fill="#ffffff"
        stroke={stroke}
        strokeWidth="1.2"
        strokeLinejoin="miter"
      />

      {/* Neutral axis / Bend Allowance arc (R_mid = 42.5) */}
      <path
        d="M 193.5 219.47 A 42.5 42.5 0 0 1 159.0 157.2"
        fill="none"
        stroke={blue}
        strokeWidth="1.15"
        markerStart="url(#bend-arrow-start)"
        markerEnd="url(#bend-arrow-end)"
      />

      {/* Angle 'a' arc (split cleanly around midpoint label 'a' at 120 deg) */}
      <path
        d="M 35 224 A 78.6 78.6 0 0 1 62.04 164.68"
        fill="none"
        stroke={blue}
        strokeWidth="0.95"
        markerStart="url(#bend-arrow-start)"
      />
      <path
        d="M 88.01 149.68 A 78.6 78.6 0 0 1 152.90 155.93"
        fill="none"
        stroke={blue}
        strokeWidth="0.95"
        markerEnd="url(#bend-arrow-end)"
      />
      <text x="74.3" y="161" fill={blue} fontSize="16" fontWeight="500" textAnchor="middle">
        a
      </text>

      {/* Dimension: t (thickness) touching flange faces near top end */}
      <line
        x1="208.5"
        y1="14.5"
        x2="227.5"
        y2="25.5"
        stroke={blue}
        strokeWidth="0.95"
        markerEnd="url(#bend-arrow-end)"
      />
      <path
        d="M 237 31 L 256 42 L 270 42"
        fill="none"
        stroke={blue}
        strokeWidth="0.95"
        markerStart="url(#bend-arrow-start)"
      />
      <text x="275" y="47" fill={blue} fontSize="16" fontWeight="500">
        t
      </text>

      {/* Leader: ba (pointing directly onto neutral-axis arc R_mid = 42.5) */}
      <polyline
        points="153.2,169.2 186,143 204,143"
        fill="none"
        stroke={blue}
        strokeWidth="0.95"
        markerStart="url(#bend-arrow-start)"
      />
      <text x="209" y="148" fill={blue} fontSize="16" fontWeight="500">
        ba
      </text>

      {/* Leader: r (pointing directly onto inside bend radius R_in = 38) */}
      <polyline
        points="163.6,198.4 189,176 204,176"
        fill="none"
        stroke={blue}
        strokeWidth="0.95"
        markerStart="url(#bend-arrow-start)"
      />
      <text x="209" y="181" fill={blue} fontSize="16" fontWeight="500">
        r
      </text>

      {/* Dimension: sb (set back from mold line intersection x=113.6 to tangent x=195) */}
      <line x1="113.6" y1="224" x2="113.6" y2="264" stroke={blue} strokeWidth="0.75" />
      <line x1="195" y1="224" x2="195" y2="264" stroke={blue} strokeWidth="0.75" />
      <line
        x1="115.5"
        y1="252"
        x2="139"
        y2="252"
        stroke={blue}
        strokeWidth="0.95"
        markerStart="url(#bend-arrow-start)"
      />
      <line
        x1="170"
        y1="252"
        x2="193"
        y2="252"
        stroke={blue}
        strokeWidth="0.95"
        markerEnd="url(#bend-arrow-end)"
      />
      <text x="154.3" y="257" fill={blue} fontSize="16" fontWeight="500" textAnchor="middle">
        sb
      </text>
    </svg>
  );
};
