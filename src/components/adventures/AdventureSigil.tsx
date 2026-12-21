/** First letter of the title, skipping a leading article ("The Engine in Chains" → "E"). */
export function adventureInitial(title: string): string {
  const words = title.trim().split(/\s+/);
  const word = /^(the|a|an)$/i.test(words[0]) && words[1] ? words[1] : words[0];
  return (word?.charAt(0) || 'A').toUpperCase();
}

/**
 * The stand-in artwork for an adventure with no banner: a compass-ring seal (tick ring,
 * inner ring, four cardinal diamonds) around the title's initial, drawn in the atmosphere
 * colour. Decorative; scales to its container.
 */
export function AdventureSigil({
  title,
  accent,
  className,
}: {
  title: string;
  accent: string;
  className?: string;
}) {
  const ticks = Array.from({ length: 72 }, (_, i) => {
    const a = (i / 72) * Math.PI * 2;
    const long = i % 6 === 0;
    const r1 = long ? 84 : 88;
    return { x1: 100 + Math.sin(a) * r1, y1: 100 - Math.cos(a) * r1, x2: 100 + Math.sin(a) * 94, y2: 100 - Math.cos(a) * 94, long };
  });
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden fill="none" stroke={accent}>
      <circle cx="100" cy="100" r="97" strokeOpacity="0.5" strokeWidth="0.8" />
      <circle cx="100" cy="100" r="74" strokeOpacity="0.35" strokeWidth="0.8" />
      <circle cx="100" cy="100" r="68" strokeOpacity="0.18" strokeWidth="0.8" strokeDasharray="1 4" />
      {ticks.map((t, i) => (
        <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} strokeOpacity={t.long ? 0.7 : 0.35} strokeWidth={t.long ? 1.2 : 0.8} />
      ))}
      {[0, 90, 180, 270].map((deg) => (
        <rect key={deg} x="97" y="2" width="6" height="6" transform={`rotate(${deg + 45} 100 100) translate(0 0)`} fill={accent} stroke="none" opacity="0.8" />
      ))}
      <text
        x="100"
        y="100"
        textAnchor="middle"
        dominantBaseline="central"
        fill={accent}
        stroke="none"
        fillOpacity="0.9"
        fontSize="76"
        style={{ fontFamily: 'var(--font-display)', fontWeight: 600 }}
      >
        {adventureInitial(title)}
      </text>
    </svg>
  );
}
