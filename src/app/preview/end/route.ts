import { cookies, draftMode } from "next/headers";
import { BRANCH_COOKIE } from "@/app/work-preview";

/** Вихід із прев'ю. Лише POST зі свого сайту: чужа сторінка чи префетч його не вимкнуть. */
export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== host) {
    return new Response("Niedozwolone źródło żądania.", { status: 403 });
  }

  (await draftMode()).disable();
  (await cookies()).delete(BRANCH_COOKIE);
  return new Response(null, { status: 303, headers: { Location: "/work" } });
}
