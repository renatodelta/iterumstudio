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
        className={`${plusJakarta.className} min-h-screen bg-white text-[#11181C] antialiased selection:bg-[#009975]/20 selection:text-[#007D5F]`}
      >
        {children}
      </body>
    </html>
  );
}
