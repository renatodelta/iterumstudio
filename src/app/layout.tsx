import type { Metadata } from "next";
import { Libre_Franklin, Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

const libreFranklin = Libre_Franklin({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-franklin",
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
      className={`${roboto.variable} ${libreFranklin.variable}`}
    >
      <body
        className={`${roboto.className} min-h-screen bg-white text-[#4B535D] antialiased selection:bg-[#CAA05C]/25 selection:text-[#202A34]`}
      >
        {children}
      </body>
    </html>
  );
}
