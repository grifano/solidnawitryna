/*
 * Сторінка «Токени» для Storybook.
 * Значень тут немає: кольори, розміри тексту, радіуси й пропорції беруться з класів Tailwind,
 * які будуються зі змінних @theme у src/app/globals.css. Змінився @theme — сторінка оновилась.
 * Імена класів записані повністю (не склеюються), щоб Tailwind їх знайшов.
 */

const colors = [
  { name: "canvas", swatch: "bg-canvas", note: "фон сторінки; текст на заливці accent" },
  { name: "surface", swatch: "bg-surface", note: "картки" },
  { name: "line", swatch: "bg-line", note: "лише декор: розділювачі, рамки карток і chips" },
  { name: "accent", swatch: "bg-accent", note: "кнопка, посилання, eyebrow, фокус" },
  { name: "accent-hover", swatch: "bg-accent-hover", note: "заливка основної кнопки при hover" },
  { name: "text", swatch: "bg-text", note: "основний текст" },
  { name: "text-muted", swatch: "bg-text-muted", note: "другорядний текст; межі полів і кнопок без заливки" },
  { name: "danger", swatch: "bg-danger", note: "помилка: текст і межа поля" },
];

const textSizes = [
  { name: "text-display", className: "text-display", note: "головний заголовок (h1)" },
  { name: "text-heading", className: "text-heading", note: "заголовок секції (h2)" },
  { name: "text-lead", className: "text-lead", note: "лід під заголовком" },
  { name: "text-lead-strong", className: "text-lead-strong", note: "назва в картці" },
  { name: "text-body", className: "text-body", note: "основний текст" },
  { name: "text-body-strong", className: "text-body-strong", note: "кнопка, пункт меню, посилання" },
  { name: "text-caption", className: "text-caption", note: "підпис, chip" },
  { name: "text-caption-strong", className: "text-caption-strong", note: "мала кнопка, перемикач мови" },
  { name: "text-caption-small", className: "text-caption-small", note: "назва під мініатюрою кейсу" },
  { name: "text-statement", className: "text-statement whitespace-nowrap", sample: "DOBRĄ FIRMĘ WIDAĆ", note: "велика фраза перед Cennik, росте з шириною блока (StatementText)" },
  { name: "text-poster", className: "text-poster whitespace-nowrap", sample: "ZACZYNAMY?", note: "великий напис у футері, росте з шириною блока (PosterText)" },
  { name: "text-label + uppercase", className: "text-label uppercase", note: "eyebrow, заголовок смуги" },
];

const radii = [
  { name: "rounded-control", className: "rounded-control", note: "кнопки, поля, chips, перемикач, портрет" },
  { name: "rounded-card", className: "rounded-card", note: "картки, смуга реалізацій" },
];

const aspects = [
  { name: "aspect-portrait", className: "aspect-portrait", note: "портрет" },
  { name: "aspect-cover", className: "aspect-cover", note: "обкладинка роботи" },
];

const shadows = [
  { name: "shadow-floating", className: "bg-surface shadow-floating", note: "шапка-пігулка" },
  { name: "shadow-glow", className: "bg-accent shadow-glow", note: "основна кнопка" },
  { name: "shadow-glow-hover", className: "bg-accent-hover shadow-glow-hover", note: "основна кнопка, hover" },
  { name: "shadow-lift", className: "bg-surface shadow-lift", note: "піднята картка, hover" },
];

const lights = [
  { name: "bg-glow-accent", className: "bg-glow-accent", note: "пляма світла (Glow)" },
  { name: "bg-glow-warm", className: "bg-glow-warm", note: "тепла пляма (Glow)" },
  { name: "bg-spotlight", className: "bg-spotlight", note: "світло під мишею (Spotlight)" },
];

const breakpoints = [
  { name: "(без префікса)", width: "375 px", note: "телефон, база" },
  { name: "md:", width: "768 px", note: "планшет вертикально" },
  { name: "lg:", width: "1024 px", note: "невеликий ноутбук" },
  { name: "xl:", width: "1440 px", note: "широкий екран" },
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-heading">{title}</h2>
      {children}
    </section>
  );
}

export function TokensPage() {
  return (
    <div className="bg-canvas text-text font-sans rounded-card p-8 flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <p className="text-label uppercase text-accent">Foundations</p>
        <h1 className="text-display">Токени</h1>
        <p className="text-lead text-text-muted italic">
          Кольори, розміри тексту, радіуси й пропорції сайту. Сторінка читає змінні з @theme, тож після зміни
          токена вона оновлюється сама.
        </p>
      </header>

      <Section title="Кольори">
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {colors.map((c) => (
            <li key={c.name} className="flex items-center gap-4">
              <span className={`${c.swatch} border border-line rounded-card w-16 h-16 shrink-0`} />
              <span className="flex flex-col">
                <code className="text-body-strong">{c.name}</code>
                <span className="text-caption text-text-muted italic">{c.note}</span>
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Шкала шрифтів">
        <p className="text-body text-text-muted italic">
          Шрифт — DM Sans (font-sans). Кожен клас задає розмір, висоту рядка, трекінг і жирність разом.
        </p>
        <ul className="flex flex-col">
          {textSizes.map((t) => (
            <li key={t.name} className="@container flex flex-col gap-2 border-t border-line py-4">
              <span className="text-caption text-text-muted">
                <code>{t.name}</code> · <em>{t.note}</em>
              </span>
              <span className={t.className}>
                {"sample" in t ? t.sample : "Strona, o którą nie trzeba się martwić"}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Радіуси">
        <ul className="flex flex-wrap gap-6">
          {radii.map((r) => (
            <li key={r.name} className="flex flex-col gap-3">
              <span className={`${r.className} block bg-surface border border-line w-48 h-16`} />
              <code className="text-caption-strong">{r.name}</code>
              <span className="text-caption text-text-muted italic">{r.note}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Тіні">
        <ul className="flex flex-wrap gap-6">
          <li className="flex flex-col gap-3">
            <span className="block size-8 rounded-card bg-surface drop-shadow-scene" />
            <code className="text-caption-strong">drop-shadow-scene</code>
            <span className="text-caption text-text-muted italic">вікно в ілюстрації першого екрана</span>
          </li>
          {shadows.map((t) => (
            <li key={t.name} className="flex flex-col gap-3">
              <span className={`${t.className} block h-16 w-48 rounded-card`} />
              <code className="text-caption-strong">{t.name}</code>
              <span className="text-caption text-text-muted italic">{t.note}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Світло">
        <ul className="flex flex-wrap gap-6">
          {lights.map((t) => (
            <li key={t.name} className="flex flex-col gap-3">
              <span className={`${t.className} block aspect-portrait w-48`} />
              <code className="text-caption-strong">{t.name}</code>
              <span className="text-caption text-text-muted italic">{t.note}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Брейкпоінти">
        <ul className="flex flex-col">
          {breakpoints.map((b) => (
            <li key={b.name} className="grid grid-cols-3 gap-4 border-t border-line py-4">
              <code className="text-body-strong">{b.name}</code>
              <span className="text-body">{b.width}</span>
              <span className="text-caption text-text-muted italic">{b.note}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Пропорції">
        <ul className="flex flex-wrap items-end gap-6">
          {aspects.map((a) => (
            <li key={a.name} className="flex flex-col gap-3 w-48">
              <span className={`${a.className} block bg-surface border border-line rounded-card`} />
              <code className="text-caption-strong">{a.name}</code>
              <span className="text-caption text-text-muted italic">{a.note}</span>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
