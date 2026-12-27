/**
 * Декоративний глобус (референс 001 у project-files `references/`, рішення 26.12.2026).
 *
 * Товсті округлі лінії кольору `accent`, як знак логотипу на заставці. Меридіани повільно
 * «обертаються» (стискаються й розтискаються по черзі), паралелі стоять. Лінія не тоншає,
 * коли меридіан стискається (`vector-effect: non-scaling-stroke`). Куля нахилена на 23°, як Земля.
 * Без JS працює (лише CSS); при motion-reduce стоїть. Прихований від скрінрідерів.
 */

type GlobeProps = {
  /** Розмір і положення задає місце використання, наприклад `size-32` чи `w-full`. */
  className?: string;
  /** Обертати меридіани. За замовчуванням так; при motion-reduce обертання немає в будь-якому разі. */
  spin?: boolean;
  /** Нахил кулі в градусах за годинниковою стрілкою. За замовчуванням 23, як земна вісь; 0 — рівно. */
  tilt?: number;
};

const R = 52; // радіус кулі у viewBox 120
const PARALLELS = [-26, 0, 26]; // висоти паралелей від центру

export function Globe({ className = "", spin = true, tilt = 23 }: GlobeProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={`stroke-accent ${className}`}
    >
      <g
        transform={`rotate(${tilt} 60 60)`}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      >
        {/* Контур кулі */}
        <circle cx="60" cy="60" r={R} vectorEffect="non-scaling-stroke" />
        {/* Паралелі: хорди кола на своїй висоті */}
        {PARALLELS.map((y) => {
          const half = Math.sqrt(R * R - y * y);
          return (
            <line
              key={y}
              x1={60 - half}
              x2={60 + half}
              y1={60 + y}
              y2={60 + y}
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
        {/* Меридіани: кола, стиснуті по горизонталі зі зсувом фази */}
        {[0, 1, 2].map((i) => (
          <circle
            key={i}
            cx="60"
            cy="60"
            r={R}
            vectorEffect="non-scaling-stroke"
            className={spin ? "globe-meridian" : undefined}
            style={
              spin
                ? { animationDelay: `${-i * 4}s` }
                : { transform: `scaleX(${[0.75, 0.35, 0][i] || 0.02})`, transformOrigin: "center", transformBox: "fill-box" }
            }
          />
        ))}
      </g>
    </svg>
  );
}
