import { Button } from "@/components/Button";

/* Тексти дослівно з docs/about.md. */
/* 375: кнопка на всю ширину. 768: за шириною напису. Від 1024: праворуч від тексту. */
export function AboutCta() {
  return (
    <section
      id="about-cta"
      aria-labelledby="about-cta-title"
      className="mx-auto flex max-w-page flex-col gap-8 border-t border-line py-section md:items-start lg:flex-row lg:items-center lg:justify-between"
    >
      <div data-reveal-children className="flex flex-col gap-4">
        <h2 id="about-cta-title" className="text-heading">
          Opowiedz mi o swojej firmie
        </h2>
        <p className="text-lead text-text-muted">
          Wystarczy kilka zdań. Odezwę się w ciągu doby.
        </p>
      </div>
      <div data-reveal className="flex flex-col">
        <Button size="lg" href="/contact">
          Napisz do mnie
        </Button>
      </div>
    </section>
  );
}
