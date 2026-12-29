import { NotFoundMessage } from "@/components/sections/NotFoundMessage";

/* 404 зі сторінок сайту (notFound). Адреси, яких немає зовсім, ловить src/app/global-not-found.tsx. */
export default function NotFound() {
  return <NotFoundMessage />;
}
