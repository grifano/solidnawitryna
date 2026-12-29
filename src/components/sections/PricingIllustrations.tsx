import type { ReactNode } from "react";
import { Illustration } from "./ServiceIllustrations";

/*
 * Ілюстрації карток Cennik. Те саме вікно сайту в обох, різниця — у тому, що дає пакет:
 * у Rozszerzony статистика відвідувань, у Podstawowy правка тексту.
 */
function SiteWindow({ children }: { children: ReactNode }) {
  return (
    <>
      <rect x="36" y="28" width="220" height="178" rx="14" strokeWidth="2" className="fill-scene-paper stroke-scene-line" />
      <circle cx="53" cy="43" r="4" className="fill-scene-accent" />
      <circle cx="66" cy="43" r="4" className="fill-scene-line" />
      <circle cx="79" cy="43" r="4" className="fill-scene-line" />
      {children}
    </>
  );
}

/** Pakiet Rozszerzony: графік відвідувань сайту під лупою. */
export function StatsIllustration() {
  return (
    <Illustration>
      <rect width="320" height="240" className="fill-scene-sky" />
      <circle cx="262" cy="60" r="72" opacity="0.35" className="fill-scene-accent-soft" />
      <SiteWindow>
        <rect x="50" y="60" width="192" height="132" rx="10" className="fill-scene-accent" />
        <path d="M76 170 V138 M108 170 V112 M140 170 V128 M172 170 V92 M204 170 V106" strokeWidth="18" strokeLinecap="round" className="stroke-scene-accent-soft" />
        <path d="M172 170 V92" strokeWidth="18" strokeLinecap="round" className="stroke-scene-warm" />
      </SiteWindow>
      <path d="M244 164 L284 204" strokeWidth="30" strokeLinecap="round" className="stroke-scene-sky" />
      <circle cx="212" cy="132" r="42" strokeWidth="26" className="stroke-scene-sky" />
      <path d="M246 166 L284 204" strokeWidth="18" strokeLinecap="round" className="stroke-scene-ink" />
      <circle cx="212" cy="132" r="42" strokeWidth="12" className="fill-scene-paper stroke-scene-ink" />
      <path d="M194 148 V136 M212 148 V116 M230 148 V128" strokeWidth="11" strokeLinecap="round" className="stroke-scene-accent" />
      <path d="M212 148 V116" strokeWidth="11" strokeLinecap="round" className="stroke-scene-warm" />
    </Illustration>
  );
}

/** Pakiet Podstawowy: олівець виправляє рядок тексту на сайті. */
export function EditIllustration() {
  return (
    <Illustration>
      <rect width="320" height="240" className="fill-scene-sky" />
      <circle cx="58" cy="190" r="72" opacity="0.35" className="fill-scene-accent-soft" />
      <SiteWindow>
        <rect x="50" y="60" width="192" height="54" rx="10" className="fill-scene-accent" />
        <rect x="64" y="75" width="84" height="9" rx="4.5" className="fill-scene-paper" />
        <rect x="64" y="92" width="54" height="7" rx="3.5" className="fill-scene-accent-soft" />
        <rect x="50" y="128" width="150" height="9" rx="4.5" className="fill-scene-line" />
        <path d="M56 160 H168" strokeWidth="13" strokeLinecap="round" className="stroke-scene-warm" />
        <rect x="50" y="182" width="110" height="9" rx="4.5" className="fill-scene-line" />
      </SiteWindow>
      <g transform="translate(176 160) scale(1.35) translate(-214 -92)">
        <path d="M214 92 L222 70 L284 8 Q288 4 292 8 L300 16 Q304 20 300 24 L238 86 Z" strokeWidth="9" strokeLinejoin="round" className="fill-scene-sky stroke-scene-sky" />
        <path d="M214 92 L222 70 L276 16 L292 32 L238 86 Z" className="fill-scene-warm" />
        <path d="M276 16 L284 8 Q288 4 292 8 L300 16 Q304 20 300 24 L292 32 Z" className="fill-scene-accent" />
        <path d="M214 92 L222 70 L238 86 Z" strokeWidth="1" className="fill-scene-paper stroke-scene-line" />
        <path d="M214 92 L217 83 L223 89 Z" className="fill-scene-ink" />
      </g>
    </Illustration>
  );
}
