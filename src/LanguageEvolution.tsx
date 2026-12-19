import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type LanguageEvolutionProps = {
  audioSrc?: string;
  enableAudio?: boolean;
};

const VIEW_W = 1080;
const VIEW_H = 1920;
const CANVAS_W = 2400;
const CANVAS_H = 2600;

const COLORS = {
  bg: "#F6F2EA",
  surface: "#FFFDF9",
  ink: "#1E1D1A",
  muted: "#655F54",
  border: "#DDD5C7",
  accent: "#C4572D",
  accentSoft: "#F3DFD5",
  teal: "#2E6E6B",
  tealSoft: "#DCECEB",
  mountain: "#7E786B",
  sea: "#4F8394",
};

type CameraKeyframe = {
  frame: number;
  fx: number;
  fy: number;
  z: number;
};

// Beat mengikuti timestamp audio (24fps, total 974 frame = 40.57s)
// Pola: hold -> travel (14-24 frame) -> hold
const KEY_T: CameraKeyframe[] = [
  // Beat 1: Hook (0.0s - 4.4s)
  { frame: 0, fx: 1200, fy: 620, z: 1.06 },
  { frame: 92, fx: 1200, fy: 620, z: 1.08 },
  // Beat 2: Zaman dulu, tanpa internet/pesawat (4.4s - 7.8s)
  { frame: 112, fx: 1200, fy: 1050, z: 1.02 },
  { frame: 170, fx: 1200, fy: 1050, z: 1.02 },
  // Beat 3: Suku A ke gunung, Suku B ke pantai (7.8s - 12.0s)
  { frame: 192, fx: 1200, fy: 1470, z: 0.72 },
  { frame: 274, fx: 1200, fy: 1470, z: 0.72 },
  // Beat 4a: Suara beda di Suku A (12.0s - 14.5s)
  { frame: 294, fx: 720, fy: 1450, z: 1.05 },
  { frame: 334, fx: 720, fy: 1450, z: 1.05 },
  // Beat 4b: Sebut benda beda di Suku B (14.5s - 17.2s)
  { frame: 356, fx: 1680, fy: 1500, z: 1.05 },
  { frame: 396, fx: 1680, fy: 1500, z: 1.05 },
  // Beat 5: Ribuan tahun berevolusi (17.2s - 22.4s)
  { frame: 418, fx: 1200, fy: 1770, z: 0.75 },
  { frame: 522, fx: 1200, fy: 1770, z: 0.75 },
  // Beat 6: Payoff 7.000+ bahasa (22.4s - 27.0s)
  { frame: 544, fx: 1200, fy: 2150, z: 1.02 },
  { frame: 634, fx: 1200, fy: 2150, z: 1.02 },
  // Beat 7: Kreatif + CTA + stable end hold (27.0s - 40.57s)
  { frame: 658, fx: 1200, fy: 2160, z: 0.94 },
  { frame: 974, fx: 1200, fy: 2160, z: 0.935 },
];

const useCamera = (frame: number) => {
  const frames = KEY_T.map((k) => k.frame);
  const easing = Easing.inOut(Easing.cubic);
  const fx = interpolate(
    frame,
    frames,
    KEY_T.map((k) => k.fx),
    { easing, extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const fy = interpolate(
    frame,
    frames,
    KEY_T.map((k) => k.fy),
    { easing, extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const z = interpolate(
    frame,
    frames,
    KEY_T.map((k) => k.z),
    { easing, extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  return { fx, fy, z };
};

const cardStyle: React.CSSProperties = {
  backgroundColor: COLORS.surface,
  border: `2px solid ${COLORS.border}`,
  borderRadius: 28,
  boxShadow: "0 10px 28px rgba(30, 29, 26, 0.06)",
};

export const LanguageEvolutionVideo: React.FC<LanguageEvolutionProps> = ({
  audioSrc = "generated-audio.wav",
  enableAudio = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { fx, fy, z } = useCamera(frame);

  // Beat 1 entrance
  const hookIn = spring({ frame, fps, config: { damping: 18, stiffness: 120 } });

  // Beat 2 crossed-out icons
  const oldEraIn = spring({
    frame: frame - 108,
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  // Beat 3 tribes split travel (0 -> 1)
  const splitProgress = interpolate(frame, [196, 256], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tribeAX = interpolate(splitProgress, [0, 1], [1200, 720]);
  const tribeAY = interpolate(splitProgress, [0, 1], [1420, 1450]);
  const tribeBX = interpolate(splitProgress, [0, 1], [1200, 1680]);
  const tribeBY = interpolate(splitProgress, [0, 1], [1420, 1500]);

  // Beat 4 speech/object pills
  const soundAIn = spring({
    frame: frame - 294,
    fps,
    config: { damping: 16, stiffness: 130 },
  });
  const wordBIn = spring({
    frame: frame - 356,
    fps,
    config: { damping: 16, stiffness: 130 },
  });

  // Beat 5 timeline & evolution branches
  const yearsProgress = interpolate(frame, [418, 495], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const yearsCount = Math.round(yearsProgress * 5000);

  // Beat 6 language count
  const langProgress = interpolate(frame, [544, 616], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const langCount = Math.round(langProgress * 7000);

  // Beat 7 creative & CTA reveal
  const ctaIn = spring({
    frame: frame - 664,
    fps,
    config: { damping: 18, stiffness: 110 },
  });
  const creativeBadgeIn = spring({
    frame: frame - 712,
    fps,
    config: { damping: 18, stiffness: 110 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        fontFamily:
          'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        color: COLORS.ink,
        overflow: "hidden",
      }}
    >
      {enableAudio ? <Audio src={staticFile(audioSrc)} /> : null}

      {/* Kanvas Connected Camera Rig */}
      <div
        style={{
          position: "absolute",
          width: CANVAS_W,
          height: CANVAS_H,
          transform: `translate(${VIEW_W / 2 - fx}px, ${VIEW_H / 2 - fy}px) scale(${z})`,
          transformOrigin: `${fx}px ${fy}px`,
        }}
      >
        {/* Jalur penghubung statis */}
        <svg
          width={CANVAS_W}
          height={CANVAS_H}
          style={{ position: "absolute", inset: 0 }}
        >
          <path
            d="M 1200 760 L 1200 1420"
            stroke={COLORS.border}
            strokeWidth={6}
            strokeDasharray="12 12"
            fill="none"
          />
          <path
            d="M 1200 1420 Q 960 1370 720 1450"
            stroke={COLORS.accent}
            strokeWidth={6}
            fill="none"
            opacity={splitProgress}
          />
          <path
            d="M 1200 1420 Q 1440 1390 1680 1500"
            stroke={COLORS.teal}
            strokeWidth={6}
            fill="none"
            opacity={splitProgress}
          />
          <path
            d="M 720 1590 Q 920 1820 1200 1920"
            stroke={COLORS.border}
            strokeWidth={5}
            fill="none"
            opacity={yearsProgress}
          />
          <path
            d="M 1680 1620 Q 1480 1820 1200 1920"
            stroke={COLORS.border}
            strokeWidth={5}
            fill="none"
            opacity={yearsProgress}
          />
          <path
            d="M 1200 1760 L 1200 1980"
            stroke={COLORS.ink}
            strokeWidth={5}
            strokeDasharray="8 10"
            fill="none"
            opacity={yearsProgress}
          />
        </svg>

        {/* BEAT 1: Hook */}
        <div
          style={{
            position: "absolute",
            left: 780,
            top: 440,
            width: 840,
            textAlign: "center",
            opacity: hookIn,
            transform: `translateY(${interpolate(hookIn, [0, 1], [32, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "inline-block",
              padding: "10px 24px",
              borderRadius: 999,
              backgroundColor: COLORS.accentSoft,
              color: COLORS.accent,
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: 0.6,
              marginBottom: 24,
            }}
          >
            BAHASA DI BUMI
          </div>
          <h1
            style={{
              margin: 0,
              fontSize: 70,
              lineHeight: 1.12,
              fontWeight: 800,
              letterSpacing: -1.5,
            }}
          >
            Kenapa nggak pakai
            <br />
            <span style={{ color: COLORS.accent }}>satu bahasa</span> aja?
          </h1>
        </div>

        {/* BEAT 2: Zaman dulu */}
        <div
          style={{
            ...cardStyle,
            position: "absolute",
            left: 820,
            top: 900,
            width: 760,
            padding: "44px 48px",
            opacity: oldEraIn,
            transform: `scale(${interpolate(oldEraIn, [0, 1], [0.94, 1])})`,
          }}
        >
          <div
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: COLORS.muted,
              marginBottom: 28,
              textAlign: "center",
            }}
          >
            BAYANGIN ZAMAN DULU
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-around",
              alignItems: "center",
            }}
          >
            {/* Internet */}
            <div style={{ textAlign: "center" }}>
              <svg width={96} height={96} viewBox="0 0 96 96">
                <circle
                  cx={48}
                  cy={48}
                  r={40}
                  fill={COLORS.bg}
                  stroke={COLORS.border}
                  strokeWidth={3}
                />
                <path
                  d="M 28 46 Q 48 28 68 46"
                  fill="none"
                  stroke={COLORS.ink}
                  strokeWidth={5}
                  strokeLinecap="round"
                />
                <path
                  d="M 36 56 Q 48 45 60 56"
                  fill="none"
                  stroke={COLORS.ink}
                  strokeWidth={5}
                  strokeLinecap="round"
                />
                <circle cx={48} cy={66} r={4.5} fill={COLORS.ink} />
                <line
                  x1={22}
                  y1={22}
                  x2={74}
                  y2={74}
                  stroke={COLORS.accent}
                  strokeWidth={6}
                  strokeLinecap="round"
                />
              </svg>
              <div style={{ marginTop: 12, fontSize: 28, fontWeight: 600 }}>
                Nggak ada internet
              </div>
            </div>

            {/* Pesawat */}
            <div style={{ textAlign: "center" }}>
              <svg width={96} height={96} viewBox="0 0 96 96">
                <circle
                  cx={48}
                  cy={48}
                  r={40}
                  fill={COLORS.bg}
                  stroke={COLORS.border}
                  strokeWidth={3}
                />
                <path
                  d="M 24 52 L 72 36 L 56 68 L 46 56 Z"
                  fill={COLORS.ink}
                />
                <line
                  x1={22}
                  y1={22}
                  x2={74}
                  y2={74}
                  stroke={COLORS.accent}
                  strokeWidth={6}
                  strokeLinecap="round"
                />
              </svg>
              <div style={{ marginTop: 12, fontSize: 28, fontWeight: 600 }}>
                Nggak ada pesawat
              </div>
            </div>
          </div>
        </div>

        {/* Titik asal sebelum terpisah */}
        <div
          style={{
            position: "absolute",
            left: 1125,
            top: 1355,
            width: 150,
            textAlign: "center",
          }}
        >
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: 999,
              backgroundColor: COLORS.ink,
              margin: "0 auto 10px",
            }}
          />
          <div
            style={{ fontSize: 24, fontWeight: 700, color: COLORS.muted }}
          >
            Terpisah
          </div>
        </div>

        {/* Suku A -> Gunung */}
        <div
          style={{
            ...cardStyle,
            position: "absolute",
            left: 0,
            top: 0,
            width: 440,
            padding: "36px 34px",
            transform: `translate(${tribeAX - 220}px, ${tribeAY - 110}px)`,
            borderColor: COLORS.accent,
          }}
        >
          <svg
            width={110}
            height={72}
            viewBox="0 0 110 72"
            style={{ marginBottom: 14 }}
          >
            <polygon points="10,68 48,14 86,68" fill={COLORS.mountain} />
            <polygon points="48,14 60,31 48,26 36,31" fill={COLORS.surface} />
            <polygon points="56,68 82,28 106,68" fill="#9A9385" />
          </svg>
          <div style={{ fontSize: 38, fontWeight: 800, color: COLORS.accent }}>
            Suku A
          </div>
          <div style={{ fontSize: 26, color: COLORS.muted, marginTop: 4 }}>
            Pindah ke gunung
          </div>
          <div
            style={{
              marginTop: 22,
              padding: "14px 20px",
              borderRadius: 18,
              backgroundColor: COLORS.accentSoft,
              fontSize: 26,
              fontWeight: 700,
              color: COLORS.ink,
              opacity: soundAIn,
              transform: `translateY(${interpolate(soundAIn, [0, 1], [16, 0])}px)`,
            }}
          >
            Suara yang didenger beda
          </div>
        </div>

        {/* Suku B -> Pantai */}
        <div
          style={{
            ...cardStyle,
            position: "absolute",
            left: 0,
            top: 0,
            width: 440,
            padding: "36px 34px",
            transform: `translate(${tribeBX - 220}px, ${tribeBY - 110}px)`,
            borderColor: COLORS.teal,
          }}
        >
          <svg
            width={110}
            height={72}
            viewBox="0 0 110 72"
            style={{ marginBottom: 14 }}
          >
            <path
              d="M 8 44 Q 24 30 40 44 T 72 44 T 104 44 L 104 68 L 8 68 Z"
              fill={COLORS.sea}
            />
            <circle cx={82} cy={18} r={11} fill={COLORS.accent} />
          </svg>
          <div style={{ fontSize: 38, fontWeight: 800, color: COLORS.teal }}>
            Suku B
          </div>
          <div style={{ fontSize: 26, color: COLORS.muted, marginTop: 4 }}>
            Turun ke pantai
          </div>
          <div
            style={{
              marginTop: 22,
              padding: "14px 20px",
              borderRadius: 18,
              backgroundColor: COLORS.tealSoft,
              fontSize: 26,
              fontWeight: 700,
              color: COLORS.ink,
              opacity: wordBIn,
              transform: `translateY(${interpolate(wordBIn, [0, 1], [16, 0])}px)`,
            }}
          >
            Cara nyebut benda beda
          </div>
        </div>

        {/* BEAT 5: Ribuan tahun */}
        <div
          style={{
            position: "absolute",
            left: 880,
            top: 1730,
            width: 640,
            textAlign: "center",
            opacity: yearsProgress,
          }}
        >
          <div
            style={{
              display: "inline-block",
              padding: "16px 34px",
              borderRadius: 999,
              backgroundColor: COLORS.ink,
              color: COLORS.surface,
              fontSize: 34,
              fontWeight: 700,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            +{yearsCount.toLocaleString("id-ID")} tahun berlalu
          </div>
          <div
            style={{
              marginTop: 18,
              fontSize: 32,
              fontWeight: 700,
              color: COLORS.muted,
            }}
          >
            Bahasa berevolusi jadi beda-beda
          </div>
        </div>

        {/* BEAT 6 & 7: 7.000+ Bahasa + Kreatif + CTA */}
        <div
          style={{
            ...cardStyle,
            position: "absolute",
            left: 740,
            top: 1960,
            width: 920,
            padding: "56px 52px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: COLORS.muted,
              letterSpacing: 0.8,
            }}
          >
            SEKARANG DI DUNIA ADA LEBIH DARI
          </div>
          <div
            style={{
              fontSize: 132,
              lineHeight: 1.05,
              fontWeight: 800,
              color: COLORS.accent,
              fontVariantNumeric: "tabular-nums",
              marginTop: 12,
              marginBottom: 8,
            }}
          >
            {langCount.toLocaleString("id-ID")}+
          </div>
          <div style={{ fontSize: 44, fontWeight: 700 }}>
            bahasa yang berbeda
          </div>

          {/* Beat 7: Kreatif + CTA */}
          <div
            style={{
              marginTop: 40,
              paddingTop: 32,
              borderTop: `2px solid ${COLORS.border}`,
              opacity: ctaIn,
              transform: `translateY(${interpolate(ctaIn, [0, 1], [20, 0])}px)`,
            }}
          >
            <div
              style={{
                display: "inline-block",
                padding: "10px 24px",
                borderRadius: 999,
                backgroundColor: COLORS.tealSoft,
                color: COLORS.teal,
                fontSize: 28,
                fontWeight: 700,
                marginBottom: 20,
                opacity: creativeBadgeIn,
                transform: `scale(${interpolate(creativeBadgeIn, [0, 1], [0.92, 1])})`,
              }}
            >
              Bukti manusia itu kreatif banget
            </div>
            <div
              style={{
                fontSize: 38,
                fontWeight: 800,
                lineHeight: 1.25,
                marginBottom: 14,
              }}
            >
              Kalian paling sering ngomong pakai bahasa apa?
            </div>
            <div
              style={{
                fontSize: 30,
                fontWeight: 700,
                color: COLORS.accent,
              }}
            >
              Komen di bawah ↓
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
