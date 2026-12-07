import type { Metadata } from "next";
import { VerticalLandingTemplate } from "@/components/verticals/VerticalLandingTemplate";
import { VERTICAL_THEMES } from "@/lib/presets/niche-themes";

export const metadata: Metadata = {
  title: "Iterum Studio para Saúde | Sofia no WhatsApp",
  description:
    "Atendimento acolhedor e discreto no WhatsApp para psicólogos, fisioterapeutas e saúde autônoma, com horários recorrentes semanais e foco em LGPD.",
};

export default function SaudePage() {
  return <VerticalLandingTemplate theme={VERTICAL_THEMES.saude} />;
}
