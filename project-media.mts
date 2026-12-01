import fs from "node:fs";
import path from "node:path";
import { projectGifPath } from "./media-path.mjs";
import { ignoredDirectories } from "./source-parser.mjs";
import type { ProjectGif } from "./types.mjs";

export const gifLimits = {
  bytes: 8 * 1024 * 1024,
  pixels: 1920 * 1080,
  frames: 600,
  decodedPixels: 64 * 1024 * 1024,
};
const stamp = (s: fs.BigIntStats) =>
  [s.dev, s.ino, s.size, s.mtimeNs, s.ctimeNs].join(":");
const unavailable = () =>
  Error(
    "GIF unavailable. Use an allowed project-local GIF within the documented limits."
  );

// Bound the read even if a regular file grows or is replaced. Never follow a
// final-component symlink or block on a substituted FIFO. Check descriptor and
// path identity before and after reading; no filesystem bytes reach the UI yet.
function boundedRead(filename: string, limit: number, expected?: string) {
  const fd = fs.openSync(
    filename,
    fs.constants.O_RDONLY | fs.constants.O_NOFOLLOW | fs.constants.O_NONBLOCK
  );
  try {
    const before = fs.fstatSync(fd, { bigint: true });
    if (
      !before.isFile() ||
      before.size > BigInt(limit) ||
      (expected && stamp(before) !== expected)
    )
      throw unavailable();
    const buffer = Buffer.alloc(Number(before.size) + 1);
    let length = 0;
    while (length < buffer.length) {
      const read = fs.readSync(
        fd,
        buffer,
        length,
        buffer.length - length,
        length
      );
      if (!read) break;
      length += read;
    }
    if (
      length !== Number(before.size) ||
      stamp(fs.fstatSync(fd, { bigint: true })) !== stamp(before) ||
      stamp(fs.lstatSync(filename, { bigint: true })) !== stamp(before)
    )
      throw unavailable();
    return { bytes: buffer.subarray(0, length), identity: stamp(before) };
  } finally {
    fs.closeSync(fd);
  }
}

function exclusions(root: string) {
  const filename = path.join(root, ".codepaths-ignore");
  try {
    if (fs.lstatSync(filename).isSymbolicLink()) throw unavailable();
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
  return boundedRead(filename, 65536)
    .bytes.toString("utf8")
    .split("\n")
    .map((line) => line.trim().replace(/\/$/, ""))
    .filter((line) => line && !line.startsWith("#"));
}

function admit(root: string, file: string) {
  if (
    exclusions(root).some(
      (entry) => file === entry || file.startsWith(entry + "/")
    )
  )
    throw unavailable();
  let absolute = root;
  for (const part of file.split("/")) {
    if (
      ignoredDirectories.has(part) ||
      !fs.readdirSync(absolute).includes(part)
    )
      throw unavailable();
    absolute = path.join(absolute, part);
    if (fs.lstatSync(absolute).isSymbolicLink()) throw unavailable();
  }
  const canonical = fs.realpathSync(absolute);
  if (!canonical.startsWith(root + path.sep)) throw unavailable();
  const info = fs.statSync(absolute, { bigint: true });
  if (!info.isFile() || info.size > BigInt(gifLimits.bytes))
    throw unavailable();
  return { absolute, identity: stamp(info) };
}

// Validate GIF framing and dimensions without interpreting LZW pixels. The
// browser remains the image decoder. Budget full composited canvases per frame,
// not just small delta rectangles, to bound common animation/decompression bombs.
export function inspectGif(bytes: Uint8Array) {
  if (bytes.length < 14 || bytes.length > gifLimits.bytes) throw unavailable();
  const header = Buffer.from(bytes.subarray(0, 6)).toString("ascii");
  if (header !== "GIF87a" && header !== "GIF89a") throw unavailable();
  const word = (at: number) => bytes[at] | (bytes[at + 1] << 8);
  const width = word(6),
    height = word(8);
  const pixels = width * height;
  if (!width || !height || pixels > gifLimits.pixels) throw unavailable();
  let at = 13,
    frames = 0;
  function skip(length: number) {
    if (at + length > bytes.length) throw unavailable();
    at += length;
  }
  function blocks() {
    let total = 0;
    for (;;) {
      if (at >= bytes.length) throw unavailable();
      const length = bytes[at++];
      if (!length) return total;
      skip(length);
      total += length;
    }
  }
  if (bytes[10] & 0x80) skip(3 * 2 ** ((bytes[10] & 7) + 1));
  while (at < bytes.length) {
    const kind = bytes[at++];
    if (kind === 0x3b) {
      if (!frames || at !== bytes.length) throw unavailable();
      return { width, height, frames };
    }
    if (kind === 0x21) {
      if (at >= bytes.length) throw unavailable();
      const label = bytes[at++];
      if (![0xf9, 0xfe, 0xff, 0x01].includes(label)) throw unavailable();
      if (label === 0xf9) {
        if (bytes[at] !== 4 || at + 6 > bytes.length || bytes[at + 5] !== 0)
          throw unavailable();
        skip(6);
      } else blocks();
      continue;
    }
    if (kind !== 0x2c || at + 9 > bytes.length) throw unavailable();
    const left = word(at),
      top = word(at + 2),
      w = word(at + 4),
      h = word(at + 6);
    const flags = bytes[at + 8];
    if (
      !w ||
      !h ||
      left + w > width ||
      top + h > height ||
      ++frames > gifLimits.frames ||
      frames * pixels > gifLimits.decodedPixels
    )
      throw unavailable();
    skip(9);
    if (flags & 0x80) skip(3 * 2 ** ((flags & 7) + 1));
    if (at >= bytes.length || bytes[at] < 2 || bytes[at] > 8)
      throw unavailable();
    skip(1);
    if (!blocks()) throw unavailable();
  }
  throw unavailable();
}

/** Read-only, same-root media admission; not a workspace or source-index write. */
export function readProjectGif(root: string, input: unknown): ProjectGif {
  try {
    if (
      !input ||
      typeof input !== "object" ||
      Array.isArray(input) ||
      Object.keys(input).length !== 1 ||
      !("file" in input)
    )
      throw unavailable();
    const file = projectGifPath(input.file);
    root = fs.realpathSync(root);
    const before = admit(root, file);
    const result = boundedRead(
      before.absolute,
      gifLimits.bytes,
      before.identity
    );
    const info = inspectGif(result.bytes);
    if (admit(root, file).identity !== result.identity) throw unavailable();
    return { ...info, base64: result.bytes.toString("base64") };
  } catch {
    // Do not leak excluded/out-of-root filenames, existence or native FS errors.
    throw unavailable();
  }
}
