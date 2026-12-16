type LogoProps = {
  compact?: boolean;
  height?: number;
};

// The upper cut of > and the left edges of A and i rise 20 units for every 9 across.
const bracket = 'M21.75 5L32 15.25V20L15.5 31L12.975 24.5L23.85 17.25L18.6 12Z';

export function Logo({ compact = false, height = 32 }: LogoProps) {
  const width = compact ? 32 : 80;

  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width={(width * height) / 32}
      height={height}
      viewBox={`0 0 ${width} 32`}
      fill="#f97316"
    >
      {!compact && (
        <g>
          <path
            d={bracket}
            transform="rotate(180 16 18)"
          />
          <path
            fillRule="evenodd"
            d="M13.2 30L24.9 4H39L45.5 30H36.5L35.5 26H24L22.2 30Z M26.7 20H34L31.5 10H31.2Z"
          />
        </g>
      )}
      <g transform={`translate(${width - 32} 0)`}>
        <circle
          cx="13"
          cy="5.25"
          r="4.75"
        />
        <path d="M7.65 13H15.65L8 30H0Z" />
        <path d={bracket} />
      </g>
    </svg>
  );
}
