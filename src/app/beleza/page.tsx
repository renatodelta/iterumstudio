import type { Metadata } from "next";
import { VerticalLandingTemplate } from "@/components/verticals/VerticalLandingTemplate";
import { VERTICAL_THEMES } from "@/lib/presets/niche-themes";

export const metadata: Metadata = {
  title: "Iterum Studio para Beleza & Estética | Sofia no WhatsApp",
  description:
    "Atendente virtual Sofia no WhatsApp para cílios, sobrancelhas e estética: soma automática de combos, horários 24h e menos faltas.",
};

export default function BelezaPage() {
  return <VerticalLandingTemplate theme={VERTICAL_THEMES.beleza} />;
}
