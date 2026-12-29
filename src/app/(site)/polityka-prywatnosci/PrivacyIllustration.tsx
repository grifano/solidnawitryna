import { Illustration } from "@/components/sections/ServiceIllustrations";

/**
 * Політика приватності: замок на документі. Після завантаження дужка один раз опускається,
 * і замок клацає (класи `padlock-*` у globals.css). При motion-reduce одразу закритий.
 */
export function PrivacyIllustration() {
  return (
    <Illustration>
      <rect width="320" height="240" className="fill-scene-sky" />
      <circle cx="240" cy="170" r="78" opacity="0.35" className="fill-scene-accent-soft" />
      <rect x="52" y="24" width="152" height="192" rx="12" strokeWidth="2" className="fill-scene-paper stroke-scene-line" />
      <rect x="72" y="46" width="76" height="12" rx="6" className="fill-scene-accent" />
      <rect x="72" y="76" width="112" height="8" rx="4" className="fill-scene-line" />
      <rect x="72" y="94" width="96" height="8" rx="4" className="fill-scene-line" />
      <rect x="72" y="112" width="64" height="8" rx="4" className="fill-scene-line" />
      <rect x="72" y="130" width="52" height="8" rx="4" className="fill-scene-line" />
      <rect x="72" y="148" width="58" height="8" rx="4" className="fill-scene-line" />
      <g className="padlock">
        {/* Ліва ніжка довша: коли дужка піднята, вона лишається в корпусі, а права виходить. */}
        <path d="M178 176 V108 Q178 76 210 76 Q242 76 242 108 V136" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" className="padlock-shackle stroke-scene-ink" />
        <rect x="150" y="126" width="120" height="88" rx="16" className="fill-scene-accent" />
        <circle cx="210" cy="162" r="11" className="fill-scene-warm" />
        <path d="M210 166 V186" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" className="stroke-scene-warm" />
      </g>
    </Illustration>
  );
}
