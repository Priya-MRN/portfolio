export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Public URL of the deployed site, used for canonical and Open Graph URLs. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://priya-mrn.github.io/portfolio"
).replace(/\/$/, "");

/** Prefix a /public asset path with the base path (needed for plain <a>/<img>). */
export const withBase = (path: string) => `${basePath}${path}`;

/** "[EDIT: ...]" placeholders render in development only. */
export const showPlaceholders = process.env.NODE_ENV !== "production";

export const isPlaceholder = (text: string) => text.trimStart().startsWith("[EDIT:");

/** Drop unconfirmed placeholders from a list in production builds. */
export function confirmed<T>(items: T[], text: (item: T) => string = String): T[] {
  return showPlaceholders ? items : items.filter((item) => !isPlaceholder(text(item)));
}

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
