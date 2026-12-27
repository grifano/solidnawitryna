export interface GlowProps {
  /** Колір світла: `accent` (синє, 16 %) або `warm` (тепле `scene-warm`, 12 %). */
  color?: "accent" | "warm";
  /** Діаметр: `md` — за заголовком секції (576 px), `lg` — за сценою першого екрана (1024 px). */
  size?: "md" | "lg";
  /** Місце плями відносно батька з `relative`: `top-1/2 left-0 -translate-y-1/2`. */
  className?: string;
}

const colors = { accent: "bg-glow-accent", warm: "bg-glow-warm" };
const sizes = { md: "w-glow", lg: "w-glow-stage" };

/**
 * Пляма світла (рішення 27.12.2026): велике розмите коло за заголовком чи ілюстрацією.
 *
 * Декор: стоїть на місці, не ловить кліків, прихована від скрінрідерів. Лежить позаду вмісту (`-z-10`),
 * над фоновою сіткою. Місце задає `className`, батько повинен мати `relative`.
 * Виходить за край батька, тож на предку потрібен `overflow-x-clip` (на сторінці він є в `main`).
 */
export function Glow({ color = "accent", size = "md", className = "" }: GlowProps) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute -z-10 block aspect-portrait rounded-control ${colors[color]} ${sizes[size]} ${className}`}
    />
  );
}
