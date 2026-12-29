import { TextLink } from "@/components/TextLink";
import { ExperienceIllustration } from "./AboutIllustrations";

/* Тексти дослівно з docs/about.md. */
export function AboutExperience() {
  return (
    <section
      id="about-experience"
      aria-labelledby="about-experience-title"
      className="mx-auto grid max-w-page gap-8 border-t border-line py-section lg:grid-cols-2"
    >
      <div className="flex max-w-reading flex-col gap-8">
        <h2 id="about-experience-title" className="text-heading">
          Z kim pracowałem
        </h2>
        <div className="lg:w-3/4">
          <ExperienceIllustration />
        </div>
      </div>
      <div className="flex max-w-reading flex-col items-start gap-6">
        <p>
          Na Upwork zrealizowałem 39 projektów i mam tam 100% Job Success. Współpracowałem między
          innymi ze szkołą sztuk walki z Kalifornii, izraelską firmą od monitoringu wideo i
          amerykańską platformą druku na żądanie. Teraz pracuję z firmami w Polsce.
        </p>
        <p>
          Projektuję dla szkół, studiów, gabinetów i warsztatów, ale chętnie pracuję też z firmami z
          innych branż.
        </p>
        <TextLink href="/#cases">Zobacz realizacje</TextLink>
      </div>
    </section>
  );
}
