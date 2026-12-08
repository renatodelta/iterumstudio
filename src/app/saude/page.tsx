import type { Metadata } from "next";
import { SaudeLanding } from "@/components/verticals/SaudeLanding";

export const metadata: Metadata = {
  title: "Sofia para Saúde & Consultórios | Iterum Studio",
  description:
    "Atendimento acolhedor e discreto no WhatsApp para psicólogos, fisioterapeutas e saúde autônoma, com horários recorrentes semanais e foco em LGPD.",
};

export default function SaudePage() {
  return <SaudeLanding />;
}
