/* Секція «O mnie» головної (docs/homepage.md, id: about). Поки каркас: лише заголовок. */
export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="mx-auto flex max-w-page flex-col gap-8 border-t border-line py-section"
    >
      <h2 id="about-title" className="text-heading">
        Jestem Serhii, projektuję strony dla firm z całej Polski
      </h2>
    </section>
  );
}
