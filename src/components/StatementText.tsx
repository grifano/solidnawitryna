export interface StatementTextProps {
  /** Перший рядок, він заливається кольором `accent`. Має бути найдовшим: за ним розраховано розмір. */
  highlight: string;
  /** Решта рядків, кольором батька. Капсом їх робить стиль, пиши звичайними літерами. */
  lines?: string[];
  /** Клас для зовнішнього елемента (положення). */
  className?: string;
}

/**
 * StatementText: велика фраза капсом (`text-statement`) на всю ширину блока. Поки людина
 * прокручує сторінку, перший рядок заливається зліва направо з `text` у `accent`; вгору — назад.
 * Без JS і при prefers-reduced-motion він одразу `accent`.
 */
export function StatementText({ highlight, lines = [], className }: StatementTextProps) {
  return (
    // @container: розмір text-statement рахується від ширини цього блока, а не екрана.
    <div className={["@container w-full font-sans", className].filter(Boolean).join(" ")}>
      <p className="text-statement whitespace-nowrap uppercase">
        <span className="text-accent">
          {highlight}
        </span>
        {/* Пробіл між рядками: скрінрідер читає фразу одним реченням. */}
        {lines.map((line) => (
          <span key={line}>
            {" "}
            <br />
            {line}
          </span>
        ))}
      </p>
    </div>
  );
}
