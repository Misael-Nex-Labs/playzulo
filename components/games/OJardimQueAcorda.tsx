"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { soundManager } from "@/lib/sounds";

type FlowerVariant = "daisy" | "tulip" | "blossom" | "sunflower" | "cosmos";

interface FlowerPalette {
  petal: string;
  petalLight: string;
  stroke: string;
  center: string;
}

interface Flower {
  id: number;
  x: number;
  y: number;
  size: number;
  variant: FlowerVariant;
  palette: FlowerPalette;
  stemHeight: number;
  swayDuration: number;
  swayDelay: number;
  pulse: number;
}

interface PollenBurst {
  id: number;
  x: number;
  y: number;
  color: string;
}

interface ButterflySpot {
  x: number;
  y: number;
}

const BUTTERFLY_1_WAYPOINTS: ButterflySpot[] = [
  { x: 22, y: 26 },
  { x: 44, y: 20 },
  { x: 32, y: 34 },
  { x: 18, y: 28 },
];

const BUTTERFLY_2_WAYPOINTS: ButterflySpot[] = [
  { x: 74, y: 32 },
  { x: 54, y: 24 },
  { x: 68, y: 38 },
  { x: 80, y: 28 },
];

const FLOWER_PALETTES: FlowerPalette[] = [
  { petal: "#f8bbd0", petalLight: "#fde4ed", stroke: "#d48ba5", center: "#fff5b8" }, // Rosa chá
  { petal: "#ffe0b2", petalLight: "#fff2db", stroke: "#d8a35c", center: "#fff9c4" }, // Amarelo pêssego
  { petal: "#fff6bd", petalLight: "#fffce3", stroke: "#d8c063", center: "#f0b974" }, // Creme solar
  { petal: "#cfeafa", petalLight: "#ebf7fe", stroke: "#88b9d4", center: "#fff5b8" }, // Azul céu
  { petal: "#e5d2ed", petalLight: "#f5ecf9", stroke: "#b796c7", center: "#fff6bd" }, // Lavanda pastel
  { petal: "#ffd2c2", petalLight: "#ffece5", stroke: "#d69882", center: "#fff9c4" }, // Coral suave
];

const FLOWER_VARIANTS: FlowerVariant[] = [
  "daisy",
  "tulip",
  "blossom",
  "sunflower",
  "cosmos",
];

// Flores iniciais sutis e determinísticas para o jardim já abrir vivo e acolhedor
const INITIAL_FLOWERS: Flower[] = [
  {
    id: -3,
    x: 22,
    y: 74,
    size: 76,
    variant: "blossom",
    palette: FLOWER_PALETTES[0],
    stemHeight: 46,
    swayDuration: 6.4,
    swayDelay: 0.2,
    pulse: 0,
  },
  {
    id: -2,
    x: 76,
    y: 72,
    size: 80,
    variant: "daisy",
    palette: FLOWER_PALETTES[2],
    stemHeight: 50,
    swayDuration: 7.1,
    swayDelay: 0.9,
    pulse: 0,
  },
  {
    id: -1,
    x: 62,
    y: 82,
    size: 68,
    variant: "tulip",
    palette: FLOWER_PALETTES[1],
    stemHeight: 40,
    swayDuration: 6.0,
    swayDelay: 1.5,
    pulse: 0,
  },
];

const POLLEN_OFFSETS = [
  { dx: -26, dy: -32, size: 8, delay: 0 },
  { dx: 24, dy: -36, size: 7, delay: 0.06 },
  { dx: -8, dy: -46, size: 9, delay: 0.03 },
  { dx: 32, dy: -16, size: 6, delay: 0.1 },
  { dx: -32, dy: -14, size: 6, delay: 0.08 },
];

const MAX_FLOWERS = 24;

function CloudSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 76" className={className} aria-hidden="true">
      <path
        d="M36 62 H144 C159 62 170 52 170 39 C170 27 160 18 148 18 C145 18 142 18.6 139 19.8 C134 9 122 3 108 3 C92 3 79 12 74 24 C70 21.5 65 20 59 20 C45 20 34 30 33 43 C23 44 16 50 16 56 C16 60 24 62 36 62 Z"
        fill="#ffffff"
        fillOpacity="0.82"
      />
      <path
        d="M38 62 H142 C154 62 163 56 166 49 C155 54 140 55 122 55 H54 C41 55 30 56 22 59 C26 61 31 62 38 62 Z"
        fill="#e8f5fc"
        fillOpacity="0.55"
      />
    </svg>
  );
}

function ButterflySvg({
  wingColor,
  accentColor,
  excited = false,
}: {
  wingColor: string;
  accentColor: string;
  excited?: boolean;
}) {
  const flapDuration = excited ? 0.52 : 1.15;

  return (
    <svg viewBox="0 0 56 46" className="h-full w-full overflow-visible" aria-hidden="true">
      {/* Asas batendo suavemente via morph de path */}
      <motion.path
        fill={wingColor}
        stroke={accentColor}
        strokeWidth="1.8"
        strokeLinejoin="round"
        initial={{
          d: "M28 24 C18 8 4 12 8 24 C10 31 20 30 28 26 Z",
        }}
        animate={{
          d: [
            "M28 24 C18 8 4 12 8 24 C10 31 20 30 28 26 Z",
            "M28 24 C22 14 14 16 16 24 C17 29 23 29 28 26 Z",
            "M28 24 C18 8 4 12 8 24 C10 31 20 30 28 26 Z",
          ],
        }}
        transition={{ duration: flapDuration, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.path
        fill={wingColor}
        stroke={accentColor}
        strokeWidth="1.8"
        strokeLinejoin="round"
        initial={{
          d: "M28 24 C38 8 52 12 48 24 C46 31 36 30 28 26 Z",
        }}
        animate={{
          d: [
            "M28 24 C38 8 52 12 48 24 C46 31 36 30 28 26 Z",
            "M28 24 C34 14 42 16 40 24 C39 29 33 29 28 26 Z",
            "M28 24 C38 8 52 12 48 24 C46 31 36 30 28 26 Z",
          ],
        }}
        transition={{ duration: flapDuration, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Corpinho e anteninhas */}
      <ellipse cx="28" cy="25" rx="2.6" ry="9" fill="#607d8b" />
      <path d="M26.5 17 Q22 11 19 12" fill="none" stroke="#607d8b" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M29.5 17 Q34 11 37 12" fill="none" stroke="#607d8b" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function FlowerHeadSvg({
  variant,
  palette,
}: {
  variant: FlowerVariant;
  palette: FlowerPalette;
}) {
  switch (variant) {
    case "daisy":
      return (
        <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible" aria-hidden="true">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 50 50)`}>
              <ellipse
                cx="50"
                cy="24"
                rx="11.5"
                ry="19"
                fill={palette.petal}
                stroke={palette.stroke}
                strokeWidth="2.4"
              />
              <ellipse cx="48" cy="20" rx="4.5" ry="8" fill={palette.petalLight} opacity="0.65" />
            </g>
          ))}
          <circle cx="50" cy="50" r="16" fill={palette.center} stroke={palette.stroke} strokeWidth="2.6" />
          <circle cx="45" cy="45" r="4.2" fill="#ffffff" opacity="0.55" />
        </svg>
      );

    case "tulip":
      return (
        <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible" aria-hidden="true">
          {/* Pétala central ao fundo */}
          <path
            d="M50 16 C64 26 68 50 50 74 C32 50 36 26 50 16 Z"
            fill={palette.petalLight}
            stroke={palette.stroke}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          {/* Pétala esquerda */}
          <path
            d="M25 26 C20 56 32 78 50 80 C44 62 42 42 25 26 Z"
            fill={palette.petal}
            stroke={palette.stroke}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          {/* Pétala direita */}
          <path
            d="M75 26 C80 56 68 78 50 80 C56 62 58 42 75 26 Z"
            fill={palette.petal}
            stroke={palette.stroke}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          {/* Frente acolhedora da tulipa */}
          <path
            d="M32 34 C38 48 44 50 50 38 C56 50 62 48 68 34 C72 62 64 82 50 82 C36 82 28 62 32 34 Z"
            fill={palette.petal}
            stroke={palette.stroke}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <ellipse cx="42" cy="54" rx="5" ry="11" transform="rotate(-12 42 54)" fill="#ffffff" opacity="0.4" />
        </svg>
      );

    case "sunflower":
      return (
        <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible" aria-hidden="true">
          {[15, 45, 75, 105, 135, 165, 195, 225, 255, 285, 315, 345].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 50 50)`}>
              <path
                d="M50 12 C57 22 57 36 50 42 C43 36 43 22 50 12 Z"
                fill="#ffe0b2"
                stroke="#d8a35c"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </g>
          ))}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 50 50)`}>
              <path
                d="M50 16 C56 25 56 38 50 44 C44 38 44 25 50 16 Z"
                fill="#fff6b8"
                stroke="#d8b95c"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </g>
          ))}
          <circle cx="50" cy="50" r="18" fill="#c79e76" stroke="#a67e57" strokeWidth="2.8" />
          <circle cx="44" cy="45" r="2.2" fill="#e8c8a2" />
          <circle cx="54" cy="44" r="2.2" fill="#e8c8a2" />
          <circle cx="48" cy="54" r="2.2" fill="#e8c8a2" />
          <circle cx="56" cy="53" r="2" fill="#e8c8a2" />
        </svg>
      );

    case "cosmos":
      return (
        <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible" aria-hidden="true">
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 50 50)`}>
              <path
                d="M50 46 C36 30 34 14 45 14 C48 14 50 17 50 17 C50 17 52 14 55 14 C66 14 64 30 50 46 Z"
                fill={palette.petal}
                stroke={palette.stroke}
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
            </g>
          ))}
          <circle cx="50" cy="50" r="14" fill={palette.center} stroke={palette.stroke} strokeWidth="2.4" />
          <circle cx="46" cy="46" r="3.6" fill="#ffffff" opacity="0.6" />
        </svg>
      );

    case "blossom":
    default:
      return (
        <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible" aria-hidden="true">
          {[0, 72, 144, 216, 288].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 50 50)`}>
              <circle
                cx="50"
                cy="27"
                r="17.5"
                fill={palette.petal}
                stroke={palette.stroke}
                strokeWidth="2.6"
              />
              <ellipse cx="45" cy="21" rx="6" ry="4" transform="rotate(-20 45 21)" fill={palette.petalLight} opacity="0.7" />
            </g>
          ))}
          <circle cx="50" cy="50" r="15.5" fill={palette.center} stroke={palette.stroke} strokeWidth="2.5" />
          <circle cx="45" cy="45" r="4" fill="#ffffff" opacity="0.6" />
        </svg>
      );
  }
}

function GardenScenery({
  butterfly1,
  butterfly2,
  isButterfliesExcited,
}: {
  butterfly1: ButterflySpot;
  butterfly2: ButterflySpot;
  isButterfliesExcited: boolean;
}) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Solzinho suave da manhã no canto superior direito */}
      <motion.div
        className="absolute right-6 top-5 h-20 w-20 sm:right-10 sm:top-6 sm:h-24 sm:w-24"
        animate={{ scale: [1, 1.03, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div
          className="absolute -inset-6 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255, 249, 196, 0.72) 0%, rgba(255, 224, 178, 0.28) 50%, rgba(255, 224, 178, 0) 75%)",
          }}
        />
        <div
          className="relative h-full w-full rounded-full border-4 border-[#fff9c4]/70"
          style={{
            background: "radial-gradient(circle at 38% 35%, #fffde8 0%, #ffe6ad 100%)",
          }}
        />
      </motion.div>

      {/* Nuvens fofas deslizando devagar no céu */}
      <motion.div
        className="absolute left-[6%] top-[9%] w-28 opacity-85 sm:w-36"
        animate={{ x: [0, 22, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      >
        <CloudSvg className="h-auto w-full" />
      </motion.div>
      <motion.div
        className="absolute left-[42%] top-[6%] w-20 opacity-60 sm:w-28"
        animate={{ x: [0, -18, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      >
        <CloudSvg className="h-auto w-full" />
      </motion.div>

      {/* Colinas, cerquinha de madeira, arbustos e caminho de pedrinhas */}
      <svg
        viewBox="0 0 1200 680"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        {/* Colina distante */}
        <path
          d="M0 365 Q280 285 590 340 T1200 325 L1200 680 L0 680 Z"
          fill="#d3e5bc"
        />

        {/* Cerquinha acolhedora de madeira creme ao fundo esquerdo/central */}
        <g fill="#f7ecd8" stroke="#dfcaa8" strokeWidth="3.5" strokeLinejoin="round">
          <rect x="40" y="346" width="520" height="10" rx="5" />
          <rect x="40" y="376" width="520" height="10" rx="5" />
          {[70, 128, 186, 244, 302, 360, 418, 476, 534].map((x) => (
            <path
              key={x}
              d={`M${x} 404 V332 Q${x + 12} 314 ${x + 24} 332 V404 Z`}
            />
          ))}
        </g>

        {/* Colina intermediária do jardim */}
        <path
          d="M0 415 Q340 355 680 402 T1200 385 L1200 680 L0 680 Z"
          fill="#bdd18c"
        />

        {/* Gramado principal em primeiro plano */}
        <path
          d="M0 468 Q320 422 650 458 T1200 445 L1200 680 L0 680 Z"
          fill="#a9be72"
        />

        {/* Caminho suave de areia creme serpenteando pelo jardim */}
        <path
          d="M585 408 C540 468 425 540 375 680 L690 680 C640 555 645 470 638 408 Z"
          fill="#f8efdd"
          opacity="0.92"
        />
        {/* Pedrinhas arredondadas no caminho */}
        <g fill="#e6d6bc" opacity="0.8">
          <ellipse cx="595" cy="458" rx="18" ry="7" />
          <ellipse cx="560" cy="496" rx="22" ry="8.5" />
          <ellipse cx="606" cy="522" rx="19" ry="7.5" />
          <ellipse cx="536" cy="558" rx="25" ry="9.5" />
          <ellipse cx="585" cy="592" rx="26" ry="10" />
          <ellipse cx="518" cy="634" rx="28" ry="11" />
        </g>

        {/* Arbustos fofos nas laterais esquerda e direita */}
        <g fill="#9cb365">
          <circle cx="45" cy="435" r="78" />
          <circle cx="135" cy="452" r="64" fill="#abc174" />
          <circle cx="1155" cy="422" r="84" />
          <circle cx="1055" cy="445" r="62" fill="#abc174" />
        </g>
        <g fill="#bdd187" opacity="0.7">
          <circle cx="32" cy="410" r="36" />
          <circle cx="1148" cy="396" r="42" />
        </g>
      </svg>

      {/* Borboletinhas pastéis — movimento contínuo sem saltos, voando até o toque no céu */}
      <motion.div
        className="absolute -translate-x-1/2 -translate-y-1/2 h-10 w-12 sm:h-11 sm:w-14"
        initial={{ left: `${BUTTERFLY_1_WAYPOINTS[0].x}%`, top: `${BUTTERFLY_1_WAYPOINTS[0].y}%` }}
        animate={{
          left: `${butterfly1.x}%`,
          top: `${butterfly1.y}%`,
          y: isButterfliesExcited ? [0, -10, 4, -8, 0] : [0, -8, 4, 0],
          rotate: isButterfliesExcited ? [-10, 10, -8, 6, 0] : [-4, 5, -3, -4],
        }}
        transition={{
          left: { duration: isButterfliesExcited ? 1.25 : 5.5, ease: "easeInOut" },
          top: { duration: isButterfliesExcited ? 1.25 : 5.5, ease: "easeInOut" },
          y: {
            duration: isButterfliesExcited ? 1.4 : 5.2,
            repeat: Infinity,
            ease: "easeInOut",
          },
          rotate: {
            duration: isButterfliesExcited ? 1.2 : 5.8,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
      >
        <ButterflySvg wingColor="#f8bbd0" accentColor="#d48ba5" excited={isButterfliesExcited} />
      </motion.div>

      <motion.div
        className="absolute -translate-x-1/2 -translate-y-1/2 h-8 w-10 sm:h-9 sm:w-11"
        initial={{ left: `${BUTTERFLY_2_WAYPOINTS[0].x}%`, top: `${BUTTERFLY_2_WAYPOINTS[0].y}%` }}
        animate={{
          left: `${butterfly2.x}%`,
          top: `${butterfly2.y}%`,
          y: isButterfliesExcited ? [0, 8, -9, 5, 0] : [0, 8, -6, 0],
          rotate: isButterfliesExcited ? [10, -10, 8, -6, 0] : [4, -5, 3, 4],
        }}
        transition={{
          left: { duration: isButterfliesExcited ? 1.45 : 6.2, ease: "easeInOut" },
          top: { duration: isButterfliesExcited ? 1.45 : 6.2, ease: "easeInOut" },
          y: {
            duration: isButterfliesExcited ? 1.3 : 6.0,
            repeat: Infinity,
            ease: "easeInOut",
          },
          rotate: {
            duration: isButterfliesExcited ? 1.15 : 6.4,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
      >
        <ButterflySvg wingColor="#ffe0b2" accentColor="#d8a35c" excited={isButterfliesExcited} />
      </motion.div>
    </div>
  );
}

export default function OJardimQueAcorda() {
  const [flowers, setFlowers] = useState<Flower[]>(INITIAL_FLOWERS);
  const [bursts, setBursts] = useState<PollenBurst[]>([]);
  const [butterfly1, setButterfly1] = useState<ButterflySpot>(BUTTERFLY_1_WAYPOINTS[0]);
  const [butterfly2, setButterfly2] = useState<ButterflySpot>(BUTTERFLY_2_WAYPOINTS[0]);
  const [isButterfliesExcited, setIsButterfliesExcited] = useState(false);

  const nextId = useRef(0);
  const nextBurstId = useRef(0);
  const skyTapTickRef = useRef(0);
  const waypointIdxRef = useRef(0);
  const butterflyTimerRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const burstTimersRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    const timers = burstTimersRef.current;
    return () => {
      if (butterflyTimerRef.current !== null) {
        window.clearTimeout(butterflyTimerRef.current);
      }
      timers.forEach((id) => window.clearTimeout(id));
      timers.clear();
    };
  }, []);

  // Passeio contínuo e suave das borboletas quando não estão indo até um toque no céu
  useEffect(() => {
    if (isButterfliesExcited) return;

    const advanceWaypoints = () => {
      waypointIdxRef.current = (waypointIdxRef.current + 1) % BUTTERFLY_1_WAYPOINTS.length;
      setButterfly1(BUTTERFLY_1_WAYPOINTS[waypointIdxRef.current]);
      setButterfly2(BUTTERFLY_2_WAYPOINTS[waypointIdxRef.current]);
    };

    const interval = window.setInterval(advanceWaypoints, 5800);
    return () => window.clearInterval(interval);
  }, [isButterfliesExcited]);

  const spawnBurst = useCallback((x: number, y: number, color: string) => {
    const burst: PollenBurst = {
      id: nextBurstId.current++,
      x,
      y,
      color,
    };
    setBursts((prev) => [...prev.slice(-6), burst]);
    const timerId = window.setTimeout(() => {
      burstTimersRef.current.delete(timerId);
      setBursts((prev) => prev.filter((item) => item.id !== burst.id));
    }, 1050);
    burstTimersRef.current.add(timerId);
  }, []);

  const handleGardenTap = useCallback(
    (clientX: number, clientY: number) => {
      const container = containerRef.current;
      if (!container) return;

      const bounds = container.getBoundingClientRect();
      if (bounds.width <= 0 || bounds.height <= 0) return;

      const tapX = Math.max(7, Math.min(93, ((clientX - bounds.left) / bounds.width) * 100));
      const tapY = Math.max(12, Math.min(89, ((clientY - bounds.top) / bounds.height) * 100));

      // Toque no céu: não planta flor; as borboletas voam suavemente até o ponto tocado
      if (tapY < 56) {
        const tick = ++skyTapTickRef.current;
        soundManager.playStarChime(4 + (tick % 4));
        spawnBurst(tapX, tapY, "#fff9c4");
        setIsButterfliesExcited(true);
        setButterfly1({
          x: Math.max(10, Math.min(86, tapX - 6)),
          y: Math.max(12, Math.min(48, tapY - 3)),
        });
        setButterfly2({
          x: Math.max(14, Math.min(90, tapX + 7)),
          y: Math.max(14, Math.min(50, tapY + 4)),
        });

        if (butterflyTimerRef.current !== null) {
          window.clearTimeout(butterflyTimerRef.current);
        }
        butterflyTimerRef.current = window.setTimeout(() => {
          setIsButterfliesExcited(false);
          // Inicia a volta suave a partir de onde elas estão, sem teletransportar
          waypointIdxRef.current = (waypointIdxRef.current + 1) % BUTTERFLY_1_WAYPOINTS.length;
          setButterfly1(BUTTERFLY_1_WAYPOINTS[waypointIdxRef.current]);
          setButterfly2(BUTTERFLY_2_WAYPOINTS[waypointIdxRef.current]);
          butterflyTimerRef.current = null;
        }, 2800);
        return;
      }

      // Toque no gramado/jardim: nasce uma flor enraizada exatamente onde a criança tocou
      const id = nextId.current++;
      const palette = FLOWER_PALETTES[Math.floor(Math.random() * FLOWER_PALETTES.length)];
      const variant = FLOWER_VARIANTS[Math.floor(Math.random() * FLOWER_VARIANTS.length)];

      const flower: Flower = {
        id,
        x: tapX,
        y: tapY,
        size: 62 + Math.random() * 28,
        variant,
        palette,
        stemHeight: 38 + Math.random() * 22,
        swayDuration: 5.8 + Math.random() * 2.2,
        swayDelay: Math.random() * 1.4,
        pulse: 0,
      };

      soundManager.playStarChime(id);
      spawnBurst(tapX, tapY, palette.petal);
      setFlowers((current) => [...current, flower].slice(-MAX_FLOWERS));
    },
    [spawnBurst],
  );

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (event.pointerType === "touch") return;
    handleGardenTap(event.clientX, event.clientY);
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    event.preventDefault();
    const touch = event.changedTouches[0];
    if (touch) {
      handleGardenTap(touch.clientX, touch.clientY);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button")) return;
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();

    const container = containerRef.current;
    if (container) {
      const rect = container.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        handleGardenTap(rect.left + rect.width / 2, rect.top + rect.height * 0.72);
      }
    }
  };

  const wakeFlower = (flower: Flower) => {
    soundManager.playStarChime(Math.abs(flower.id) + flower.pulse + 1);
    spawnBurst(flower.x, flower.y, flower.palette.petal);
    setFlowers((current) =>
      current.map((item) =>
        item.id === flower.id ? { ...item, pulse: item.pulse + 1 } : item,
      ),
    );
  };

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full overflow-hidden rounded-[2rem] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-zen-green select-none"
      style={{
        touchAction: "none",
        background:
          "linear-gradient(180deg, #c7e6f7 0%, #e4f6ff 40%, #fdf7e4 66%, #c6d99a 100%)",
      }}
      onPointerDown={handlePointerDown}
      onTouchStart={handleTouchStart}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label="Jardim interativo. Toque em qualquer lugar para fazer flores nascerem e desabrocharem. Use Enter ou Espaço."
      role="group"
    >
      {/* Cenário ilustrado de jardim ensolarado */}
      <GardenScenery
        butterfly1={butterfly1}
        butterfly2={butterfly2}
        isButterfliesExcited={isButterfliesExcited}
      />

      {/* Flores plantadas com caule, folhinhas e balanço suave */}
      <AnimatePresence initial={false}>
        {flowers.map((flower) => (
          <motion.button
            key={flower.id}
            type="button"
            aria-label="Flor do jardim. Toque para vê-la brilhar."
            className="absolute z-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full focus:outline-none focus-visible:ring-4 focus-visible:ring-zen-gray/30"
            style={{
              left: `${flower.x}%`,
              top: `${flower.y}%`,
              width: flower.size,
              height: flower.size,
              touchAction: "none",
            }}
            initial={{ opacity: 0, scale: 0.25, y: 12 }}
            animate={{
              opacity: 1,
              scale: flower.pulse > 0 ? [1, 1.02, 1] : 1,
              y: 0,
            }}
            exit={{ opacity: 0, scale: 0.72, filter: "blur(5px)" }}
            transition={{
              opacity: { duration: 0.6, ease: "easeOut" },
              scale: { duration: 0.65, ease: "easeOut" },
              y: { duration: 0.65, ease: "easeOut" },
            }}
            onPointerDown={(event) => {
              event.preventDefault();
              event.stopPropagation();
              if (event.pointerType === "touch") return;
              wakeFlower(flower);
            }}
            onTouchStart={(event) => {
              event.preventDefault();
              event.stopPropagation();
              wakeFlower(flower);
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                event.stopPropagation();
                wakeFlower(flower);
              }
            }}
          >
            {/* Caule e folhinhas crescendo suavemente da base */}
            <motion.div
              className="pointer-events-none absolute left-1/2 top-[56%] -translate-x-1/2 origin-bottom"
              style={{
                width: flower.size * 0.62,
                height: flower.stemHeight,
              }}
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 0.96 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 60 72" className="h-full w-full overflow-visible">
                {/* Haste curva suave */}
                <path
                  d="M30 2 Q27 36 30 70"
                  fill="none"
                  stroke="#7f9a4c"
                  strokeWidth="4.6"
                  strokeLinecap="round"
                />
                {/* Folhinha esquerda */}
                <path
                  d="M29 42 C14 38 8 28 18 24 C25 22 29 32 29 42 Z"
                  fill="#b4c979"
                  stroke="#7f9a4c"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                {/* Folhinha direita */}
                <path
                  d="M30 34 C45 30 52 20 42 16 C35 14 30 24 30 34 Z"
                  fill="#a5ba6a"
                  stroke="#7f9a4c"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>

            {/* Brilho suave ao acordar a flor */}
            <AnimatePresence>
              {flower.pulse > 0 && (
                <motion.span
                  key={`glow-${flower.pulse}`}
                  initial={{ opacity: 0.8, scale: 0.65 }}
                  animate={{ opacity: 0, scale: 1.5 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="pointer-events-none absolute inset-0 rounded-full"
                  style={{
                    backgroundColor: flower.palette.petalLight,
                    filter: "blur(8px)",
                  }}
                  aria-hidden="true"
                />
              )}
            </AnimatePresence>

            {/* Cabeça da flor balançando suavemente na brisa */}
            <motion.div
              key={`head-${flower.pulse}`}
              className="relative z-10 h-full w-full"
              style={{
                filter: "drop-shadow(0 5px 10px rgba(96, 125, 139, 0.16))",
              }}
              animate={
                flower.pulse > 0
                  ? { rotate: [0, -8, 7, -3, 0] }
                  : { rotate: [-2.5, 2.5, -2.5] }
              }
              transition={
                flower.pulse > 0
                  ? { duration: 0.85, ease: "easeInOut" }
                  : {
                      duration: flower.swayDuration,
                      delay: flower.swayDelay,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
              }
            >
              <FlowerHeadSvg variant={flower.variant} palette={flower.palette} />
            </motion.div>
          </motion.button>
        ))}
      </AnimatePresence>

      {/* Pólen / brilhozinhos pastéis subindo suavemente ao florescer */}
      <div className="pointer-events-none absolute inset-0 z-20" aria-hidden="true">
        <AnimatePresence>
          {bursts.map((burst) => (
            <div
              key={burst.id}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${burst.x}%`, top: `${burst.y}%` }}
            >
              {POLLEN_OFFSETS.map((dot, idx) => (
                <motion.span
                  key={idx}
                  className="absolute rounded-full"
                  style={{
                    width: dot.size,
                    height: dot.size,
                    marginLeft: -dot.size / 2,
                    marginTop: -dot.size / 2,
                    backgroundColor: idx % 2 === 0 ? "#fff9c4" : burst.color,
                    boxShadow: "0 0 8px rgba(255, 249, 196, 0.8)",
                  }}
                  initial={{ opacity: 0, x: 0, y: 0, scale: 0.5 }}
                  animate={{
                    opacity: [0, 0.95, 0],
                    x: dot.dx,
                    y: dot.dy,
                    scale: [0.5, 1, 0.6],
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, delay: dot.delay, ease: "easeOut" }}
                />
              ))}
            </div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
