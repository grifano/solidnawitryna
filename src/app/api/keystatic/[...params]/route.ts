import { makeRouteHandler } from "@keystatic/next/route-handler";
import keystaticConfig from "@/keystatic.config";

/*
 * Без змінних KEYSTATIC_* makeRouteHandler на проді кидає помилку вже під час імпорту й валить збірку.
 * Тому створюємо обробник на перший запит: сайт збирається, а адмінка пояснює, чого бракує.
 */
let handler: ReturnType<typeof makeRouteHandler> | undefined;

function handle(method: "GET" | "POST") {
  return async (request: Request) => {
    try {
      handler ??= makeRouteHandler({ config: keystaticConfig });
    } catch (error) {
      console.error(error);
      return new Response("Адмінку не налаштовано: у Vercel бракує змінних KEYSTATIC_*.", {
        status: 503,
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      });
    }
    return handler[method](request);
  };
}

export const GET = handle("GET");
export const POST = handle("POST");
