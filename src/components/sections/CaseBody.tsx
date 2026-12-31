import Markdoc, { type RenderableTreeNode } from "@markdoc/markdoc";
import Image from "next/image";
import * as React from "react";
import type { ReactNode } from "react";
import type { WorkImage } from "@/app/work-body";
import { TextLink } from "@/components/TextLink";

type Children = { children?: ReactNode };

/* Текст тримається ширини для читання, картинки ширші за нього. */
const text = "mx-auto w-full max-w-reading";

/** Текст кейсу з адмінки. Імена компонентів задає markdocConfig у src/app/work-body.ts. */
export function CaseBody({ body, preview }: { body: RenderableTreeNode; preview: boolean }) {
  const components = {
    Body: ({ children }: Children) => <div data-reveal-children className="flex flex-col gap-6">{children}</div>,
    Heading: ({ level, children }: Children & { level: number }) =>
      level === 2 ? (
        <h2 className={`${text} pt-6 text-heading`}>{children}</h2>
      ) : (
        <h3 className={`${text} text-lead-strong`}>{children}</h3>
      ),
    Paragraph: ({ children }: Children) => <div className={text}>{children}</div>,
    List: ({ ordered, children }: Children & { ordered?: boolean }) =>
      ordered ? (
        <ol className={`${text} flex list-decimal flex-col gap-2 pl-6`}>{children}</ol>
      ) : (
        <ul className={`${text} flex list-disc flex-col gap-2 pl-6`}>{children}</ul>
      ),
    Item: ({ children }: Children) => <li>{children}</li>,
    Quote: ({ children }: Children) => (
      <blockquote className={`${text} border-l-2 border-accent pl-6 text-lead`}>{children}</blockquote>
    ),
    Divider: () => <hr className={`${text} border-line`} />,
    BodyLink: ({ href, children }: Children & { href: string }) => (
      <TextLink href={href}>{children}</TextLink>
    ),
    Figure: ({ image, alt }: { image: WorkImage; alt: string }) => (
      <Image
        {...image}
        alt={alt}
        unoptimized={preview}
        placeholder={image.blurDataURL ? "blur" : "empty"}
        sizes="(min-width: 64rem) 55rem, 100vw"
        className="h-auto w-full rounded-card border border-line"
      />
    ),
  };

  return Markdoc.renderers.react(body, React, { components });
}
