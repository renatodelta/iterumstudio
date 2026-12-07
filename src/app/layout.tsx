import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Iterum Studio — Atendente Virtual e Agenda Inteligente sob medida",
  description:
    "Teste ao vivo uma atendente virtual integrada à agenda para o seu nicho. Implantação personalizada para profissionais e negócios locais.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen antialiased selection:bg-emerald-500/30 selection:text-emerald-200">
        {children}
      </body>
    </html>
  );
}
