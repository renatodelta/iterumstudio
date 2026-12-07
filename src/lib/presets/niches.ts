import type { Niche } from "@prisma/client";

export interface NicheService {
  id: string;
  name: string;
  durationMinutes: number;
  priceLabel: string;
}

export interface NichePreset {
  id: string;
  niche: Niche;
  route: "/beleza" | "/professores" | "/saude";
  label: string;
  businessName: string;
  /** Da porta para fora (LPs e demo), o nome é sempre "Sofia". */
  assistantName: string;
  clientLabel: string;
  professionalName: string;
  professionalRole: string;
  aiTone: string;
  minCancelHours: number;
  intakeQuestions: string[];
  services: NicheService[];
  sampleSlots: string[];
  initialGreeting: string;
  suggestedPrompts: string[];
}

export const NICHE_PRESETS: NichePreset[] = [
  {
    id: "beleza",
    niche: "BEAUTY",
    route: "/beleza",
    label: "Beleza & Estética",
    businessName: "Studio Bela Forma",
    assistantName: "Sofia",
    clientLabel: "Cliente",
    professionalName: "Camila Rocha",
    professionalRole: "Lash & Brow Designer",
    aiTone: "simpático, ágil, elegante e direto ao ponto",
    minCancelHours: 2,
    intakeQuestions: [
      "Seu nome completo",
      "Se já fez o procedimento anteriormente",
    ],
    services: [
      { id: "sobrancelha", name: "Design de Sobrancelhas", durationMinutes: 30, priceLabel: "R$ 65" },
      { id: "cilios", name: "Extensão de Cílios Volume Brasileiro", durationMinutes: 90, priceLabel: "R$ 170" },
      { id: "combo-beleza", name: "Combo Cílios + Sobrancelha", durationMinutes: 120, priceLabel: "R$ 220" },
    ],
    sampleSlots: ["09:00", "10:30", "13:30", "15:00", "17:00"],
    initialGreeting:
      "Oi! Aqui é a Sofia, assistente do Studio Bela Forma. Quer agendar cílios, sobrancelha ou combinar os dois com a Camila?",
    suggestedPrompts: [
      "Quero marcar cílios + sobrancelha às 15:00",
      "Quais serviços e valores vocês têm?",
      "Tem horário livre hoje às 10:30?",
    ],
  },
  {
    id: "professores",
    niche: "EDUCATION",
    route: "/professores",
    label: "Educação & Aulas",
    businessName: "Prof. Marcelo — Inglês & Tutoria",
    assistantName: "Sofia",
    clientLabel: "Aluno",
    professionalName: "Marcelo Lima",
    professionalRole: "Professor Particular",
    aiTone: "claro, organizado, cordial e encorajador",
    minCancelHours: 12,
    intakeQuestions: [
      "Nome completo do aluno",
      "Nível atual ou objetivo (conversação, reforço, prova)",
    ],
    services: [
      { id: "aula-avulsa", name: "Aula Particular (60 min)", durationMinutes: 60, priceLabel: "R$ 120" },
      { id: "reposicao", name: "Reposição de Aula (Pacote Mensal)", durationMinutes: 60, priceLabel: "Inclusa no pacote" },
      { id: "nivelamento", name: "Aula Experimental / Nivelamento", durationMinutes: 30, priceLabel: "Gratuita" },
    ],
    sampleSlots: ["08:00", "10:00", "14:00", "16:00", "19:00"],
    initialGreeting:
      "Olá! Sou a Sofia, assistente do Prof. Marcelo. Posso te ajudar a agendar uma aula, consultar seu pacote ou remarcar com antecedência?",
    suggestedPrompts: [
      "Quero agendar uma aula experimental às 14:00",
      "Como funciona a política de cancelamento e reposição?",
      "Quais horários têm livres às 19:00?",
    ],
  },
  {
    id: "saude",
    niche: "HEALTH",
    route: "/saude",
    label: "Saúde Autônoma",
    businessName: "Espaço Mente Serena",
    assistantName: "Sofia",
    clientLabel: "Paciente",
    professionalName: "Dra. Mariana Costa",
    professionalRole: "Psicóloga Clínica (CRP 06/12345)",
    aiTone: "acolhedor, calmo, empático e discreto",
    minCancelHours: 24,
    intakeQuestions: [
      "Nome completo",
      "Preferência por atendimento Online ou Presencial",
    ],
    services: [
      { id: "sessao-individual", name: "Sessão de Psicoterapia Individual", durationMinutes: 50, priceLabel: "R$ 180" },
      { id: "acolhimento", name: "Primeira Entrevista / Acolhimento", durationMinutes: 50, priceLabel: "R$ 150" },
    ],
    sampleSlots: ["08:00", "09:00", "11:00", "14:00", "16:00", "18:00"],
    initialGreeting:
      "Olá! Seja bem-vindo(a) ao Espaço Mente Serena. Sou a Sofia, assistente da Dra. Mariana Costa. Como posso te ajudar hoje?",
    suggestedPrompts: [
      "Gostaria de agendar uma primeira entrevista online às 16:00",
      "Vocês trabalham com horário semanal fixo?",
      "Como funciona o cancelamento de sessão?",
    ],
  },
];

const NICHE_BY_ENUM: Record<Niche, string> = {
  BEAUTY: "beleza",
  EDUCATION: "professores",
  HEALTH: "saude",
};

export function getNichePreset(nicheIdOrEnum: string): NichePreset {
  const normalized = nicheIdOrEnum.trim();
  const mappedId = NICHE_BY_ENUM[normalized.toUpperCase() as Niche] ?? normalized.toLowerCase();
  return NICHE_PRESETS.find((n) => n.id === mappedId) ?? NICHE_PRESETS[0];
}
