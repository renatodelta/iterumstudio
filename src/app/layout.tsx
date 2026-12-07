import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["italic", "normal"],
  variable: "--font-script",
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
    <html
      lang="pt-BR"
      className={`${plusJakarta.variable} ${playfair.variable} ${cormorant.variable}`}
    >
      <body
        className={`${plusJakarta.className} min-h-screen bg-[#090807] text-[#F7F3EC] antialiased selection:bg-[#D4A85C]/30 selection:text-[#E5C17B]`}
      >
        {children}
      </body>
    </html>
  );
}
