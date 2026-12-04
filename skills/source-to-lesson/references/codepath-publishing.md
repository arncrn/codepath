# Codepath delivery adapter

The lesson, tests and teaching Flow are the educational content. Codepath is a source-linked delivery target, not the definition of the method or a learner scheduler. No extension modifications are required just to author these materials. Guided-study uses this adapter for authorized publication of its [linked teaching bundle](../../guided-study/references/grounding.md); otherwise its private artifacts remain explicitly unpublished drafts, not a simulated successful delivery.

For ordinary software walkthroughs/PR reviews, use the separate `codepath` skill. For this teaching task, retain its connection, source-binding and preservation mechanics **without substituting a supporting program's call graph for the learner's procedure**.

## Connect without guessing or leaking credentials

Prefer connected MCP tools. Otherwise use the actual installed extension's bundled `dist/agent.mjs` and the target project path from **Codepath → Connect your agent**. `code --locate-extension codepath-local.codepath-prototype` can locate the extension; do not assume a version or install/build another checkout to avoid the active one.

Set `CODEPATH_AGENT` to that agent filename and `PROJECT_ROOT` to the intended opened project, then confirm the canonical root:

```bash
node "$CODEPATH_AGENT" --root "$PROJECT_ROOT" --call project_overview
```

Read current initialization instructions and tool schemas through MCP or the bundled stdio adapter:

```bash
printf '%s\n' \
  '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18"}}' \
  '{"jsonrpc":"2.0","id":2,"method":"tools/list"}' \
  | node "$CODEPATH_AGENT" --root "$PROJECT_ROOT"
```

Use the current schemas, not invented payload fields. If the service/connection is unavailable or lacks required capabilities, ask the user to open/reload Codepath and reconnect. Do not silently start a replacement service, rewrite connection files, hand-edit saved `.codepaths` data or expose connection tokens. A local draft is not a published guide.

## Link teaching content rather than implementation machinery

Use eligible source files and precise line ranges for subject examples. When the reader-facing script is plain English and the source loader requires a programming file, a minimal text literal can hold the script:

```js
// Source-linked teaching text, not an executable learner simulator.
export const lesson = `
Put the source away.
Explain the idea from memory.
`;
```

Select **only the English lines** as the card excerpt, excluding the comment/declaration/delimiters. Do not invent functions, program Variables, a fake grading engine or calls between text blocks. The authored Flow represents the human procedure written in those lines, **not JavaScript execution**. Inspect/read the actual file through Codepath before saving cards, and verify the excerpts on readback. Properly escape text-literal delimiters/interpolation if needed; no learner should have to understand the storage format.

The bundled `.txt` example is a portable reference, not an assertion that every Codepath source loader admits `.txt` files. Do not relabel invalid prose as executable code to get past source checks.

For every applicable card, provide a concise purpose, current source-attached block Notes explaining what/why, and separate named Variables **only where real relevant programming identifiers exist**. Use `add_reviewed_note`/`review_note`, not unanchored `add_note`, for generated highlights. Obtain current card/file hashes and full-file lines through `get_walkthrough`; attachments must match the current text exactly, with one-based lines and zero-based UTF-16 columns, exclusive end.

For prose-only excerpts with no programming bindings, use explicit source-bound Variables `notApplicable` reasons in validation and disclose the exception. Do not explain ordinary English words or body parts as program Variables, and do not use exceptions to hide stale/unbound existing entries.

## Preserve, publish, read back

1. For an existing guide, `get_walkthrough` first. Agree whether to update in place or create a clearly named comparison; never create confusing duplicates silently. Preserve stable card/note IDs, complete Notes/history, user contributions and unrelated content; get explicit confirmation before deletion.
2. Save cards and their purposes with `save_walkthrough`, supplying the latest `expectedRevision` on updates. Include the authored Overview when creating a generated guide. For Overview-only changes, use `save_walkthrough_overview` instead of resending cards.
3. Re-read after every mutation. On a revision conflict, reconcile from fresh state rather than overwriting.
4. Author source-bound Flow through `save_walkthrough_flow`: linear learner steps, real conditional alternatives and meaningful repetitions. Labels and outgoing arrows must agree with the actual question/condition. Do not infer calls from neighboring cards, and do not fabricate a runtime trace.
5. Keep full resource titles and specific step titles so the reader can distinguish the new teaching version from any older technical model.
6. Use project-root-relative image paths for supported local GIFs, for example `![Slow movement](/media/slow-movement.gif)`. Check the active viewer's capabilities and current media limits; don't enable arbitrary remote/file/data URLs, SVGs or loosen its security policy. Check actual inline rendering before claiming delivery; an unrelated Markdown preview is not Codepath.
7. Read the saved Overview and every card/Note/Flow. Compare them with the intended material and preserve a before/after readback when updating existing work. Check `flowState.status` is `current`.
8. Run `validate_walkthrough` against the latest revision, with genuinely applicable source-bound exceptions, and resolve issues until ready with zero issues. Readiness covers bindings, not teaching quality, source completeness, actual student actions or scientific truth.
9. For a guided-study bundle, return the actual canonical project root, guide ID/title and revision plus local teaching-card/Flow node to published-ID mappings to the private progress registry. Preserve original-resource identity/version and page/section/timestamp provenance in the teaching content as well as the registry: binding to English carrier text does not verify the original resource. On continuation, retrieve the saved Overview, relevant cards/Notes and Flow with `get_walkthrough`; reconcile changes with the local bundle instead of relying on an old draft or title alone.

In **Study** mode, do not automatically focus/open the lesson Overview, worked example, solutions or instructional GIFs before the learner's diagnostic. Preparing a guide does not mean it should be shown before testing prior knowledge. Keep learner responses private and separate from shared authoring Notes unless explicitly requested.

Report the full saved title/ID, a concrete card/file/line the user can open, the binding-check result and any remaining coverage/rendering/scheduling uncertainty. Do not declare an incomplete publishing request finished.
