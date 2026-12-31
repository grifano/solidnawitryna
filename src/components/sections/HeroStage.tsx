import type { CSSProperties } from "react";
import { Glow } from "@/components/Glow";

/*
 * Правий бік першого екрана: готова сцена «бренд → сайт → довіра» без руху.
 * Заставку, портрет, що відкочується, і цикл сцени прибрано 31.12.2026 для заміру швидкості
 * «до» (ДЗ7). До 768 px сцени немає (рішення 26.12.2026).
 */

/* Елементи сцени, що «вискакують» і масштабуються від власного центру / верху. */
const pop: CSSProperties = {
  transformBox: "fill-box",
  transformOrigin: "50% 50%",
};
const top: CSSProperties = {
  transformBox: "fill-box",
  transformOrigin: "50% 0",
};
const fromOrigin: CSSProperties = { transformOrigin: "0 0" };

export function HeroStage() {
  return (
    <div data-enter className="relative mx-auto w-full max-w-stage max-md:hidden">
      {/* Світло за сценою: велике синє й тепле внизу праворуч (рішення 27.12.2026). */}
      <Glow size="lg" className="top-1/2 left-1/2 -translate-1/2" />
      <Glow color="warm" className="top-1/2 left-1/2" />
      <svg
        id="sc-stage"
        viewBox="0 0 600 520"
        role="img"
        aria-label="Ilustracja: puste okno przeglądarki, w którym powstaje logo MARKA, potem gotowa strona i tarcza z kłódką jako znak zaufania."
        className="block h-auto w-full overflow-visible"
      >
        <defs>
          <clipPath id="sc-winclip">
            <rect x="20" y="70" width="560" height="420" rx="20" />
          </clipPath>
          <clipPath id="sc-heroclip">
            <rect x="36" y="170" width="528" height="190" rx="14" />
          </clipPath>
        </defs>
        <ellipse
          cx="300"
          cy="290"
          rx="290"
          ry="238"
          className="fill-surface"
        />
        <ellipse
          cx="300"
          cy="290"
          rx="312"
          ry="258"
          fill="none"
          strokeWidth="2"
          className="stroke-accent"
        />

        <g id="sc-win" className="drop-shadow-scene">
          <rect
            x="20"
            y="70"
            width="560"
            height="420"
            rx="20"
            className="fill-scene-paper"
          />
          <g clipPath="url(#sc-winclip)">
            <rect
              x="20"
              y="70"
              width="560"
              height="44"
              className="fill-scene-sky"
            />
            <rect
              x="20"
              y="112"
              width="560"
              height="2"
              className="fill-scene-line"
            />
            <circle cx="42" cy="92" r="5" className="fill-scene-accent" />
            <circle cx="62" cy="92" r="5" className="fill-scene-line" />
            <circle cx="82" cy="92" r="5" className="fill-scene-line" />
            <rect
              x="120"
              y="80"
              width="300"
              height="24"
              rx="12"
              strokeWidth="1.5"
              className="fill-scene-paper stroke-scene-line"
            />
            <g>
              <rect
                data-nav
                style={pop}
                x="376"
                y="131"
                width="26"
                height="7"
                rx="3.5"
                className="fill-scene-line"
              />
              <rect
                data-nav
                style={pop}
                x="412"
                y="131"
                width="26"
                height="7"
                rx="3.5"
                className="fill-scene-line"
              />
              <rect
                data-nav
                style={pop}
                x="448"
                y="131"
                width="26"
                height="7"
                rx="3.5"
                className="fill-scene-line"
              />
              <rect
                data-nav
                style={pop}
                x="486"
                y="124"
                width="78"
                height="22"
                rx="11"
                className="fill-scene-accent"
              />
              <rect
                data-nav
                style={pop}
                x="510"
                y="133"
                width="30"
                height="4"
                rx="2"
                className="fill-scene-paper"
              />
            </g>
            <rect
              id="sc-hero-bg"
              style={top}
              x="36"
              y="170"
              width="528"
              height="190"
              rx="14"
              className="fill-scene-accent"
            />
            <g id="sc-scenery" clipPath="url(#sc-heroclip)">
              <circle
                cx="470"
                cy="200"
                r="78"
                opacity=".55"
                className="fill-scene-accent-soft"
              />
              <path
                d="M36 340 Q180 300 330 336 T564 328 V360 H36 Z"
                className="fill-scene-hill"
              />
              <g id="sc-house">
                <rect
                  x="404"
                  y="270"
                  width="100"
                  height="82"
                  className="fill-scene-paper"
                />
                <rect
                  x="396"
                  y="256"
                  width="116"
                  height="16"
                  rx="4"
                  className="fill-scene-ink"
                />
                <rect
                  x="414"
                  y="288"
                  width="22"
                  height="22"
                  rx="3"
                  strokeWidth="2"
                  className="fill-scene-sky stroke-scene-ink"
                />
                <rect
                  x="472"
                  y="288"
                  width="22"
                  height="22"
                  rx="3"
                  strokeWidth="2"
                  className="fill-scene-sky stroke-scene-ink"
                />
                <rect
                  x="445"
                  y="312"
                  width="22"
                  height="40"
                  rx="3"
                  strokeWidth="2"
                  className="fill-scene-warm stroke-scene-ink"
                />
              </g>
              <g id="sc-tree" style={pop}>
                <rect
                  x="530"
                  y="318"
                  width="6"
                  height="34"
                  className="fill-scene-ink"
                />
                <circle
                  cx="533"
                  cy="304"
                  r="22"
                  className="fill-scene-green"
                />
              </g>
            </g>
            <g>
              <rect
                data-hl
                x="60"
                y="204"
                width="230"
                height="16"
                rx="8"
                className="fill-scene-paper"
              />
              <rect
                data-hl
                x="60"
                y="232"
                width="170"
                height="10"
                rx="5"
                opacity=".75"
                className="fill-scene-paper"
              />
              <rect
                data-hl
                x="60"
                y="250"
                width="130"
                height="10"
                rx="5"
                opacity=".75"
                className="fill-scene-paper"
              />
              <rect
                id="sc-hero-btn"
                style={pop}
                x="60"
                y="282"
                width="120"
                height="34"
                rx="17"
                className="fill-scene-warm"
              />
            </g>
            <g>
              <g data-card style={pop}>
                <rect
                  x="36"
                  y="378"
                  width="164"
                  height="96"
                  rx="12"
                  className="fill-scene-sky"
                />
                <polygon
                  transform="translate(118 412)"
                  points="0,-17 4.1,-5.7 16.2,-5.25 6.66,2.16 10,13.75 0,7 -10,13.75 -6.66,2.16 -16.2,-5.25 -4.1,-5.7"
                  className="fill-scene-warm"
                />
                <rect
                  x="73"
                  y="440"
                  width="90"
                  height="8"
                  rx="4"
                  className="fill-scene-line"
                />
                <rect
                  x="88"
                  y="454"
                  width="60"
                  height="8"
                  rx="4"
                  className="fill-scene-line"
                />
              </g>
              <g data-card style={pop}>
                <rect
                  x="218"
                  y="378"
                  width="164"
                  height="96"
                  rx="12"
                  className="fill-scene-sky"
                />
                <g transform="translate(300 412)">
                  <circle
                    cx="8"
                    cy="-7"
                    r="5"
                    className="fill-scene-accent-soft"
                  />
                  <path
                    d="M2 14q0-9 8-9t8 9z"
                    className="fill-scene-accent-soft"
                  />
                  <circle
                    cx="-7"
                    cy="-8"
                    r="6"
                    className="fill-scene-accent"
                  />
                  <path
                    d="M-18 14q0-12 11-12t11 12z"
                    className="fill-scene-accent"
                  />
                </g>
                <rect
                  x="255"
                  y="440"
                  width="90"
                  height="8"
                  rx="4"
                  className="fill-scene-line"
                />
                <rect
                  x="270"
                  y="454"
                  width="60"
                  height="8"
                  rx="4"
                  className="fill-scene-line"
                />
              </g>
              <g data-card style={pop}>
                <rect
                  x="400"
                  y="378"
                  width="164"
                  height="96"
                  rx="12"
                  className="fill-scene-sky"
                />
                <g transform="translate(482 412)">
                  <circle r="16" className="fill-scene-accent" />
                  <path
                    d="M-7 0L-2 6L8-6"
                    fill="none"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="stroke-scene-paper"
                  />
                </g>
                <rect
                  x="437"
                  y="440"
                  width="90"
                  height="8"
                  rx="4"
                  className="fill-scene-line"
                />
                <rect
                  x="452"
                  y="454"
                  width="60"
                  height="8"
                  rx="4"
                  className="fill-scene-line"
                />
              </g>
            </g>
            <g
              id="sc-guides"
              opacity="0"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="4 4"
              transform="translate(300 292)"
              className="text-scene-muted"
            >
              <line x1="-120" y1="-23" x2="120" y2="-23" />
              <line x1="-120" y1="22" x2="120" y2="22" />
              <line x1="-100" y1="-40" x2="-100" y2="40" />
              <line x1="100" y1="-40" x2="100" y2="40" />
            </g>
            <g id="sc-sw" opacity="0">
              <circle
                style={pop}
                cx="262"
                cy="410"
                r="13"
                className="fill-scene-accent"
              />
              <circle
                style={pop}
                cx="300"
                cy="410"
                r="13"
                className="fill-scene-warm"
              />
              <circle
                style={pop}
                cx="338"
                cy="410"
                r="13"
                className="fill-scene-accent-soft"
              />
            </g>
            <g
              id="sc-logo"
              style={{
                ...fromOrigin,
                transform: "translate(88px, 138px) scale(.46)",
              }}
            >
              <path
                id="sc-arc-a"
                pathLength="1"
                d="M-72 -18Q0 -64 72 -18"
                fill="none"
                strokeWidth="9"
                strokeLinecap="round"
                className="stroke-scene-warm"
              />
              <path
                id="sc-arc-b"
                pathLength="1"
                d="M-72 36Q0 80 72 36"
                fill="none"
                strokeWidth="9"
                strokeLinecap="round"
                className="stroke-scene-accent"
              />
              <text
                id="sc-wm"
                x="0"
                y="22"
                textAnchor="middle"
                fontSize="64"
                fontWeight="600"
                letterSpacing="-1"
                strokeWidth="1.6"
                strokeLinejoin="round"
                strokeDasharray="600"
                strokeOpacity="0"
                fillOpacity="1"
                className="fill-scene-ink stroke-scene-muted font-sans"
              >
                MARKA
              </text>
            </g>
            <g id="sc-pencil" opacity="0" style={fromOrigin}>
              <rect
                x="0"
                y="-5"
                width="46"
                height="10"
                strokeWidth="2"
                className="fill-scene-warm stroke-scene-ink"
              />
              <polygon
                points="0,-5 -13,0 0,5"
                strokeWidth="2"
                strokeLinejoin="round"
                className="fill-scene-sky stroke-scene-ink"
              />
              <rect
                x="46"
                y="-5"
                width="8"
                height="10"
                rx="2"
                strokeWidth="2"
                className="fill-scene-accent-soft stroke-scene-ink"
              />
            </g>
          </g>
          <rect
            x="20"
            y="70"
            width="560"
            height="420"
            rx="20"
            fill="none"
            strokeWidth="2.5"
            className="stroke-scene-ink"
          />
        </g>

        <g style={{ ...fromOrigin, transform: "translate(546px, 72px)" }}>
          <g
            id="sc-rays"
            style={pop}
            strokeWidth="5"
            strokeLinecap="round"
            className="stroke-scene-warm"
          >
            <line x1="-52" y1="-14" x2="-72" y2="-20" />
            <line x1="-44" y1="-40" x2="-60" y2="-54" />
            <line x1="-22" y1="-56" x2="-26" y2="-76" />
          </g>
          <g id="sc-shield-body" style={pop}>
            <path
              d="M0-46L38-32V4C38 28 20 40 0 50C-20 40-38 28-38 4V-32Z"
              strokeWidth="3"
              strokeLinejoin="round"
              className="fill-scene-green stroke-scene-ink"
            />
            <rect
              x="-13"
              y="-4"
              width="26"
              height="22"
              rx="4"
              className="fill-scene-paper"
            />
            <path
              d="M-8-4V-12a8 8 0 0 1 16 0V-4"
              fill="none"
              strokeWidth="5"
              strokeLinecap="round"
              className="stroke-scene-paper"
            />
            <circle cx="0" cy="6" r="3" className="fill-scene-green" />
          </g>
        </g>
      </svg>
    </div>
  );
}
