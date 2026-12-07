import React from "react";

export interface HeadingAnchor {
  id: string;
  text: string;
  level: 2 | 3;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function stripInlineFormatting(text: string): string {
  return text.replace(/[`*_]/g, "");
}

/**
 * Renders inline markdown (`**bold**`, `*italic*`, `` `code` ``, `<br>`)
 * without summarizing or omitting any content.
 */
function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const parts = text.split(/(<br\s*\/?>|`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g);

  return parts.filter(Boolean).map((part, idx) => {
    const key = `${keyPrefix}-${idx}`;
    if (/^<br\s*\/?>$/i.test(part)) {
      return <br key={key} />;
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={key}
          className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.875em] text-orange-300"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={key} className="font-semibold text-white">
          {renderInline(part.slice(2, -2), `${key}-b`)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={key} className="italic text-slate-200">
          {renderInline(part.slice(1, -1), `${key}-i`)}
        </em>
      );
    }
    return <React.Fragment key={key}>{part}</React.Fragment>;
  });
}

function splitTableRow(row: string): string[] {
  const trimmed = row.trim().replace(/^\|/, "").replace(/\|$/, "");
  return trimmed.split("|").map((cell) => cell.trim());
}

function isTableSeparator(line: string): boolean {
  const trimmed = line.trim();
  return /^\|?(\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?$/.test(trimmed);
}

interface ListItem {
  indent: number;
  content: string;
  children: ListItem[];
}

function parseListBlock(
  lines: string[],
  startIndex: number
): { items: ListItem[]; nextIndex: number } {
  const rawItems: { indent: number; content: string }[] = [];
  let i = startIndex;

  while (i < lines.length) {
    const match = lines[i].match(/^(\s*)-\s+(.*)$/);
    if (!match) break;
    rawItems.push({ indent: match[1].length, content: match[2] });
    i++;
  }

  const rootItems: ListItem[] = [];
  const stack: ListItem[] = [];

  for (const raw of rawItems) {
    const node: ListItem = { indent: raw.indent, content: raw.content, children: [] };
    while (stack.length > 0 && stack[stack.length - 1].indent >= node.indent) {
      stack.pop();
    }
    if (stack.length === 0) {
      rootItems.push(node);
    } else {
      stack[stack.length - 1].children.push(node);
    }
    stack.push(node);
  }

  return { items: rootItems, nextIndex: i };
}

function renderListItems(items: ListItem[], keyPrefix: string): React.ReactNode {
  return (
    <ul className="my-3 space-y-2 pl-5 text-slate-300 marker:text-orange-400 list-disc">
      {items.map((item, idx) => (
        <li key={`${keyPrefix}-${idx}`} className="leading-relaxed">
          <span>{renderInline(item.content, `${keyPrefix}-${idx}-c`)}</span>
          {item.children.length > 0 &&
            renderListItems(item.children, `${keyPrefix}-${idx}-sub`)}
        </li>
      ))}
    </ul>
  );
}

export function extractHeadings(markdown: string): HeadingAnchor[] {
  const headings: HeadingAnchor[] = [];
  for (const line of markdown.split(/\r?\n/)) {
    const match = line.match(/^(#{2,3})\s+(.*)$/);
    if (match) {
      const level = match[1].length as 2 | 3;
      const text = stripInlineFormatting(match[2].trim());
      headings.push({ id: slugify(text), text, level });
    }
  }
  return headings;
}

export function renderFullMarkdown(markdown: string): React.ReactNode[] {
  const lines = markdown.split(/\r?\n/);
  const nodes: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Horizontal rule
    if (/^---+$/.test(trimmed)) {
      nodes.push(<hr key={`hr-${i}`} className="my-8 border-white/10" />);
      i++;
      continue;
    }

    // Headings (#, ##, ###)
    const headingMatch = trimmed.match(/^(#{1,3})\s+(.*)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const rawText = headingMatch[2].trim();
      const id = slugify(stripInlineFormatting(rawText));

      if (level === 1) {
        nodes.push(
          <h1
            key={`h1-${i}`}
            className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
          >
            {renderInline(rawText, `h1-${i}`)}
          </h1>
        );
      } else if (level === 2) {
        nodes.push(
          <h2
            key={`h2-${i}`}
            id={id}
            className="mt-2 scroll-mt-24 text-xl font-bold tracking-tight text-white sm:text-2xl"
          >
            {renderInline(rawText, `h2-${i}`)}
          </h2>
        );
      } else {
        nodes.push(
          <h3
            key={`h3-${i}`}
            id={id}
            className="mt-6 scroll-mt-24 text-lg font-semibold text-orange-300"
          >
            {renderInline(rawText, `h3-${i}`)}
          </h3>
        );
      }
      i++;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith(">")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      nodes.push(
        <blockquote
          key={`bq-${i}`}
          className="my-4 rounded-r-xl border-l-4 border-orange-500 bg-white/[0.04] px-4 py-3 text-slate-200 leading-relaxed"
        >
          {renderInline(quoteLines.join(" "), `bq-${i}`)}
        </blockquote>
      );
      continue;
    }

    // Markdown table
    if (
      trimmed.startsWith("|") &&
      i + 1 < lines.length &&
      isTableSeparator(lines[i + 1])
    ) {
      const headers = splitTableRow(lines[i]);
      i += 2; // skip header & separator
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(splitTableRow(lines[i]));
        i++;
      }

      nodes.push(
        <div
          key={`tbl-${i}`}
          className="my-5 overflow-x-auto rounded-xl border border-white/10 bg-white/[0.02]"
        >
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.05]">
                {headers.map((header, hIdx) => (
                  <th
                    key={`th-${i}-${hIdx}`}
                    className="px-4 py-3 font-semibold text-white whitespace-nowrap"
                  >
                    {renderInline(header, `th-${i}-${hIdx}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {rows.map((row, rIdx) => (
                <tr
                  key={`tr-${i}-${rIdx}`}
                  className="align-top transition-colors hover:bg-white/[0.03]"
                >
                  {row.map((cell, cIdx) => (
                    <td
                      key={`td-${i}-${rIdx}-${cIdx}`}
                      className="px-4 py-3 text-slate-300 leading-relaxed"
                    >
                      {renderInline(cell, `td-${i}-${rIdx}-${cIdx}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Unordered list
    if (/^\s*-\s+/.test(line)) {
      const { items, nextIndex } = parseListBlock(lines, i);
      nodes.push(
        <div key={`ul-${i}`}>{renderListItems(items, `ul-${i}`)}</div>
      );
      i = nextIndex;
      continue;
    }

    // Paragraph (collect consecutive non-special lines, honoring trailing two-space line breaks)
    const paraLines: string[] = [];
    while (i < lines.length) {
      const current = lines[i];
      const currentTrimmed = current.trim();
      if (
        !currentTrimmed ||
        /^---+$/.test(currentTrimmed) ||
        /^#{1,3}\s+/.test(currentTrimmed) ||
        currentTrimmed.startsWith(">") ||
        currentTrimmed.startsWith("|") ||
        /^\s*-\s+/.test(current)
      ) {
        break;
      }
      paraLines.push(current);
      i++;
    }

    const combined = paraLines
      .map((l) => (l.endsWith("  ") ? `${l.trimEnd()}<br>` : l.trim()))
      .join(" ");

    nodes.push(
      <p key={`p-${i}`} className="my-3 leading-relaxed text-slate-300">
        {renderInline(combined, `p-${i}`)}
      </p>
    );
  }

  return nodes;
}
