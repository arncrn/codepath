// Markdown media paths are relative to the opened project, not a source card.
// A leading slash means the project root, never an absolute filesystem path.
export function projectGifPath(href: unknown): string {
  if (typeof href !== "string" || href.length > 2048 || href !== href.trim())
    throw Error("Use a project-local GIF path.");
  let file: string;
  try {
    file = decodeURIComponent(href);
  } catch {
    throw Error("Use a project-local GIF path.");
  }
  if (!file || file.startsWith("//") || /[\\\u0000-\u001f\u007f:?#]/.test(file))
    throw Error("Use a project-local GIF path.");
  file = file.replace(/^\//, "").replace(/^\.\//, "");
  if (
    file.split("/").some((part) => !part || part.startsWith(".")) ||
    !/\.gif$/i.test(file)
  )
    throw Error("Use a project-local GIF path.");
  return file;
}
