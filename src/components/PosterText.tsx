export interface PosterTextProps {
  /** Напис: одне-два короткі слова, в один рядок. Капсом його робить стиль, пиши звичайними літерами. */
  text: string;
  /** Тег: `h2` для заголовка секції, `p` для напису, який не є заголовком. */
  as?: "h2" | "p";
  /** `id` заголовка, щоб секція могла послатися на нього через `aria-labelledby`. */
  id?: string;
  /** Клас для зовнішнього елемента (положення). */
  className?: string;
}

/**
 * PosterText: великий напис капсом (`text-poster`). Коли людина докручує до нього, літери
 * по черзі виринають знизу, один раз. Скрінрідер читає напис цілим, літери від нього сховані.
 * Без JS і при prefers-reduced-motion напис просто стоїть.
 */
export function PosterText({ text, as: Tag = "h2", id, className }: PosterTextProps) {
  return (
    // @container: розмір text-poster рахується від ширини цього блока, а не екрана.
    <Tag id={id} className={["@container w-full font-sans", className].filter(Boolean).join(" ")}>
      <span className="sr-only">{text}</span>
      {/* overflow-y-clip: літера, що ще не виринула, схована під нижнім краєм рядка. */}
      <span
        aria-hidden="true"
        className="block overflow-y-clip text-poster whitespace-nowrap uppercase"
      >
        {Array.from(text).map((letter, i) => (
          <span key={i} className="inline-block whitespace-pre">
            {letter}
          </span>
        ))}
      </span>
    </Tag>
  );
}
