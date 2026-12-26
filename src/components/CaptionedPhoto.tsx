import Image, { type StaticImageData } from "next/image";

export interface CaptionedPhotoProps {
  /** Фото. Імпортуй з теки `src/assets`: `import photo from "@/assets/photo.jpg"`. Кадр квадратний. */
  image: StaticImageData;
  /** Опис фото для скрінрідера: що на ньому видно, а не повтор підпису. */
  alt: string;
  /** Короткий підпис на плашці: одне-два слова, щоб уміститися на малому фото. */
  caption: string;
  /** Ширина картинки на різних екранах, для вибору розміру файлу (атрибут `sizes`). */
  sizes?: string;
  /** Клас для зовнішнього елемента, наприклад місце в сітці. */
  className?: string;
}

/**
 * Квадратне фото з коротким підписом на плашці в лівому нижньому куті. Не інтерактивне.
 */
export function CaptionedPhoto({
  image,
  alt,
  caption,
  sizes = "100vw",
  className,
}: CaptionedPhotoProps) {
  return (
    <figure
      className={["relative aspect-portrait w-full overflow-hidden rounded-card font-sans", className]
        .filter(Boolean)
        .join(" ")}
    >
      <Image src={image} alt={alt} fill sizes={sizes} className="object-cover" />
      <figcaption className="absolute inset-x-2 bottom-2 flex">
        <span className="rounded-control bg-surface px-2 text-caption text-text md:px-3">
          {caption}
        </span>
      </figcaption>
    </figure>
  );
}
