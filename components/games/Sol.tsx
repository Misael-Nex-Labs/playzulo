"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { soundManager } from "@/lib/sounds";

interface SkySpot {
  x: number;
  y: number;
}

interface ShineBurst {
  id: number;
  x: number;
  y: number;
  rotationOffset: number;
}

type BirdPhase = "flying" | "landing" | "perched" | "taking-off";

interface SkyBird {
  id: number;
  direction: 1 | -1;
  y: number;
  scale: number;
  duration: number;
  delay: number;
  bodyColor: string;
  wingColor: string;
  flapDuration: number;
  phase: BirdPhase;
  landX: number;
  landY: number;
  landingDuration: number;
  exitY: number;
  takeoffDuration: number;
}

interface SkyPlane {
  id: number;
  direction: 1 | -1;
  y: number;
  duration: number;
  loopCount: number;
  isLooping: boolean;
  bodyColor: string;
  wingColor: string;
  strokeColor: string;
}

const PLANE_PALETTES = [
  { body: "#e0f7ff", wing: "#f8bbd0", stroke: "#7ea8c2" },
  { body: "#fff9c4", wing: "#d4e6a5", stroke: "#c9ab56" },
  { body: "#fde6ee", wing: "#ffe0b2", stroke: "#d48ba5" },
];

// Trajetória circular contínua (48 pontos) com tangente exata para um loop bem redondinho e suave
const PLANE_LOOP_STEPS = 48;
const PLANE_LOOP_RADIUS = 26;
const PLANE_LOOP_KEYFRAMES = (() => {
  const x: number[] = [];
  const y: number[] = [];
  const rotate: number[] = [];

  for (let i = 0; i <= PLANE_LOOP_STEPS; i++) {
    const u = i / PLANE_LOOP_STEPS;
    const eased = 0.65 * u + 0.35 * (0.5 - 0.5 * Math.cos(Math.PI * u));
    const theta = eased * Math.PI * 2;
    x.push(Math.round(Math.sin(theta) * PLANE_LOOP_RADIUS * 100) / 100);
    y.push(Math.round(-(1 - Math.cos(theta)) * PLANE_LOOP_RADIUS * 100) / 100);
    rotate.push(Math.round(-eased * 360 * 100) / 100);
  }

  return { x, y, rotate };
})();

// Posições distribuídas no céu com margens seguras para mobile (4:5) e desktop (16:9)
const SKY_SPOTS: SkySpot[] = [
  { x: 50, y: 36 },
  { x: 24, y: 26 },
  { x: 76, y: 26 },
  { x: 22, y: 50 },
  { x: 78, y: 48 },
  { x: 38, y: 23 },
  { x: 64, y: 44 },
];

const BIRD_PALETTES = [
  { body: "#8daec0", wing: "#7193a6" }, // Azul acinzentado suave
  { body: "#e7b0c2", wing: "#d490a6" }, // Rosa chá suave
  { body: "#a6ba7a", wing: "#8fa462" }, // Verde musgo claro
  { body: "#e8c49a", wing: "#d6ac7d" }, // Pêssego areia suave
];

const SUNBEAM_ANGLES = Array.from({ length: 12 }, (_, idx) => idx * 30);

const SPARKLE_SPECS = [
  { angle: 15, distance: 112, size: 18, color: "#fff9c4", delay: 0.04 },
  { angle: 52, distance: 132, size: 14, color: "#ffe0b2", delay: 0.1 },
  { angle: 88, distance: 118, size: 16, color: "#f8bbd0", delay: 0.06 },
  { angle: 128, distance: 136, size: 20, color: "#fff9c4", delay: 0.12 },
  { angle: 165, distance: 114, size: 14, color: "#ffe0b2", delay: 0.05 },
  { angle: 202, distance: 130, size: 18, color: "#fff9c4", delay: 0.11 },
  { angle: 238, distance: 116, size: 15, color: "#f8bbd0", delay: 0.08 },
  { angle: 276, distance: 134, size: 19, color: "#ffe0b2", delay: 0.04 },
  { angle: 314, distance: 120, size: 15, color: "#fff9c4", delay: 0.13 },
  { angle: 348, distance: 128, size: 16, color: "#ffe0b2", delay: 0.07 },
];

const MEADOW_FLOWERS = [
  { x: 20, y: 91, color: "#fff9c4", center: "#eab676", scale: 1, delay: 0 },
  { x: 29, y: 88, color: "#f8bbd0", center: "#fff9c4", scale: 0.85, delay: 0.8 },
  { x: 41, y: 93, color: "#ffe0b2", center: "#fff9c4", scale: 0.9, delay: 1.4 },
  { x: 54, y: 90, color: "#fff9c4", center: "#f8bbd0", scale: 0.85, delay: 0.4 },
  { x: 67, y: 93, color: "#f8bbd0", center: "#ffe0b2", scale: 0.95, delay: 1.1 },
  { x: 78, y: 90, color: "#fff9c4", center: "#eab676", scale: 1, delay: 0.3 },
];

function pickNextSkySpot(currentIndex: number): number {
  const current = SKY_SPOTS[currentIndex];
  const distantCandidates = SKY_SPOTS.map((spot, index) => ({
    index,
    distance: Math.hypot(spot.x - current.x, spot.y - current.y),
  })).filter((candidate) => candidate.index !== currentIndex && candidate.distance >= 26);

  const pool =
    distantCandidates.length > 0
      ? distantCandidates
      : SKY_SPOTS.map((_, index) => ({ index, distance: 1 })).filter(
          (candidate) => candidate.index !== currentIndex,
        );

  return pool[Math.floor(Math.random() * pool.length)].index;
}

function CloudSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 76" className={className} aria-hidden="true">
      <path
        d="M36 62 H144 C159 62 170 52 170 39 C170 27 160 18 148 18 C145 18 142 18.6 139 19.8 C134 9 122 3 108 3 C92 3 79 12 74 24 C70 21.5 65 20 59 20 C45 20 34 30 33 43 C23 44 16 50 16 56 C16 60 24 62 36 62 Z"
        fill="#ffffff"
        fillOpacity="0.78"
      />
      <path
        d="M38 62 H142 C154 62 163 56 166 49 C155 54 140 55 122 55 H54 C41 55 30 56 22 59 C26 61 31 62 38 62 Z"
        fill="#e3f3fc"
        fillOpacity="0.6"
      />
    </svg>
  );
}

function BirdSvg({
  bodyColor,
  wingColor,
  flapDuration,
  isPerched,
}: {
  bodyColor: string;
  wingColor: string;
  flapDuration: number;
  isPerched: boolean;
}) {
  return (
    <svg viewBox="0 0 64 48" className="h-full w-full overflow-visible" aria-hidden="true">
      {/* Patinhas suaves aparecem quando o pássaro pousa no gramado */}
      {isPerched && (
        <g stroke="#d29c64" strokeWidth="2.4" strokeLinecap="round" fill="none">
          <path d="M26 33 L25 42 M22 42 L29 42" />
          <path d="M34 33 L35 42 M32 42 L39 42" />
        </g>
      )}
      {/* Caudinha macia */}
      <path d="M12 24 L2 18 L6 27 Z" fill={wingColor} opacity="0.9" />
      {/* Corpo arredondado */}
      <ellipse cx="29" cy="24" rx="16" ry="11" fill={bodyColor} />
      {/* Cabeça */}
      <circle cx="44" cy="18" r="8.5" fill={bodyColor} />
      {/* Biquinho pêssego */}
      <path d="M51.5 16.5 L59 19 L51.5 21.5 Z" fill="#eab676" />
      {/* Bochechinha suave quando pousado */}
      {isPerched && <circle cx="44.5" cy="20.5" r="2.6" fill="#f8bbd0" opacity="0.85" />}
      {/* Olhinho zen */}
      <circle cx="46.5" cy="16.5" r="1.6" fill="#607d8b" />
      {/* Barriguinha clara */}
      <ellipse cx="31" cy="28" rx="10" ry="5.2" fill="#fffcf5" opacity="0.5" />
      {/* Asa fechada quando pousado ou batendo suavemente em voo */}
      {isPerched ? (
        <path
          d="M18 23 C23 20 33 21 36 26 C30 29 22 28 18 23 Z"
          fill={wingColor}
        />
      ) : (
        <motion.path
          fill={wingColor}
          initial={{ d: "M17 22 C21 8 34 7 37 21 C31 24 22 24 17 22 Z" }}
          animate={{
            d: [
              "M17 22 C21 8 34 7 37 21 C31 24 22 24 17 22 Z",
              "M17 23 C22 30 33 31 37 22 C31 24 22 24 17 23 Z",
              "M17 22 C21 8 34 7 37 21 C31 24 22 24 17 22 Z",
            ],
          }}
          transition={{ duration: flapDuration, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
    </svg>
  );
}

function PlaneSvg({
  bodyColor,
  wingColor,
  strokeColor,
}: {
  bodyColor: string;
  wingColor: string;
  strokeColor: string;
}) {
  return (
    <svg viewBox="0 0 112 50" className="h-full w-full overflow-visible" aria-hidden="true">
      {/* Rastro suave de nuvem distante atrás do avião */}
      <path
        d="M2 31 H18"
        stroke="#ffffff"
        strokeWidth="3.2"
        strokeLinecap="round"
        opacity="0.6"
      />
      <circle cx="10" cy="31" r="2.8" fill="#ffffff" opacity="0.5" />

      {/* Cauda vertical clássica de avião */}
      <path
        d="M28 24 L20 9 C19.5 8 20.5 7 22 7 H29 C30.5 7 31.5 8 32.5 9.5 L41 23 Z"
        fill={wingColor}
        stroke={strokeColor}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Asa traseira distante (leve profundidade acima da fuselagem) */}
      <path
        d="M54 22 L62 15 L70 15 L64 22 Z"
        fill={wingColor}
        stroke={strokeColor}
        strokeWidth="1.8"
        strokeLinejoin="round"
        opacity="0.85"
      />

      {/* Fuselagem clássica em perfil lateral (nariz arredondado e cauda afilada) */}
      <path
        d="M24 27 C24 24 31 22 44 21.5 H78 C89 21.5 99 25 103 30 C105 32.5 103 35.5 97 36.2 C86 37.5 52 37.2 34 34.5 C27 33.5 24 30.5 24 27 Z"
        fill={bodyColor}
        stroke={strokeColor}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Faixa lateral suave na fuselagem */}
      <path
        d="M32 32.2 H94"
        stroke={wingColor}
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.85"
      />

      {/* Janela da cabine (cockpit) na frente */}
      <path
        d="M84 24.2 H92 C95.5 24.2 98.5 26 100 28.4 H84 Z"
        fill="#cdebfa"
        stroke={strokeColor}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* Janelinhas redondas dos passageiros */}
      <circle cx="52" cy="27.2" r="2.3" fill="#fff9c4" stroke={strokeColor} strokeWidth="1.4" />
      <circle cx="60" cy="27.2" r="2.3" fill="#fff9c4" stroke={strokeColor} strokeWidth="1.4" />
      <circle cx="68" cy="27.2" r="2.3" fill="#fff9c4" stroke={strokeColor} strokeWidth="1.4" />
      <circle cx="76" cy="27.2" r="2.3" fill="#fff9c4" stroke={strokeColor} strokeWidth="1.4" />

      {/* Asa principal lateral inclinada para trás */}
      <path
        d="M52 33 L43 43 C42.5 44 43.2 45 44.5 45 H52.5 C54 45 55.2 44.3 56.2 43.2 L69 33 Z"
        fill={wingColor}
        stroke={strokeColor}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Pequena turbina arredondada sob a asa */}
      <rect
        x="52"
        y="36.5"
        width="10"
        height="4.8"
        rx="2.4"
        fill="#fffcf5"
        stroke={strokeColor}
        strokeWidth="1.6"
      />
    </svg>
  );
}

function SparkleMoteSvg({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 32 32" className="h-full w-full overflow-visible" aria-hidden="true">
      <path
        d="M16 2 C17.8 11.2 20.8 14.2 30 16 C20.8 17.8 17.8 20.8 16 30 C14.2 20.8 11.2 17.8 2 16 C11.2 14.2 14.2 11.2 16 2 Z"
        fill={color}
        stroke="#ffffff"
        strokeOpacity="0.7"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StorybookSunSvg({ isShining }: { isShining: boolean }) {
  return (
    <div
      className="pointer-events-none relative h-full w-full select-none"
      aria-hidden="true"
    >
      {/* Halo de luz suave centralizado ao redor do sol */}
      <motion.div
        className="absolute -inset-4 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 251, 224, 0.95) 0%, rgba(255, 224, 178, 0.58) 50%, rgba(255, 224, 178, 0) 74%)",
        }}
        animate={{
          scale: isShining ? 1.32 : [1, 1.06, 1],
          opacity: isShining ? 1 : [0.72, 0.9, 0.72],
        }}
        transition={
          isShining
            ? { duration: 0.65, ease: "easeOut" }
            : { duration: 4.6, repeat: Infinity, ease: "easeInOut" }
        }
      />

      {/* Coroa de 12 raios suaves girando perfeitamente centrada */}
      <motion.div
        className="absolute inset-0"
        animate={{
          rotate: 360,
          scale: isShining ? 1.14 : 1,
        }}
        transition={{
          rotate: { duration: 36, repeat: Infinity, ease: "linear" },
          scale: { duration: 0.65, ease: "easeOut" },
        }}
      >
        <svg viewBox="0 0 220 220" className="h-full w-full overflow-visible">
          {SUNBEAM_ANGLES.map((angle, idx) => {
            const isPrimary = idx % 2 === 0;
            return (
              <g key={angle} transform={`rotate(${angle} 110 110)`}>
                <path
                  d={
                    isPrimary
                      ? "M110 14 C118 26 120 42 110 52 C100 42 102 26 110 14 Z"
                      : "M110 25 C116 34 117 46 110 54 C103 46 104 34 110 25 Z"
                  }
                  fill={isPrimary ? "#ffe0b2" : "#fff5ba"}
                  stroke="#e5b066"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
              </g>
            );
          })}
        </svg>
      </motion.div>

      {/* Anel luminoso quente colado ao corpo do sol */}
      <motion.div
        className="absolute left-1/2 top-1/2 h-[54%] w-[54%] -translate-x-1/2 -translate-y-1/2 rounded-full border-[4px] border-[#fff9c4]"
        animate={{
          opacity: isShining ? 0.95 : 0.45,
          scale: isShining ? 1.12 : 1,
        }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      />

      {/* Corpo fofo e rosto acolhedor do sol */}
      <svg viewBox="0 0 220 220" className="relative z-10 h-full w-full overflow-visible">
        <defs>
          <radialGradient id="sun-body-grad" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#fffde6" />
            <stop offset="52%" stopColor="#ffe7ae" />
            <stop offset="100%" stopColor="#f3bf73" />
          </radialGradient>
        </defs>

        <circle
          cx="110"
          cy="110"
          r="50"
          fill="url(#sun-body-grad)"
          stroke="#e2a85c"
          strokeWidth="4.2"
        />

        {/* Brilho suave no topo esquerdo (acabamento lúdico de brinquedo) */}
        <ellipse
          cx="93"
          cy="86"
          rx="15"
          ry="8.5"
          transform="rotate(-24 93 86)"
          fill="#ffffff"
          fillOpacity="0.52"
        />

        {/* Bochechas rosa chá */}
        <circle
          cx="84"
          cy="120"
          r="7.5"
          fill="#f8bbd0"
          opacity={isShining ? 0.88 : 0.52}
        />
        <circle
          cx="136"
          cy="120"
          r="7.5"
          fill="#f8bbd0"
          opacity={isShining ? 0.88 : 0.52}
        />

        {/* Expressão acolhedora */}
        {isShining ? (
          <g stroke="#607d8b" strokeWidth="3.8" strokeLinecap="round" fill="none">
            {/* Olhinhos sorridentes arqueados */}
            <path d="M87 109 Q94 100 101 109" />
            <path d="M119 109 Q126 100 133 109" />
            {/* Sorriso radiante calmo */}
            <path d="M98 122 Q110 135 122 122" />
          </g>
        ) : (
          <g>
            <circle cx="94" cy="108" r="3.8" fill="#607d8b" />
            <circle cx="95.4" cy="106.5" r="1.2" fill="#fffcf5" />
            <circle cx="126" cy="108" r="3.8" fill="#607d8b" />
            <circle cx="127.4" cy="106.5" r="1.2" fill="#fffcf5" />
            <path
              d="M101 122 Q110 129 119 122"
              stroke="#607d8b"
              strokeWidth="3.2"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        )}
      </svg>
    </div>
  );
}

function SceneryMeadow({ isShining }: { isShining: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%] z-[5]" aria-hidden="true">
      {/* Colinas em camadas com árvores e flores suaves */}
      <svg
        viewBox="0 0 1200 320"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        {/* Colina distante suave */}
        <path
          d="M0 175 Q240 85 520 155 T1040 135 T1200 160 L1200 320 L0 320 Z"
          fill="#c9deb4"
          fillOpacity="0.72"
        />
        {/* Colina intermediária */}
        <path
          d="M0 210 Q320 120 660 188 T1200 178 L1200 320 L0 320 Z"
          fill="#b7ca85"
          fillOpacity="0.88"
        />
        {/* Colina principal em primeiro plano */}
        <path
          d="M0 238 Q280 185 620 228 T1200 212 L1200 320 L0 320 Z"
          fill="#a6b96d"
        />
        {/* Faixa de luz quente sobre o gramado quando o sol brilha */}
        <motion.path
          d="M0 242 Q280 188 620 230 T1200 214 L1200 264 Q840 245 520 258 T0 268 Z"
          fill="#fff9c4"
          animate={{ opacity: isShining ? 0.34 : 0.1 }}
          transition={{ duration: 0.85, ease: "easeInOut" }}
        />
      </svg>

      {/* Árvore esquerda suave */}
      <motion.div
        className="absolute bottom-[28%] left-[7%] h-20 w-16 origin-bottom sm:h-24 sm:w-20"
        animate={{ rotate: [-1.4, 1.4, -1.4] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 80 100" className="h-full w-full">
          <rect x="35" y="58" width="10" height="36" rx="5" fill="#bfa184" />
          <circle cx="40" cy="40" r="24" fill="#9fb56b" />
          <circle cx="26" cy="48" r="16" fill="#adc278" />
          <circle cx="54" cy="48" r="16" fill="#94aa60" />
          <circle cx="36" cy="30" r="12" fill="#bdd08a" opacity="0.7" />
        </svg>
      </motion.div>

      {/* Árvore direita suave */}
      <motion.div
        className="absolute bottom-[31%] right-[8%] h-16 w-14 origin-bottom sm:h-20 sm:w-16"
        animate={{ rotate: [1.2, -1.2, 1.2] }}
        transition={{ duration: 8.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 80 100" className="h-full w-full">
          <rect x="36" y="60" width="9" height="34" rx="4.5" fill="#bfa184" />
          <circle cx="40" cy="42" r="22" fill="#97ae63" />
          <circle cx="27" cy="49" r="14" fill="#a9be76" />
          <circle cx="53" cy="50" r="14" fill="#8ea45b" />
          <circle cx="35" cy="33" r="10" fill="#bcd08a" opacity="0.65" />
        </svg>
      </motion.div>

      {/* Florzinhas pastéis no gramado */}
      {MEADOW_FLOWERS.map((flower, idx) => (
        <motion.div
          key={idx}
          className="absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 sm:h-6 sm:w-6"
          style={{
            left: `${flower.x}%`,
            top: `${(flower.y - 64) * (100 / 36)}%`,
          }}
          animate={{
            rotate: [-4, 4, -4],
            scale: isShining ? flower.scale * 1.12 : flower.scale,
          }}
          transition={{
            rotate: { duration: 6 + (idx % 3), repeat: Infinity, ease: "easeInOut", delay: flower.delay },
            scale: { duration: 0.75, ease: "easeInOut" },
          }}
        >
          <svg viewBox="0 0 28 28" className="h-full w-full">
            <circle cx="14" cy="7" r="4.5" fill={flower.color} />
            <circle cx="20.5" cy="12" r="4.5" fill={flower.color} />
            <circle cx="18" cy="19.5" r="4.5" fill={flower.color} />
            <circle cx="10" cy="19.5" r="4.5" fill={flower.color} />
            <circle cx="7.5" cy="12" r="4.5" fill={flower.color} />
            <circle cx="14" cy="14" r="4" fill={flower.center} />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

export default function Sol() {
  const [spotIndex, setSpotIndex] = useState(0);
  const [isShining, setIsShining] = useState(false);
  const [bursts, setBursts] = useState<ShineBurst[]>([]);
  const [birds, setBirds] = useState<SkyBird[]>([]);
  const [plane, setPlane] = useState<SkyPlane | null>(null);
  const [touchCount, setTouchCount] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const burstIdRef = useRef(0);
  const birdIdRef = useRef(0);
  const planeIdRef = useRef(0);
  const touchCountRef = useRef(0);
  const lastTouchTimeRef = useRef(0);
  const spotIndexRef = useRef(0);
  const shineTimeoutRef = useRef<number | null>(null);
  const moveTimeoutRef = useRef<number | null>(null);
  const planeExitTimerRef = useRef<number | null>(null);
  const planeLoopTimerRef = useRef<number | null>(null);
  const activeTimersRef = useRef<Set<number>>(new Set());
  const birdTimersRef = useRef<Map<number, number>>(new Map());
  const hasSpawnedInitialFlockRef = useRef(false);
  const hasSpawnedInitialPlaneRef = useRef(false);

  const currentSpot = SKY_SPOTS[spotIndex];

  const scheduleManagedTimeout = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      activeTimersRef.current.delete(id);
      fn();
    }, ms);
    activeTimersRef.current.add(id);
    return id;
  }, []);

  const setBirdTimer = useCallback((birdId: number, fn: () => void, ms: number) => {
    const existing = birdTimersRef.current.get(birdId);
    if (existing !== undefined) {
      window.clearTimeout(existing);
    }
    const timerId = window.setTimeout(() => {
      birdTimersRef.current.delete(birdId);
      fn();
    }, ms);
    birdTimersRef.current.set(birdId, timerId);
  }, []);

  // Limpeza segura de todos os timers ao desmontar
  useEffect(() => {
    const timers = activeTimersRef.current;
    const birdTimers = birdTimersRef.current;
    return () => {
      if (shineTimeoutRef.current !== null) window.clearTimeout(shineTimeoutRef.current);
      if (moveTimeoutRef.current !== null) window.clearTimeout(moveTimeoutRef.current);
      if (planeExitTimerRef.current !== null) window.clearTimeout(planeExitTimerRef.current);
      if (planeLoopTimerRef.current !== null) window.clearTimeout(planeLoopTimerRef.current);
      timers.forEach((id) => window.clearTimeout(id));
      timers.clear();
      birdTimers.forEach((id) => window.clearTimeout(id));
      birdTimers.clear();
    };
  }, []);

  const spawnFlock = useCallback(() => {
    const direction: 1 | -1 = Math.random() > 0.5 ? 1 : -1;
    const flockSize = Math.random() > 0.7 ? 2 : 1;
    const baseY = 14 + Math.random() * 26;
    const baseDuration = 13 + Math.random() * 3;

    const newBirds: SkyBird[] = Array.from({ length: flockSize }, (_, idx) => {
      const palette = BIRD_PALETTES[Math.floor(Math.random() * BIRD_PALETTES.length)];
      return {
        id: birdIdRef.current++,
        direction,
        y: Math.max(12, Math.min(46, baseY + (idx === 0 ? 0 : -6))),
        scale: idx === 0 ? 1.02 : 0.86,
        duration: baseDuration + idx * 0.8,
        delay: idx * 0.85,
        bodyColor: palette.body,
        wingColor: palette.wing,
        flapDuration: 0.95 + Math.random() * 0.3,
        phase: "flying",
        landX: 50,
        landY: 82 + Math.random() * 5,
        landingDuration: 4,
        exitY: 16 + Math.random() * 18,
        takeoffDuration: 6.5,
      };
    });

    setBirds(newBirds);

    newBirds.forEach((bird) => {
      const flyOffMs = Math.ceil((bird.duration + bird.delay + 0.6) * 1000);
      setBirdTimer(
        bird.id,
        () => {
          setBirds((prev) => prev.filter((item) => item.id !== bird.id));
        },
        flyOffMs,
      );
    });
  }, [setBirdTimer]);

  // Sempre que o céu ficar sem pássaros, aguarda uma pausa calma antes do próximo bando
  useEffect(() => {
    if (birds.length > 0) return;

    const waitMs = hasSpawnedInitialFlockRef.current
      ? 10000 + Math.random() * 6000
      : 3200;

    const timer = window.setTimeout(() => {
      hasSpawnedInitialFlockRef.current = true;
      spawnFlock();
    }, waitMs);

    return () => window.clearTimeout(timer);
  }, [birds.length, spawnFlock]);

  // Aviãozinho pastel passando calmamente ao longe no céu de vez em quando
  const spawnPlane = useCallback(() => {
    const direction: 1 | -1 = Math.random() > 0.5 ? 1 : -1;
    const palette = PLANE_PALETTES[Math.floor(Math.random() * PLANE_PALETTES.length)];
    const duration = 24 + Math.random() * 5;
    const nextPlane: SkyPlane = {
      id: planeIdRef.current++,
      direction,
      y: 16 + Math.random() * 12,
      duration,
      loopCount: 0,
      isLooping: false,
      bodyColor: palette.body,
      wingColor: palette.wing,
      strokeColor: palette.stroke,
    };

    setPlane(nextPlane);

    if (planeExitTimerRef.current !== null) {
      window.clearTimeout(planeExitTimerRef.current);
    }
    planeExitTimerRef.current = window.setTimeout(() => {
      setPlane((current) => (current?.id === nextPlane.id ? null : current));
      planeExitTimerRef.current = null;
    }, Math.ceil((duration + 0.6) * 1000));
  }, []);

  useEffect(() => {
    if (plane !== null) return;

    const waitMs = hasSpawnedInitialPlaneRef.current
      ? 22000 + Math.random() * 14000
      : 9500;

    const timer = window.setTimeout(() => {
      hasSpawnedInitialPlaneRef.current = true;
      spawnPlane();
    }, waitMs);

    return () => window.clearTimeout(timer);
  }, [plane, spawnPlane]);

  const handlePlaneTap = () => {
    if (!plane || plane.isLooping) return;

    const targetId = plane.id;
    soundManager.playNumberSound(3);

    if (planeLoopTimerRef.current !== null) {
      window.clearTimeout(planeLoopTimerRef.current);
    }
    planeLoopTimerRef.current = window.setTimeout(() => {
      setPlane((latest) =>
        latest && latest.id === targetId ? { ...latest, isLooping: false } : latest,
      );
      planeLoopTimerRef.current = null;
    }, 1880);

    setPlane((current) =>
      current && current.id === targetId
        ? {
            ...current,
            isLooping: true,
            loopCount: current.loopCount + 1,
          }
        : current,
    );
  };

  const handleBirdTap = (bird: SkyBird, element: HTMLButtonElement | null) => {
    soundManager.playStarChime(5 + (bird.id % 3));

    if (bird.phase !== "flying") return;

    // Descobre a posição atual do pássaro para descer no mesmo ritmo calmo do voo
    let currentXPercent = 50;
    let currentYPercent = bird.y;
    if (element && containerRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect();
      const birdRect = element.getBoundingClientRect();
      if (containerRect.width > 0 && containerRect.height > 0) {
        const centerX = birdRect.left + birdRect.width / 2 - containerRect.left;
        const centerY = birdRect.top + birdRect.height / 2 - containerRect.top;
        currentXPercent = (centerX / containerRect.width) * 100;
        currentYPercent = (centerY / containerRect.height) * 100;
      }
    }

    // Planagem diagonal suave no sentido do voo até o gramado, mantendo a mesma velocidade do voo
    const landX = Math.max(16, Math.min(84, currentXPercent + bird.direction * 20));
    const flightSpeedPerSec = 124 / bird.duration; // ~8% a 9.5% por segundo
    const descentDistance = Math.hypot(landX - currentXPercent, bird.landY - currentYPercent);
    const landingDuration = Math.max(3.0, Math.min(5.2, descentDistance / (flightSpeedPerSec * 1.35)));

    const remainingDistance = Math.hypot(
      (bird.direction === 1 ? 112 : -12) - landX,
      bird.exitY - bird.landY,
    );
    const takeoffDuration = Math.max(5.5, Math.min(10.5, remainingDistance / (flightSpeedPerSec * 1.15)));

    setBirds((prev) =>
      prev.map((item) =>
        item.id === bird.id
          ? {
              ...item,
              phase: "landing",
              landX,
              landingDuration,
              takeoffDuration,
            }
          : item,
      ),
    );

    // 1) Desce no mesmo ritmo suave batendo as asas até tocar o gramado
    setBirdTimer(
      bird.id,
      () => {
        setBirds((prev) =>
          prev.map((item) =>
            item.id === bird.id ? { ...item, phase: "perched" } : item,
          ),
        );

        // 2) Descansa um pouquinho no gramado (~3.2s) e depois volta a voar
        setBirdTimer(
          bird.id,
          () => {
            setBirds((prev) =>
              prev.map((item) =>
                item.id === bird.id ? { ...item, phase: "taking-off" } : item,
              ),
            );

            // 3) Sai suavemente da tela
            setBirdTimer(
              bird.id,
              () => {
                setBirds((prev) => prev.filter((item) => item.id !== bird.id));
              },
              Math.ceil((takeoffDuration + 0.5) * 1000),
            );
          },
          3200,
        );
      },
      Math.ceil(landingDuration * 1000),
    );
  };

  const activateSun = () => {
    const now = Date.now();
    if (now - lastTouchTimeRef.current < 260) return;
    lastTouchTimeRef.current = now;

    const noteIdx = touchCountRef.current;
    touchCountRef.current += 1;
    setTouchCount(touchCountRef.current);
    soundManager.playStarChime(noteIdx);

    const activeSpot = SKY_SPOTS[spotIndexRef.current];
    const burstId = burstIdRef.current++;
    const newBurst: ShineBurst = {
      id: burstId,
      x: activeSpot.x,
      y: activeSpot.y,
      rotationOffset: (noteIdx * 15) % 45,
    };

    setIsShining(true);
    setBursts((prev) => [...prev.slice(-3), newBurst]);

    scheduleManagedTimeout(() => {
      setBursts((prev) => prev.filter((item) => item.id !== burstId));
    }, 1500);

    if (moveTimeoutRef.current !== null) {
      window.clearTimeout(moveTimeoutRef.current);
    }
    // Um instante de brilho pleno no local tocado antes de deslizar suavemente para um novo lugar
    moveTimeoutRef.current = window.setTimeout(() => {
      const nextSpot = pickNextSkySpot(spotIndexRef.current);
      spotIndexRef.current = nextSpot;
      setSpotIndex(nextSpot);
      moveTimeoutRef.current = null;
    }, 480);

    if (shineTimeoutRef.current !== null) {
      window.clearTimeout(shineTimeoutRef.current);
    }
    shineTimeoutRef.current = window.setTimeout(() => {
      setIsShining(false);
      shineTimeoutRef.current = null;
    }, 1400);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      activateSun();
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#b7ddf5] via-[#daf3ff] to-[#fdf6df] text-zen-gray select-none"
      style={{ touchAction: "none" }}
      aria-label="Céu azul sereno com colinas, nuvens e pássaros. Toque no sol para fazê-lo brilhar ou nos pássaros para vê-los pousar no gramado."
    >
      {/* Brilho atmosférico dinâmico que acompanha o sol e aquece o céu ao toque */}
      <motion.div
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: "62%",
          aspectRatio: "1 / 1",
          background:
            "radial-gradient(circle, rgba(255, 249, 196, 0.78) 0%, rgba(255, 224, 178, 0.42) 38%, rgba(255, 224, 178, 0) 72%)",
        }}
        animate={{
          left: `${currentSpot.x}%`,
          top: `${currentSpot.y}%`,
          scale: isShining ? 1.55 : 1,
          opacity: isShining ? 1 : 0.62,
        }}
        transition={{
          left: { duration: 1.25, ease: "easeInOut" },
          top: { duration: 1.25, ease: "easeInOut" },
          scale: { duration: 0.75, ease: "easeOut" },
          opacity: { duration: 0.75, ease: "easeOut" },
        }}
        aria-hidden="true"
      />

      {/* Véu dourado suave sobre todo o céu durante o brilho */}
      <motion.div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#fff9c4]/45 via-[#ffe0b2]/20 to-transparent"
        animate={{ opacity: isShining ? 1 : 0 }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
        aria-hidden="true"
      />

      {/* Nuvens fofas em camadas flutuando devagar */}
      <div className="pointer-events-none absolute inset-0 z-[2]" aria-hidden="true">
        <motion.div
          className="absolute left-[4%] top-[12%] w-28 opacity-85 sm:w-40"
          animate={{ x: [0, 26, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        >
          <CloudSvg className="h-auto w-full" />
        </motion.div>

        <motion.div
          className="absolute right-[7%] top-[16%] w-24 opacity-80 sm:w-36"
          animate={{ x: [0, -24, 0] }}
          transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        >
          <CloudSvg className="h-auto w-full" />
        </motion.div>

        <motion.div
          className="absolute left-[34%] top-[8%] w-20 opacity-55 sm:w-28"
          animate={{ x: [0, 18, 0] }}
          transition={{ duration: 32, repeat: Infinity, ease: "easeInOut" }}
        >
          <CloudSvg className="h-auto w-full" />
        </motion.div>

        <motion.div
          className="absolute right-[24%] top-[44%] w-20 opacity-50 sm:w-28"
          animate={{ x: [0, -16, 0] }}
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        >
          <CloudSvg className="h-auto w-full" />
        </motion.div>
      </div>

      {/* Pássaros passando calmamente pelo céu — clicáveis para pousar no gramado */}
      <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
        <AnimatePresence>
          {birds.map((bird) => {
            const isPerched = bird.phase === "perched";
            const isLanding = bird.phase === "landing";
            const isTakingOff = bird.phase === "taking-off";

            const animateProps = isLanding
              ? {
                  left: `${bird.landX}%`,
                  top: `${bird.landY}%`,
                  opacity: 1,
                  y: [0, -5, 2, -4, 0],
                  rotate: bird.direction === 1 ? 22 : -22,
                }
              : isPerched
                ? {
                    left: `${bird.landX}%`,
                    top: `${bird.landY}%`,
                    opacity: 1,
                    y: [0, -3, 0],
                    rotate: 0,
                  }
                : isTakingOff
                  ? {
                      left: bird.direction === 1 ? "112%" : "-12%",
                      top: `${bird.exitY}%`,
                      opacity: [1, 1, 0],
                      y: [0, -8, 4, -6, 0],
                      rotate: bird.direction === 1 ? -14 : 14,
                    }
                  : {
                      left: bird.direction === 1 ? "112%" : "-12%",
                      top: `${bird.y}%`,
                      opacity: [0, 0.96, 0.96, 0],
                      y: [0, -9, 5, -7, 2, -6, 0],
                      rotate: 0,
                    };

            const transitionProps = isLanding
              ? {
                  left: { duration: bird.landingDuration, ease: "easeInOut" as const },
                  top: { duration: bird.landingDuration, ease: "easeInOut" as const },
                  opacity: { duration: 0.4, ease: "easeOut" as const },
                  y: { duration: bird.landingDuration, ease: "easeInOut" as const },
                  rotate: { duration: 0.6, ease: "easeInOut" as const },
                }
              : isPerched
                ? {
                    y: { duration: 1.8, repeat: Infinity, ease: "easeInOut" as const },
                    rotate: { duration: 0.45, ease: "easeOut" as const },
                    left: { duration: 0.4, ease: "easeOut" as const },
                    top: { duration: 0.4, ease: "easeOut" as const },
                  }
                : isTakingOff
                  ? {
                      left: { duration: bird.takeoffDuration, ease: "easeInOut" as const },
                      top: { duration: bird.takeoffDuration, ease: "easeOut" as const },
                      opacity: {
                        duration: bird.takeoffDuration,
                        times: [0, 0.86, 1],
                        ease: "easeInOut" as const,
                      },
                      y: { duration: bird.takeoffDuration, ease: "easeInOut" as const },
                      rotate: { duration: 0.6, ease: "easeOut" as const },
                    }
                  : {
                      left: { duration: bird.duration, delay: bird.delay, ease: "linear" as const },
                      top: { duration: 0.4, ease: "easeOut" as const },
                      opacity: {
                        duration: bird.duration,
                        delay: bird.delay,
                        times: [0, 0.08, 0.92, 1],
                        ease: "easeInOut" as const,
                      },
                      y: {
                        duration: bird.duration,
                        delay: bird.delay,
                        ease: "easeInOut" as const,
                      },
                    };

            return (
              <motion.button
                key={bird.id}
                type="button"
                aria-label={
                  isPerched
                    ? "Pássaro descansando no gramado"
                    : "Toque no pássaro para vê-lo pousar no chão"
                }
                className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full p-2 focus:outline-none focus-visible:ring-4 focus-visible:ring-zen-green/60"
                style={{
                  width: `${68 * bird.scale}px`,
                  height: `${54 * bird.scale}px`,
                  touchAction: "none",
                }}
                initial={{
                  left: bird.direction === 1 ? "-12%" : "112%",
                  top: `${bird.y}%`,
                  opacity: 0,
                  rotate: 0,
                }}
                animate={animateProps}
                exit={{ opacity: 0 }}
                whileTap={{ scale: 0.96 }}
                transition={transitionProps}
                onClick={(event) => {
                  if (event.detail === 0) {
                    handleBirdTap(bird, event.currentTarget);
                  }
                }}
                onPointerDown={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  if (event.pointerType === "touch") return;
                  handleBirdTap(bird, event.currentTarget);
                }}
                onTouchStart={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  handleBirdTap(bird, event.currentTarget);
                }}
              >
                <div
                  className="h-full w-full"
                  style={{ transform: bird.direction === -1 ? "scaleX(-1)" : undefined }}
                >
                  <BirdSvg
                    bodyColor={bird.bodyColor}
                    wingColor={bird.wingColor}
                    flapDuration={bird.flapDuration}
                    isPerched={isPerched}
                  />
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>

        {/* Aviãozinho pastel ao longe — menor, mais lento e faz um loop suave ao tocar */}
        <AnimatePresence>
          {plane && (
            <motion.button
              key={plane.id}
              type="button"
              aria-label="Toque no avião para vê-lo fazer um loop suave no céu"
              className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full p-2.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-zen-green/60"
              style={{
                top: `${plane.y}%`,
                width: "76px",
                height: "46px",
                touchAction: "none",
              }}
              initial={{
                left: plane.direction === 1 ? "-12%" : "112%",
                opacity: 0,
              }}
              animate={{
                left: plane.direction === 1 ? "112%" : "-12%",
                opacity: [0, 0.88, 0.88, 0],
              }}
              exit={{ opacity: 0 }}
              transition={{
                left: { duration: plane.duration, ease: "linear" },
                opacity: {
                  duration: plane.duration,
                  times: [0, 0.08, 0.92, 1],
                  ease: "easeInOut",
                },
              }}
              onClick={(event) => {
                if (event.detail === 0) handlePlaneTap();
              }}
              onPointerDown={(event) => {
                event.preventDefault();
                event.stopPropagation();
                if (event.pointerType === "touch") return;
                handlePlaneTap();
              }}
              onTouchStart={(event) => {
                event.preventDefault();
                event.stopPropagation();
                handlePlaneTap();
              }}
            >
              <div
                className="h-full w-full"
                style={{ transform: plane.direction === -1 ? "scaleX(-1)" : undefined }}
              >
                <motion.div
                  key={`plane-loop-${plane.loopCount}-${plane.isLooping ? "loop" : "cruise"}`}
                  className="h-full w-full"
                  initial={false}
                  animate={
                    plane.isLooping
                      ? PLANE_LOOP_KEYFRAMES
                      : {
                          x: 0,
                          y: [0, -5, 0],
                          rotate: [0, -1.5, 1.5, 0],
                        }
                  }
                  transition={
                    plane.isLooping
                      ? { duration: 1.85, ease: "linear" }
                      : { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
                  }
                >
                  <PlaneSvg
                    bodyColor={plane.bodyColor}
                    wingColor={plane.wingColor}
                    strokeColor={plane.strokeColor}
                  />
                </motion.div>
              </div>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Colinas, árvores e flores suaves */}
      <SceneryMeadow isShining={isShining} />

      {/* Explosões luminosas de brilho ancoradas onde o sol foi tocado */}
      <div className="pointer-events-none absolute inset-0 z-[15]" aria-hidden="true">
        <AnimatePresence>
          {bursts.map((burst) => (
            <div
              key={burst.id}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${burst.x}%`, top: `${burst.y}%` }}
            >
              {/* Onda de calor luminoso radial */}
              <motion.div
                className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-52 sm:w-52"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255, 252, 214, 0.92) 0%, rgba(255, 224, 178, 0.62) 45%, rgba(255, 224, 178, 0) 75%)",
                }}
                initial={{ opacity: 0, scale: 0.45 }}
                animate={{ opacity: [0, 0.95, 0], scale: [0.45, 2.25, 2.65] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.25, ease: "easeOut" }}
              />

              {/* Anel luminoso externo suave */}
              <motion.div
                className="absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full border-[5px] border-[#fff9c4]/90 shadow-[0_0_24px_rgba(255,224,178,0.85)]"
                initial={{ opacity: 0.85, scale: 0.45 }}
                animate={{ opacity: 0, scale: 2.35 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.15, ease: "easeOut" }}
              />

              {/* Segundo anel dourado defasado */}
              <motion.div
                className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border-[4px] border-[#ffe0b2]/90"
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: [0, 0.85, 0], scale: [0.4, 1.85, 2.1] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.1, delay: 0.12, ease: "easeOut" }}
              />

              {/* Feixes de raios solares se expandindo */}
              {SUNBEAM_ANGLES.map((angle, idx) => {
                const totalAngle = angle + burst.rotationOffset;
                const rad = (totalAngle * Math.PI) / 180;
                const isLong = idx % 2 === 0;
                const travel = isLong ? 128 : 96;
                return (
                  <motion.span
                    key={angle}
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                    style={{
                      width: isLong ? 10 : 7,
                      height: isLong ? 42 : 28,
                      background: isLong
                        ? "linear-gradient(to top, rgba(255,224,178,0.2), rgba(255,249,196,0.98))"
                        : "linear-gradient(to top, rgba(255,224,178,0.15), rgba(255,224,178,0.95))",
                      boxShadow: "0 0 12px rgba(255, 232, 168, 0.7)",
                    }}
                    initial={{
                      opacity: 0,
                      x: Math.cos(rad) * 44,
                      y: Math.sin(rad) * 44,
                      rotate: totalAngle + 90,
                      scaleY: 0.4,
                    }}
                    animate={{
                      opacity: [0, 0.95, 0],
                      x: Math.cos(rad) * travel,
                      y: Math.sin(rad) * travel,
                      rotate: totalAngle + 90,
                      scaleY: [0.4, 1.15, 0.75],
                    }}
                    transition={{ duration: 1.05, ease: "easeOut" }}
                  />
                );
              })}

              {/* Brilhos flutuantes (estrelinhas de luz) */}
              {SPARKLE_SPECS.map((sparkle, idx) => {
                const rad = ((sparkle.angle + burst.rotationOffset) * Math.PI) / 180;
                return (
                  <motion.div
                    key={idx}
                    className="absolute left-1/2 top-1/2"
                    style={{
                      width: sparkle.size,
                      height: sparkle.size,
                      marginLeft: -sparkle.size / 2,
                      marginTop: -sparkle.size / 2,
                    }}
                    initial={{
                      opacity: 0,
                      x: Math.cos(rad) * 48,
                      y: Math.sin(rad) * 48,
                      scale: 0.4,
                      rotate: 0,
                    }}
                    animate={{
                      opacity: [0, 0.95, 0],
                      x: Math.cos(rad) * sparkle.distance,
                      y: Math.sin(rad) * sparkle.distance - 10,
                      scale: [0.4, 1.02, 0.55],
                      rotate: idx % 2 === 0 ? 35 : -35,
                    }}
                    transition={{
                      duration: 1.25,
                      delay: sparkle.delay,
                      ease: "easeOut",
                    }}
                  >
                    <SparkleMoteSvg color={sparkle.color} />
                  </motion.div>
                );
              })}
            </div>
          ))}
        </AnimatePresence>
      </div>

      {/* Sol interativo que brilha e muda de lugar suavemente */}
      <motion.div
        className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
        initial={{
          left: `${SKY_SPOTS[0].x}%`,
          top: `${SKY_SPOTS[0].y}%`,
          opacity: 0,
          scale: 0.85,
        }}
        animate={{
          left: `${currentSpot.x}%`,
          top: `${currentSpot.y}%`,
          opacity: 1,
          scale: 1,
        }}
        transition={{
          left: { duration: 1.25, ease: "easeInOut" },
          top: { duration: 1.25, ease: "easeInOut" },
          opacity: { duration: 0.7, ease: "easeOut" },
          scale: { duration: 0.7, ease: "easeOut" },
        }}
      >
        <motion.button
          type="button"
          aria-label="Toque no sol para fazê-lo brilhar e mudar de lugar no céu"
          className="relative flex h-40 w-40 cursor-pointer items-center justify-center rounded-full focus:outline-none focus-visible:ring-4 focus-visible:ring-zen-green/60 sm:h-48 sm:w-48 md:h-52 md:w-52"
          style={{
            touchAction: "none",
            filter: isShining
              ? "drop-shadow(0 0 26px rgba(255, 224, 150, 0.95))"
              : "drop-shadow(0 8px 18px rgba(226, 174, 108, 0.32))",
          }}
          animate={{
            y: [0, -7, 0],
            scale: isShining ? [1, 1.02, 1] : [1, 1.015, 1],
          }}
          whileTap={{ scale: 0.97 }}
          transition={{
            y: { duration: 4.8, repeat: Infinity, ease: "easeInOut" },
            scale: isShining
              ? { duration: 0.85, ease: "easeInOut" }
              : { duration: 4.8, repeat: Infinity, ease: "easeInOut" },
          }}
          onPointerDown={(event) => {
            event.preventDefault();
            if (event.pointerType === "touch") return;
            activateSun();
          }}
          onTouchStart={(event) => {
            event.preventDefault();
            activateSun();
          }}
          onKeyDown={handleKeyDown}
        >
          <StorybookSunSvg isShining={isShining} />
        </motion.button>
      </motion.div>

      <p className="sr-only" aria-live="polite">
        {touchCount === 0
          ? "Toque no sol para ver seus raios brilharem e vê-lo passear pelo céu."
          : `O sol brilhou e mudou de lugar ${touchCount} ${touchCount === 1 ? "vez" : "vezes"}.`}
      </p>
    </div>
  );
}
