"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";

interface FormFieldBaseProps {
  /** Підпис поля. Завжди стоїть над полем і прив'язаний до нього (`<label for>`). */
  label: string;
  /**
   * Текст помилки. Якщо передати непорожній рядок, поле переходить у стан помилки:
   * межа кольору `danger`, під полем з'являється іконка й цей текст.
   * Текст зв'язаний з полем через `aria-describedby`, а саме поле позначене `aria-invalid`.
   * Слово «Błąd:» перед текстом компонент додає сам, його чує лише скрінрідер.
   */
  error?: string;
  /** Підказка під полем (наприклад, ліміт знаків). Поки в полі є помилка, замість неї стоїть текст помилки. */
  hint?: string;
  /**
   * Ліміт знаків, діє лише з `multiline`: праворуч під полем з'являється лічильник, скільки знаків
   * лишилося. Друкувати понад ліміт можна, число стає від'ємним; помилку показує форма через `error`.
   */
  limit?: number;
  /** Напис перед числом лічильника, разом із двокрапкою. Потрібен разом із `limit`. */
  limitLabel?: string;
  /** Заливка `canvas`: для поля на картці `surface`, де прозоре поле губиться. */
  filled?: boolean;
  /** Клас для зовнішньої обгортки (відступи від сусідніх елементів тощо). */
  className?: string;
  /** Вимкнене поле: його не можна змінити, воно пропускається клавішею Tab. */
  disabled?: boolean;
  /**
   * Ідентифікатор поля. Передавай власний, коли на поле веде посилання (`href="#email"`)
   * зі зведення помилок. Без нього створюється сам.
   */
  id?: string;
  /** Що браузер може підставити сам: `name`, `email`, `tel`, `off` тощо. */
  autoComplete?: ComponentPropsWithoutRef<"input">["autoComplete"];
}

type SingleLineProps = FormFieldBaseProps &
  Omit<ComponentPropsWithoutRef<"input">, keyof FormFieldBaseProps> & {
    /** Багаторядкове поле (`<textarea>`) для довгого тексту, наприклад повідомлення. */
    multiline?: false;
  };

type MultilineProps = FormFieldBaseProps &
  Omit<ComponentPropsWithoutRef<"textarea">, keyof FormFieldBaseProps> & {
    /** Багаторядкове поле (`<textarea>`) для довгого тексту, наприклад повідомлення. */
    multiline: true;
  };

/** Атрибути `<input>`, а з `multiline` — атрибути `<textarea>` (зокрема `rows`). */
export type FormFieldProps = SingleLineProps | MultilineProps;

const controlBase =
  "w-full border-2 px-6 py-3 font-sans text-body text-text " +
  "placeholder:text-text-muted outline-accent focus-visible:outline-2 focus-visible:outline-offset-3 " +
  "transition duration-150 ease-out motion-reduce:transition-none enabled:hover:bg-surface " +
  "disabled:cursor-not-allowed disabled:border-line disabled:bg-surface disabled:text-text-muted";

const inputShape = "rounded-control";
// rounded-control на високому полі зрізав би кути тексту, тому тут радіус картки.
const textareaShape = "rounded-card resize-y disabled:resize-none";

const controlDefault = "border-text-muted enabled:hover:border-text";
// Hover у будь-якому стані дає легку заливку surface (у controlBase). Межа з помилкою лишається danger.
const controlError = "border-danger";

/**
 * Текст помилки з іконкою й прихованим «Błąd: ». Поле показує його само; окремо — для помилки,
 * що стосується всієї форми (не вдалося надіслати).
 */
export function ErrorText({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <p id={id} className="flex items-start gap-2 font-sans text-caption text-danger">
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="size-4 shrink-0"
      >
        <circle cx="8" cy="8" r="6.5" />
        <path d="M8 4.5v4" />
        <path d="M8 11.25v.01" />
      </svg>
      <span>
        <span className="sr-only">Błąd: </span>
        {children}
      </span>
    </p>
  );
}

/** Довжина тексту: емодзі й новий рядок — по одному знаку. */
const countCharacters = (value: unknown) =>
  [...String(value ?? "").replace(/\r\n/g, "\n")].length;

/** Пауза після останнього натискання, перш ніж скрінрідер прочитає лічильник. */
const ANNOUNCE_DELAY = 1000;

/**
 * Поле форми: текстове поле з підписом над ним і місцем для помилки під ним.
 * Однорядкове або, з `multiline`, багаторядкове.
 */
export function FormField({
  label,
  error,
  hint,
  filled = false,
  className,
  disabled = false,
  id,
  multiline = false,
  limit,
  limitLabel,
  "aria-describedby": describedBy,
  ...rest
}: FormFieldProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;
  const hasError = Boolean(error);
  const showHint = Boolean(hint) && !hasError;

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [length, setLength] = useState(() => countCharacters(rest.value ?? rest.defaultValue));
  const [announcement, setAnnouncement] = useState("");
  const announceTimer = useRef<number | undefined>(undefined);
  const hasCounter = multiline && limit !== undefined;
  const counterId = `${inputId}-counter`;
  const counterText = (count: number) => `${limitLabel ?? ""} ${(limit ?? 0) - count}`.trim();

  // Браузер міг відновити текст після перезавантаження, або людина почала писати до гідрації.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (textareaRef.current) setLength(countCharacters(textareaRef.current.value));
    });
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(announceTimer.current);
    };
  }, []);

  function handleTextareaChange(event: ChangeEvent<HTMLTextAreaElement>) {
    if (hasCounter) {
      const count = countCharacters(event.target.value);
      setLength(count);
      window.clearTimeout(announceTimer.current);
      announceTimer.current = window.setTimeout(
        () => setAnnouncement(counterText(count)),
        ANNOUNCE_DELAY,
      );
    }
    (rest as ComponentPropsWithoutRef<"textarea">).onChange?.(event);
  }

  const describedByIds =
    [describedBy, hasError && errorId, showHint && hintId, hasCounter && counterId].filter(Boolean).join(" ") ||
    undefined;

  const controlProps = {
    id: inputId,
    disabled,
    "aria-invalid": hasError || undefined,
    "aria-describedby": describedByIds,
    className: [
      controlBase,
      filled ? "bg-canvas" : "bg-transparent",
      multiline ? textareaShape : inputShape,
      hasError ? controlError : controlDefault,
    ].join(" "),
  };

  return (
    <div className={["flex flex-col gap-2", className].filter(Boolean).join(" ")}>
      <label
        htmlFor={inputId}
        className={[
          "font-sans text-caption-strong",
          disabled ? "text-text-muted" : "text-text",
        ].join(" ")}
      >
        {label}
      </label>
      {multiline ? (
        <textarea
          rows={5}
          {...(rest as ComponentPropsWithoutRef<"textarea">)}
          {...controlProps}
          ref={textareaRef}
          onChange={handleTextareaChange}
        />
      ) : (
        <input
          type="text"
          {...(rest as ComponentPropsWithoutRef<"input">)}
          {...controlProps}
        />
      )}
      {(showHint || hasError || hasCounter) && (
        <div className="flex items-start justify-between gap-4">
          {showHint && (
            <p id={hintId} className="font-sans text-caption text-text-muted">
              {hint}
            </p>
          )}
          {hasError && <ErrorText id={errorId}>{error}</ErrorText>}
          {hasCounter && (
            <p
              id={counterId}
              className="ml-auto shrink-0 font-sans text-caption whitespace-nowrap text-text-muted tabular-nums"
            >
              {counterText(length)}
            </p>
          )}
        </div>
      )}
      {/* Видимий рядок не live: інакше скрінрідер читав би число після кожної літери. */}
      {hasCounter && (
        <p aria-live="polite" className="sr-only">
          {announcement}
        </p>
      )}
    </div>
  );
}
