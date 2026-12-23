interface RexMediaLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function RexMediaLogo({ variant = 'light', compact = false }: RexMediaLogoProps) {
  const fillPrimary = variant === 'light' ? '#FFFFFF' : '#09090B';
  const fillSecondary = variant === 'light' ? '#F97316' : '#C2410C';

  return (
    <span className="inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0">
      <svg
        width={compact ? 26 : 32}
        height={compact ? 26 : 32}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Origami geometric Rex mark matching brand emblem */}
        <polygon points="8,36 16,18 20,28 28,32 22,42" fill={fillPrimary} />
        <polygon points="22,42 36,24 44,30 32,48 26,58 22,49" fill={fillPrimary} />
        <polygon points="36,24 42,10 56,10 58,22 46,24 44,30" fill={fillPrimary} />
        <polygon points="46,25 56,26 52,32 45,29" fill={fillPrimary} />
        <polygon points="33,44 43,49 47,47 38,54 31,48" fill={fillPrimary} />
        <polygon points="44,33 50,35 48,39 43,36" fill={fillPrimary} />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className="font-display font-extrabold tracking-[0.06em]"
          style={{
            color: fillPrimary,
            fontSize: compact ? '1.1rem' : '1.3rem',
            lineHeight: 0.92,
          }}
        >
          REX
        </span>
        <span
          className="flex items-center gap-1.5 font-sans font-medium uppercase tracking-[0.28em]"
          style={{
            color: fillSecondary,
            fontSize: compact ? '0.5rem' : '0.58rem',
            marginTop: '2px',
          }}
        >
          <span>MEDIA</span>
          <span
            className="inline-block h-[1px] w-4"
            style={{ backgroundColor: fillSecondary, opacity: 0.6 }}
          />
        </span>
      </span>
    </span>
  );
}
