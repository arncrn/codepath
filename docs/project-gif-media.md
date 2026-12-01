# Local GIF demonstrations in Overviews

Use `![descriptive alt text](/media/movement.gif)` after extracting the source movement into the opened project. An initial slash refers to the project root, not the operating system root; other relative paths also start at the project root. Paths are not inferred from card source files or from an external Markdown copy. Percent-encoded spaces are supported; traversal, URL schemes, queries/fragments and hidden components are refused.

## Reader boundary

`MarkdownBody` remains a passive, transport-independent renderer. Only its Overview owner supplies the local-GIF presentation slot. Notes/Variables retain their alt-text-only image policy. HTML remains escaped/inert, and direct remote, data, file, command, SVG and unsupported image references never create image elements or resource requests.

`ProjectGif` invokes the named `readProjectGif` operation in `ui/api.ts`. Browser requests and the restricted native bridge both use the owning service's authenticated `/api/project-gif` endpoint. The UI constructs a fixed `data:image/gif;base64,` source from the admitted result; it never uses a Markdown-supplied URL as an image source. Native `connect-src 'none'`, `img-src data:` and workspace resource roots are unchanged. There is no unauthenticated static-media endpoint, filesystem URL permission, remote download or persisted asset upload.

The component retires older replies on unmount/reference changes. Hidden Overviews and closed editor previews do not mount image readers. Image display and preview do not save or re-review walkthroughs, Notes, source or Flow. File changes are picked up on a new display: switch to cards and back or reopen the reader, rather than restarting animations on every poll.

## File and decoder admission

`project-media.mts` admits exact-spelling regular files inside the canonical service root, honoring dependency/build exclusions and fresh `.codepaths-ignore` prefixes. File and directory symlinks, private paths and out-of-root references are refused. A descriptor-bound, bounded read checks identity before/after reading and re-admits the path/exclusions before returning bytes; a final-component symlink/FIFO cannot turn into an arbitrary or blocking read. Errors do not reveal excluded/out-of-root file existence or native filesystem details.

GIF87a/GIF89a structure is checked through its trailer, including palettes, extension/data block bounds and image rectangles. Limits apply per file:

- 8 MiB encoded bytes.
- 2,073,600 logical canvas pixels.
- 600 image frames.
- 67,108,864 canvas-pixels across those frames, counting composited canvases rather than only tiny delta rectangles.

The browser still decodes LZW pixels. Admission is not a complete independent decoder, proof against every browser resource issue, assessment of exercise technique, source-fidelity verification or clinical suitability decision. Authors must select faithful source clips, preserve intended speed and explain that animation loops are not prescribed repetitions.

## Verification

- `node --test tests/project-media.test.mjs`: path/encoding restrictions, every truncated prefix of the fixture, invalid formats/rectangles/trailing data, animation budgets, private/ignored/alias/symlink/nonregular reads, fresh exclusions, browser/native admission, authentication and unchanged workspace bytes.
- `node --test tests/note-entry-presentation.test.mjs`: passive Markdown can still be bundled/rendered without importing browser transport or requiring `window`.
- `npm run test:media`: real Codepath Chrome UI loads and animates GIFs (sampled rendered-image screenshots differ), leaves hostile sources inert without network requests, retains exact raw editing, avoids hidden readers and rejects a retired response across navigation.
- `npm run test:vscode`: the same GIF animation/security/raw-text checks through the actual native host bridge under the original CSP, alongside existing editing/navigation/history/Flow regressions. Its host handshake allows 30 extra seconds for the added feature journey; existing product timeouts/assertions are not weakened.
- Existing Markdown and Overview browser regressions remain applicable. Ownership formal checks cover only their established finite save/owner properties, not media decoding or learning quality.

The runtime uses no new dependency. The extension and UI bundles include their media helpers; no new VSIX sidecar allowlist or public MCP tool is required.
