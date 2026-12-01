// Two real LZW-coded 1x1 frames alternate black/red. Larger logical canvases
// exercise admission budgets without allocating large fixture files.
export function animatedGif({ width = 1, height = 1, frames = 2 } = {}) {
  const header = Buffer.from("47494638396101000100800000000000ff0000", "hex");
  header.writeUInt16LE(width, 6);
  header.writeUInt16LE(height, 8);
  const loop = Buffer.from("21ff0b4e45545343415045322e300301000000", "hex");
  const parts = [header, loop];
  for (let i = 0; i < frames; i++) {
    parts.push(Buffer.from("21f904040a0000002c0000000001000100000202", "hex"));
    parts.push(Buffer.from([i % 2 ? 0x4c : 0x44, 1, 0]));
  }
  return Buffer.concat([...parts, Buffer.from([0x3b])]);
}
