import { WORK_IMAGES, WORK_REPO } from "@/keystatic.config";
import { getPreviewAccess } from "@/app/work-preview";

const TYPES: Record<string, string> = {
  avif: "image/avif",
  gif: "image/gif",
  jpeg: "image/jpeg",
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

/** Картинка чернетки з GitHub. Лише в прев'ю й лише з теки картинок кейсів. */
export async function GET(_request: Request, { params }: RouteContext<"/preview/image/[...path]">) {
  const segments = (await params).path.map(decodeURIComponent);
  const path = segments.join("/");
  const type = TYPES[path.split(".").pop()?.toLowerCase() ?? ""];
  const inside = path.startsWith(`${WORK_IMAGES}/`) && path.split("/").every((part) => part && part !== "." && part !== "..");
  const access = await getPreviewAccess();
  if (!type || !inside || !access) return new Response(null, { status: 404 });

  const file = path.split("/").map(encodeURIComponent).join("/");
  const response = await fetch(
    `https://api.github.com/repos/${WORK_REPO}/contents/${file}?ref=${encodeURIComponent(access.branch)}`,
    {
      headers: { Authorization: `Bearer ${access.token}`, Accept: "application/vnd.github.raw+json" },
      cache: "no-store",
    },
  );
  if (!response.ok) return new Response(null, { status: 404 });
  return new Response(response.body, {
    headers: { "Content-Type": type, "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" },
  });
}
