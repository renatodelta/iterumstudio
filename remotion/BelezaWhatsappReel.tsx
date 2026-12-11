import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";

const { fontFamily } = loadFont("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

export type ChatBubbleItem = {
  sender: "client" | "sofia";
  text: string;
  time: string;
  appearAtSec: number;
  highlightBadge?: string;
};

export type BelezaReelProps = {
  badgeText: string;
  hookLine1: string;
  hookHighlight: string;
  hookSubtext: string;
  studioName: string;
  statusLabel: string;
  messages: ChatBubbleItem[];
  summaryCard: {
    appearAtSec: number;
    title: string;
    detail: string;
    metricLabel: string;
    metricValue: string;
  };
  ctaHeadline: string;
  ctaOffer: string;
  ctaUrl: string;
};

export const BelezaWhatsappReel: React.FC<BelezaReelProps> = ({
  badgeText,
  hookLine1,
  hookHighlight,
  hookSubtext,
  studioName,
  statusLabel,
  messages,
  summaryCard,
  ctaHeadline,
  ctaOffer,
  ctaUrl,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Timings
  const hookDurationFrames = 3.2 * fps;
  const ctaStartFrame = durationInFrames - 3.6 * fps;

  // Background subtle ambient floating orbs (driven strictly by frame)
  const orbOffset = Math.sin(frame / 28) * 18;

  // Phase 1 -> Phase 2 transition (Hook shrinks to compact top header when phone enters)
  const phoneEnterProgress = spring({
    frame: frame - Math.round(2.4 * fps),
    fps,
    config: { damping: 20, stiffness: 140 },
  });

  // CTA full-card overlay entrance
  const ctaProgress = spring({
    frame: frame - Math.round(ctaStartFrame),
    fps,
    config: { damping: 18, stiffness: 150 },
  });

  const hookEntrance = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 140 },
  });

  const hookScale = interpolate(phoneEnterProgress, [0, 1], [1, 0.76]);
  const hookTranslateY = interpolate(phoneEnterProgress, [0, 1], [340, 26]);
  const hookSubOpacity = interpolate(phoneEnterProgress, [0, 0.6], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const phoneTranslateY = interpolate(phoneEnterProgress, [0, 1], [1200, 305]);
  const phoneOpacity = interpolate(phoneEnterProgress, [0, 0.5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Dim main content slightly during final CTA
  const contentBlurScale = interpolate(ctaProgress, [0, 1], [1, 0.94]);
  const contentOpacity = interpolate(ctaProgress, [0, 1], [1, 0.18]);

  // Summary card entrance
  const summaryStartFrame = Math.round(summaryCard.appearAtSec * fps);
  const summaryProgress = spring({
    frame: frame - summaryStartFrame,
    fps,
    config: { damping: 16, stiffness: 170 },
  });

  return (
    <AbsoluteFill
      style={{
        fontFamily,
        background:
          "linear-gradient(165deg, #240B17 0%, #3B1226 45%, #1A0912 100%)",
        color: "#FFFFFF",
        overflow: "hidden",
      }}
    >
      {/* Audio Track: Trilha Pop/House Vibrante + Efeitos Sonoros Sincronizados */}
      <Audio src={staticFile("audio/reels/bg-beauty-lofi.wav")} volume={0.36} />

      {messages.map((msg, idx) => {
        const appearFrame = Math.round(msg.appearAtSec * fps);
        const sfxFile =
          msg.sender === "client"
            ? "audio/reels/pop-client.wav"
            : "audio/reels/pop-sofia.wav";
        return (
          <Sequence
            key={`sfx-${idx}`}
            from={appearFrame}
            durationInFrames={Math.round(0.5 * fps)}
            layout="none"
          >
            <Audio src={staticFile(sfxFile)} volume={0.75} />
          </Sequence>
        );
      })}

      <Sequence
        from={summaryStartFrame}
        durationInFrames={Math.round(1.2 * fps)}
        layout="none"
      >
        <Audio src={staticFile("audio/reels/success-chime.wav")} volume={0.72} />
      </Sequence>

      <Sequence
        from={Math.round(ctaStartFrame)}
        durationInFrames={Math.round(0.7 * fps)}
        layout="none"
      >
        <Audio src={staticFile("audio/reels/whoosh-cta.wav")} volume={0.5} />
      </Sequence>

      {/* Ambient decorative glow */}
      <div
        style={{
          position: "absolute",
          top: -120 + orbOffset,
          right: -120,
          width: 540,
          height: 540,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(219,39,119,0.34) 0%, rgba(157,23,77,0) 70%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -140 - orbOffset,
          left: -120,
          width: 560,
          height: 560,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(244,114,182,0.22) 0%, rgba(157,23,77,0) 70%)",
        }}
      />

      {/* Main Content Wrapper (Hook + Phone) */}
      <AbsoluteFill
        style={{
          opacity: contentOpacity,
          transform: `scale(${contentBlurScale})`,
        }}
      >
        {/* HOOK SECTION (animates from center hero to top header) */}
        <div
          style={{
            position: "absolute",
            top: 56,
            left: 56,
            right: 56,
            transform: `translateY(${hookTranslateY}px) scale(${hookScale})`,
            transformOrigin: "top center",
            opacity: hookEntrance,
            textAlign: "center",
            zIndex: 10,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "12px 26px",
              borderRadius: 999,
              backgroundColor: "rgba(252, 234, 240, 0.14)",
              border: "1.5px solid rgba(244, 114, 182, 0.45)",
              color: "#F9A8D4",
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 0.6,
              textTransform: "uppercase",
              marginBottom: 24,
            }}
          >
            <span>✨</span>
            <span>{badgeText}</span>
          </div>

          <div
            style={{
              fontSize: 62,
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: -1.2,
              color: "#FFF5F8",
              textShadow: "0 10px 30px rgba(0,0,0,0.35)",
            }}
          >
            {hookLine1}{" "}
            <span
              style={{
                color: "#F472B6",
                background: "rgba(157, 23, 77, 0.35)",
                padding: "2px 16px",
                borderRadius: 16,
                display: "inline-block",
              }}
            >
              {hookHighlight}
            </span>
          </div>

          {frame < hookDurationFrames + 15 && (
            <div
              style={{
                marginTop: 28,
                fontSize: 32,
                fontWeight: 500,
                lineHeight: 1.4,
                color: "#FBCFE8",
                opacity: hookSubOpacity,
                maxWidth: 860,
                marginLeft: "auto",
                marginRight: "auto",
              }}
            >
              {hookSubtext}
            </div>
          )}
        </div>

        {/* WHATSAPP PHONE MOCKUP */}
        <div
          style={{
            position: "absolute",
            left: 56,
            right: 56,
            top: 0,
            transform: `translateY(${phoneTranslateY}px)`,
            opacity: phoneOpacity,
            borderRadius: 44,
            backgroundColor: "#EFEAE2",
            border: "6px solid rgba(255, 255, 255, 0.16)",
            boxShadow: "0 35px 80px rgba(0, 0, 0, 0.55)",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            height: 1470,
          }}
        >
          {/* WhatsApp Header */}
          <div
            style={{
              backgroundColor: "#075E54",
              padding: "26px 32px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              color: "#FFFFFF",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: "50%",
                  background:
                    "linear-gradient(135deg, #EC4899 0%, #9D174D 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 30,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  border: "3px solid rgba(255,255,255,0.8)",
                }}
              >
                S
              </div>
              <div>
                <div
                  style={{
                    fontSize: 30,
                    fontWeight: 800,
                    lineHeight: 1.15,
                  }}
                >
                  Sofia • {studioName}
                </div>
                <div
                  style={{
                    fontSize: 21,
                    fontWeight: 500,
                    color: "#A7F3D0",
                    marginTop: 4,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      backgroundColor: "#34D399",
                      display: "inline-block",
                    }}
                  />
                  {statusLabel}
                </div>
              </div>
            </div>

            <div
              style={{
                backgroundColor: "rgba(255,255,255,0.14)",
                padding: "8px 18px",
                borderRadius: 999,
                fontSize: 19,
                fontWeight: 700,
                color: "#ECFDF5",
              }}
            >
              IA 24h
            </div>
          </div>

          {/* Messages Area */}
          <div
            style={{
              flex: 1,
              padding: "30px 28px",
              display: "flex",
              flexDirection: "column",
              gap: 20,
              backgroundImage:
                "radial-gradient(rgba(0,0,0,0.04) 1.5px, transparent 0)",
              backgroundSize: "26px 26px",
            }}
          >
            {messages.map((msg, idx) => {
              const appearFrame = Math.round(msg.appearAtSec * fps);
              if (frame < appearFrame) return null;

              const bubbleSpring = spring({
                frame: frame - appearFrame,
                fps,
                config: { damping: 16, stiffness: 180 },
              });

              const translateY = interpolate(bubbleSpring, [0, 1], [32, 0]);
              const scale = interpolate(bubbleSpring, [0, 1], [0.92, 1]);
              const isClient = msg.sender === "client";

              return (
                <div
                  key={idx}
                  style={{
                    alignSelf: isClient ? "flex-start" : "flex-end",
                    maxWidth: "86%",
                    opacity: bubbleSpring,
                    transform: `translateY(${translateY}px) scale(${scale})`,
                    transformOrigin: isClient ? "bottom left" : "bottom right",
                  }}
                >
                  {msg.highlightBadge && (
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
                      {msg.highlightBadge}
                    </div>
                  )}

                  <div
                    style={{
                      backgroundColor: isClient ? "#FFFFFF" : "#D9FDD3",
                      color: "#111B21",
                      padding: "20px 24px",
                      borderRadius: 26,
                      borderTopLeftRadius: isClient ? 6 : 26,
                      borderTopRightRadius: isClient ? 26 : 6,
                      boxShadow: "0 4px 14px rgba(0, 0, 0, 0.08)",
                      fontSize: 27,
                      fontWeight: 600,
                      lineHeight: 1.36,
                    }}
                  >
                    <div>{msg.text}</div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "flex-end",
                        alignItems: "center",
                        gap: 6,
                        fontSize: 18,
                        fontWeight: 600,
                        color: "#667781",
                        marginTop: 6,
                      }}
                    >
                      <span>{msg.time}</span>
                      {!isClient && (
                        <span style={{ color: "#0284C7", fontWeight: 800 }}>
                          ✓✓
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Smart Agenda Action Confirmation Card */}
            {frame >= summaryStartFrame && (
              <div
                style={{
                  marginTop: "auto",
                  opacity: summaryProgress,
                  transform: `translateY(${interpolate(
                    summaryProgress,
                    [0, 1],
                    [40, 0]
                  )}px) scale(${interpolate(summaryProgress, [0, 1], [0.94, 1])})`,
                  borderRadius: 30,
                  background:
                    "linear-gradient(135deg, #9D174D 0%, #BE185D 100%)",
                  color: "#FFFFFF",
                  padding: "26px 30px",
                  boxShadow: "0 18px 40px rgba(157, 23, 77, 0.35)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ maxWidth: "66%" }}>
                  <div
                    style={{
                      fontSize: 19,
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: 1,
                      color: "#FBCFE8",
                    }}
                  >
                    {summaryCard.title}
                  </div>
                  <div
                    style={{
                      fontSize: 27,
                      fontWeight: 800,
                      marginTop: 6,
                      lineHeight: 1.25,
                    }}
                  >
                    {summaryCard.detail}
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.16)",
                    borderRadius: 22,
                    padding: "14px 22px",
                    textAlign: "right",
                  }}
                >
                  <div
                    style={{
                      fontSize: 17,
                      fontWeight: 700,
                      textTransform: "uppercase",
                      color: "#FCE7F3",
                    }}
                  >
                    {summaryCard.metricLabel}
                  </div>
                  <div
                    style={{
                      fontSize: 32,
                      fontWeight: 800,
                      marginTop: 2,
                    }}
                  >
                    {summaryCard.metricValue}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </AbsoluteFill>

      {/* FINAL CTA OVERLAY */}
      {frame >= ctaStartFrame - 5 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: "0 64px",
            opacity: ctaProgress,
            transform: `scale(${interpolate(ctaProgress, [0, 1], [0.9, 1])})`,
            zIndex: 30,
          }}
        >
          <div
            style={{
              width: "100%",
              borderRadius: 48,
              padding: "70px 52px",
              background:
                "linear-gradient(160deg, #FFF9FB 0%, #FCEEF3 100%)",
              color: "#3B1726",
              textAlign: "center",
              boxShadow: "0 40px 90px rgba(0, 0, 0, 0.65)",
              border: "4px solid #F9A8D4",
            }}
          >
            <div
              style={{
                display: "inline-block",
                padding: "12px 28px",
                borderRadius: 999,
                backgroundColor: "#FCEAF0",
                color: "#9D174D",
                fontSize: 24,
                fontWeight: 800,
                marginBottom: 28,
              }}
            >
              Sofia • Beleza & Estética
            </div>

            <div
              style={{
                fontSize: 56,
                fontWeight: 800,
                lineHeight: 1.14,
                letterSpacing: -1,
                color: "#3B1726",
              }}
            >
              {ctaHeadline}
            </div>

            <div
              style={{
                marginTop: 24,
                fontSize: 30,
                fontWeight: 600,
                color: "#6C4253",
                lineHeight: 1.35,
              }}
            >
              {ctaOffer}
            </div>

            <div
              style={{
                marginTop: 44,
                display: "inline-block",
                padding: "26px 48px",
                borderRadius: 999,
                backgroundColor: "#9D174D",
                color: "#FFFFFF",
                fontSize: 32,
                fontWeight: 800,
                boxShadow: "0 18px 36px rgba(157, 23, 77, 0.35)",
              }}
            >
              {ctaUrl}
            </div>

            <div
              style={{
                marginTop: 24,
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
