import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { parseCSharp, maskCSharp } from "../dist/csharp-source.mjs";
import { openWorkspace } from "../dist/workspace.mjs";
import { startProjectService } from "../dist/service.mjs";
import { followReference } from "../dist/vscode/definition.mjs";

const source = `namespace Demo;
public class Checkout
{
    public Checkout() : base() { }
    public async Task<int> SubmitAsync(int count)
    {
        return await Store.SaveAsync(count);
    }
    public T Echo<T>(T value) where T : class => value;
    public int Count() => Calculate(2);
    public int Count(int count) { return Calculate(count); }
    private int Calculate(int count) { return count; }
}
`;
function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "cp-csharp-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.writeFileSync(path.join(root, "Checkout.cs"), source);
  fs.writeFileSync(
    path.join(root, "Store.cs"),
    "class Store { public static int SaveAsync(int count) => count; }\n"
  );
  fs.writeFileSync(
    path.join(root, "other.ts"),
    "export function SaveAsync() {}\n"
  );
  for (const dir of ["bin", "obj"]) {
    fs.mkdirSync(path.join(root, dir));
    fs.writeFileSync(
      path.join(root, dir, "Generated.cs"),
      "class Generated {}\n"
    );
  }
  return { root, workspace: openWorkspace(root) };
}
function collect(workspace, operation, input, field) {
  const results = [];
  let cursor;
  do {
    const page = workspace.invoke(operation, { ...input, cursor });
    results.push(...page[field]);
    cursor = page.nextCursor;
  } while (cursor);
  return results;
}

test("C# index discovers constructors, async/generic/expression-bodied methods and overloads", () => {
  const parsed = parseCSharp("Checkout.cs", source);
  assert.deepEqual(
    parsed.symbols.map((s) => [s.name, s.startLine, s.endLine]),
    [
      ["Checkout.Checkout", 4, 4],
      ["Checkout.SubmitAsync", 5, 8],
      ["Checkout.Echo", 9, 9],
      ["Checkout.Count", 10, 10],
      ["Checkout.Count", 11, 11],
      ["Checkout.Calculate", 12, 12],
    ]
  );
  assert.ok(parsed.symbols.every((s) => s.approximate));
  assert.deepEqual(parsed.symbols[1].calls, [
    { name: "Store.SaveAsync", line: 7 },
  ]);
  assert.ok(
    !parsed.calls.some((c) => c.name === "SubmitAsync" || c.name === "Echo")
  );
  assert.equal(parsed.functionScopes.reliable, false);
});

test("C# masking conserves UTF-16 offsets and hides comments and every string form", () => {
  const text = [
    "// Fake(); 😀",
    "/* void Fake() { } */",
    'var a = "Fake(\\"😀)";',
    'var b = @"Fake(""😀)\r\nFake()";',
    'var c = $"Fake({Call("nested")})";',
    'var d = $@"Fake({Call(@"nested")})";',
    'var e = @$"Fake({Call("nested")})";',
    'var f = """raw\nFake(😀)\n""";',
    'var g = $$"""raw {{Call("nested")}}""";',
    "var h = '\\''; Real();",
  ].join("\n");
  const clean = maskCSharp(text);
  assert.equal(clean.length, text.length);
  assert.deepEqual(
    [...clean.matchAll(/[\r\n]/g)].map((m) => m.index),
    [...text.matchAll(/[\r\n]/g)].map((m) => m.index)
  );
  assert.doesNotMatch(clean, /Fake|Call|nested|😀/);
  assert.match(clean, /Real\(\)/);
  assert.deepEqual(parseCSharp("Test.cs", text).calls, [
    { name: "Real", line: text.split("\n").length },
  ]);
});

test("C# lexical discovery handles nested types, escaped/Unicode names and local functions", () => {
  const parsed = parseCSharp(
    "Test.cs",
    `class Outer {
  class Inner {
    [Test] public int @event() {
      int Résumé(int n) => n;
      return Résumé(1);
    }
  }
}`
  );
  assert.deepEqual(
    parsed.symbols.map((s) => s.name),
    ["Inner.event", "Inner.Résumé"]
  );
  assert.ok(!parsed.symbols.some((s) => s.name.includes("Test")));
});

test("C# bodyless declarations and control syntax are not reported as invocations", () => {
  const parsed = parseCSharp(
    "Test.cs",
    `interface IStore { int Save(int count); }
abstract class Store { public abstract int Save(int count); }
class User { void Run() { if (true) { Save<int>(1); } } }
Save<int>(2);
`
  );
  assert.deepEqual(parsed.calls, [
    { name: "Save", line: 3 },
    { name: "Save", line: 4 },
  ]);
  assert.deepEqual(
    parsed.symbols.map((s) => s.name),
    ["User.Run"]
  );
});

test("C# discovery reads source on demand, skips .NET outputs, and preserves line-based cards", (t) => {
  const { workspace } = fixture(t);
  const info = workspace.invoke("inspect_source", { file: "Checkout.cs" });
  assert.equal(info.symbols.length, 6);
  const files = collect(workspace, "list_source_files", {}, "files").map(
    (f) => f.file
  );
  assert.deepEqual(files.sort(), ["Checkout.cs", "Store.cs", "other.ts"]);
  assert.throws(() =>
    workspace.invoke("read_source", { file: "obj/Generated.cs" })
  );
  const symbols = collect(
    workspace,
    "find_symbols",
    { query: "SubmitAsync" },
    "symbols"
  );
  assert.equal(symbols[0].name, "Checkout.SubmitAsync");
  const hits = collect(
    workspace,
    "search_source",
    { query: "Store.SaveAsync" },
    "hits"
  );
  assert.equal(hits[0].line, 7);
  const walk = workspace.invoke("save_walkthrough", {
    title: "C# checkout",
    steps: [
      {
        id: "submit",
        title: "Submit",
        source: { file: "Checkout.cs", symbol: "Checkout.SubmitAsync" },
      },
    ],
  });
  assert.match(walk.steps[0].code.excerpt, /return await Store.SaveAsync/);
  assert.equal(walk.steps[0].code.functionContext.status, "unknown");
  assert.throws(
    () =>
      workspace.invoke("save_walkthrough", {
        title: "Ambiguous overload",
        steps: [
          {
            id: "count",
            title: "Count",
            source: { file: "Checkout.cs", symbol: "Checkout.Count" },
          },
        ],
      }),
    /ambiguous/
  );
  const calls = collect(
    workspace,
    "follow_calls",
    { source: { file: "Checkout.cs", startLine: 7, endLine: 7 } },
    "candidates"
  );
  assert.ok(
    calls.some((s) => s.file === "Store.cs" && s.name === "Store.SaveAsync")
  );
});

test("C# fallback identifies one token, excludes literals, and never returns JS/TS definitions", (t) => {
  const { root, workspace } = fixture(t);
  const input = {
    file: "Checkout.cs",
    line: 7,
    column: source.split("\n")[6].indexOf("SaveAsync"),
  };
  const candidates = collect(
    workspace,
    "resolve_reference",
    input,
    "candidates"
  );
  assert.deepEqual(
    candidates.map((s) => s.file),
    ["Store.cs"]
  );
  assert.equal(candidates[0].evidence, "inferred");
  fs.writeFileSync(
    path.join(root, "Strings.cs"),
    'class Strings { string x = @"SaveAsync"; /* SaveAsync */ }'
  );
  const text = fs.readFileSync(path.join(root, "Strings.cs"), "utf8");
  for (const column of [
    text.indexOf("SaveAsync"),
    text.lastIndexOf("SaveAsync"),
  ])
    assert.throws(
      () =>
        workspace.invoke("resolve_reference", {
          file: "Strings.cs",
          line: 1,
          column,
        }),
      /identifier/
    );
});

test("C# provider definitions select exact overloads; fallback asks instead of guessing", async (t) => {
  const { root } = fixture(t);
  fs.writeFileSync(
    path.join(root, "Store.cs"),
    "class Store {\n  public static int SaveAsync(int count) => count;\n  public static int SaveAsync(string count) => 0;\n}\n"
  );
  const service = await startProjectService(root, {
    assetsRoot: process.cwd(),
  });
  t.after(() => service.close());
  const walk = await service.call("save_walkthrough", {
    title: "C# definitions",
    steps: [
      {
        id: "submit",
        title: "Submit",
        source: { file: "Checkout.cs", startLine: 7, endLine: 7 },
      },
    ],
  });
  const context = {
    walkthroughId: walk.id,
    stepId: "submit",
    fileHash: walk.steps[0].code.fileHash,
    line: 7,
    column: source.split("\n")[6].indexOf("SaveAsync"),
  };
  let offered;
  const fallback = await followReference(service, context, {
    choose: async (candidates) => {
      offered = candidates;
      return null;
    },
  });
  assert.equal(fallback.cancelled, true);
  assert.equal(offered.length, 2);
  assert.ok(offered.every((c) => c.evidence === "inferred"));
  const result = await followReference(service, context, {
    findDefinitions: async (position) => {
      assert.equal(position.file, "Checkout.cs");
      return {
        locations: [{ file: "Store.cs", startLine: 3, endLine: 3 }],
        external: false,
      };
    },
  });
  assert.ok(result.stepId);
  const updated = await service.call("get_walkthrough", { id: walk.id });
  assert.equal(updated.steps.length, 2);
  assert.deepEqual(updated.steps[1].source, {
    file: "Store.cs",
    startLine: 3,
    endLine: 3,
    excerpt: "  public static int SaveAsync(string count) => 0;",
  });
  assert.equal(updated.steps[1].evidence, "source");
});

test("Malformed C# remains readable without guessed precise scopes", () => {
  for (const text of [
    "class C { void Run(",
    'class C { string s = @"unterminated',
    "/* unterminated",
    "class C { void Run() => Call(",
  ]) {
    const parsed = parseCSharp("Broken.cs", text);
    assert.equal(parsed.functionScopes.reliable, false);
    assert.equal(maskCSharp(text).length, text.length);
  }
});
