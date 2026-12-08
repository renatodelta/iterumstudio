import type { Metadata } from "next";
import { ProfessoresLanding } from "@/components/verticals/ProfessoresLanding";

export const metadata: Metadata = {
  title: "Sofia para Professores & Tutores | Iterum Studio",
  description:
    "Organize aulas particulares, pacotes e reposições no WhatsApp com bloqueio automático de remarcação por antecedência mínima.",
};

export default function ProfessoresPage() {
  return <ProfessoresLanding />;
}
