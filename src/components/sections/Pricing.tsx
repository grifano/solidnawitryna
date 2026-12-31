import { Button } from "@/components/Button";
import { Glow } from "@/components/Glow";
import { PricingCard } from "@/components/PricingCard";
import { FORM_HREF } from "./links";
import { EditIllustration, StatsIllustration } from "./PricingIllustrations";

/*
 * Тексти дослівно з docs/teksty-glowna.md, розділ 6; цифри лише з docs/monetyzacja.md.
 * \u00a0 — нерозривний пробіл: сума не розривається між рядками.
 */
const START_FEATURES = [
  "Projekt i wdrożenie strony",
  "Domena na pierwszy rok",
  "Proste logo dla firm, które go nie mają",
];

const plans = [
  {
    title: "Pakiet Rozszerzony",
    illustration: <StatsIllustration />,
    prices: [
      { amount: "500\u00a0zł", unit: "na start", features: START_FEATURES },
      {
        amount: "+\u00a0300\u00a0zł",
        unit: "miesięcznie",
        features: [
          "Aktualizacja tekstów bez limitu",
          "3 większe zmiany w miesiącu",
          "Kopie zapasowe i monitoring strony",
          "Usuwanie błędów bez dodatkowych opłat",
          "Statystyki odwiedzin strony",
        ],
      },
    ],
    priceNote: "Ceny netto. Brutto: 615\u00a0zł na start i 369\u00a0zł miesięcznie.",
  },
  {
    title: "Pakiet Podstawowy",
    illustration: <EditIllustration />,
    prices: [
      { amount: "300\u00a0zł", unit: "na start", features: START_FEATURES },
      {
        amount: "+\u00a0150\u00a0zł",
        unit: "miesięcznie",
        features: [
          "Aktualizacja tekstów bez limitu",
          "1 większa zmiana w miesiącu",
          "Kopie zapasowe i monitoring strony",
          "Usuwanie błędów bez dodatkowych opłat",
        ],
        missing: ["Statystyki odwiedzin strony"],
      },
    ],
    priceNote: "Ceny netto. Brutto: 369\u00a0zł na start i 184,50\u00a0zł miesięcznie.",
  },
];

export function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="mx-auto flex max-w-page flex-col gap-8 border-t border-line py-section"
    >
      <div data-reveal-children className="relative flex flex-col items-start gap-4">
        <Glow color="warm" className="top-1/2 left-0 -translate-x-1/4 -translate-y-1/2" />
        <h2 id="pricing-title" className="text-heading">
          Ile kosztuje strona internetowa dla firmy?
        </h2>
        <p className="max-w-reading text-lead text-text-muted">
          Płacisz jednorazową opłatę startową, a następnie miesięczny abonament za opiekę.
          Po 12 opłaconych miesiącach strona i domena przechodzą na twoją własność.
        </p>
      </div>

      <ul data-reveal-children className="grid gap-6 md:grid-cols-2">
        {plans.map((plan) => (
          <li key={plan.title}>
            <PricingCard {...plan} />
          </li>
        ))}
      </ul>

      <div data-reveal className="flex w-full flex-col md:w-auto md:flex-row">
        <Button size="lg" href={FORM_HREF}>
          Napisz, czego potrzebujesz
        </Button>
      </div>
    </section>
  );
}
