export interface NicheService {
  id: string;
  name: string;
  durationMinutes: number;
  priceLabel: string;
}

export interface NichePreset {
  id: string;
  label: string;
  businessName: string;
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
    id: "barbearia",
    label: "Barbearia",
    businessName: "Barbearia Cavalheiro",
    assistantName: "Léo",
    clientLabel: "Cliente",
    professionalName: "Rafael Silva",
    professionalRole: "Barbeiro Master",
    aiTone: "descontraído, educado, ágil e direto ao ponto",
    minCancelHours: 2,
    intakeQuestions: ["Seu nome completo", "Se tem preferência por máquina ou tesoura"],
    services: [
      { id: "corte", name: "Corte Masculino", durationMinutes: 30, priceLabel: "R$ 55" },
      { id: "barba", name: "Barba Completa + Toalha Quente", durationMinutes: 30, priceLabel: "R$ 45" },
      { id: "combo", name: "Combo Corte + Barba", durationMinutes: 60, priceLabel: "R$ 90" },
    ],
    sampleSlots: ["09:00", "10:00", "11:30", "14:00", "15:30", "17:00"],
    initialGreeting:
      "Fala! Aqui é o Léo, assistente virtual da Barbearia Cavalheiro. Quer agendar corte, barba ou o combo com o Rafael?",
    suggestedPrompts: [
      "Quero marcar corte e barba amanhã às 14:00",
      "Quais serviços e valores vocês têm?",
      "Tem horário hoje às 10:00?",
    ],
  },
  {
    id: "psicologia",
    label: "Psicologia",
    businessName: "Espaço Mente Serena",
    assistantName: "Clara",
    clientLabel: "Paciente",
    professionalName: "Dra. Mariana Costa",
    professionalRole: "Psicóloga Clínica (CRP 06/12345)",
    aiTone: "acolhedor, calmo, empático e respeitoso",
    minCancelHours: 24,
    intakeQuestions: [
      "Nome completo",
      "Preferência por atendimento Online ou Presencial",
    ],
    services: [
      { id: "sessao", name: "Sessão de Psicoterapia Individual", durationMinutes: 50, priceLabel: "R$ 180" },
      { id: "triagem", name: "Primeira Entrevista / Acolhimento", durationMinutes: 50, priceLabel: "R$ 150" },
    ],
    sampleSlots: ["08:00", "09:00", "11:00", "14:00", "16:00", "18:00"],
    initialGreeting:
      "Olá! Seja bem-vindo(a) ao Espaço Mente Serena. Sou a Clara, assistente da Dra. Mariana Costa. Como posso te ajudar hoje?",
    suggestedPrompts: [
      "Gostaria de agendar uma primeira entrevista online",
      "Como funciona o cancelamento?",
      "Quais horários têm disponíveis às 16:00?",
    ],
  },
  {
    id: "estetica",
    label: "Estética",
    businessName: "Studio Lumière Estética",
    assistantName: "Bia",
    clientLabel: "Cliente",
    professionalName: "Camila Rocha",
    professionalRole: "Esteticista",
    aiTone: "simpático, elegante, atencioso e consultivo",
    minCancelHours: 4,
    intakeQuestions: [
      "Nome completo",
      "Se já fez o procedimento anteriormente",
    ],
    services: [
      { id: "limpeza", name: "Limpeza de Pele Profunda", durationMinutes: 60, priceLabel: "R$ 160" },
      { id: "drenagem", name: "Drenagem Linfática", durationMinutes: 60, priceLabel: "R$ 140" },
      { id: "avaliacao", name: "Avaliação Facial Personalizada", durationMinutes: 30, priceLabel: "Gratuita" },
    ],
    sampleSlots: ["09:30", "11:00", "13:30", "15:00", "16:30"],
    initialGreeting:
      "Oi! Aqui é a Bia do Studio Lumière Estética. Quer agendar uma avaliação ou algum dos nossos tratamentos com a Camila?",
    suggestedPrompts: [
      "Quero agendar uma limpeza de pele às 15:00",
      "Vocês fazem avaliação gratuita?",
      "Quais são os valores dos procedimentos?",
    ],
  },
  {
    id: "advocacia",
    label: "Advocacia",
    businessName: "Silva & Mendes Advocacia",
    assistantName: "Sofia",
    clientLabel: "Cliente",
    professionalName: "Dr. Henrique Mendes",
    professionalRole: "Advogado Trabalhista e Cível",
    aiTone: "profissional, claro, seguro e formal na medida certa",
    minCancelHours: 12,
    intakeQuestions: [
      "Nome completo",
      "Breve resumo da demanda (Trabalhista, Família, Cível ou Outro)",
      "Preferência por reunião Online ou no Escritório",
    ],
    services: [
      { id: "consulta", name: "Consulta Jurídica Inicial", durationMinutes: 45, priceLabel: "R$ 250" },
      { id: "analise", name: "Análise de Contrato / Documentos", durationMinutes: 60, priceLabel: "R$ 350" },
    ],
    sampleSlots: ["09:00", "10:30", "14:00", "15:30", "17:00"],
    initialGreeting:
      "Olá! Sou a Sofia, assistente virtual do escritório Silva & Mendes Advocacia. Posso auxiliar no agendamento de sua consulta com o Dr. Henrique Mendes.",
    suggestedPrompts: [
      "Preciso agendar uma consulta trabalhista online",
      "Quanto custa a consulta inicial?",
      "Tem horário disponível às 10:30?",
    ],
  },
  {
    id: "petshop",
    label: "Pet Shop",
    businessName: "PetCare Banho & Tosa",
    assistantName: "Mel",
    clientLabel: "Tutor",
    professionalName: "Equipe PetCare",
    professionalRole: "Groomer Especialista",
    aiTone: "carinhoso, animado, prático e cuidadoso com os pets",
    minCancelHours: 3,
    intakeQuestions: [
      "Seu nome",
      "Nome, raça e porte do pet",
    ],
    services: [
      { id: "banho-p", name: "Banho Completo (Porte Pequeno)", durationMinutes: 60, priceLabel: "R$ 65" },
      { id: "banho-tosa", name: "Banho + Tosa Higiênica", durationMinutes: 90, priceLabel: "R$ 95" },
      { id: "tosa-geral", name: "Banho + Tosa na Máquina/Tesoura", durationMinutes: 120, priceLabel: "R$ 130" },
    ],
    sampleSlots: ["08:30", "10:00", "13:30", "15:00", "16:30"],
    initialGreeting:
      "Oi! Aqui é a Mel da PetCare Banho & Tosa! Vamos deixar seu pet cheiroso hoje? Qual o nome e porte dele?",
    suggestedPrompts: [
      "Quero marcar banho e tosa higiênica para meu Shih Tzu às 10:00",
      "Quais são os preços para porte pequeno?",
      "Tem vaga às 15:00?",
    ],
  },
];

export function getNichePreset(nicheId: string): NichePreset {
  return NICHE_PRESETS.find((n) => n.id === nicheId) ?? NICHE_PRESETS[0];
}
