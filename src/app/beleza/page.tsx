import type { Metadata } from "next";
import { BelezaLanding } from "@/components/verticals/BelezaLanding";

export const metadata: Metadata = {
  title: "Sofia para Beleza & Estética | Iterum Studio",
  description:
    "Atendente virtual Sofia no WhatsApp para cílios, sobrancelhas e estética: soma automática de combos, horários 24h e menos faltas.",
};

export default function BelezaPage() {
  return <BelezaLanding />;
}
