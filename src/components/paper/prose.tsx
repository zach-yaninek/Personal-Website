import { Fragment } from "react";
import Link from "next/link";

/**
 * Renders paragraph strings from `content.ts`, resolving the three markers the
 * copy uses: `[[n]]` for a numbered citation, `_text_` for italics, and
 * `[label](href)` for a link — which a cross-reference like "see Chapter 2"
 * needs, since on a site the chapters are other pages.
 *
 * Keeping the copy as plain strings rather than JSX means the whole paper
 * stays legible in one file, which is the point of `content.ts`.
 *
 * The citation branch is listed first in the alternation so `[[1]]` is never
 * mistaken for a link; a link additionally requires the `](` sequence.
 */
const TOKEN = /(\[\[\d+\]\]|\[[^\]]+\]\([^)]+\)|_[^_]+_)/g;

export function Prose({ text }: { text: string }) {
  const parts = text.split(TOKEN).filter(Boolean);

  return (
    <>
      {parts.map((part, i) => {
        const cite = /^\[\[(\d+)\]\]$/.exec(part);
        if (cite) return <Cite key={i} n={Number(cite[1])} />;

        const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (link) {
          const [, label, href] = link;
          return href.startsWith("/") ? (
            <Link key={i} href={href}>
              {label}
            </Link>
          ) : (
            <a key={i} href={href} target="_blank" rel="noreferrer">
              {label}
            </a>
          );
        }

        if (part.length > 2 && part.startsWith("_") && part.endsWith("_")) {
          return <em key={i}>{part.slice(1, -1)}</em>;
        }

        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

/** A numbered citation marker, set green the way hyperref sets citecolor. */
export function Cite({ n }: { n: number }) {
  return (
    <sup className="whitespace-nowrap">
      <a
        href={`#ref-${n}`}
        className="cite-link"
        aria-label={`Reference ${n}`}
      >
        [{n}]
      </a>
    </sup>
  );
}

/** The tombstone is a filled box, not a glyph; CMU carries no U+220E. */
export function Qed() {
  return <span className="qed-square" aria-label="end of proof" role="img" />;
}
