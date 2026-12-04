import React from "react";

interface NexGeneLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Vector recreation of the uploaded NexGene Biotech brand logo:
 * "Ne" + emerald DNA double-helix "x" + "Gene" with hairline "BIOTECH" sub-rule.
 */
export function NexGeneLogo({
  variant = "light",
  className = "h-10 w-auto",
}: NexGeneLogoProps) {
  const textColor = variant === "dark" ? "#FFFFFF" : "#23374D";
  const subColor = variant === "dark" ? "rgba(255,255,255,0.78)" : "#23374D";
  const lineColor = variant === "dark" ? "rgba(255,255,255,0.35)" : "#23374D";
  const helixColor = "#22C57B";

  return (
    <svg
      viewBox="0 0 260 66"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="NexGene Biotech"
    >
      {/* "Ne" */}
      <text
        x="4"
        y="40"
        fill={textColor}
        fontFamily="var(--font-geist), 'Geist', sans-serif"
        fontSize="40"
        fontWeight="500"
        letterSpacing="-1.5"
      >
        Ne
      </text>

      {/* DNA Double-Helix "x" */}
      <g transform="translate(59, 9)">
        {/* Left-to-right top strand */}
        <path
          d="M3 2C3 11 19 15 19 24C19 31 11 34 3 34"
          stroke={helixColor}
          strokeWidth="3.6"
          strokeLinecap="round"
        />
        {/* Right-to-left strand */}
        <path
          d="M19 2C19 11 3 15 3 24C3 31 11 34 19 34"
          stroke={helixColor}
          strokeWidth="3.6"
          strokeLinecap="round"
          opacity="0.88"
        />
        {/* Base-pair rungs */}
        <line
          x1="6"
          y1="6.5"
          x2="16"
          y2="6.5"
          stroke={helixColor}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <line
          x1="7.5"
          y1="11.5"
          x2="14.5"
          y2="11.5"
          stroke={helixColor}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <line
          x1="7.5"
          y1="24.5"
          x2="14.5"
          y2="24.5"
          stroke={helixColor}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <line
          x1="6"
          y1="29.5"
          x2="16"
          y2="29.5"
          stroke={helixColor}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>

      {/* "Gene" */}
      <text
        x="86"
        y="40"
        fill={textColor}
        fontFamily="var(--font-geist), 'Geist', sans-serif"
        fontSize="40"
        fontWeight="500"
        letterSpacing="-1.2"
      >
        Gene
      </text>

      {/* Sub-rule + BIOTECH */}
      <line
        x1="6"
        y1="54"
        x2="92"
        y2="54"
        stroke={lineColor}
        strokeWidth="1.2"
      />
      <text
        x="130"
        y="57.5"
        textAnchor="middle"
        fill={subColor}
        fontFamily="var(--font-geist), 'Geist', sans-serif"
        fontSize="11"
        fontWeight="500"
        letterSpacing="3.4"
      >
        BIOTECH
      </text>
      <line
        x1="168"
        y1="54"
        x2="254"
        y2="54"
        stroke={lineColor}
        strokeWidth="1.2"
      />
    </svg>
  );
}
