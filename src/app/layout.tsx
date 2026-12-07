import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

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
      <body
        className={`${plusJakarta.className} min-h-screen bg-[#141414] text-white antialiased selection:bg-[#22E55A]/25 selection:text-[#22E55A]`}
      >
        {children}
      </body>
    </html>
  );
}
