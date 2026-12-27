import { Illustration } from "./ServiceIllustrations";

/** Літачок у координатах ілюстрації 320 × 240, ніс дивиться вправо вгору. */
function PaperPlane() {
  return (
    <>
      <path d="M274 40 L146 128 L154 186 Z" className="fill-scene-ink" />
      <path d="M274 40 L58 106 L146 128 Z" className="fill-scene-accent" />
      <path d="M274 40 L168 134 L228 178 Z" className="fill-scene-accent" />
      <path d="M274 40 L168 134 L154 186 L146 128 Z" className="fill-scene-accent-soft" />
    </>
  );
}

/**
 * Секція Formularz: паперовий літачок. Коли заявку надіслано (у секції з'явилася картка
 * з `data-form-sent`), він вилітає за край ілюстрації (`globals.css`).
 */
export function FormIllustration() {
  return (
    <Illustration>
      <rect width="320" height="240" className="fill-scene-sky" />
      <circle cx="238" cy="76" r="84" opacity="0.35" className="fill-scene-accent-soft" />
      <path d="M26 206 C66 222 104 214 112 190 C119 168 92 158 86 178 C80 200 116 206 142 178" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" className="stroke-scene-warm" />
      <g className="form-plane">
        <PaperPlane />
      </g>
    </Illustration>
  );
}

/**
 * Той самий літачок для картки успіху до 1024 px, де ілюстрації немає: один раз пролітає
 * навскіс за галочкою й текстом. Батько має `relative overflow-hidden`. При motion-reduce його немає.
 */
export function PlaneFlyby() {
  return (
    <svg
      viewBox="58 40 216 146"
      fill="none"
      aria-hidden="true"
      className="form-plane-flyby pointer-events-none absolute inset-0 m-auto w-16 motion-reduce:hidden lg:hidden"
    >
      <PaperPlane />
    </svg>
  );
}
