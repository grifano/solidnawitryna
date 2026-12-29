import Markdoc, { type Config, type Node, type RenderableTreeNode } from "@markdoc/markdoc";

/** Картинка кейсу: імпортована (опублікований кейс) або адреса /preview/image (чернетка). */
export interface WorkImage {
  src: string;
  width: number;
  height: number;
  blurDataURL?: string;
}

/** Кейс, готовий до показу. Лише прості дані, щоб їх можна було віддати з "use cache". */
export interface Work {
  slug: string;
  title: string;
  description: string;
  /** Роль, рік і теги заповнені не в кожному записі: порожнє сторінка не показує. */
  role: string;
  year: string;
  tags: string[];
  cover: WorkImage;
  coverAlt: string;
  shareImage: WorkImage;
  body: RenderableTreeNode;
}

/* Імена тегів — ключі компонентів у CaseBody. */
const markdocConfig: Config = {
  nodes: {
    document: { render: "Body" },
    heading: { render: "Heading", attributes: { level: { type: Number } } },
    paragraph: { render: "Paragraph" },
    list: { render: "List", attributes: { ordered: { type: Boolean } } },
    item: { render: "Item" },
    blockquote: { render: "Quote" },
    hr: { render: "Divider" },
    link: { render: "BodyLink", attributes: { href: { type: String } } },
    image: {
      render: "Figure",
      attributes: { image: { type: Object }, alt: { type: String } },
    },
  },
};

/** Текст кейсу з Markdoc у просте дерево; кожна картинка дістає файл через `resolveImage`. */
export async function renderBody(
  content: object,
  resolveImage: (path: string) => Promise<WorkImage>,
): Promise<RenderableTreeNode> {
  // У Keystatic своя, старіша копія Markdoc: дерево те саме, а типи для TypeScript різні.
  const node = content as Node;
  for (const child of node.walk()) {
    if (child.type !== "image") continue;
    const path = decodeURI(String(child.attributes.src));
    if (!child.attributes.alt) console.warn(`Кейс: у картинки ${path} немає опису (alt).`);
    child.attributes = { image: await resolveImage(path), alt: child.attributes.alt ?? "" };
  }
  // JSON: "use cache" не приймає класи Markdoc, а малювати вміє й прості об'єкти.
  return JSON.parse(JSON.stringify(Markdoc.transform(node, markdocConfig)));
}
