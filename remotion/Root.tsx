import React from "react";
import { Composition, Folder } from "remotion";
import { BelezaWhatsappReel, BelezaReelProps } from "./BelezaWhatsappReel";
import { BelezaHumanReel } from "./BelezaHumanReel";
import { BelezaSegundoTurnoReel } from "./BelezaSegundoTurnoReel";

export const REEL_MAOS_OCUPADAS_PROPS: BelezaReelProps = {
  badgeText: "Lash & Estética • Agenda Cheia",
  hookLine1: "Perdeu cliente hoje por estar com as",
  hookHighlight: "mãos ocupadas?",
  hookSubtext:
    "Enquanto você aplica cílios na maca, a Sofia responde seu WhatsApp na hora e fecha o horário.",
  studioName: "Studio Bela Forma",
  statusLabel: "respondendo agora • Camila em atendimento",
  messages: [
    {
      sender: "client",
      text: "Oi! Tem horário pra Extensão de Cílios hoje à tarde?",
      time: "14:12",
      appearAtSec: 4.3,
    },
    {
      sender: "sofia",
      text: "Oi, Júlia! ✨ Aqui é a Sofia, assistente da Camila. Hoje temos 16:30 livre (90 min • R$ 170). Quer reservar?",
      time: "14:12",
      appearAtSec: 7.8,
      highlightBadge: "⚡ Resposta em 3 segundos",
    },
    {
      sender: "client",
      text: "Nossa que rápido! Quero sim, às 16:30 😍",
      time: "14:13",
      appearAtSec: 11.8,
    },
    {
      sender: "sofia",
      text: "Agendado! Hoje às 16:30 com a Camila 💖 Te envio o lembrete antes do horário!",
      time: "14:13",
      appearAtSec: 15.4,
    },
  ],
  summaryCard: {
    appearAtSec: 18.2,
    title: "Agendamento salvo sozinho",
    detail: "Júlia • Cílios Volume Brasileiro às 16:30",
    metricLabel: "Faturamento salvo",
    metricValue: "+ R$ 170",
  },
  ctaHeadline: "Pare de perder clientes enquanto atende!",
  ctaOffer: "Ative a Sofia no seu WhatsApp • 7 dias grátis",
  ctaUrl: "iterumstudio.app/beleza",
};

export const REEL_COMBO_PROPS: BelezaReelProps = {
  badgeText: "Combos Sem Bagunça",
  hookLine1: "Cliente pediu Cílios + Sobrancelha e",
  hookHighlight: "embolou sua agenda?",
  hookSubtext:
    "A Sofia soma o tempo dos serviços combinados automaticamente e só oferece horários onde tudo cabe.",
  studioName: "Studio Bela Forma",
  statusLabel: "calculando combo automaticamente",
  messages: [
    {
      sender: "client",
      text: "Oi! Quero fazer Cílios Volume Brasileiro + Sobrancelha com Henna amanhã!",
      time: "19:40",
      appearAtSec: 4.3,
    },
    {
      sender: "sofia",
      text: "Oi, Marina! ✨ Somei seu combo: Cílios (90 min) + Sobrancelha (30 min) = 2h seguidas (R$ 235).",
      time: "19:40",
      appearAtSec: 7.8,
      highlightBadge: "🧮 Soma automática: 120 min",
    },
    {
      sender: "sofia",
      text: "Tenho janela completa de 2h amanhã às 10:00 ou às 15:00. Qual prefere?",
      time: "19:40",
      appearAtSec: 11.8,
    },
    {
      sender: "client",
      text: "Às 15:00 fica perfeito pra mim!",
      time: "19:41",
      appearAtSec: 15.4,
    },
  ],
  summaryCard: {
    appearAtSec: 18.2,
    title: "Janela bloqueada sem conflito",
    detail: "15:00 às 17:00 • Combo 120 min reservado",
    metricLabel: "Ticket do combo",
    metricValue: "R$ 235",
  },
  ctaHeadline: "Combos calculados sem encaixe impossível!",
  ctaOffer: "Teste a Sofia por 7 dias grátis no seu estúdio",
  ctaUrl: "iterumstudio.app/beleza",
};

export const REEL_NOSHOW_PROPS: BelezaReelProps = {
  badgeText: "Chega de Cadeira Vazia",
  hookLine1: "Cansada de cliente que esquece e",
  hookHighlight: "some no horário?",
  hookSubtext:
    "A Sofia confirma presença antes pelo WhatsApp e libera a vaga a tempo se a cliente precisar remarcar.",
  studioName: "Studio Bela Forma",
  statusLabel: "confirmação automática ativa",
  messages: [
    {
      sender: "sofia",
      text: "Oi, Bia! 💖 Lembrete do seu Design + Hidra Gloss amanhã às 14:00 no Studio Bela Forma. Confirma presença?",
      time: "18:00",
      appearAtSec: 4.3,
      highlightBadge: "🔔 Lembrete automático 24h antes",
    },
    {
      sender: "client",
      text: "Ai Sofia, tive um imprevisto! Consigo mudar pra quinta?",
      time: "18:04",
      appearAtSec: 8.0,
    },
    {
      sender: "sofia",
      text: "Claro! Remarquei você pra quinta às 14:00 e já liberei o horário de amanhã na agenda ✨",
      time: "18:04",
      appearAtSec: 11.8,
    },
    {
      sender: "client",
      text: "Obrigada!! Quinta estarei aí sem falta 🙏",
      time: "18:05",
      appearAtSec: 15.5,
    },
  ],
  summaryCard: {
    appearAtSec: 18.2,
    title: "Zero cadeira vazia",
    detail: "Horário de amanhã liberado com 20h de antecedência",
    metricLabel: "Faltas evitadas",
    metricValue: "-80% No-Show",
  },
  ctaHeadline: "Proteja o faturamento da sua maca!",
  ctaOffer: "Lembretes e agenda 24h • 7 dias grátis",
  ctaUrl: "iterumstudio.app/beleza",
};

export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="Instagram-Beleza">
      <Composition
        id="BelezaReel1-MaosOcupadas"
        component={BelezaWhatsappReel}
        durationInFrames={26 * 30}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={REEL_MAOS_OCUPADAS_PROPS}
      />
      <Composition
        id="BelezaReel2-CombosAutomaticos"
        component={BelezaWhatsappReel}
        durationInFrames={26 * 30}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={REEL_COMBO_PROPS}
      />
      <Composition
        id="BelezaReel3-ZeroCadeiraVazia"
        component={BelezaWhatsappReel}
        durationInFrames={26 * 30}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={REEL_NOSHOW_PROPS}
      />
      <Composition
        id="BelezaReel4-ComPessoasTeste"
        component={BelezaHumanReel}
        durationInFrames={26 * 30}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BelezaReel5-SegundoTurnoZeroChoque"
        component={BelezaSegundoTurnoReel}
        durationInFrames={26 * 30}
        fps={30}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
