import { Fragment } from "react";
import type { ReactNode } from "react";
import { Lexer } from "marked";
import type { MarkedToken, Token } from "marked";
import { projectGifPath } from "../media-path.mjs";

type GifRenderer = (href: string, alt: string) => ReactNode;

// Passive rendering remains independent of browser/host transport. Only the
// Overview owner supplies the local-GIF presentation slot; Notes do not.
function renderTokens(tokens: Token[], image?: GifRenderer) {
  return tokens.map((token, index) => (
    <Fragment key={index}>{renderToken(token, image)}</Fragment>
  ));
}

function safeLink(href: string): string | undefined {
  try {
    if (!/^https?:\/\//i.test(href)) return;
    const url = new URL(href);
    if (
      (url.protocol === "https:" || url.protocol === "http:") &&
      !url.username &&
      !url.password
    )
      return url.href;
  } catch {
    // Invalid URLs remain labels, never host messages or executable URLs.
  }
}

function renderToken(input: Token, image?: GifRenderer) {
  const token = input as MarkedToken;
  switch (token.type) {
    case "space":
    case "def":
      return null;
    case "paragraph":
      return <p>{renderTokens(token.tokens, image)}</p>;
    case "heading": {
      const content = renderTokens(token.tokens, image);
      switch (token.depth) {
        case 1:
          return <h1>{content}</h1>;
        case 2:
          return <h2>{content}</h2>;
        case 3:
          return <h3>{content}</h3>;
        case 4:
          return <h4>{content}</h4>;
        case 5:
          return <h5>{content}</h5>;
        case 6:
          return <h6>{content}</h6>;
        default:
          return token.raw;
      }
    }
    case "del":
      return <del>{renderTokens(token.tokens, image)}</del>;
    case "text":
      return token.tokens ? renderTokens(token.tokens, image) : token.text;
    case "strong":
      return <strong>{renderTokens(token.tokens, image)}</strong>;
    case "em":
      return <em>{renderTokens(token.tokens, image)}</em>;
    case "codespan":
      return <code>{token.text}</code>;
    case "code":
      return (
        <pre>
          <code>{token.text}</code>
        </pre>
      );
    case "list": {
      const items = token.items.map((item, index) => (
        <li key={index}>{renderTokens(item.tokens, image)}</li>
      ));
      return token.ordered ? (
        <ol start={token.start || 1}>{items}</ol>
      ) : (
        <ul>{items}</ul>
      );
    }
    case "link": {
      const href = safeLink(token.href);
      const label = renderTokens(token.tokens, image);
      return href ? (
        <a href={href} target="_blank" rel="noopener noreferrer">
          {label}
        </a>
      ) : (
        label
      );
    }
    case "image":
      if (!image) return token.text;
      try {
        projectGifPath(token.href);
      } catch {
        return token.text;
      }
      return image(token.href, token.text);
    case "br":
      return <br />;
    case "escape":
      return token.text;
    default:
      // No HTML renderer, plugins, dynamic tags/attributes or HTML insertion.
      // React escapes source strings; unsupported syntax stays inert text.
      return token.raw;
  }
}

/** Reading only: never normalizes stored text or supplies textarea contents. */
export function MarkdownBody({
  body,
  renderProjectGif,
}: {
  body: string;
  renderProjectGif?: GifRenderer;
}) {
  let content;
  try {
    content = renderTokens(
      new Lexer({ gfm: true }).lex(body),
      renderProjectGif
    );
  } catch {
    content = <p>{body}</p>;
  }
  return <div className="markdown-body">{content}</div>;
}
