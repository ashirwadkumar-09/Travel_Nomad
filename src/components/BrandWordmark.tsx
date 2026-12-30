interface BrandWordmarkProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  tone?: 'light' | 'gold';
}

/**
 * Custom Basgira-inspired Devanagari display wordmark for "Travel Nomad".
 * Features high-contrast heritage serif strokes (Rozha One), curled ornamental
 * terminals, and the unifying horizontal shirorekha top headline bar.
 */
export function BrandWordmark({
  className = '',
  size = 'md',
  tone = 'light',
}: BrandWordmarkProps) {
  const dimensions =
    size === 'sm'
      ? 'h-8 w-auto'
      : size === 'lg'
        ? 'h-16 sm:h-20 w-auto'
        : 'h-10 w-auto';

  const color = tone === 'gold' ? '#C8A97E' : '#F4F5F6';
  const accent = tone === 'gold' ? '#F4F5F6' : '#C8A97E';

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <svg
        viewBox="0 0 330 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={dimensions}
        aria-label="Travel Nomad"
        role="img"
      >
        {/* Top Devanagari shirorekha uniting "Travel" */}
        <path
          d="M12 18 H152"
          stroke={color}
          strokeWidth="3.6"
          strokeLinecap="square"
        />
        {/* Left ornamental curl joining shirorekha */}
        <path
          d="M12 18 C6 18 4 23 8 26 C11 28 14 25 13 22"
          stroke={accent}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        {/* Right subtle lotus diamond separating Travel & Nomad */}
        <path
          d="M164 18 L169 13 L174 18 L169 23 Z"
          fill={accent}
        />
        {/* Top Devanagari shirorekha uniting "Nomad" */}
        <path
          d="M186 18 H318"
          stroke={color}
          strokeWidth="3.6"
          strokeLinecap="square"
        />
        {/* Right ornamental swash curl */}
        <path
          d="M318 18 C324 18 326 23 322 26 C319 28 316 25 317 22"
          stroke={accent}
          strokeWidth="2.1"
          strokeLinecap="round"
        />

        {/* High-contrast Devanagari-inspired Rozha One wordmark */}
        <text
          x="16"
          y="50"
          fill={color}
          style={{
            fontFamily: "'Rozha One', 'Cormorant Garamond', serif",
            fontSize: '41px',
            letterSpacing: '0.015em',
          }}
        >
          Travel
        </text>
        <text
          x="184"
          y="50"
          fill={color}
          style={{
            fontFamily: "'Rozha One', 'Cormorant Garamond', serif",
            fontSize: '41px',
            letterSpacing: '0.015em',
          }}
        >
          Nomad
        </text>

        {/* Decorative Basgira lower terminal swash under Travel */}
        <path
          d="M28 56 C44 63 62 63 72 56"
          stroke={accent}
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.9"
        />
        {/* Subtle dot bindu ornament above final Nomad bar */}
        <circle cx="299" cy="9" r="3" fill={accent} />
      </svg>
    </span>
  );
}
