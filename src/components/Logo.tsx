interface LogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function Logo({ variant = 'light', compact = false }: LogoProps) {
  const titleColor = variant === 'dark' ? 'text-white' : 'text-[#10243A]';
  const subColor = variant === 'dark' ? 'text-sky-200' : 'text-[#1769AA]';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <svg
        width={compact ? 34 : 40}
        height={compact ? 34 : 40}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Structural shield/pipe housing */}
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="12"
          fill={variant === 'dark' ? '#1B3654' : '#10243A'}
        />
        {/* Clean pipe elbow curve framing the drop */}
        <path
          d="M11 33V27C11 22.5817 14.5817 19 19 19H21"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeOpacity="0.88"
        />
        <rect x="8.5" y="32" width="5" height="3.2" rx="1" fill="#FF8A24" />
        {/* Water drop primary emblem */}
        <path
          d="M27.5 9.5C27.5 9.5 18 20.6 18 27.2C18 32.6124 22.2533 37 27.5 37C32.7467 37 37 32.6124 37 27.2C37 20.6 27.5 9.5 27.5 9.5Z"
          fill="#1769AA"
        />
        {/* Flow highlight ribbon inside drop */}
        <path
          d="M24.5 26.8C24.5 23.6 26.8 19.8 27.5 18.6C28.2 19.8 30.5 23.6 30.5 26.8C30.5 28.6 29.1569 30 27.5 30C25.8431 30 24.5 28.6 24.5 26.8Z"
          fill="#FFFFFF"
          fillOpacity="0.22"
        />
        <path
          d="M23.5 31.2C24.9 32.7 26.9 33.4 29.2 33.1"
          stroke="#FF8A24"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight whitespace-nowrap ${
            compact ? 'text-[15px]' : 'text-[17px]'
          } ${titleColor}`}
        >
          TRUST FLOW
        </span>
        <span
          className={`font-display font-bold tracking-[0.2em] whitespace-nowrap mt-0.5 ${
            compact ? 'text-[9.5px]' : 'text-[10.5px]'
          } ${subColor}`}
        >
          PLUMBER
        </span>
      </span>
    </span>
  );
}
