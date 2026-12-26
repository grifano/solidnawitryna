import { Illustration } from "./ServiceIllustrations";

/** Секція Opinie: відгук англійською (A) і його польський переклад (Ą). */
export function ReviewsIllustration() {
  return (
    <Illustration>
      <rect width="320" height="240" className="fill-scene-sky" />
      <circle cx="262" cy="56" r="72" opacity="0.35" className="fill-scene-accent-soft" />
      <path d="M44 30 H178 Q194 30 194 46 V104 Q194 120 178 120 H92 L64 146 V120 H44 Q28 120 28 104 V46 Q28 30 44 30 Z" strokeWidth="2" className="fill-scene-paper stroke-scene-line" />
      <path d="M50 90 L63 56 L76 90 M55 79 H71" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" className="stroke-scene-ink" />
      <rect x="94" y="58" width="78" height="8" rx="4" className="fill-scene-line" />
      <rect x="94" y="74" width="60" height="8" rx="4" className="fill-scene-line" />
      <rect x="94" y="90" width="70" height="8" rx="4" className="fill-scene-line" />
      <path d="M144 104 H276 Q292 104 292 120 V182 Q292 198 276 198 H258 V224 L230 198 H144 Q128 198 128 182 V120 Q128 104 144 104 Z" strokeWidth="6" className="fill-scene-accent stroke-scene-sky" />
      <path d="M152 169 L165 135 L178 169 M157 158 H173 M178 169 Q168 181 181 183" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" className="stroke-scene-paper" />
      <rect x="198" y="136" width="74" height="8" rx="4" className="fill-scene-paper" />
      <rect x="198" y="152" width="56" height="8" rx="4" className="fill-scene-accent-soft" />
      <rect x="198" y="168" width="66" height="8" rx="4" className="fill-scene-accent-soft" />
      <path d="M222 46 Q252 46 252 78 M240 68 L252 81 L264 68" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" className="stroke-scene-warm" />
    </Illustration>
  );
}
