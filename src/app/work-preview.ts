import { createGitHubReader } from "@keystatic/core/reader/github";
import { cookies, draftMode } from "next/headers";
import keystaticConfig, { WORK_REPO } from "@/keystatic.config";
import { renderBody, type Work, type WorkImage } from "./work-body";

/* Прев'ю чернеток. Вмикає /preview/start, вимикає /preview/end. Токен GitHub ставить вхід у Keystatic. */
export const BRANCH_COOKIE = "preview-branch";
const TOKEN_COOKIE = "keystatic-gh-access-token";

/** Гілка в адресі прев'ю: звичайна назва git-гілки, без «..». */
export function isBranchName(value: string): boolean {
  return /^[\w][\w./-]*$/.test(value) && !value.includes("..");
}

/** Токен має право запису в репозиторій: лише такій людині показуємо чернетки. */
export async function canEditWork(token: string): Promise<boolean> {
  const response = await fetch(`https://api.github.com/repos/${WORK_REPO}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!response.ok) return false;
  const repo: { permissions?: { push?: boolean } } = await response.json();
  return repo.permissions?.push === true;
}

export async function getGitHubToken(): Promise<string | undefined> {
  return (await cookies()).get(TOKEN_COOKIE)?.value;
}

/** Доступ до чернеток у цьому запиті або `null`, якщо прев'ю вимкнене чи вхід застарів. */
export async function getPreviewAccess(): Promise<{ token: string; branch: string } | null> {
  if (!(await draftMode()).isEnabled) return null;
  const token = await getGitHubToken();
  const branch = (await cookies()).get(BRANCH_COOKIE)?.value;
  if (!token || !branch || !isBranchName(branch)) return null;
  return { token, branch };
}

/**
 * Картинки чернетки ще немає в збірці, тож її віддає /preview/image просто з GitHub.
 * Справжніх розмірів ми не знаємо: число задає лише місце до завантаження, далі пропорцію бере браузер.
 */
async function previewImage(path: string): Promise<WorkImage> {
  return { src: `/preview/image/${encodeURI(path)}`, width: 1600, height: 1200 };
}

/** Кейс із гілки, яку відкрито в адмінці, разом із чернетками. */
export async function getPreviewWork(slug: string): Promise<Work | null> {
  const access = await getPreviewAccess();
  if (!access) return null;

  const reader = createGitHubReader(keystaticConfig, {
    repo: WORK_REPO,
    ref: encodeURIComponent(access.branch),
    token: access.token,
  });
  try {
    const entry = await reader.collections.work.read(slug);
    if (!entry) return null;
    return {
      slug,
      title: entry.title,
      description: entry.description,
      role: entry.role,
      year: entry.year,
      tags: entry.tags.filter(Boolean),
      cover: await previewImage(entry.cover),
      coverAlt: entry.coverAlt,
      shareImage: await previewImage(entry.shareImage),
      body: await renderBody((await entry.content()).node, previewImage),
    };
  } catch (error) {
    // Вхід застарів або запис неповний: показуємо опубліковану версію чи 404.
    console.error("Прев'ю кейсу не прочитано:", error instanceof Error ? error.message : error);
    return null;
  }
}
