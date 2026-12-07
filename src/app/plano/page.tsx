import fs from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { extractHeadings, renderFullMarkdown } from "@/lib/markdown";

export const metadata: Metadata = {
  title: "Plano de Negócio na Íntegra — Iterum Studio",
  description:
    "Documento completo de estratégia, arquitetura, monetização e execução Lean do Iterum Studio.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function PlanoDeNegocioPage() {
  const filePath = path.join(process.cwd(), "docs", "PLANO_DE_NEGOCIO.md");
  const markdown = await fs.readFile(filePath, "utf-8");
  const headings = extractHeadings(markdown);
  const content = renderFullMarkdown(markdown);

  return (
    <div className="min-h-screen bg-[#080B18] text-white tech-grid">
      {/* Top bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#080B18]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-white/20 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Voltar ao site
            </Link>
            <div className="hidden items-center gap-2 text-sm font-medium text-slate-300 sm:flex">
              <FileText className="h-4 w-4 text-orange-400" />
              <span>docs/PLANO_DE_NEGOCIO.md (na íntegra)</span>
            </div>
          </div>

          <span className="rounded-full border border-orange-500/30 bg-orange-500/10 px-2.5 py-1 text-xs font-medium text-orange-300">
            Documento Completo
          </span>
        </div>
      </header>

      {/* Main layout */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:py-12">
        {/* Table of contents (navigation only, no summaries) */}
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <nav
            aria-label="Índice do documento"
            className="rounded-2xl border border-white/10 bg-[#0D1224]/90 p-4"
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Seções do Plano
            </p>
            <ul className="space-y-1.5 text-sm">
              {headings.map((h) => (
                <li key={h.id}>
                  <a
                    href={`#${h.id}`}
                    className={`block rounded-md px-2 py-1 transition hover:bg-white/5 hover:text-white ${
                      h.level === 3
                        ? "pl-5 text-xs text-slate-400"
                        : "font-medium text-slate-200"
                    }`}
                  >
                    {h.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Full verbatim document */}
        <main className="rounded-2xl border border-white/10 bg-[#0D1224]/90 p-6 shadow-2xl sm:p-10">
          <article className="max-w-none">{content}</article>
        </main>
      </div>
    </div>
  );
}
