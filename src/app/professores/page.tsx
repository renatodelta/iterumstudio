import type { Metadata } from "next";
import { VerticalLandingTemplate } from "@/components/verticals/VerticalLandingTemplate";
import { VERTICAL_THEMES } from "@/lib/presets/niche-themes";

export const metadata: Metadata = {
  title: "Iterum Studio para Professores | Sofia no WhatsApp",
  description:
    "Organize aulas particulares, pacotes e reposições no WhatsApp com bloqueio automático de remarcação por antecedência mínima.",
};

export default function ProfessoresPage() {
  return <VerticalLandingTemplate theme={VERTICAL_THEMES.professores} />;
}
