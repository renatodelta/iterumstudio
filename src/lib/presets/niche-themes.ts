import { getNichePreset, type NichePreset } from "@/lib/presets/niches";

export interface VerticalTheme {
  id: "beleza" | "professores" | "saude";
  preset: NichePreset;
  /** Tom visual distinto por vertical mantendo a mesma estrutura de página */
  radialGlowClass: string;
  badgeClass: string;
  accentTextClass: string;
  primaryButtonClass: string;
  cardBorderHoverClass: string;
  iconBgClass: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  ctaLabel: string;
  highlights: Array<{
    title: string;
    description: string;
  }>;
  proofQuote: {
    text: string;
    author: string;
  };
}

export const VERTICAL_THEMES: Record<VerticalTheme["id"], VerticalTheme> = {
  beleza: {
    id: "beleza",
    preset: getNichePreset("beleza"),
    radialGlowClass:
      "bg-[radial-gradient(circle_at_15%_12%,rgba(244,63,94,0.34),rgba(192,38,211,0.18)_40%,transparent_72%)]",
    badgeClass: "border-rose-400/35 bg-rose-500/10 text-rose-200",
    accentTextClass: "text-rose-300",
    primaryButtonClass:
      "bg-gradient-to-r from-rose-500 to-fuchsia-600 text-white shadow-lg shadow-rose-950/50 hover:brightness-110",
    cardBorderHoverClass: "hover:border-rose-400/40",
    iconBgClass: "bg-rose-500/15 text-rose-300 border-rose-400/25",
    eyebrow: "Beleza, Cílios & Estética",
    headline: "Sua agenda cheia no WhatsApp — até quando você está atendendo.",
    subheadline:
      "A Sofia responde em segundos, soma automaticamente a duração de serviços combinados e reduz faltas com lembretes automáticos.",
    ctaLabel: "Testar Sofia para Beleza (7 dias grátis)",
    highlights: [
      {
        title: "Soma automática de combos",
        description:
          "Cílios (90 min) + Sobrancelha (30 min)? A Sofia calcula 120 min livres e evita encaixes impossíveis.",
      },
      {
        title: "Fim do vácuo no direct e WhatsApp",
        description:
          "Responde preços, horários e confirmações 24h enquanto você mantém as mãos no procedimento.",
      },
      {
        title: "Menos no-show na cadeira",
        description:
          "Lembretes automáticos antes do horário para diminuir faltas e buracos na agenda.",
      },
    ],
    proofQuote: {
      text: "Antes eu perdia cliente porque demorava 3 horas para responder entre um atendimento e outro. Agora a Sofia já fecha o horário na hora.",
      author: "Estúdio parceiro • Beleza & Estética",
    },
  },
  professores: {
    id: "professores",
    preset: getNichePreset("professores"),
    radialGlowClass:
      "bg-[radial-gradient(circle_at_15%_12%,rgba(79,70,229,0.38),rgba(14,165,233,0.20)_40%,transparent_72%)]",
    badgeClass: "border-indigo-400/35 bg-indigo-500/10 text-indigo-200",
    accentTextClass: "text-sky-300",
    primaryButtonClass:
      "bg-gradient-to-r from-indigo-500 to-sky-500 text-white shadow-lg shadow-indigo-950/50 hover:brightness-110",
    cardBorderHoverClass: "hover:border-sky-400/40",
    iconBgClass: "bg-indigo-500/15 text-sky-300 border-indigo-400/25",
    eyebrow: "Professores Particulares & Tutoria",
    headline: "Chega de aluno desmarcando em cima da hora sem regra clara.",
    subheadline:
      "A Sofia organiza aulas avulsas, pacotes e reposições no WhatsApp — aplicando sua antecedência mínima de cancelamento sem desgaste.",
    ctaLabel: "Testar Sofia para Professores (7 dias grátis)",
    highlights: [
      {
        title: "Bloqueio por antecedência mínima",
        description:
          "Defina quantas horas antes o aluno pode remarcar. Abaixo do prazo, a Sofia aplica a regra com cordialidade.",
      },
      {
        title: "Pacotes & reposições sem planilha",
        description:
          "Diferencia aula experimental, aula avulsa e reposição de pacote antes de travar o horário.",
      },
      {
        title: "Mais horas livres dando aula",
        description:
          "Pare de perder o intervalo entre alunos respondendo mensagens repetitivas sobre horários.",
      },
    ],
    proofQuote: {
      text: "A regra de antecedência mínima resolveu meu maior problema: o aluno já sabe na hora se pode remarcar ou não, sem eu precisar ficar cobrando.",
      author: "Modelo validado para aulas particulares",
    },
  },
  saude: {
    id: "saude",
    preset: getNichePreset("saude"),
    radialGlowClass:
      "bg-[radial-gradient(circle_at_15%_12%,rgba(13,148,136,0.36),rgba(16,185,129,0.18)_40%,transparent_72%)]",
    badgeClass: "border-teal-400/35 bg-teal-500/10 text-teal-200",
    accentTextClass: "text-teal-300",
    primaryButtonClass:
      "bg-gradient-to-r from-teal-500 to-emerald-600 text-white shadow-lg shadow-teal-950/50 hover:brightness-110",
    cardBorderHoverClass: "hover:border-teal-400/40",
    iconBgClass: "bg-teal-500/15 text-teal-300 border-teal-400/25",
    eyebrow: "Psicologia, Fisio & Saúde Autônoma",
    headline: "Acolhimento humano no WhatsApp, com agenda recorrente e sigilo.",
    subheadline:
      "A Sofia agenda sessões avulsas ou horários fixos semanais com tom calmo, lembretes discretos e respeito à LGPD.",
    ctaLabel: "Testar Sofia para Saúde (7 dias grátis)",
    highlights: [
      {
        title: "Horários recorrentes semanais",
        description:
          "Reserve séries semanais fixas em segundos para pacientes de acompanhamento contínuo.",
      },
      {
        title: "Sigilo e postura LGPD",
        description:
          "A Sofia nunca pede nem repete diagnósticos ou queixas sensíveis na conversa — foca só na triagem e horário.",
      },
      {
        title: "Lembretes discretos e acolhedores",
        description:
          "Confirmações respeitosas que reduzem faltas sem parecer cobrança robótica.",
      },
    ],
    proofQuote: {
      text: "O tom acolhedor e o cuidado de não expor nada clínico no WhatsApp trazem segurança desde o primeiro contato do paciente.",
      author: "Estrutura pensada para clínicas e consultórios",
    },
  },
};
