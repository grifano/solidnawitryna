/*
 * Футер головної (docs/homepage.md, id: footer). Поки каркас: заголовка в описі немає,
 * тому лише прихований h2 для скрінрідера.
 */
export function Footer() {
  return (
    <footer
      id="footer"
      aria-labelledby="footer-title"
      className="mx-auto flex max-w-page flex-col gap-8 border-t border-line py-section"
    >
      <h2 id="footer-title" className="sr-only">
        Stopka
      </h2>
    </footer>
  );
}
