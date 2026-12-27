import { Illustration } from "./ServiceIllustrations";

/** Секція Formularz: паперовий літачок, повідомлення вже летить. */
export function FormIllustration() {
  return (
    <Illustration>
      <rect width="320" height="240" className="fill-scene-sky" />
      <circle cx="238" cy="76" r="84" opacity="0.35" className="fill-scene-accent-soft" />
      <path d="M26 206 C66 222 104 214 112 190 C119 168 92 158 86 178 C80 200 116 206 142 178" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" className="stroke-scene-warm" />
      <path d="M274 40 L146 128 L154 186 Z" className="fill-scene-ink" />
      <path d="M274 40 L58 106 L146 128 Z" className="fill-scene-accent" />
      <path d="M274 40 L168 134 L228 178 Z" className="fill-scene-accent" />
      <path d="M274 40 L168 134 L154 186 L146 128 Z" className="fill-scene-accent-soft" />
    </Illustration>
  );
}
