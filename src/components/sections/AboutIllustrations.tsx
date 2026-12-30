import type { CSSProperties } from "react";
import { RevealOnScroll } from "./RevealOnScroll";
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

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

/* Зірки оцінки: зсув кожної від першої. */
const STARS = [0, 18, 36, 54, 72];

/* Готові проєкти: висота рядка й довжина його лінії. */
const ROWS = [
  { y: 128, width: 104 },
  { y: 155, width: 78 },
  { y: 182, width: 60 },
];

/**
 * Секція Z kim pracowałem: профіль фрилансера з оцінками й готовими проєктами, поруч глобус.
 * Складається на очах за ~2,7 с: картка, профіль, зірки, список, глобус, а тоді по черзі галочки.
 */
export function ExperienceIllustration() {
  return (
    <RevealOnScroll>
      <Illustration>
        <rect width="320" height="240" className="fill-scene-sky" />
        <circle cx="60" cy="186" r="74" opacity="0.35" className="fill-scene-accent-soft" />
        <g className="reveal-rise">
          <rect x="44" y="28" width="196" height="184" rx="14" strokeWidth="2" className="fill-scene-paper stroke-scene-line" />
        </g>
        <g className="reveal-pop" style={delay(300)}>
          <circle cx="88" cy="74" r="30" className="fill-scene-sky" />
          <Head x={88} y={76} scale={0.62} />
        </g>
        <rect x="130" y="54" width="78" height="9" rx="4.5" className="reveal-grow fill-scene-ink" style={delay(450)} />
        {STARS.map((x, i) => (
          <g key={x} transform={`translate(${x} 0)`}>
            <path d="M136 75.5 L137.8 79.5 L142.2 80 L139 83 L139.8 87.3 L136 85.1 L132.2 87.3 L133 83 L129.8 80 L134.2 79.5 Z" strokeWidth="3" strokeLinejoin="round" className="reveal-pop fill-scene-warm stroke-scene-warm" style={delay(600 + i * 70)} />
          </g>
        ))}
        {ROWS.map(({ y, width }, i) => (
          <g key={y}>
            {/* Порожній кружок під галочкою: поки не відмічено, видно його. */}
            <circle cx="70" cy={y} r="8" strokeWidth="2" className="reveal-pop stroke-scene-line" style={delay(900 + i * 130)} />
            <rect x="88" y={y - 4} width={width} height="8" rx="4" className="reveal-grow fill-scene-line" style={delay(900 + i * 130)} />
            <circle cx="70" cy={y} r="9" className="reveal-pop fill-scene-green" style={delay(1700 + i * 300)} />
            <path d={`M66 ${y} l3 3 l5 -6`} pathLength="1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="reveal-draw stroke-scene-paper" style={delay(1850 + i * 300)} />
          </g>
        ))}
        <g className="reveal-pop" style={delay(1250)}>
          <circle cx="238" cy="164" r="56" className="fill-scene-sky" />
          <circle cx="238" cy="164" r="48" className="fill-scene-accent" />
          <g transform="rotate(23 238 164)">
            <path d="M238 121 V207 M195 164 H281" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" className="stroke-scene-accent-soft" />
            <ellipse cx="238" cy="164" rx="23.04" ry="45.5" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" className="stroke-scene-accent-soft" />
          </g>
        </g>
      </Illustration>
    </RevealOnScroll>
  );
}

/**
 * Секція Jak wygląda współpraca: одна людина за ноутбуком сама відповідає на дзвінок.
 * Складається на очах за ~2,7 с: стіл, людина, ноутбук, горня, а тоді дзвінок і розмова.
 */
export function WorkIllustration() {
  return (
    <RevealOnScroll>
      <Illustration>
        <rect width="320" height="240" className="fill-scene-sky" />
        <circle cx="236" cy="70" r="80" opacity="0.35" className="fill-scene-accent-soft" />
        {/* Обрізано по стільниці: людина піднімається з-за столу, а не проступає під ним. */}
        <clipPath id="about-work-desk">
          <rect width="320" height="210" />
        </clipPath>
        <g clipPath="url(#about-work-desk)">
          <g className="reveal-rise" style={delay(200)}>
            <path d="M84 206 V178 C84 146 104 134 130 134 H158 C186 134 204 148 204 178 V206 Z" className="fill-scene-ink" />
            <Head x={144} y={86} scale={1.12} />
            <g transform="translate(180 94) rotate(-8) scale(1.05)">
              <rect x="-9" y="-19" width="18" height="38" rx="5" className="fill-scene-ink" />
              <rect x="-5" y="-13" width="10" height="24" rx="2" className="fill-scene-accent-soft" />
            </g>
            <path d="M194 172 L214 146 L190 106" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" className="stroke-scene-ink" />
            <circle cx="187" cy="102" r="10" className="fill-scene-warm" />
          </g>
        </g>
        <path d="M208 78 Q216 88 214 100" pathLength="1" strokeWidth="6" strokeLinecap="round" className="reveal-draw stroke-scene-warm" style={delay(1250)} />
        <path d="M222 68 Q234 84 230 104" pathLength="1" strokeWidth="6" strokeLinecap="round" className="reveal-draw stroke-scene-warm" style={delay(1450)} />
        <rect x="20" y="204" width="280" height="12" rx="6" className="reveal-grow fill-scene-accent" />
        <g className="reveal-pop" style={delay(600)}>
          <path d="M78 146 H156 Q164 146 165 154 L170 198 H72 L69 154 Q69 146 78 146 Z" strokeWidth="2" strokeLinejoin="round" className="fill-scene-paper stroke-scene-line" />
          <circle cx="119" cy="173" r="8" className="fill-scene-accent" />
          <rect x="60" y="196" width="122" height="8" rx="4" className="fill-scene-line" />
        </g>
        <g className="reveal-pop" style={delay(850)}>
          <path d="M244 176 H270 V196 Q270 204 262 204 H252 Q244 204 244 196 Z" className="fill-scene-warm" />
          <path d="M270 182 Q280 182 280 189 Q280 196 270 196" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" className="stroke-scene-warm" />
        </g>
        <path d="M34 40 H82 Q92 40 92 50 V76 Q92 86 82 86 H76 L84 102 L58 86 H34 Q24 86 24 76 V50 Q24 40 34 40 Z" strokeWidth="2" className="reveal-pop fill-scene-paper stroke-scene-line" style={delay(1750)} />
        <rect x="36" y="53" width="44" height="7" rx="3.5" className="reveal-grow fill-scene-line" style={delay(1950)} />
        <rect x="36" y="67" width="30" height="7" rx="3.5" className="reveal-grow fill-scene-line" style={delay(2100)} />
      </Illustration>
    </RevealOnScroll>
  );
}
