import Image from "next/image";
import type { Work } from "@/app/work-body";
import { Chip } from "@/components/Chip";
import { Glow } from "@/components/Glow";
import { TextLink } from "@/components/TextLink";
import { CaseBody } from "./CaseBody";

/*
 * Кейс: заголовок з описом, обкладинка, текст. Вміст з адмінки (docs/work.md).
 * 375 і 768: обкладинка під текстом. Від 1024: праворуч від нього.
 * preview: картинки чернетки йдуть повз оптимізацію, бо вона не має доступу до прев'ю.
 */
export function CaseArticle({ work, preview = false }: { work: Work; preview?: boolean }) {
  const details = [
    { label: "Rola", value: work.role },
    { label: "Rok", value: work.year },
  ].filter(({ value }) => value);

  return (
    <article aria-labelledby="case-title" className="mx-auto flex max-w-page flex-col gap-section py-section">
      <header className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <div data-enter-children className="relative flex flex-col items-start gap-6">
          <Glow className="top-1/2 left-0 -translate-x-1/4 -translate-y-1/2" />
          <TextLink href="/work">Wszystkie realizacje</TextLink>
          <h1 data-enter="title" id="case-title" className="text-heading md:text-display">
            {work.title}
          </h1>
          <p className="max-w-reading text-lead text-text-muted">{work.description}</p>
          {details.length > 0 && (
            <dl className="flex flex-wrap gap-x-8 gap-y-4">
              {details.map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-caption text-text-muted">{label}</dt>
                  <dd className="text-body-strong">{value}</dd>
                </div>
              ))}
            </dl>
          )}
          {work.tags.length > 0 && (
            <ul aria-label="Tagi" className="flex flex-wrap gap-3">
              {work.tags.map((tag) => (
                <li key={tag} className="flex">
                  <Chip>{tag}</Chip>
                </li>
              ))}
            </ul>
          )}
        </div>
        <Image
          data-enter="move"
          {...work.cover}
          alt={work.coverAlt}
          preload={!preview}
          unoptimized={preview}
          placeholder={work.cover.blurDataURL ? "blur" : "empty"}
          sizes="(min-width: 90rem) 40rem, (min-width: 64rem) 50vw, 100vw"
          className="aspect-cover w-full rounded-card border border-line object-cover"
        />
      </header>
      <CaseBody body={work.body} preview={preview} />
    </article>
  );
}
