import React from "react";
import {
  AbsoluteFill,
  Audio,
  Composition,
  Easing,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

/**
 * Letakkan file audio hasil unggahan di folder `public/` proyek Remotion
 * dengan nama berikut, atau sesuaikan nilai `AUDIO_FILE` ini.
 */
export const AUDIO_FILE = "Generated Audio December 19, 2026 - 2_01PM.wav";

export const VIDEO_FPS = 24;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const VIDEO_DURATION_SEC = 51; // audio ~49.59 dtk + jeda hold akhir
export const VIDEO_DURATION_FRAMES = Math.round(VIDEO_DURATION_SEC * VIDEO_FPS);

const COLORS = {
  bg: "#F6F2EA",
  surface: "#EFEAE0",
  ink: "#1E1C19",
  muted: "#6F6A60",
  line: "#D4CCC0",
  accent: "#B84A39", // satu aksen flat (terakota)
};

const FONT_STACK =
  '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const secToFrame = (sec: number, fps: number) => Math.round(sec * fps);

const useBeatFade = (durationInFrames: number, enterFrames = 10, exitFrames = 10) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, enterFrames], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const exit = interpolate(
    frame,
    [Math.max(enterFrames + 1, durationInFrames - exitFrames), durationInFrames],
    [1, 0],
    {
      ...CLAMP,
      easing: Easing.in(Easing.cubic),
    }
  );
  return Math.min(enter, exit);
};

const ProgressRail: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = interpolate(frame, [0, durationInFrames - 1], [0, 1], CLAMP);

  return (
    <div
      style={{
        position: "absolute",
        top: 92,
        left: 88,
        right: 88,
        height: 4,
        backgroundColor: COLORS.line,
        borderRadius: 2,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: COLORS.ink,
          transformOrigin: "left center",
          transform: `scaleX(${progress})`,
        }}
      />
    </div>
  );
};

/**
 * Beat 1 (0.0s - 5.2s)
 * "Awalnya terasa membantu. Bikin tenang, bikin fokus."
 */
const SceneAwalnya: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = useBeatFade(durationInFrames, 12, 12);

  const settle = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 90, mass: 1 },
  });

  const focusScale = interpolate(
    frame,
    [secToFrame(2.2, fps), secToFrame(3.8, fps)],
    [1, 0.86],
    { ...CLAMP, easing: Easing.inOut(Easing.cubic) }
  );

  const secondTextOpacity = interpolate(
    frame,
    [secToFrame(2.0, fps), secToFrame(2.6, fps)],
    [0, 1],
    CLAMP
  );
  const secondTextY = interpolate(
    frame,
    [secToFrame(2.0, fps), secToFrame(2.6, fps)],
    [20, 0],
    { ...CLAMP, easing: Easing.out(Easing.cubic) }
  );

  return (
    <AbsoluteFill
      style={{
        opacity,
        justifyContent: "center",
        alignItems: "center",
        padding: "0 96px",
        fontFamily: FONT_STACK,
      }}
    >
      <svg
        width={460}
        height={460}
        viewBox="0 0 460 460"
        style={{
          marginBottom: 88,
          transform: `scale(${interpolate(settle, [0, 1], [0.82, 1]) * focusScale})`,
        }}
      >
        <circle
          cx={230}
          cy={230}
          r={186}
          fill="none"
          stroke={COLORS.line}
          strokeWidth={2}
        />
        <circle
          cx={230}
          cy={230}
          r={126}
          fill={COLORS.surface}
          stroke={COLORS.ink}
          strokeWidth={3}
        />
        <circle cx={230} cy={230} r={22} fill={COLORS.ink} />
      </svg>

      <div
        style={{
          fontSize: 64,
          fontWeight: 600,
          lineHeight: 1.18,
          color: COLORS.ink,
          textAlign: "center",
          letterSpacing: "-0.025em",
          transform: `translateY(${interpolate(settle, [0, 1], [24, 0])}px)`,
        }}
      >
        Awalnya terasa membantu.
      </div>

      <div
        style={{
          marginTop: 28,
          fontSize: 38,
          fontWeight: 400,
          color: COLORS.muted,
          textAlign: "center",
          letterSpacing: "-0.01em",
          opacity: secondTextOpacity,
          transform: `translateY(${secondTextY}px)`,
        }}
      >
        Bikin tenang · Bikin fokus
      </div>
    </AbsoluteFill>
  );
};

/**
 * Beat 2 (5.2s - 14.0s)
 * "Begitu dihisap, nikotin sampai ke otak dalam hitungan detik,
 * dan memicu lonjakan dopamin sementara."
 */
const SceneLonjakan: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = useBeatFade(durationInFrames, 10, 12);

  // Fase 1: kurva naik cepat ke otak (0 - 3.6 dtk lokal)
  const travel = interpolate(
    frame,
    [secToFrame(0.6, fps), secToFrame(3.4, fps)],
    [0, 1],
    { ...CLAMP, easing: Easing.inOut(Easing.cubic) }
  );

  // Fase 2: lonjakan dopamin lalu turun (3.8 - 8.4 dtk lokal)
  const spikeDraw = interpolate(
    frame,
    [secToFrame(3.8, fps), secToFrame(6.8, fps)],
    [0, 1],
    { ...CLAMP, easing: Easing.out(Easing.cubic) }
  );

  const showSpike = interpolate(
    frame,
    [secToFrame(3.6, fps), secToFrame(4.3, fps)],
    [0, 1],
    CLAMP
  );

  const spikeLabelOpacity = interpolate(
    frame,
    [secToFrame(4.4, fps), secToFrame(5.2, fps)],
    [0, 1],
    CLAMP
  );

  // Posisi titik naik menuju otak
  const dotY = interpolate(travel, [0, 1], [340, 82]);
  const dotOpacity = interpolate(
    frame,
    [secToFrame(0.4, fps), secToFrame(0.8, fps), secToFrame(3.5, fps), secToFrame(4.0, fps)],
    [0, 1, 1, 0],
    CLAMP
  );

  const curvePathLength = 880;
  const spikeDashOffset = curvePathLength * (1 - spikeDraw);

  return (
    <AbsoluteFill
      style={{
        opacity,
        justifyContent: "center",
        alignItems: "center",
        padding: "0 88px",
        fontFamily: FONT_STACK,
      }}
    >
      <div
        style={{
          fontSize: 28,
          fontWeight: 500,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: COLORS.muted,
          marginBottom: 40,
        }}
      >
        Dalam hitungan detik
      </div>

      {/* Visual utama: jalur menuju otak -> lonjakan dopamin */}
      <div
        style={{
          position: "relative",
          width: 780,
          height: 460,
          marginBottom: 64,
        }}
      >
        {/* Jalur vertikal ke otak */}
        <svg
          width={780}
          height={460}
          viewBox="0 0 780 460"
          style={{
            position: "absolute",
            inset: 0,
            opacity: 1 - showSpike * 0.85,
          }}
        >
          <line
            x1={390}
            y1={360}
            x2={390}
            y2={96}
            stroke={COLORS.line}
            strokeWidth={4}
            strokeDasharray="10 12"
          />
          <circle
            cx={390}
            cy={80}
            r={44}
            fill={COLORS.surface}
            stroke={COLORS.ink}
            strokeWidth={3}
          />
          <circle cx={390} cy={368} r={10} fill={COLORS.muted} />
          <circle
            cx={390}
            cy={dotY}
            r={16}
            fill={COLORS.accent}
            opacity={dotOpacity}
          />
        </svg>

        {/* Kurva lonjakan dopamin sementara */}
        <svg
          width={780}
          height={460}
          viewBox="0 0 780 460"
          style={{
            position: "absolute",
            inset: 0,
            opacity: showSpike,
          }}
        >
          {/* Garis baseline */}
          <line
            x1={60}
            y1={330}
            x2={720}
            y2={330}
            stroke={COLORS.line}
            strokeWidth={3}
          />
          <path
            d="M 60 330 L 180 330 C 250 330, 270 110, 350 110 C 430 110, 480 280, 560 330 L 720 330"
            fill="none"
            stroke={COLORS.accent}
            strokeWidth={7}
            strokeLinecap="round"
            strokeDasharray={curvePathLength}
            strokeDashoffset={spikeDashOffset}
          />
          <text
            x={350}
            y={72}
            textAnchor="middle"
            fill={COLORS.ink}
            fontSize={28}
            fontWeight={600}
            fontFamily={FONT_STACK}
            opacity={spikeLabelOpacity}
          >
            Dopamin naik sementara
          </text>
          <text
            x={60}
            y={374}
            fill={COLORS.muted}
            fontSize={24}
            fontFamily={FONT_STACK}
          >
            Baseline
          </text>
        </svg>
      </div>

      <div
        style={{
          fontSize: 56,
          fontWeight: 600,
          lineHeight: 1.2,
          color: COLORS.ink,
          textAlign: "center",
          letterSpacing: "-0.02em",
        }}
      >
        Nikotin sampai ke otak
      </div>
      <div
        style={{
          marginTop: 24,
          fontSize: 36,
          color: COLORS.muted,
          textAlign: "center",
          opacity: spikeLabelOpacity,
        }}
      >
        Memicu lonjakan sesaat
      </div>
    </AbsoluteFill>
  );
};

/**
 * Beat 3 (14.0s - 24.4s)
 * "Lama-kelamaan, otak beradaptasi. Efek nyamannya memudar,
 * dan yang muncul saat nikotin turun justru rasa gelisah."
 */
const SceneAdaptasi: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = useBeatFade(durationInFrames, 10, 12);

  const adaptDraw = interpolate(
    frame,
    [secToFrame(0.6, fps), secToFrame(3.8, fps)],
    [0, 1],
    { ...CLAMP, easing: Easing.inOut(Easing.cubic) }
  );

  const dipDraw = interpolate(
    frame,
    [secToFrame(4.2, fps), secToFrame(7.8, fps)],
    [0, 1],
    { ...CLAMP, easing: Easing.inOut(Easing.cubic) }
  );

  const gelisahOpacity = interpolate(
    frame,
    [secToFrame(6.4, fps), secToFrame(7.4, fps)],
    [0, 1],
    CLAMP
  );

  const pathFirstLen = 600;
  const pathAdaptLen = 960;

  return (
    <AbsoluteFill
      style={{
        opacity,
        justifyContent: "center",
        alignItems: "center",
        padding: "0 88px",
        fontFamily: FONT_STACK,
      }}
    >
      <div
        style={{
          fontSize: 28,
          fontWeight: 500,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: COLORS.muted,
          marginBottom: 40,
        }}
      >
        Otak beradaptasi
      </div>

      <svg
        width={780}
        height={480}
        viewBox="0 0 780 480"
        style={{ marginBottom: 60 }}
      >
        {/* Garis netral / baseline */}
        <line
          x1={60}
          y1={260}
          x2={720}
          y2={260}
          stroke={COLORS.line}
          strokeWidth={3}
        />

        {/* Kurva awal (memudar) */}
        <path
          d="M 60 260 C 120 260, 150 96, 210 96 C 270 96, 300 260, 360 260"
          fill="none"
          stroke={COLORS.line}
          strokeWidth={5}
          strokeLinecap="round"
          strokeDasharray={pathFirstLen}
          strokeDashoffset={pathFirstLen * (1 - adaptDraw)}
        />

        {/* Kurva adaptasi -> puncak mengecil -> turun ke bawah baseline */}
        <path
          d="M 280 260 C 330 260, 360 185, 415 185 C 470 185, 505 380, 590 380 C 645 380, 680 375, 720 370"
          fill="none"
          stroke={COLORS.accent}
          strokeWidth={7}
          strokeLinecap="round"
          strokeDasharray={pathAdaptLen}
          strokeDashoffset={pathAdaptLen * (1 - dipDraw)}
        />

        <text
          x={210}
          y={70}
          textAnchor="middle"
          fill={COLORS.muted}
          fontSize={24}
          fontFamily={FONT_STACK}
          opacity={adaptDraw}
        >
          Awalnya tinggi
        </text>

        <text
          x={415}
          y={156}
          textAnchor="middle"
          fill={COLORS.ink}
          fontSize={26}
          fontWeight={500}
          fontFamily={FONT_STACK}
          opacity={dipDraw}
        >
          Memudar
        </text>

        <text
          x={590}
          y={426}
          textAnchor="middle"
          fill={COLORS.accent}
          fontSize={30}
          fontWeight={600}
          fontFamily={FONT_STACK}
          opacity={gelisahOpacity}
        >
          Rasa gelisah
        </text>
      </svg>

      <div
        style={{
          fontSize: 56,
          fontWeight: 600,
          lineHeight: 1.2,
          color: COLORS.ink,
          textAlign: "center",
          letterSpacing: "-0.02em",
        }}
      >
        Efek nyaman memudar
      </div>
      <div
        style={{
          marginTop: 24,
          fontSize: 36,
          color: COLORS.accent,
          fontWeight: 500,
          textAlign: "center",
          opacity: gelisahOpacity,
        }}
      >
        Saat turun, muncul rasa gelisah
      </div>
    </AbsoluteFill>
  );
};

/**
 * Beat 4 (24.4s - 30.2s)
 * "Rokok tidak lagi memberi lega, hanya menghentikan rasa tidak nyaman."
 */
const SceneSiklus: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = useBeatFade(durationInFrames, 10, 10);

  const rotate = interpolate(
    frame,
    [0, durationInFrames],
    [0, 320],
    { ...CLAMP, easing: Easing.inOut(Easing.sine) }
  );

  const noteOpacity = interpolate(
    frame,
    [secToFrame(1.4, fps), secToFrame(2.4, fps)],
    [0, 1],
    CLAMP
  );

  return (
    <AbsoluteFill
      style={{
        opacity,
        justifyContent: "center",
        alignItems: "center",
        padding: "0 88px",
        fontFamily: FONT_STACK,
      }}
    >
      <div
        style={{
          position: "relative",
          width: 480,
          height: 480,
          marginBottom: 76,
        }}
      >
        {/* Garis batas normal */}
        <svg width={480} height={480} viewBox="0 0 480 480">
          <line
            x1={20}
            y1={146}
            x2={460}
            y2={146}
            stroke={COLORS.ink}
            strokeWidth={3}
            strokeDasharray="8 8"
          />
          <text
            x={240}
            y={122}
            textAnchor="middle"
            fill={COLORS.ink}
            fontSize={24}
            fontWeight={500}
            fontFamily={FONT_STACK}
          >
            Batas normal
          </text>

          {/* Lingkaran siklus berada di bawah batas normal */}
          <g transform={`translate(240 296) rotate(${rotate})`}>
            <circle
              cx={0}
              cy={0}
              r={136}
              fill="none"
              stroke={COLORS.line}
              strokeWidth={12}
            />
            <path
              d="M 0 -136 A 136 136 0 0 1 118 68"
              fill="none"
              stroke={COLORS.accent}
              strokeWidth={12}
              strokeLinecap="round"
            />
            <circle cx={0} cy={-136} r={14} fill={COLORS.accent} />
          </g>
        </svg>
      </div>

      <div
        style={{
          fontSize: 54,
          fontWeight: 600,
          lineHeight: 1.22,
          color: COLORS.ink,
          textAlign: "center",
          letterSpacing: "-0.02em",
        }}
      >
        Tidak lagi memberi lega
      </div>
      <div
        style={{
          marginTop: 26,
          fontSize: 36,
          color: COLORS.muted,
          textAlign: "center",
          lineHeight: 1.38,
          opacity: noteOpacity,
        }}
      >
        Hanya menghentikan
        <br />
        rasa tidak nyaman
      </div>
    </AbsoluteFill>
  );
};

/**
 * Beat 5 (30.2s - 40.0s)
 * "Di balik siklus itu, pembuluh darah menyempit, jantung bekerja lebih keras,
 * dan kapasitas napas perlahan menurun."
 */
const SceneDampakTubuh: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = useBeatFade(durationInFrames, 10, 12);

  // Item 1: Pembuluh darah menyempit
  const item1In = interpolate(
    frame,
    [secToFrame(0.6, fps), secToFrame(1.4, fps)],
    [0, 1],
    CLAMP
  );
  const narrowAmount = interpolate(
    frame,
    [secToFrame(1.2, fps), secToFrame(3.0, fps)],
    [0, 1],
    { ...CLAMP, easing: Easing.inOut(Easing.cubic) }
  );

  // Item 2: Jantung bekerja lebih keras
  const item2In = interpolate(
    frame,
    [secToFrame(3.1, fps), secToFrame(3.9, fps)],
    [0, 1],
    CLAMP
  );
  const pulse =
    1 +
    Math.pow(
      Math.max(0, Math.sin((frame / fps) * Math.PI * 3.8)),
      4
    ) *
      0.16;

  // Item 3: Kapasitas napas menurun
  const item3In = interpolate(
    frame,
    [secToFrame(5.6, fps), secToFrame(6.4, fps)],
    [0, 1],
    CLAMP
  );
  const breathProgress = interpolate(
    frame,
    [secToFrame(6.0, fps), secToFrame(8.8, fps)],
    [1, 0.36],
    { ...CLAMP, easing: Easing.inOut(Easing.cubic) }
  );
  const ringCircumference = 2 * Math.PI * 38;

  const rowStyle = (progress: number): React.CSSProperties => ({
    display: "flex",
    alignItems: "center",
    width: "100%",
    padding: "38px 40px",
    backgroundColor: COLORS.surface,
    border: `1.5px solid ${COLORS.line}`,
    borderRadius: 24,
    marginBottom: 28,
    opacity: progress,
    transform: `translateY(${interpolate(progress, [0, 1], [24, 0])}px)`,
  });

  return (
    <AbsoluteFill
      style={{
        opacity,
        justifyContent: "center",
        alignItems: "center",
        padding: "0 88px",
        fontFamily: FONT_STACK,
      }}
    >
      <div
        style={{
          fontSize: 28,
          fontWeight: 500,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: COLORS.muted,
          marginBottom: 44,
          alignSelf: "flex-start",
        }}
      >
        Di balik siklus itu
      </div>

      {/* 1. Pembuluh darah menyempit */}
      <div style={rowStyle(item1In)}>
        <svg width={108} height={108} viewBox="0 0 108 108" style={{ flexShrink: 0 }}>
          <rect
            x={10}
            y={18}
            width={88}
            height={22}
            rx={6}
            fill={COLORS.ink}
            style={{
              transformOrigin: "54px 18px",
              transform: `scaleY(${interpolate(narrowAmount, [0, 1], [1, 1.55])})`,
            }}
          />
          <rect
            x={10}
            y={68}
            width={88}
            height={22}
            rx={6}
            fill={COLORS.ink}
            style={{
              transformOrigin: "54px 90px",
              transform: `scaleY(${interpolate(narrowAmount, [0, 1], [1, 1.55])})`,
            }}
          />
          <line
            x1={10}
            y1={54}
            x2={98}
            y2={54}
            stroke={COLORS.accent}
            strokeWidth={4}
            strokeLinecap="round"
          />
        </svg>
        <div style={{ marginLeft: 32 }}>
          <div style={{ fontSize: 40, fontWeight: 600, color: COLORS.ink }}>
            Pembuluh darah menyempit
          </div>
        </div>
      </div>

      {/* 2. Jantung bekerja lebih keras */}
      <div style={rowStyle(item2In)}>
        <svg
          width={108}
          height={108}
          viewBox="0 0 108 108"
          style={{
            flexShrink: 0,
            transform: `scale(${item2In > 0 ? pulse : 1})`,
          }}
        >
          <path
            d="M54 84 C54 84 20 62 20 39 C20 27 29 20 40 20 C46 20 51 24 54 29 C57 24 62 20 68 20 C79 20 88 27 88 39 C88 62 54 84 54 84 Z"
            fill={COLORS.accent}
          />
        </svg>
        <div style={{ marginLeft: 32 }}>
          <div style={{ fontSize: 40, fontWeight: 600, color: COLORS.ink }}>
            Jantung bekerja lebih keras
          </div>
        </div>
      </div>

      {/* 3. Kapasitas napas menurun */}
      <div style={{ ...rowStyle(item3In), marginBottom: 0 }}>
        <svg width={108} height={108} viewBox="0 0 108 108" style={{ flexShrink: 0 }}>
          <circle
            cx={54}
            cy={54}
            r={38}
            fill="none"
            stroke={COLORS.line}
            strokeWidth={10}
          />
          <circle
            cx={54}
            cy={54}
            r={38}
            fill="none"
            stroke={COLORS.ink}
            strokeWidth={10}
            strokeLinecap="round"
            strokeDasharray={ringCircumference}
            strokeDashoffset={ringCircumference * (1 - breathProgress)}
            transform="rotate(-90 54 54)"
          />
        </svg>
        <div style={{ marginLeft: 32 }}>
          <div style={{ fontSize: 40, fontWeight: 600, color: COLORS.ink }}>
            Kapasitas napas menurun
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Beat 6 (40.0s - 51.0s)
 * "Kecanduan bukan sekedar soal kurang niat.
 * Ini siklus kimia yang butuh waktu, dan bisa diputus pelan-pelan."
 */
const ScenePutusSiklus: React.FC<{ durationInFrames: number }> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = interpolate(frame, [0, 14], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });

  // Cincin siklus terbuka/putus pelan-pelan
  const breakProgress = interpolate(
    frame,
    [secToFrame(4.2, fps), secToFrame(7.8, fps)],
    [0, 1],
    { ...CLAMP, easing: Easing.inOut(Easing.cubic) }
  );

  const line2Opacity = interpolate(
    frame,
    [secToFrame(3.2, fps), secToFrame(4.2, fps)],
    [0, 1],
    CLAMP
  );
  const line3Opacity = interpolate(
    frame,
    [secToFrame(6.2, fps), secToFrame(7.2, fps)],
    [0, 1],
    CLAMP
  );

  const leftGapOffset = interpolate(breakProgress, [0, 1], [0, 105]);
  const rightGapOffset = interpolate(breakProgress, [0, 1], [0, 105]);
  const arcHalfLen = 370;

  return (
    <AbsoluteFill
      style={{
        opacity: enter,
        justifyContent: "center",
        alignItems: "center",
        padding: "0 92px",
        fontFamily: FONT_STACK,
      }}
    >
      <svg
        width={420}
        height={360}
        viewBox="0 0 420 360"
        style={{ marginBottom: 72 }}
      >
        {/* Busur kiri dan kanan memisah untuk menggambarkan siklus terputus */}
        <path
          d="M 210 60 A 120 120 0 0 0 210 300"
          fill="none"
          stroke={COLORS.ink}
          strokeWidth={12}
          strokeLinecap="round"
          strokeDasharray={arcHalfLen}
          strokeDashoffset={leftGapOffset}
        />
        <path
          d="M 210 60 A 120 120 0 0 1 210 300"
          fill="none"
          stroke={COLORS.accent}
          strokeWidth={12}
          strokeLinecap="round"
          strokeDasharray={arcHalfLen}
          strokeDashoffset={rightGapOffset}
        />
        {/* Titik pusat tenang */}
        <circle
          cx={210}
          cy={180}
          r={interpolate(breakProgress, [0, 1], [10, 18])}
          fill={COLORS.ink}
          opacity={interpolate(breakProgress, [0, 1], [0.25, 1])}
        />
      </svg>

      <div
        style={{
          fontSize: 54,
          fontWeight: 600,
          lineHeight: 1.24,
          color: COLORS.ink,
          textAlign: "center",
          letterSpacing: "-0.02em",
        }}
      >
        Bukan sekadar
        <br />
        soal kurang niat.
      </div>

      <div
        style={{
          marginTop: 36,
          fontSize: 38,
          color: COLORS.muted,
          textAlign: "center",
          lineHeight: 1.4,
          opacity: line2Opacity,
        }}
      >
        Ini siklus kimia yang butuh waktu
      </div>

      <div
        style={{
          marginTop: 22,
          fontSize: 42,
          fontWeight: 600,
          color: COLORS.accent,
          textAlign: "center",
          opacity: line3Opacity,
        }}
      >
        dan bisa diputus pelan-pelan.
      </div>
    </AbsoluteFill>
  );
};

export const SiklusNikotin: React.FC = () => {
  const { fps } = useVideoConfig();

  const b1 = 0;
  const b2 = secToFrame(5.2, fps);
  const b3 = secToFrame(14.0, fps);
  const b4 = secToFrame(24.4, fps);
  const b5 = secToFrame(30.2, fps);
  const b6 = secToFrame(40.0, fps);
  const end = secToFrame(VIDEO_DURATION_SEC, fps);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <Audio src={staticFile(AUDIO_FILE)} />
      <ProgressRail />

      <Sequence from={b1} durationInFrames={b2 - b1} layout="none">
        <SceneAwalnya durationInFrames={b2 - b1} />
      </Sequence>

      <Sequence from={b2} durationInFrames={b3 - b2} layout="none">
        <SceneLonjakan durationInFrames={b3 - b2} />
      </Sequence>

      <Sequence from={b3} durationInFrames={b4 - b3} layout="none">
        <SceneAdaptasi durationInFrames={b4 - b3} />
      </Sequence>

      <Sequence from={b4} durationInFrames={b5 - b4} layout="none">
        <SceneSiklus durationInFrames={b5 - b4} />
      </Sequence>

      <Sequence from={b5} durationInFrames={b6 - b5} layout="none">
        <SceneDampakTubuh durationInFrames={b6 - b5} />
      </Sequence>

      <Sequence from={b6} durationInFrames={end - b6} layout="none">
        <ScenePutusSiklus durationInFrames={end - b6} />
      </Sequence>
    </AbsoluteFill>
  );
};

/**
 * Daftarkan komposisi ini di file `src/Root.tsx` proyek Remotion kamu.
 */
export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SiklusNikotin"
      component={SiklusNikotin}
      durationInFrames={VIDEO_DURATION_FRAMES}
      fps={VIDEO_FPS}
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
    />
  );
};
