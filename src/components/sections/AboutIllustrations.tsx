import { Illustration } from "./ServiceIllustrations";

/*
 * Ілюстрації сторінки /about, та сама манера, що в ServiceIllustrations.
 * Чоловічок — Serhii з портрета: синя бандана й окуляри.
 */

/** Голова в бандані й окулярах; x, y — центр обличчя в координатах ілюстрації 320 × 240. */
function Head({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-11 20 H11 V38 H-11 Z" className="fill-scene-warm" />
      <path d="M-25 -8 H25 V8 C25 24 14 34 0 34 C-14 34 -25 24 -25 8 Z" className="fill-scene-warm" />
      <path d="M-27 -2 C-29 -27 -18 -38 0 -38 C18 -38 29 -27 27 -2 C12 -10 -12 -10 -27 -2 Z" className="fill-scene-accent" />
      <circle cx="-13" cy="-19" r="2.6" className="fill-scene-paper" />
      <circle cx="0" cy="-26" r="2.6" className="fill-scene-paper" />
      <circle cx="13" cy="-19" r="2.6" className="fill-scene-paper" />
      <rect x="-21" y="0" width="17" height="13" rx="5" strokeWidth="3.5" className="fill-scene-paper stroke-scene-ink" />
      <rect x="4" y="0" width="17" height="13" rx="5" strokeWidth="3.5" className="fill-scene-paper stroke-scene-ink" />
      <path d="M-4 5 H4 M-7 22 Q0 27 7 22" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" className="stroke-scene-ink" />
    </g>
  );
}

/** Секція Z kim pracowałem: профіль фрилансера з оцінками й готовими проєктами, поруч глобус. */
export function ExperienceIllustration() {
  return (
    <Illustration>
      <rect width="320" height="240" className="fill-scene-sky" />
      <circle cx="60" cy="186" r="74" opacity="0.35" className="fill-scene-accent-soft" />
      <rect x="44" y="28" width="196" height="184" rx="14" strokeWidth="2" className="fill-scene-paper stroke-scene-line" />
      <circle cx="88" cy="74" r="30" className="fill-scene-sky" />
      <Head x={88} y={76} scale={0.62} />
      <rect x="130" y="54" width="78" height="9" rx="4.5" className="fill-scene-ink" />
      <path d="M136.0 75.5 L137.8 79.5 L142.2 80.0 L139.0 83.0 L139.8 87.3 L136.0 85.1 L132.2 87.3 L133.0 83.0 L129.8 80.0 L134.2 79.5 Z" strokeWidth="3" strokeLinejoin="round" className="fill-scene-warm stroke-scene-warm" />
      <path d="M154.0 75.5 L155.8 79.5 L160.2 80.0 L157.0 83.0 L157.8 87.3 L154.0 85.1 L150.2 87.3 L151.0 83.0 L147.8 80.0 L152.2 79.5 Z" strokeWidth="3" strokeLinejoin="round" className="fill-scene-warm stroke-scene-warm" />
      <path d="M172.0 75.5 L173.8 79.5 L178.2 80.0 L175.0 83.0 L175.8 87.3 L172.0 85.1 L168.2 87.3 L169.0 83.0 L165.8 80.0 L170.2 79.5 Z" strokeWidth="3" strokeLinejoin="round" className="fill-scene-warm stroke-scene-warm" />
      <path d="M190.0 75.5 L191.8 79.5 L196.2 80.0 L193.0 83.0 L193.8 87.3 L190.0 85.1 L186.2 87.3 L187.0 83.0 L183.8 80.0 L188.2 79.5 Z" strokeWidth="3" strokeLinejoin="round" className="fill-scene-warm stroke-scene-warm" />
      <path d="M208.0 75.5 L209.8 79.5 L214.2 80.0 L211.0 83.0 L211.8 87.3 L208.0 85.1 L204.2 87.3 L205.0 83.0 L201.8 80.0 L206.2 79.5 Z" strokeWidth="3" strokeLinejoin="round" className="fill-scene-warm stroke-scene-warm" />
      <circle cx="70" cy="128" r="9" className="fill-scene-green" />
      <path d="M66 128 l3 3 l5 -6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="stroke-scene-paper" />
      <rect x="88" y="124" width="104" height="8" rx="4" className="fill-scene-line" />
      <circle cx="70" cy="155" r="9" className="fill-scene-green" />
      <path d="M66 155 l3 3 l5 -6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="stroke-scene-paper" />
      <rect x="88" y="151" width="78" height="8" rx="4" className="fill-scene-line" />
      <circle cx="70" cy="182" r="9" className="fill-scene-green" />
      <path d="M66 182 l3 3 l5 -6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="stroke-scene-paper" />
      <rect x="88" y="178" width="60" height="8" rx="4" className="fill-scene-line" />
      <circle cx="238" cy="164" r="56" className="fill-scene-sky" />
      <circle cx="238" cy="164" r="48" className="fill-scene-accent" />
      <g transform="rotate(23 238 164)">
        <path d="M238 121 V207 M195 164 H281" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" className="stroke-scene-accent-soft" />
        <ellipse cx="238" cy="164" rx="23.04" ry="45.5" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" className="stroke-scene-accent-soft" />
      </g>
    </Illustration>
  );
}

/** Секція Jak wygląda współpraca: одна людина за ноутбуком сама відповідає на дзвінок. */
export function WorkIllustration() {
  return (
    <Illustration>
      <rect width="320" height="240" className="fill-scene-sky" />
      <circle cx="236" cy="70" r="80" opacity="0.35" className="fill-scene-accent-soft" />
      <path d="M84 206 V178 C84 146 104 134 130 134 H158 C186 134 204 148 204 178 V206 Z" className="fill-scene-ink" />
      <Head x={144} y={86} scale={1.12} />
      <g transform="translate(180 94) rotate(-8) scale(1.05)">
        <rect x="-9" y="-19" width="18" height="38" rx="5" className="fill-scene-ink" />
        <rect x="-5" y="-13" width="10" height="24" rx="2" className="fill-scene-accent-soft" />
      </g>
      <path d="M194 172 L214 146 L190 106" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" className="stroke-scene-ink" />
      <circle cx="187" cy="102" r="10" className="fill-scene-warm" />
      <path d="M208 78 Q216 88 214 100 M222 68 Q234 84 230 104" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" className="stroke-scene-warm" />
      <rect x="20" y="204" width="280" height="12" rx="6" className="fill-scene-accent" />
      <path d="M78 146 H156 Q164 146 165 154 L170 198 H72 L69 154 Q69 146 78 146 Z" className="fill-scene-paper" />
      <path d="M78 146 H156 Q164 146 165 154 L170 198 H72 L69 154 Q69 146 78 146 Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="stroke-scene-line" />
      <circle cx="119" cy="173" r="8" className="fill-scene-accent" />
      <rect x="60" y="196" width="122" height="8" rx="4" className="fill-scene-line" />
      <path d="M244 176 H270 V196 Q270 204 262 204 H252 Q244 204 244 196 Z" className="fill-scene-warm" />
      <path d="M270 182 Q280 182 280 189 Q280 196 270 196" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" className="stroke-scene-warm" />
      <path d="M34 40 H82 Q92 40 92 50 V76 Q92 86 82 86 H76 L84 102 L58 86 H34 Q24 86 24 76 V50 Q24 40 34 40 Z" strokeWidth="2" className="fill-scene-paper stroke-scene-line" />
      <rect x="36" y="53" width="44" height="7" rx="3.5" className="fill-scene-line" />
      <rect x="36" y="67" width="30" height="7" rx="3.5" className="fill-scene-line" />
    </Illustration>
  );
}
