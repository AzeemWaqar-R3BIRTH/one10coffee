interface RexMediaLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function RexMediaLogo({ variant = 'light', compact = false }: RexMediaLogoProps) {
  const fillPrimary = variant === 'light' ? '#FFFFFF' : '#09090B';
  const fillSecondary = variant === 'light' ? '#F97316' : '#C2410C';

  return (
    <span className="inline-flex items-center gap-2 select-none whitespace-nowrap shrink-0">
      <svg
        width={compact ? 30 : 38}
        height={compact ? 30 : 38}
        viewBox="0 0 92 98"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Origami T-Rex mark matching the exact silhouette: single small arm, open jaw, crisp 2-leg crease */}
        <path
          d="M16 13 L21 38 L46 26 L54 7 L74 7 L82 14 L82 23 L65 24 L76 29 L72 34 L57 34 L57 39 L65 45 L57 45 L52 50 L38 66 L30 91 L22 56 L5 44 Z"
          fill={fillPrimary}
        />
        <path d="M39 69 L53 53 L51 74 L66 71 L50 82 Z" fill={fillPrimary} />
      </svg>
      <span className="inline-flex flex-col leading-none">
        <span
          className="font-sans font-extrabold uppercase tracking-[0.1em]"
          style={{
            color: fillPrimary,
            fontSize: compact ? '1.22rem' : '1.48rem',
            lineHeight: 0.88,
          }}
        >
          REX
        </span>
        <span
          className="flex w-full items-center gap-1.5 font-sans font-medium uppercase tracking-[0.1em]"
          style={{
            color: fillSecondary,
            fontSize: compact ? '0.42rem' : '0.48rem',
            marginTop: '3px',
          }}
        >
          <span>MEDIA</span>
          <span
            className="inline-block h-[1px] flex-1"
            style={{ backgroundColor: fillSecondary, opacity: 0.7 }}
          />
        </span>
      </span>
    </span>
  );
}
