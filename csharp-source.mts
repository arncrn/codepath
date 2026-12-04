import type { CallSite, SourceSymbol } from "./types.mjs";

// C# discovery is deliberately lexical, not Roslyn/type/overload resolution.
// Mask whole interpolated strings too: interpolation expressions are not indexed.
// Preserve UTF-16 offsets (including surrogate pairs), CRLF and every newline.
export function maskCSharp(text: string): string {
  const output = text.split("");
  function erase(start: number, end: number) {
    for (let i = start; i < end; i++)
      if (text[i] !== "\n" && text[i] !== "\r") output[i] = " ";
  }
  function literal(start: number, nesting = 0): number | undefined {
    // Malformed/adversarial interpolation must not overflow the host stack.
    if (nesting > 64) return text.length;
    if (
      (text[start] === "$" || text[start] === "@") &&
      (text[start - 1] === "$" || text[start - 1] === "@")
    )
      return undefined;
    let quote = start;
    while (text[quote] === "$" || text[quote] === "@") quote++;
    const character = text[quote];
    if (character !== '"' && !(quote === start && character === "'"))
      return undefined;
    const prefix = text.slice(start, quote);
    const verbatim = prefix.includes("@");
    const interpolated = prefix.includes("$");
    const quotes = text.slice(quote).match(/^"{3,}/)?.[0].length;
    if (quotes) {
      const close = text.indexOf('"'.repeat(quotes), quote + quotes);
      return close < 0 ? text.length : close + quotes;
    }
    let i = quote + 1;
    while (i < text.length) {
      if (text[i] === character) {
        if (verbatim && text[i + 1] === '"') i += 2;
        else return i + 1;
      } else if (!verbatim && text[i] === "\\") i += 2;
      else if (interpolated && text[i] === "{" && text[i + 1] === "{") i += 2;
      else if (interpolated && text[i] === "{") {
        // Nested strings/comments in an interpolation cannot terminate its owner.
        let depth = 1;
        i++;
        while (i < text.length && depth) {
          const end = comment(i) ?? literal(i, nesting + 1);
          if (end !== undefined) i = end;
          else {
            if (text[i] === "{") depth++;
            if (text[i] === "}") depth--;
            i++;
          }
        }
      } else i++;
    }
    return text.length;
  }
  function comment(start: number): number | undefined {
    if (text.startsWith("//", start)) {
      const end = text.indexOf("\n", start + 2);
      return end < 0 ? text.length : end;
    }
    if (text.startsWith("/*", start)) {
      const end = text.indexOf("*/", start + 2);
      return end < 0 ? text.length : end + 2;
    }
    return undefined;
  }
  for (let i = 0; i < text.length;) {
    const end = comment(i) ?? literal(i);
    if (end !== undefined) {
      erase(i, end);
      i = end;
    } else i++;
  }
  return output.join("");
}

export function parseCSharp(file: string, text: string) {
  const clean = maskCSharp(text);
  const tokens = [...clean.matchAll(/@?[\p{L}_][\p{L}\p{N}_]*|=>|[^\s]/gu)].map(
    (match) => ({
      value: match[0],
      start: match.index,
      end: match.index + match[0].length,
    })
  );
  const value = (i: number) => tokens[i]?.value;
  const identifier = (i: number) =>
    /^@?[\p{L}_][\p{L}\p{N}_]*$/u.test(value(i) ?? "");
  const pairs = new Map<number, number>();
  const stack: number[] = [];
  const closing: Record<string, string> = { ")": "(", "]": "[", "}": "{" };
  for (let i = 0; i < tokens.length; i++) {
    const token = value(i)!;
    if (["(", "[", "{"].includes(token)) stack.push(i);
    else if (Object.hasOwn(closing, token)) {
      const open = stack.pop();
      if (open !== undefined && value(open) === closing[token]) {
        pairs.set(open, i);
        pairs.set(i, open);
      }
    }
  }
  const lineStarts = [0];
  for (let i = 0; i < text.length; i++)
    if (text[i] === "\n") lineStarts.push(i + 1);
  function line(offset: number) {
    let low = 0,
      high = lineStarts.length;
    while (low + 1 < high) {
      const mid = (low + high) >>> 1;
      if (lineStarts[mid] <= offset) low = mid;
      else high = mid;
    }
    return low + 1;
  }
  const excluded = new Set(
    "if for foreach while switch catch using lock fixed checked unchecked typeof sizeof nameof default new return throw await base this when delegate".split(
      " "
    )
  );
  // Resolve the name before a parameter list, allowing generic methods/calls.
  function nameBefore(open: number) {
    let i = open - 1;
    if (value(i) === ">") {
      let depth = 1;
      for (i--; i >= 0 && depth; i--) {
        if (value(i) === ">") depth++;
        if (value(i) === "<") depth--;
      }
    }
    return identifier(i) && !excluded.has(value(i)!) ? i : undefined;
  }
  const classes: { name: string; open: number; end: number }[] = [];
  for (let i = 0; i < tokens.length; i++) {
    if (!["class", "struct", "record", "interface"].includes(value(i)!))
      continue;
    let name = i + 1;
    if (["class", "struct"].includes(value(name)!)) name++;
    if (!identifier(name)) continue;
    let body = name + 1;
    while (body < tokens.length && !["{", ";"].includes(value(body)!)) body++;
    if (value(body) === "{" && pairs.has(body))
      classes.push({
        name: value(name)!.replace(/^@/, ""),
        open: body,
        end: pairs.get(body)!,
      });
  }
  const declarations = new Set<number>();
  const symbols: SourceSymbol[] = [];
  for (let open = 0; open < tokens.length; open++) {
    if (value(open) !== "(" || !pairs.has(open)) continue;
    const name = nameBefore(open);
    if (name === undefined) continue;
    const owner = classes.filter((c) => c.open < name && c.end > name).at(-1);
    let start = name;
    while (start > 0 && !["{", "}", ";"].includes(value(start - 1)!)) start--;
    // Exclude member calls, assignments and expression statements. A method
    // requires a return type, or a constructor matching its containing type.
    const prefix = tokens.slice(start, name).map((t) => t.value);
    const constructor = owner?.name === value(name)?.replace(/^@/, "");
    if (
      (!prefix.length && !constructor) ||
      prefix.some((v) =>
        [
          "=",
          "=>",
          "return",
          "throw",
          "new",
          "await",
          "class",
          "struct",
          "record",
          "interface",
          "delegate",
        ].includes(v)
      ) ||
      value(name - 1) === "." ||
      value(name - 1) === "~"
    )
      continue;
    let body = pairs.get(open)! + 1;
    if (constructor && value(body) === ":") {
      body++;
      if (!["base", "this"].includes(value(body)!)) continue;
      body++;
      if (value(body) !== "(" || !pairs.has(body)) continue;
      body = pairs.get(body)! + 1;
    }
    if (value(body) === "where") {
      while (body < tokens.length && !["{", "=>", ";"].includes(value(body)!))
        body++;
    }
    if (value(body) === ";") {
      declarations.add(open); // Abstract/interface signatures are not calls.
      continue;
    }
    let end: number | undefined;
    if (value(body) === "{") end = pairs.get(body);
    else if (value(body) === "=>") {
      for (let i = body + 1; i < tokens.length; i++) {
        if (value(i) === ";") {
          end = i;
          break;
        }
        if (["(", "[", "{"].includes(value(i)!) && pairs.has(i))
          i = pairs.get(i)!;
        else if (value(i) === "}") break;
      }
    }
    if (end === undefined) continue; // bodyless/unsupported declarations
    declarations.add(open);
    // Attributes belong to the declaration, not to its call list.
    while (value(start) === "[" && pairs.has(start))
      start = pairs.get(start)! + 1;
    symbols.push({
      file,
      name: (owner ? owner.name + "." : "") + value(name)!.replace(/^@/, ""),
      startLine: line(tokens[start].start),
      endLine: line(tokens[end].end),
      calls: [],
      approximate: true,
    });
  }
  const calls: CallSite[] = [];
  for (let open = 0; open < tokens.length; open++) {
    if (value(open) !== "(" || declarations.has(open)) continue;
    const name = nameBefore(open);
    if (name === undefined) continue;
    let start = name;
    while (value(start - 1) === "." && identifier(start - 2)) start -= 2;
    calls.push({
      name: tokens
        .slice(start, name + 1)
        .map((t) => t.value.replace(/^@/, ""))
        .join(""),
      line: line(tokens[start].start),
    });
  }
  for (const symbol of symbols)
    symbol.calls = calls.filter(
      (call) => call.line >= symbol.startLine && call.line <= symbol.endLine
    );
  return {
    symbols,
    calls,
    // Do not present approximate declarations as precise enclosing scopes.
    functionScopes: { functions: [], reliable: false },
  };
}
