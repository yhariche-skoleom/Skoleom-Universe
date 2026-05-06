export default function SkoleomLogo({ size = 36, animated = false }) {
  // Recreates the iconic Skoleom comma/swoosh logo
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={animated ? 'animate-pulse-glow' : ''}
    >
      <defs>
        <linearGradient id="sko-grad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A8FF35" />
          <stop offset="100%" stopColor="#FFD600" />
        </linearGradient>
      </defs>
      <path
        d="M 50 8 C 75 8 92 25 92 50 C 92 75 75 92 50 92 C 35 92 30 80 30 70 C 30 60 38 55 48 60 C 38 50 28 60 28 75 C 28 88 38 95 50 95"
        stroke="url(#sko-grad)"
        strokeWidth="14"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
