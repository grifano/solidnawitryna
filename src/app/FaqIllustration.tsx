import { Illustration } from "./ServiceIllustrations";

/** Секція FAQ: лист із питанням у конверті. */
export function FaqIllustration() {
  return (
    <Illustration>
      <rect width="320" height="240" className="fill-scene-sky" />
      <circle cx="254" cy="182" r="76" opacity="0.35" className="fill-scene-accent-soft" />
      <path d="M58 118 L160 44 L262 118 V200 Q262 212 250 212 H70 Q58 212 58 200 Z" className="fill-scene-ink" />
      <rect x="84" y="24" width="152" height="170" rx="12" strokeWidth="2" className="fill-scene-paper stroke-scene-line" />
      <path d="M138 66 Q138 44 160 44 Q182 44 182 64 Q182 77 169 84 Q160 89 160 99" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" className="stroke-scene-accent" />
      <circle cx="160" cy="121" r="8" className="fill-scene-warm" />
      <path d="M58 122 L160 178 L262 122 V200 Q262 212 250 212 H70 Q58 212 58 200 Z" className="fill-scene-accent" />
      <path d="M64 208 L136 165 M256 208 L184 165" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" className="stroke-scene-accent-soft" />
    </Illustration>
  );
}
