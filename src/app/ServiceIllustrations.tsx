import type { ReactNode } from "react";

/*
 * Ілюстрації секції Usługi. Частина сторінки, як HeroStage, а не компоненти системи.
 * Манера рівна, як у нинішній сцені HeroStage (Сергій вибрав макет «Section - Uslugi A», 26.12.2026).
 * Кольори лише scene-*, однакові в Dark і Light. Прикраса: скрінрідер їх пропускає.
 */
function Illustration({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 320 240"
      fill="none"
      aria-hidden="true"
      className="block aspect-cover w-full rounded-card"
    >
      {children}
    </svg>
  );
}

/** Вікно браузера з готовою сторінкою фірми. */
export function SiteIllustration() {
  return (
    <Illustration>
    <rect width="320" height="240" className="fill-scene-sky" />
    <circle cx="262" cy="52" r="70" opacity="0.35" className="fill-scene-accent-soft" />
    <rect x="40" y="30" width="240" height="180" rx="14" strokeWidth="2" className="fill-scene-paper stroke-scene-line" />
    <circle cx="56" cy="44" r="4" className="fill-scene-accent" />
<circle cx="69" cy="44" r="4" className="fill-scene-line" />
<circle cx="82" cy="44" r="4" className="fill-scene-line" />
    <rect x="100" y="38" width="120" height="12" rx="6" className="fill-scene-sky" />
    <rect x="52" y="58" width="216" height="88" rx="10" className="fill-scene-accent" />
    <path d="M52 134 Q120 116 190 132 T268 128 V136 Q268 146 258 146 H62 Q52 146 52 136 Z" className="fill-scene-hill" />
    <rect x="66" y="72" width="82" height="9" rx="4.5" className="fill-scene-paper" />
    <rect x="66" y="87" width="58" height="6" rx="3" className="fill-scene-line" />
    <rect x="66" y="101" width="46" height="15" rx="7.5" className="fill-scene-warm" />
    <rect x="188" y="92" width="58" height="46" className="fill-scene-paper" />
    <path d="M182 78 H252 L258 94 H176 Z" className="fill-scene-ink" />
    <path d="M176 94 h16.4 v3 a8.2 8.2 0 0 1 -16.4 0 z M208.8 94 h16.4 v3 a8.2 8.2 0 0 1 -16.4 0 z M241.6 94 h16.4 v3 a8.2 8.2 0 0 1 -16.4 0 z" className="fill-scene-warm" />
    <path d="M192.4 94 h16.4 v3 a8.2 8.2 0 0 1 -16.4 0 z M225.2 94 h16.4 v3 a8.2 8.2 0 0 1 -16.4 0 z" className="fill-scene-sky" />
    <rect x="195" y="111" width="22" height="16" rx="2" strokeWidth="2" className="fill-scene-sky stroke-scene-ink" />
    <rect x="224" y="110" width="15" height="28" rx="2" strokeWidth="2" className="fill-scene-warm stroke-scene-ink" />
    <rect x="52" y="156" width="66" height="42" rx="8" className="fill-scene-sky" />
<rect x="127" y="156" width="66" height="42" rx="8" className="fill-scene-sky" />
<rect x="202" y="156" width="66" height="42" rx="8" className="fill-scene-sky" />
    <circle cx="85" cy="170" r="7" className="fill-scene-accent" />
<circle cx="160" cy="170" r="7" className="fill-scene-warm" />
<circle cx="235" cy="170" r="7" className="fill-scene-green" />
    <rect x="65" y="184" width="40" height="5" rx="2.5" className="fill-scene-line" />
<rect x="140" y="184" width="40" height="5" rx="2.5" className="fill-scene-line" />
<rect x="215" y="184" width="40" height="5" rx="2.5" className="fill-scene-line" />
    <path d="M262 176 L262 212 L271 204 L277 218 L285 214 L279 201 L291 200 Z" strokeWidth="3" strokeLinejoin="round" className="fill-scene-ink stroke-scene-paper" />
    </Illustration>
  );
}

/** Знак на аркуші, олівець, кольори й шрифт. */
export function LogoIllustration() {
  return (
    <Illustration>
    <rect width="320" height="240" className="fill-scene-sky" />
    <circle cx="52" cy="190" r="70" opacity="0.35" className="fill-scene-accent-soft" />
    <rect x="56" y="26" width="208" height="188" rx="14" strokeWidth="2" className="fill-scene-paper stroke-scene-line" />
    <path d="M160 38 V154 M72 96 H248" strokeWidth="1.5" strokeDasharray="5 5" fill="none" className="stroke-scene-muted" />
    <circle cx="160" cy="96" r="50" strokeWidth="1.5" strokeDasharray="5 5" fill="none" className="stroke-scene-muted" />
    <path d="M160 46 A50 50 0 0 0 160 146 Z" className="fill-scene-accent" />
    <path d="M160 46 A50 50 0 0 1 210 96 H160 Z" className="fill-scene-accent-soft" />
    <circle cx="185" cy="121" r="25" className="fill-scene-warm" />
    <circle cx="86" cy="186" r="11" className="fill-scene-ink" />
<circle cx="114" cy="186" r="11" className="fill-scene-accent" />
<circle cx="142" cy="186" r="11" className="fill-scene-accent-soft" />
<circle cx="170" cy="186" r="11" className="fill-scene-warm" />
    <path d="M206 196 L217 170 L228 196 M210 188 H224" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" className="stroke-scene-ink" />
    <circle cx="241" cy="190" r="6" strokeWidth="5" fill="none" className="stroke-scene-ink" />
<path d="M247 183 V197" strokeWidth="5" strokeLinecap="round" className="stroke-scene-ink" />
    <path d="M214 92 L222 70 L276 16 L292 32 L238 86 Z" className="fill-scene-warm" />
    <path d="M276 16 L284 8 Q288 4 292 8 L300 16 Q304 20 300 24 L292 32 Z" className="fill-scene-accent" />
    <path d="M214 92 L222 70 L238 86 Z" strokeWidth="1" className="fill-scene-paper stroke-scene-line" />
<path d="M214 92 L217 83 L223 89 Z" className="fill-scene-ink" />
    </Illustration>
  );
}

/** Сторінка під щитом із галочкою. */
export function CareIllustration() {
  return (
    <Illustration>
    <rect width="320" height="240" className="fill-scene-sky" />
    <circle cx="250" cy="186" r="74" opacity="0.35" className="fill-scene-accent-soft" />
    <rect x="36" y="30" width="216" height="156" rx="14" strokeWidth="2" className="fill-scene-paper stroke-scene-line" />
    <circle cx="52" cy="44" r="4" className="fill-scene-accent" />
<circle cx="65" cy="44" r="4" className="fill-scene-line" />
<circle cx="78" cy="44" r="4" className="fill-scene-line" />
    <rect x="48" y="58" width="192" height="50" rx="10" className="fill-scene-accent" />
    <rect x="62" y="71" width="76" height="8" rx="4" className="fill-scene-paper" />
<rect x="62" y="86" width="50" height="6" rx="3" className="fill-scene-line" />
    <circle cx="60" cy="128" r="9" className="fill-scene-green" />
<circle cx="60" cy="150" r="9" className="fill-scene-green" />
    <path d="M56 128 l3 3 l5 -6 M56 150 l3 3 l5 -6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" className="stroke-scene-paper" />
    <rect x="77" y="124" width="66" height="7" rx="3.5" className="fill-scene-line" />
<rect x="77" y="146" width="48" height="7" rx="3.5" className="fill-scene-line" />
    <path d="M211 82 C228 95 246 100 266 101 C268 154 249 190 211 207 C173 190 154 154 156 101 C176 100 194 95 211 82 Z" className="fill-scene-paper" />
    <path d="M211 92 C226 103 241 108 257 109 C258 152 242 181 211 196 C180 181 164 152 165 109 C181 108 196 103 211 92 Z" className="fill-scene-green" />
    <path d="M190 148 L205 163 L234 132" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" fill="none" className="stroke-scene-paper" />
    <path d="M268 84 L280 74 M276 104 L292 100 M252 72 L258 58" strokeWidth="6" strokeLinecap="round" fill="none" className="stroke-scene-warm" />
    </Illustration>
  );
}
