/**
 * Subtle, atmospheric wind overlay that occasionally drifts a very few
 * translucent leaves, wispy mountain fog ribbons, and delicate air streaks
 * across the screen without obstructing reading or interactivity.
 */
export function AtmosphericWind() {
  const leaves = [
    { id: 'l1', top: '14%', delay: '0s', duration: '21s', cls: 'wind-leaf-a', color: '#C8A97E', size: 18 },
    { id: 'l2', top: '38%', delay: '7.5s', duration: '26s', cls: 'wind-leaf-b', color: '#A5B2A2', size: 15 },
    { id: 'l3', top: '62%', delay: '14s', duration: '23s', cls: 'wind-leaf-a', color: '#D49A5A', size: 14 },
    { id: 'l4', top: '26%', delay: '18.5s', duration: '28s', cls: 'wind-leaf-b', color: '#C8A97E', size: 12 },
  ];

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[35] overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Occasional wispy horizontal fog ribbons */}
      <div
        className="fog-drift absolute -bottom-16 -left-1/4 w-[150vw] h-[42vh]"
        style={{
          background:
            'radial-gradient(ellipse 46% 52% at 50% 60%, rgba(220,214,200,0.09), rgba(200,169,126,0.03) 50%, transparent 78%)',
          filter: 'blur(36px)',
          animationDuration: '32s',
        }}
      />
      <div
        className="fog-drift absolute top-[22%] -left-1/3 w-[160vw] h-[30vh]"
        style={{
          background:
            'radial-gradient(ellipse 38% 45% at 45% 50%, rgba(200,206,214,0.065), transparent 72%)',
          filter: 'blur(42px)',
          animationDuration: '40s',
          animationDelay: '10s',
        }}
      />

      {/* Very delicate intermittent wind breeze streaks */}
      <div
        className="wind-streak absolute top-[28%] left-0 w-72 h-[1px]"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(244,245,246,0.28), transparent)',
          animationDelay: '2s',
          animationDuration: '14s',
        }}
      />
      <div
        className="wind-streak absolute top-[66%] left-0 w-96 h-[1px]"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(200,169,126,0.26), transparent)',
          animationDelay: '8.5s',
          animationDuration: '17s',
        }}
      />

      {/* Sparse drifting leaves (only 4 across long staggered cycles) */}
      {leaves.map((leaf) => (
        <div
          key={leaf.id}
          className={`absolute left-0 will-change-transform ${leaf.cls}`}
          style={{
            top: leaf.top,
            animationDelay: leaf.delay,
            animationDuration: leaf.duration,
          }}
        >
          <svg
            width={leaf.size}
            height={leaf.size}
            viewBox="0 0 24 24"
            fill="none"
            className="opacity-70 drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
          >
            <path
              d="M20 4C12 4 5 9 4 20C15 19 20 12 20 4Z"
              fill={leaf.color}
              fillOpacity="0.65"
            />
            <path
              d="M4.5 19.5C9 14 13.5 10.5 19 5"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="0.9"
              strokeLinecap="round"
            />
          </svg>
        </div>
      ))}
    </div>
  );
}
