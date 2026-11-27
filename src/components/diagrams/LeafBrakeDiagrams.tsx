import React from 'react';

export const LeafBrakeOutDiagram: React.FC = () => {
  const blue = '#2b6ba8';
  const stroke = '#3f3f3f';

  // Exact tangent nose geometry (R = 25):
  // Sight line (leftmost tangent of nose): x = 225
  // Nose center C = (250, 127), Bottom tangent = (250, 152)
  // Top bevel at 24 deg: dir = (0.9135, -0.4067), normal = (-0.4067, -0.9135)
  // Top tangent T_top = (239.83, 104.16), hits y = 18 at x = 433.36
  return (
    <svg
      viewBox="0 0 560 210"
      className="w-full h-auto max-h-[180px] select-none"
      role="img"
      aria-label="Leaf brake sight line diagram for Leg 1 out"
    >
      <defs>
        <marker
          id="lbo-arrow-end"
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
          id="lbo-arrow-start"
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

      {/* Vertical dotted sight line tangent to nose leftmost point x = 225 */}
      <line
        x1="225"
        y1="28"
        x2="225"
        y2="156"
        stroke={stroke}
        strokeWidth="1"
        strokeDasharray="1.5 3.5"
      />

      {/* Leaf brake upper clamping jaw / radius nose (facing left, G1 tangent) */}
      <path
        d={[
          'M 530 18',
          'L 433.36 18',
          'L 239.83 104.16',
          'A 25 25 0 0 0 250 152',
          'L 490 152',
          'L 490 116',
          'L 530 116',
        ].join(' ')}
        fill="#ffffff"
        stroke={stroke}
        strokeWidth="1.2"
        strokeLinejoin="miter"
      />

      {/* Sheet metal clamped underneath, open on right */}
      <polyline
        points="530,156 38,156 38,165 530,165"
        fill="#ffffff"
        stroke={stroke}
        strokeWidth="1.2"
        strokeLinejoin="miter"
      />

      {/* Dimension: sl (from left sheet edge x=38 to sight line x=225) */}
      <line x1="38" y1="165" x2="38" y2="198" stroke={blue} strokeWidth="0.75" />
      <line x1="225" y1="165" x2="225" y2="198" stroke={blue} strokeWidth="0.75" />
      <line
        x1="38"
        y1="186"
        x2="112"
        y2="186"
        stroke={blue}
        strokeWidth="0.95"
        markerStart="url(#lbo-arrow-start)"
      />
      <line
        x1="150"
        y1="186"
        x2="225"
        y2="186"
        stroke={blue}
        strokeWidth="0.95"
        markerEnd="url(#lbo-arrow-end)"
      />
      <text x="131.5" y="191" fill={blue} fontSize="16" fontWeight="500" textAnchor="middle">
        sl
      </text>
    </svg>
  );
};

export const LeafBrakeInDiagram: React.FC = () => {
  const blue = '#2b6ba8';
  const stroke = '#3f3f3f';

  // Exact mirrored tangent nose geometry (R = 25):
  // Sight line (rightmost tangent of nose): x = 335
  // Nose center C = (310, 127), Bottom tangent = (310, 152)
  // Top tangent T_top = (320.17, 104.16), hits y = 18 at x = 126.64
  return (
    <svg
      viewBox="0 0 560 210"
      className="w-full h-auto max-h-[180px] select-none"
      role="img"
      aria-label="Leaf brake sight line diagram for Leg 1 in"
    >
      <defs>
        <marker
          id="lbi-arrow-end"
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
          id="lbi-arrow-start"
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

      {/* Vertical dotted sight line tangent to nose rightmost point x = 335 */}
      <line
        x1="335"
        y1="28"
        x2="335"
        y2="156"
        stroke={stroke}
        strokeWidth="1"
        strokeDasharray="1.5 3.5"
      />

      {/* Leaf brake upper clamping jaw / radius nose (facing right, G1 tangent) */}
      <path
        d={[
          'M 30 18',
          'L 126.64 18',
          'L 320.17 104.16',
          'A 25 25 0 0 1 310 152',
          'L 70 152',
          'L 70 116',
          'L 30 116',
        ].join(' ')}
        fill="#ffffff"
        stroke={stroke}
        strokeWidth="1.2"
        strokeLinejoin="miter"
      />

      {/* Sheet metal tucked under left jaw at x=142, open on right */}
      <polyline
        points="530,156 142,156 142,165 530,165"
        fill="#ffffff"
        stroke={stroke}
        strokeWidth="1.2"
        strokeLinejoin="miter"
      />

      {/* Dimension: sl (from left sheet edge x=142 to sight line x=335) */}
      <line x1="142" y1="165" x2="142" y2="198" stroke={blue} strokeWidth="0.75" />
      <line x1="335" y1="165" x2="335" y2="198" stroke={blue} strokeWidth="0.75" />
      <line
        x1="142"
        y1="186"
        x2="219"
        y2="186"
        stroke={blue}
        strokeWidth="0.95"
        markerStart="url(#lbi-arrow-start)"
      />
      <line
        x1="258"
        y1="186"
        x2="335"
        y2="186"
        stroke={blue}
        strokeWidth="0.95"
        markerEnd="url(#lbi-arrow-end)"
      />
      <text x="238.5" y="191" fill={blue} fontSize="16" fontWeight="500" textAnchor="middle">
        sl
      </text>
    </svg>
  );
};
