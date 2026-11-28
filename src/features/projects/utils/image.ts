export type ProjectImageSource = {
  src: string;
  unoptimized: boolean;
};

/** Accept same-origin public assets and absolute HTTP(S) URLs from project data. */
export function getProjectImageSource(value: string | null | undefined): ProjectImageSource | null {
  if (!value) return null;
  if (value.startsWith("/") && !value.startsWith("//")) {
    return { src: value, unoptimized: false };
  }

  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return { src: url.toString(), unoptimized: true };
  } catch {
    return null;
  }
}
