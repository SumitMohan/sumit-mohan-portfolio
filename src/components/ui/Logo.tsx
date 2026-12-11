import * as React from "react";

interface LogoProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className, ...props }) => {
  return (
    <svg
      viewBox="-150 -170 300 340"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <defs>
        <linearGradient id="layerTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#0E7A40" />
        </linearGradient>

        <linearGradient id="layerMid" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E6C25A" />
          <stop offset="100%" stopColor="#A67A12" />
        </linearGradient>

        <linearGradient id="layerBot" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4A4D45" />
          <stop offset="100%" stopColor="#1E201C" />
        </linearGradient>

        <linearGradient id="edgeHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FCFBF7" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#FCFBF7" stopOpacity="0.2" />
        </linearGradient>

        <filter id="deepShadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="14" stdDeviation="10" floodColor="#000000" floodOpacity="0.4" />
        </filter>
      </defs>

      <g>
        <g transform="translate(0, 60)" filter="url(#deepShadow)">
          <polygon
            points="0,-60 120,0 0,60 -120,0"
            fill="url(#layerBot)"
            stroke="url(#layerBot)"
            strokeWidth="8"
            strokeLinejoin="round"
          />
          <polygon
            points="0,-60 120,0 0,60 -120,0"
            fill="none"
            stroke="url(#edgeHighlight)"
            strokeWidth="2.5"
            strokeLinejoin="round"
            opacity="0.55"
          />
        </g>

        <g transform="translate(0, 0)" filter="url(#deepShadow)">
          <polygon
            points="0,-60 120,0 0,60 -120,0"
            fill="url(#layerMid)"
            stroke="url(#layerMid)"
            strokeWidth="8"
            strokeLinejoin="round"
          />
          <polygon
            points="0,-60 120,0 0,60 -120,0"
            fill="none"
            stroke="url(#edgeHighlight)"
            strokeWidth="2.5"
            strokeLinejoin="round"
            opacity="0.75"
          />
        </g>

        <g transform="translate(0, -60)" filter="url(#deepShadow)">
          <polygon
            points="0,-60 120,0 0,60 -120,0"
            fill="url(#layerTop)"
            stroke="url(#layerTop)"
            strokeWidth="8"
            strokeLinejoin="round"
          />
          <polygon
            points="0,-60 120,0 0,60 -120,0"
            fill="none"
            stroke="#FCFBF7"
            strokeWidth="3"
            strokeLinejoin="round"
            opacity="0.9"
          />
        </g>
      </g>
    </svg>
  );
};
