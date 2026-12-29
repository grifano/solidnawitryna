import { collection, config, fields } from "@keystatic/core";

/*
 * Адмінка кейсів (/keystatic). Зберігає зміни комітами в GitHub, тож новий кейс — це новий коміт у репозиторії.
 * Картинки лежать у src/assets/work, а не в public: сайт імпортує їх (src/app/work-content.ts).
 * publicPath такий самий, як тека: у записі стоїть шлях файлу в репозиторії.
 */
export const WORK_REPO = "grifano/solidnawitryna";
export const WORK_IMAGES = "src/assets/work";
const BODY_IMAGES = `${WORK_IMAGES}/content`;

const required = { isRequired: true } as const;

const keystaticConfig = config({
  storage: { kind: "github", repo: WORK_REPO },
  locale: "uk-UA",
  ui: { brand: { name: "SolidnaWitryna" } },
  collections: {
    work: collection({
      label: "Кейси",
      path: "src/content/work/*",
      slugField: "title",
      format: { contentField: "content" },
      entryLayout: "content",
      columns: ["status", "order"],
      previewUrl: "/preview/start?branch={branch}&to=/work/{slug}",
      schema: {
        title: fields.slug({
          name: {
            label: "Назва",
            description: "Назва проєкту: заголовок кейсу й картки.",
            validation: required,
          },
          slug: {
            label: "Адреса",
            description: "Кінець адреси кейсу: /work/адреса. Лише малі латинські літери, цифри й дефіс.",
            validation: {
              pattern: {
                regex: /^[a-z0-9]+(-[a-z0-9]+)*$/,
                message: "Лише малі латинські літери, цифри й дефіс.",
              },
            },
          },
        }),
        status: fields.select({
          label: "Статус",
          description: "Чернетку видно лише в прев'ю, опублікований кейс бачать усі.",
          options: [
            { label: "Чернетка", value: "draft" },
            { label: "Опубліковано", value: "published" },
          ],
          defaultValue: "draft",
        }),
        order: fields.integer({
          label: "Порядок",
          description: "Менше число стоїть вище в списку. Номери кейсів не мають повторюватися.",
          defaultValue: 1,
          validation: required,
        }),
        /* Без isRequired: старі записи цих полів не мають, і з ним збірка на них падала б. */
        role: fields.text({
          label: "Роль",
          description: "Обов'язково: що робив саме ти, польською. Наприклад: Projekt i wdrożenie strony.",
        }),
        year: fields.text({
          label: "Рік",
          description: "Обов'язково: рік або період. Наприклад: 2024 чи 2023–2025.",
        }),
        tags: fields.array(fields.text({ label: "Тег", description: "Одне-два слова польською." }), {
          label: "Теги",
          description: "Обов'язково: два-чотири короткі теги. Наприклад: Logo, Webflow, Katalog.",
          itemLabel: (tag) => tag.value || "Новий тег",
        }),
        description: fields.text({
          label: "Короткий опис",
          description: "Одне-два речення: на картці, під заголовком кейсу й у Google.",
          multiline: true,
          validation: required,
        }),
        cover: fields.image({
          label: "Обкладинка",
          description: "WebP, JPG або PNG, пропорція 4:3.",
          directory: WORK_IMAGES,
          publicPath: WORK_IMAGES,
          validation: required,
        }),
        coverAlt: fields.text({
          label: "Опис обкладинки",
          description: "Одне речення польською: що на обкладинці, для людей зі скрінрідером.",
          validation: required,
        }),
        shareImage: fields.image({
          label: "Картинка для шерингу",
          description: "Прев'ю посилання в месенджерах і соцмережах. JPG або PNG, 1200×630.",
          directory: WORK_IMAGES,
          publicPath: WORK_IMAGES,
          validation: required,
        }),
        content: fields.markdoc({
          label: "Текст",
          description: "Історія проєкту: заголовки Heading 2 і 3, абзаци, списки, картинки з описами.",
          options: {
            heading: [2, 3],
            code: false,
            codeBlock: false,
            table: false,
            strikethrough: false,
            image: {
              directory: BODY_IMAGES,
              publicPath: BODY_IMAGES,
              schema: {
                alt: fields.text({
                  label: "Опис картинки",
                  description: "Обов'язково: що на картинці, для людей зі скрінрідером.",
                  validation: required,
                }),
              },
            },
          },
        }),
      },
    }),
  },
});

export default keystaticConfig;
