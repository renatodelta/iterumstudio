import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";

const { fontFamily } = loadFont("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

type HumanReelMessage = {
  sender: "client" | "sofia";
  text: string;
  time: string;
  appearAtSec: number;
  badge?: string;
};

const MESSAGES: HumanReelMessage[] = [
  {
    sender: "client",
    text: "Oi! Tem horário pra Extensão de Cílios hoje às 16:30?",
    time: "14:12",
    appearAtSec: 4.5,
  },
  {
    sender: "sofia",
    text: "Oi, Júlia! ✨ Aqui é a Sofia, assistente da Camila. Tenho às 16:30 livre sim (90 min • R$ 170). Posso reservar?",
    time: "14:12",
    appearAtSec: 8.0,
    badge: "⚡ Respondido na hora enquanto você atende",
  },
  {
    sender: "client",
    text: "Nossa que atendimento rápido! Pode reservar sim 😍",
    time: "14:13",
    appearAtSec: 12.0,
  },
  {
    sender: "sofia",
    text: "Fechado! Hoje às 16:30 com a Camila 💖 Já te mando o lembrete antes.",
    time: "14:13",
    appearAtSec: 15.5,
  },
];

export const BelezaHumanReel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Scene transitions:
  // 0s -> 17.0s: Scene 1 (lash designer working with hands busy)
  // 17.0s -> 26.0s: Scene 2 (smiling owner holding phone, agenda ready)
  const sceneSwitchStart = Math.round(17.0 * fps);
  const sceneSwitchEnd = Math.round(17.8 * fps);
  const scene2Opacity = interpolate(
    frame,
    [sceneSwitchStart, sceneSwitchEnd],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Smooth Ken Burns camera motion on both scenes
  const scene1Scale = interpolate(frame, [0, sceneSwitchEnd], [1.02, 1.13], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scene1PanY = interpolate(frame, [0, sceneSwitchEnd], [0, -24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scene2Scale = interpolate(
    frame,
    [sceneSwitchStart, durationInFrames],
    [1.1, 1.02],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const scene2PanY = interpolate(
    frame,
    [sceneSwitchStart, durationInFrames],
    [16, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Hook & Chat card timings
  const hookEntrance = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 140 },
  });

  const chatDockProgress = spring({
    frame: frame - Math.round(3.8 * fps),
    fps,
    config: { damping: 18, stiffness: 135 },
  });

  const summaryFrame = Math.round(17.5 * fps);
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

  const hookOpacity = interpolate(
    frame,
    [Math.round(3.5 * fps), Math.round(4.2 * fps)],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const chatOverlayOpacity = interpolate(
    ctaProgress,
    [0, 0.7],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        fontFamily,
        backgroundColor: "#1A0912",
        color: "#FFFFFF",
        overflow: "hidden",
      }}
    >
      {/* SCENE 1: Lash designer working (hands occupied) */}
      <AbsoluteFill
        style={{
          transform: `scale(${scene1Scale}) translateY(${scene1PanY}px)`,
        }}
      >
        <Img
          src={staticFile("images/reels/beleza/lash-working.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 20%",
          }}
        />
      </AbsoluteFill>

      {/* SCENE 2: Studio owner smiling with phone (agenda organized) */}
      <AbsoluteFill
        style={{
          opacity: scene2Opacity,
          transform: `scale(${scene2Scale}) translateY(${scene2PanY}px)`,
        }}
      >
        <Img
          src={staticFile("images/reels/beleza/lash-happy-phone.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 18%",
          }}
        />
      </AbsoluteFill>

      {/* Editorial dark-rose gradient vignette for legible captions */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(26,9,18,0.78) 0%, rgba(26,9,18,0.18) 32%, rgba(26,9,18,0.45) 58%, rgba(20,6,14,0.92) 100%)",
        }}
      />

      {/* TOP BRAND PILL */}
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
            backgroundColor: "rgba(26, 9, 18, 0.72)",
            border: "1.5px solid rgba(244, 114, 182, 0.55)",
            fontSize: 23,
            fontWeight: 800,
            color: "#F9A8D4",
            backdropFilter: "blur(10px)",
          }}
        >
          <span>✨</span>
          <span>
            {frame < sceneSwitchStart
              ? "Em atendimento na maca..."
              : "Fim do procedimento • Agenda cheia"}
          </span>
        </div>

        <div
          style={{
            padding: "10px 20px",
            borderRadius: 999,
            backgroundColor: "rgba(157, 23, 77, 0.9)",
            fontSize: 20,
            fontWeight: 800,
            color: "#FFFFFF",
          }}
        >
          Sofia IA 24h
        </div>
      </div>

      {/* PHASE 1: BIG OPENING HOOK (0s -> 4.3s) */}
      {frame < Math.round(4.3 * fps) && (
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
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: -1.4,
              textShadow: "0 8px 32px rgba(0,0,0,0.65)",
            }}
          >
            Com a pinça na mão e o{" "}
            <span
              style={{
                color: "#FFFFFF",
                backgroundColor: "#BE185D",
                padding: "4px 18px",
                borderRadius: 18,
                display: "inline-block",
              }}
            >
              WhatsApp tocando?
            </span>
          </div>
          <div
            style={{
              marginTop: 22,
              fontSize: 33,
              fontWeight: 600,
              lineHeight: 1.35,
              color: "#FCE7F3",
              textShadow: "0 4px 18px rgba(0,0,0,0.7)",
            }}
          >
            Veja a Sofia respondendo e fechando horário enquanto você não pode
            pegar no celular.
          </div>
        </div>
      )}

      {/* PHASE 2: FLOATING GLASSMORPHIC WHATSAPP OVERLAY */}
      {frame >= Math.round(3.8 * fps) && (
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
          {/* Compact WhatsApp Bar */}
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
              Sofia • Studio Bela Forma (WhatsApp)
            </span>
          </div>

          {/* Chat Bubbles */}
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

            {/* Confirmation Summary Banner */}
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
                    Você terminou os cílios com +1 cliente garantida
                  </div>
                  <div
                    style={{
                      fontSize: 26,
                      fontWeight: 800,
                      marginTop: 4,
                    }}
                  >
                    Júlia • 16:30 agendado no automático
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
                  + R$ 170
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
            backgroundColor: "rgba(26, 9, 18, 0.55)",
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
              Atenda suas clientes sem perder nenhuma no WhatsApp!
            </div>
            <div
              style={{
                marginTop: 22,
                fontSize: 29,
                fontWeight: 600,
                color: "#6C4253",
              }}
            >
              Teste a Sofia no seu estúdio • 7 dias grátis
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
