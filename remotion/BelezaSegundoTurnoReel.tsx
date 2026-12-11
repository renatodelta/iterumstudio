import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Video } from "@remotion/media";
import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";

const { fontFamily } = loadFont("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

type ReelMessage = {
  sender: "client" | "sofia";
  text: string;
  time: string;
  appearAtSec: number;
  badge?: string;
};

const MESSAGES: ReelMessage[] = [
  {
    sender: "client",
    text: "Oi! Qual o valor da Limpeza de Pele e tem vaga sábado às 10h?",
    time: "22:34",
    appearAtSec: 4.5,
  },
  {
    sender: "sofia",
    text: "Oi, Carla! ✨ Limpeza de Pele Profunda é R$ 150 (60 min). Sábado às 10:00 já está reservado, mas tenho 11:15 livre!",
    time: "22:34",
    appearAtSec: 8.2,
    badge: "🛡️ Anti-choque: 10h já ocupado",
  },
  {
    sender: "client",
    text: "Perfeito! Pode marcar às 11:15 então 😊",
    time: "22:35",
    appearAtSec: 12.6,
  },
  {
    sender: "sofia",
    text: "Confirmado pra sábado às 11:15 💖 Você descansa e amanhã já acorda com a agenda fechada!",
    time: "22:35",
    appearAtSec: 16.0,
    badge: "🌙 Atendimento 24h sem segundo turno",
  },
];

export const BelezaSegundoTurnoReel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Transitions (26s total @ 30fps)
  const sceneSwitchStart = Math.round(13.0 * fps);
  const sceneSwitchEnd = Math.round(13.8 * fps);
  const scene2Opacity = interpolate(
    frame,
    [sceneSwitchStart, sceneSwitchEnd],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const hookEntrance = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 140 },
  });

  const hookOpacity = interpolate(
    frame,
    [Math.round(3.6 * fps), Math.round(4.3 * fps)],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const chatDockProgress = spring({
    frame: frame - Math.round(3.9 * fps),
    fps,
    config: { damping: 18, stiffness: 135 },
  });

  const summaryFrame = Math.round(18.6 * fps);
  const summaryProgress = spring({
    frame: frame - summaryFrame,
    fps,
    config: { damping: 16, stiffness: 160 },
  });

  const ctaStartFrame = durationInFrames - Math.round(4.5 * fps);
  const ctaProgress = spring({
    frame: frame - ctaStartFrame,
    fps,
    config: { damping: 18, stiffness: 150 },
  });

  const chatOverlayOpacity = interpolate(ctaProgress, [0, 0.7], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        fontFamily,
        backgroundColor: "#1A0912",
        color: "#FFFFFF",
        overflow: "hidden",
      }}
    >
      {/* SCENE 1: Vertical B-roll clip from rep/ */}
      <AbsoluteFill>
        <Video
          src={staticFile("videos/reels/beleza/clip-vertical.mp4")}
          muted
          loop
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </AbsoluteFill>

      {/* SCENE 2: Studio B-roll clip from rep/ */}
      <AbsoluteFill style={{ opacity: scene2Opacity }}>
        <Video
          src={staticFile("videos/reels/beleza/clip-studio.mp4")}
          muted
          loop
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </AbsoluteFill>

      {/* Editorial dark-rose vignette */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(26,9,18,0.78) 0%, rgba(26,9,18,0.22) 32%, rgba(26,9,18,0.48) 58%, rgba(20,6,14,0.93) 100%)",
        }}
      />

      {/* TOP STATUS BAR */}
      <div
        style={{
          position: "absolute",
          top: 64,
          left: 52,
          right: 52,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 10,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "12px 24px",
            borderRadius: 999,
            backgroundColor: "rgba(26, 9, 18, 0.74)",
            border: "1.5px solid rgba(244, 114, 182, 0.55)",
            fontSize: 23,
            fontWeight: 800,
            color: "#F9A8D4",
            backdropFilter: "blur(10px)",
          }}
        >
          <span>{frame < sceneSwitchStart ? "🌙" : "🛡️"}</span>
          <span>
            {frame < sceneSwitchStart
              ? "22:34 • Sem segundo turno no celular"
              : "Zero choque de horário na agenda"}
          </span>
        </div>

        <div
          style={{
            padding: "10px 20px",
            borderRadius: 999,
            backgroundColor: "rgba(157, 23, 77, 0.92)",
            fontSize: 20,
            fontWeight: 800,
            color: "#FFFFFF",
          }}
        >
          Sofia IA 24h
        </div>
      </div>

      {/* PHASE 1: HOOK (0s -> 4.3s) */}
      {frame < Math.round(4.4 * fps) && (
        <div
          style={{
            position: "absolute",
            left: 56,
            right: 56,
            bottom: 220,
            opacity: hookEntrance * hookOpacity,
            transform: `translateY(${interpolate(hookEntrance, [0, 1], [40, 0])}px)`,
            zIndex: 12,
          }}
        >
          <div
            style={{
              fontSize: 62,
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: -1.3,
              textShadow: "0 8px 32px rgba(0,0,0,0.7)",
            }}
          >
            Chegou em casa às 22h30 e ainda vai{" "}
            <span
              style={{
                color: "#FFFFFF",
                backgroundColor: "#BE185D",
                padding: "4px 18px",
                borderRadius: 18,
                display: "inline-block",
              }}
            >
              passar orçamento?
            </span>
          </div>
          <div
            style={{
              marginTop: 22,
              fontSize: 33,
              fontWeight: 600,
              lineHeight: 1.35,
              color: "#FCE7F3",
              textShadow: "0 4px 18px rgba(0,0,0,0.75)",
            }}
          >
            A Sofia responde valores de madrugada, evita dois agendamentos no
            mesmo horário e deixa você descansar.
          </div>
        </div>
      )}

      {/* PHASE 2: FLOATING GLASSMORPHIC WHATSAPP CHAT */}
      {frame >= Math.round(3.9 * fps) && (
        <div
          style={{
            position: "absolute",
            left: 44,
            right: 44,
            bottom: 76,
            opacity: chatDockProgress * chatOverlayOpacity,
            transform: `translateY(${interpolate(
              chatDockProgress,
              [0, 1],
              [120, 0]
            )}px)`,
            zIndex: 15,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div
            style={{
              alignSelf: "flex-start",
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              backgroundColor: "rgba(7, 94, 84, 0.94)",
              padding: "12px 24px",
              borderRadius: 999,
              boxShadow: "0 10px 28px rgba(0,0,0,0.35)",
            }}
          >
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                backgroundColor: "#34D399",
              }}
            />
            <span style={{ fontSize: 24, fontWeight: 800 }}>
              Sofia • Estúdio Bela Forma (24h)
            </span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 14,
              backgroundColor: "rgba(255, 249, 251, 0.14)",
              backdropFilter: "blur(16px)",
              border: "1.5px solid rgba(255, 255, 255, 0.22)",
              borderRadius: 36,
              padding: "24px 22px",
              boxShadow: "0 24px 60px rgba(0,0,0,0.45)",
            }}
          >
            {MESSAGES.map((msg, idx) => {
              const appearFrame = Math.round(msg.appearAtSec * fps);
              if (frame < appearFrame) return null;

              const bubbleSpring = spring({
                frame: frame - appearFrame,
                fps,
                config: { damping: 16, stiffness: 185 },
              });
              const isClient = msg.sender === "client";

              return (
                <div
                  key={idx}
                  style={{
                    alignSelf: isClient ? "flex-start" : "flex-end",
                    maxWidth: "88%",
                    opacity: bubbleSpring,
                    transform: `translateY(${interpolate(
                      bubbleSpring,
                      [0, 1],
                      [28, 0]
                    )}px) scale(${interpolate(bubbleSpring, [0, 1], [0.94, 1])})`,
                  }}
                >
                  {msg.badge && (
                    <div
                      style={{
                        display: "inline-block",
                        marginBottom: 6,
                        padding: "5px 14px",
                        borderRadius: 999,
                        backgroundColor: "#9D174D",
                        color: "#FFFFFF",
                        fontSize: 18,
                        fontWeight: 700,
                      }}
                    >
                      {msg.badge}
                    </div>
                  )}
                  <div
                    style={{
                      backgroundColor: isClient ? "#FFFFFF" : "#D9FDD3",
                      color: "#111B21",
                      padding: "18px 22px",
                      borderRadius: 24,
                      borderTopLeftRadius: isClient ? 6 : 24,
                      borderTopRightRadius: isClient ? 24 : 6,
                      fontSize: 26,
                      fontWeight: 600,
                      lineHeight: 1.34,
                      boxShadow: "0 6px 18px rgba(0,0,0,0.16)",
                    }}
                  >
                    <div>{msg.text}</div>
                    <div
                      style={{
                        textAlign: "right",
                        fontSize: 17,
                        fontWeight: 700,
                        color: "#667781",
                        marginTop: 4,
                      }}
                    >
                      {msg.time} {!isClient && "✓✓"}
                    </div>
                  </div>
                </div>
              );
            })}

            {frame >= summaryFrame && (
              <div
                style={{
                  marginTop: 6,
                  opacity: summaryProgress,
                  transform: `translateY(${interpolate(
                    summaryProgress,
                    [0, 1],
                    [28, 0]
                  )}px)`,
                  borderRadius: 26,
                  background:
                    "linear-gradient(135deg, #9D174D 0%, #DB2777 100%)",
                  padding: "20px 26px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  boxShadow: "0 14px 32px rgba(157, 23, 77, 0.45)",
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: 18,
                      fontWeight: 700,
                      color: "#FCE7F3",
                      textTransform: "uppercase",
                      letterSpacing: 0.8,
                    }}
                  >
                    Fim do segundo turno no WhatsApp
                  </div>
                  <div
                    style={{
                      fontSize: 26,
                      fontWeight: 800,
                      marginTop: 4,
                    }}
                  >
                    Sábado 11:15 fechado • Zero conflito
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: "rgba(255,255,255,0.18)",
                    borderRadius: 18,
                    padding: "10px 18px",
                    fontSize: 28,
                    fontWeight: 800,
                  }}
                >
                  + R$ 150
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PHASE 3: FINAL CTA CARD */}
      {frame >= ctaStartFrame - 4 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: "0 60px",
            opacity: ctaProgress,
            transform: `scale(${interpolate(ctaProgress, [0, 1], [0.92, 1])})`,
            zIndex: 30,
            backgroundColor: "rgba(26, 9, 18, 0.58)",
          }}
        >
          <div
            style={{
              width: "100%",
              borderRadius: 44,
              padding: "64px 48px",
              background:
                "linear-gradient(160deg, #FFF9FB 0%, #FCEEF3 100%)",
              color: "#3B1726",
              textAlign: "center",
              boxShadow: "0 40px 90px rgba(0,0,0,0.65)",
              border: "4px solid #F9A8D4",
            }}
          >
            <div
              style={{
                display: "inline-block",
                padding: "10px 26px",
                borderRadius: 999,
                backgroundColor: "#FCEAF0",
                color: "#9D174D",
                fontSize: 23,
                fontWeight: 800,
                marginBottom: 24,
              }}
            >
              Sofia • Beleza &amp; Estética
            </div>
            <div
              style={{
                fontSize: 54,
                fontWeight: 800,
                lineHeight: 1.14,
                letterSpacing: -1,
              }}
            >
              Descanse à noite enquanto a Sofia fecha sua agenda!
            </div>
            <div
              style={{
                marginTop: 22,
                fontSize: 29,
                fontWeight: 600,
                color: "#6C4253",
              }}
            >
              Sem conflito de horários • 7 dias grátis
            </div>
            <div
              style={{
                marginTop: 40,
                display: "inline-block",
                padding: "24px 46px",
                borderRadius: 999,
                backgroundColor: "#9D174D",
                color: "#FFFFFF",
                fontSize: 31,
                fontWeight: 800,
                boxShadow: "0 16px 34px rgba(157, 23, 77, 0.35)",
              }}
            >
              iterumstudio.app/beleza
            </div>
            <div
              style={{
                marginTop: 22,
                fontSize: 22,
                fontWeight: 700,
                color: "#8B5E70",
              }}
            >
              🔗 Link na bio • Sem cartão de crédito
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
