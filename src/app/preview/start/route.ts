import { cookies, draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { BRANCH_COOKIE, canEditWork, getGitHubToken, isBranchName } from "@/app/work-preview";

/** Кнопка прев'ю в адмінці веде сюди (previewUrl у keystatic.config.ts). */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const to = searchParams.get("to") ?? "";
  const branch = searchParams.get("branch") ?? "";

  // Лише сторінка кейсу на цьому сайті: на чужу адресу звідси не перейти.
  if (!/^\/work\/[a-z0-9-]+$/.test(to) || !isBranchName(branch)) {
    return new Response("Nieprawidłowy adres podglądu.", { status: 400 });
  }

  const token = await getGitHubToken();
  if (!token) {
    return new Response("Zaloguj się w /keystatic i otwórz podgląd jeszcze raz.", { status: 401 });
  }
  if (!(await canEditWork(token))) {
    return new Response("To konto GitHub nie ma dostępu do podglądu.", { status: 403 });
  }

  (await draftMode()).enable();
  (await cookies()).set(BRANCH_COOKIE, branch, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });
  redirect(to);
}
