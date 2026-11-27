import React from 'react';

interface AngleProfileDiagramProps {
  showBendAngle?: boolean;
}

export const AngleProfileDiagram: React.FC<AngleProfileDiagramProps> = () => {
  const blue = '#2b6ba8';
  const stroke = '#3f3f3f';

  // Corner at (132, 236). Angle arc radius = 59, split cleanly around label 'a' at 135 deg:
  // Left (180 deg): (73, 236)
  // Gap start (149 deg): (132 - 59*cos(31), 236 - 59*sin(31)) = (81.43, 205.61)
  // Midpoint (135 deg): (90.28, 194.28)
  // Gap end (121 deg): (132 - 59*cos(59), 236 - 59*sin(59)) = (101.61, 185.43)
  // Top (90 deg): (132, 177)
  return (
    <svg
      viewBox="0 0 560 290"
      className="w-full h-auto max-h-[265px] select-none"
      role="img"
      aria-label="90 degree L-angle sheet metal profile showing leg 1, leg 2, thickness t, bend radius r, and bend angle a"
    >
      <defs>
        <marker
          id="ang-arrow-end"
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
          id="ang-arrow-start"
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

      {/* Outer mold line extension bottom-left */}
      <line x1="38" y1="236" x2="175" y2="236" stroke={blue} strokeWidth="0.75" />

      {/* L-Angle sheet metal profile:
          Left outer x = 132, thickness t = 9 => inner x = 141
          Bottom outer y = 236, inner y = 227
          Inner radius r = 34 => Center C = (175, 193)
          Outer radius = 43
      */}
      <path
        d={[
          'M 132 22',
          'L 141 22',
          'L 141 193',
          'A 34 34 0 0 0 175 227',
          'L 528 227',
          'L 528 236',
          'L 175 236',
          'A 43 43 0 0 1 132 193',
          'Z',
        ].join(' ')}
        fill="#ffffff"
        stroke={stroke}
        strokeWidth="1.2"
        strokeLinejoin="miter"
      />

      {/* Dimension: leg 1 (left vertical) */}
      <line x1="38" y1="22" x2="132" y2="22" stroke={blue} strokeWidth="0.75" />
      <line
        x1="48"
        y1="22"
        x2="48"
        y2="112"
        stroke={blue}
        strokeWidth="0.95"
        markerStart="url(#ang-arrow-start)"
      />
      <line
        x1="48"
        y1="142"
        x2="48"
        y2="236"
        stroke={blue}
        strokeWidth="0.95"
        markerEnd="url(#ang-arrow-end)"
      />
      <text x="48" y="132" fill={blue} fontSize="16" fontWeight="500" textAnchor="middle">
        leg 1
      </text>

      {/* Dimension: leg 2 (bottom horizontal) */}
      <line x1="132" y1="193" x2="132" y2="274" stroke={blue} strokeWidth="0.75" />
      <line x1="528" y1="236" x2="528" y2="274" stroke={blue} strokeWidth="0.75" />
      <line
        x1="132"
        y1="262"
        x2="305"
        y2="262"
        stroke={blue}
        strokeWidth="0.95"
        markerStart="url(#ang-arrow-start)"
      />
      <line
        x1="355"
        y1="262"
        x2="528"
        y2="262"
        stroke={blue}
        strokeWidth="0.95"
        markerEnd="url(#ang-arrow-end)"
      />
      <text x="330" y="267" fill={blue} fontSize="16" fontWeight="500" textAnchor="middle">
        leg 2
      </text>

      {/* Dimension: t */}
      <line
        x1="112"
        y1="44"
        x2="132"
        y2="44"
        stroke={blue}
        strokeWidth="0.95"
        markerEnd="url(#ang-arrow-end)"
      />
      <line
        x1="141"
        y1="44"
        x2="162"
        y2="44"
        stroke={blue}
        strokeWidth="0.95"
        markerStart="url(#ang-arrow-start)"
      />
      <text x="167" y="49" fill={blue} fontSize="16" fontWeight="500">
        t
      </text>

      {/* Leader: r (tip touching inner arc at 135 deg: 150.96, 217.04) */}
      <polyline
        points="151,217 196,172 208,172"
        fill="none"
        stroke={blue}
        strokeWidth="0.95"
        markerStart="url(#ang-arrow-start)"
      />
      <text x="213" y="177" fill={blue} fontSize="16" fontWeight="500">
        r
      </text>

      {/* Angle arc: a (split cleanly around midpoint label 'a') */}
      <path
        d="M 73 236 A 59 59 0 0 1 81.43 205.61"
        fill="none"
        stroke={blue}
        strokeWidth="0.95"
        markerStart="url(#ang-arrow-start)"
      />
      <path
        d="M 101.61 185.43 A 59 59 0 0 1 132 177"
        fill="none"
        stroke={blue}
        strokeWidth="0.95"
        markerEnd="url(#ang-arrow-end)"
      />
      <text x="90.3" y="199.5" fill={blue} fontSize="16" fontWeight="500" textAnchor="middle">
        a
      </text>
    </svg>
  );
};

interface AngleFlatPatternDiagramProps {
  bRatio?: number;
}

export const AngleFlatPatternDiagram: React.FC<AngleFlatPatternDiagramProps> = ({
  bRatio = 0.325,
}) => {
  const blue = '#2b6ba8';
  const stroke = '#3f3f3f';

  const clampedRatio = Math.max(0.18, Math.min(0.82, Number.isFinite(bRatio) ? bRatio : 0.325));
  const leftX = 35;
  const rightX = 525;
  const frontY = 92;
  const backY = 18;
  const topLeftX = 140;
  const topRightX = 420;

  const bendFrontX = leftX + (rightX - leftX) * clampedRatio;
  const bendBackX = topLeftX + (topRightX - topLeftX) * clampedRatio;

  return (
    <svg
      viewBox="0 0 560 190"
      className="w-full h-auto max-h-[175px] select-none"
      role="img"
      aria-label="Flat pattern layout showing bend line b and flat pattern width fp"
    >
      <defs>
        <marker
          id="afp-arrow-end"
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
          id="afp-arrow-start"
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

      {/* Perspective flat sheet */}
      <polygon
        points={`${topLeftX},${backY} ${topRightX},${backY} ${rightX},${frontY} ${leftX},${frontY}`}
        fill="#ffffff"
        stroke={stroke}
        strokeWidth="1.15"
        strokeLinejoin="miter"
      />
      {/* Front thickness edge */}
      <rect
        x={leftX}
        y={frontY}
        width={rightX - leftX}
        height="4.5"
        fill="#ffffff"
        stroke={stroke}
        strokeWidth="1.15"
      />

      {/* Dotted bend line */}
      <line
        x1={bendBackX}
        y1={backY}
        x2={bendFrontX}
        y2={frontY}
        stroke={stroke}
        strokeWidth="1"
        strokeDasharray="1.5 3.5"
      />

      {/* Extension lines */}
      <line x1={leftX} y1={frontY + 4.5} x2={leftX} y2="176" stroke={blue} strokeWidth="0.75" />
      <line x1={bendFrontX} y1={frontY + 4.5} x2={bendFrontX} y2="144" stroke={blue} strokeWidth="0.75" />
      <line x1={rightX} y1={frontY + 4.5} x2={rightX} y2="176" stroke={blue} strokeWidth="0.75" />

      {/* Dimension: b */}
      <line
        x1={leftX}
        y1="132"
        x2={(leftX + bendFrontX) / 2 - 14}
        y2="132"
        stroke={blue}
        strokeWidth="0.95"
        markerStart="url(#afp-arrow-start)"
      />
      <line
        x1={(leftX + bendFrontX) / 2 + 14}
        y1="132"
        x2={bendFrontX}
        y2="132"
        stroke={blue}
        strokeWidth="0.95"
        markerEnd="url(#afp-arrow-end)"
      />
      <text
        x={(leftX + bendFrontX) / 2}
        y="137"
        fill={blue}
        fontSize="16"
        fontWeight="500"
        textAnchor="middle"
      >
        b
      </text>

      {/* Dimension: fp */}
      <line
        x1={leftX}
        y1="164"
        x2={(leftX + rightX) / 2 - 16}
        y2="164"
        stroke={blue}
        strokeWidth="0.95"
        markerStart="url(#afp-arrow-start)"
      />
      <line
        x1={(leftX + rightX) / 2 + 16}
        y1="164"
        x2={rightX}
        y2="164"
        stroke={blue}
        strokeWidth="0.95"
        markerEnd="url(#afp-arrow-end)"
      />
      <text
        x={(leftX + rightX) / 2}
        y="169"
        fill={blue}
        fontSize="16"
        fontWeight="500"
        textAnchor="middle"
      >
        fp
      </text>
    </svg>
  );
};
