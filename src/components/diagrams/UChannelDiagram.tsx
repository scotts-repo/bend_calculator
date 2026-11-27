import React from 'react';

export const UChannelProfileDiagram: React.FC = () => {
  const blue = '#2b6ba8';
  const stroke = '#3f3f3f';

  // Left corner (104, 226), R=49:
  // 180 deg = (55, 226)
  // 151 deg = (61.14, 202.24), 135 deg = (69.35, 191.35), 119 deg = (80.24, 183.14), 90 deg = (104, 177)
  // Right corner (456, 226), R=49:
  // 90 deg = (456, 177), 61 deg = (479.76, 183.14), 45 deg = (490.65, 191.35), 29 deg = (498.86, 202.24), 0 deg = (505, 226)
  return (
    <svg
      viewBox="0 0 560 280"
      className="w-full h-auto max-h-[255px] select-none"
      role="img"
      aria-label="U channel sheet metal profile showing leg 1, leg 2, leg 3, thickness t, radius r, and bend angles a1 and a2"
    >
      <defs>
        <marker
          id="uch-arrow-end"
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
          id="uch-arrow-start"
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

      {/* Outer mold line extensions bottom-left and bottom-right */}
      <line x1="34" y1="226" x2="147" y2="226" stroke={blue} strokeWidth="0.75" />
      <line x1="413" y1="226" x2="526" y2="226" stroke={blue} strokeWidth="0.75" />

      {/* U-Channel profile:
          Left outer x = 104, inner x = 113 (t = 9)
          Right inner x = 447, outer x = 456
          Bottom outer y = 226, inner y = 217
          Inner radius r = 34 => Left center (147, 183), Right center (413, 183)
          Outer radius = 43
      */}
      <path
        d={[
          'M 104 18',
          'L 113 18',
          'L 113 183',
          'A 34 34 0 0 0 147 217',
          'L 413 217',
          'A 34 34 0 0 0 447 183',
          'L 447 18',
          'L 456 18',
          'L 456 183',
          'A 43 43 0 0 1 413 226',
          'L 147 226',
          'A 43 43 0 0 1 104 183',
          'Z',
        ].join(' ')}
        fill="#ffffff"
        stroke={stroke}
        strokeWidth="1.2"
        strokeLinejoin="miter"
      />

      {/* leg 1 (left vertical) */}
      <line x1="34" y1="18" x2="104" y2="18" stroke={blue} strokeWidth="0.75" />
      <line
        x1="44"
        y1="18"
        x2="44"
        y2="105"
        stroke={blue}
        strokeWidth="0.95"
        markerStart="url(#uch-arrow-start)"
      />
      <line
        x1="44"
        y1="138"
        x2="44"
        y2="226"
        stroke={blue}
        strokeWidth="0.95"
        markerEnd="url(#uch-arrow-end)"
      />
      <text x="44" y="126" fill={blue} fontSize="16" fontWeight="500" textAnchor="middle">
        leg 1
      </text>

      {/* leg 3 (right vertical) */}
      <line x1="456" y1="18" x2="526" y2="18" stroke={blue} strokeWidth="0.75" />
      <line
        x1="516"
        y1="18"
        x2="516"
        y2="105"
        stroke={blue}
        strokeWidth="0.95"
        markerStart="url(#uch-arrow-start)"
      />
      <line
        x1="516"
        y1="138"
        x2="516"
        y2="226"
        stroke={blue}
        strokeWidth="0.95"
        markerEnd="url(#uch-arrow-end)"
      />
      <text x="516" y="126" fill={blue} fontSize="16" fontWeight="500" textAnchor="middle">
        leg 3
      </text>

      {/* leg 2 (bottom horizontal) */}
      <line x1="104" y1="183" x2="104" y2="266" stroke={blue} strokeWidth="0.75" />
      <line x1="456" y1="183" x2="456" y2="266" stroke={blue} strokeWidth="0.75" />
      <line
        x1="104"
        y1="254"
        x2="255"
        y2="254"
        stroke={blue}
        strokeWidth="0.95"
        markerStart="url(#uch-arrow-start)"
      />
      <line
        x1="305"
        y1="254"
        x2="456"
        y2="254"
        stroke={blue}
        strokeWidth="0.95"
        markerEnd="url(#uch-arrow-end)"
      />
      <text x="280" y="259" fill={blue} fontSize="16" fontWeight="500" textAnchor="middle">
        leg 2
      </text>

      {/* t (thickness) */}
      <line
        x1="84"
        y1="40"
        x2="104"
        y2="40"
        stroke={blue}
        strokeWidth="0.95"
        markerEnd="url(#uch-arrow-end)"
      />
      <line
        x1="113"
        y1="40"
        x2="134"
        y2="40"
        stroke={blue}
        strokeWidth="0.95"
        markerStart="url(#uch-arrow-start)"
      />
      <text x="139" y="45" fill={blue} fontSize="16" fontWeight="500">
        t
      </text>

      {/* r (radius: tip flush on inner arc at 122.96, 207.04) */}
      <polyline
        points="123,207 163,167 175,167"
        fill="none"
        stroke={blue}
        strokeWidth="0.95"
        markerStart="url(#uch-arrow-start)"
      />
      <text x="180" y="172" fill={blue} fontSize="16" fontWeight="500">
        r
      </text>

      {/* a1 (bottom-left angle, split around label a1) */}
      <path
        d="M 55 226 A 49 49 0 0 1 61.14 202.24"
        fill="none"
        stroke={blue}
        strokeWidth="0.95"
        markerStart="url(#uch-arrow-start)"
      />
      <path
        d="M 80.24 183.14 A 49 49 0 0 1 104 177"
        fill="none"
        stroke={blue}
        strokeWidth="0.95"
        markerEnd="url(#uch-arrow-end)"
      />
      <text x="69.5" y="196.5" fill={blue} fontSize="15" fontWeight="500" textAnchor="middle">
        a1
      </text>

      {/* a2 (bottom-right angle, split around label a2) */}
      <path
        d="M 456 177 A 49 49 0 0 1 479.76 183.14"
        fill="none"
        stroke={blue}
        strokeWidth="0.95"
        markerStart="url(#uch-arrow-start)"
      />
      <path
        d="M 498.86 202.24 A 49 49 0 0 1 505 226"
        fill="none"
        stroke={blue}
        strokeWidth="0.95"
        markerEnd="url(#uch-arrow-end)"
      />
      <text x="490.5" y="196.5" fill={blue} fontSize="15" fontWeight="500" textAnchor="middle">
        a2
      </text>
    </svg>
  );
};

interface UChannelFlatPatternDiagramProps {
  b2Ratio?: number;
  b1Ratio?: number;
}

export const UChannelFlatPatternDiagram: React.FC<UChannelFlatPatternDiagramProps> = ({
  b2Ratio = 0.34,
  b1Ratio = 0.69,
}) => {
  const blue = '#2b6ba8';
  const stroke = '#3f3f3f';

  const r2 = Math.max(0.16, Math.min(0.46, Number.isFinite(b2Ratio) ? b2Ratio : 0.34));
  const r1 = Math.max(r2 + 0.14, Math.min(0.84, Number.isFinite(b1Ratio) ? b1Ratio : 0.69));

  const leftX = 35;
  const rightX = 525;
  const frontY = 82;
  const backY = 16;
  const topLeftX = 140;
  const topRightX = 420;

  const b2FrontX = leftX + (rightX - leftX) * r2;
  const b2BackX = topLeftX + (topRightX - topLeftX) * r2;
  const b1FrontX = leftX + (rightX - leftX) * r1;
  const b1BackX = topLeftX + (topRightX - topLeftX) * r1;

  return (
    <svg
      viewBox="0 0 560 212"
      className="w-full h-auto max-h-[195px] select-none"
      role="img"
      aria-label="U channel flat pattern layout showing bend lines b2 and b1 and flat pattern width fp"
    >
      <defs>
        <marker
          id="ufp-arrow-end"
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
          id="ufp-arrow-start"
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
      />
      <rect
        x={leftX}
        y={frontY}
        width={rightX - leftX}
        height="4.5"
        fill="#ffffff"
        stroke={stroke}
        strokeWidth="1.15"
      />

      {/* Dotted bend lines */}
      <line
        x1={b2BackX}
        y1={backY}
        x2={b2FrontX}
        y2={frontY}
        stroke={stroke}
        strokeWidth="1"
        strokeDasharray="1.5 3.5"
      />
      <line
        x1={b1BackX}
        y1={backY}
        x2={b1FrontX}
        y2={frontY}
        stroke={stroke}
        strokeWidth="1"
        strokeDasharray="1.5 3.5"
      />

      {/* Extension lines */}
      <line x1={leftX} y1={frontY + 4.5} x2={leftX} y2="202" stroke={blue} strokeWidth="0.75" />
      <line x1={b2FrontX} y1={frontY + 4.5} x2={b2FrontX} y2="134" stroke={blue} strokeWidth="0.75" />
      <line x1={b1FrontX} y1={frontY + 4.5} x2={b1FrontX} y2="168" stroke={blue} strokeWidth="0.75" />
      <line x1={rightX} y1={frontY + 4.5} x2={rightX} y2="202" stroke={blue} strokeWidth="0.75" />

      {/* b2 */}
      <line
        x1={leftX}
        y1="122"
        x2={(leftX + b2FrontX) / 2 - 16}
        y2="122"
        stroke={blue}
        strokeWidth="0.95"
        markerStart="url(#ufp-arrow-start)"
      />
      <line
        x1={(leftX + b2FrontX) / 2 + 16}
        y1="122"
        x2={b2FrontX}
        y2="122"
        stroke={blue}
        strokeWidth="0.95"
        markerEnd="url(#ufp-arrow-end)"
      />
      <text
        x={(leftX + b2FrontX) / 2}
        y="127"
        fill={blue}
        fontSize="16"
        fontWeight="500"
        textAnchor="middle"
      >
        b2
      </text>

      {/* b1 */}
      <line
        x1={leftX}
        y1="156"
        x2={(leftX + b1FrontX) / 2 - 16}
        y2="156"
        stroke={blue}
        strokeWidth="0.95"
        markerStart="url(#ufp-arrow-start)"
      />
      <line
        x1={(leftX + b1FrontX) / 2 + 16}
        y1="156"
        x2={b1FrontX}
        y2="156"
        stroke={blue}
        strokeWidth="0.95"
        markerEnd="url(#ufp-arrow-end)"
      />
      <text
        x={(leftX + b1FrontX) / 2}
        y="161"
        fill={blue}
        fontSize="16"
        fontWeight="500"
        textAnchor="middle"
      >
        b1
      </text>

      {/* fp */}
      <line
        x1={leftX}
        y1="190"
        x2={(leftX + rightX) / 2 - 16}
        y2="190"
        stroke={blue}
        strokeWidth="0.95"
        markerStart="url(#ufp-arrow-start)"
      />
      <line
        x1={(leftX + rightX) / 2 + 16}
        y1="190"
        x2={rightX}
        y2="190"
        stroke={blue}
        strokeWidth="0.95"
        markerEnd="url(#ufp-arrow-end)"
      />
      <text
        x={(leftX + rightX) / 2}
        y="195"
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
