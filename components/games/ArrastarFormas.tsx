"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { soundManager } from "@/lib/sounds";

const TOTAL_ROUNDS = 11;

type ShapeKind =
  | "circle"
  | "square"
  | "triangle"
  | "star"
  | "diamond"
  | "plus"
  | "egg"
  | "pentagon"
  | "blob"
  | "flower"
  | "star4";

interface ShapePalette {
  top: string;
  bottom: string;
  edge: string;
  stroke: string;
}

interface ShapeData {
  id: ShapeKind;
  label: string;
  palette: ShapePalette;
}

interface MatchSparkle {
  id: number;
  kind: ShapeKind;
  color: string;
}

const ALL_SHAPES: ShapeData[] = [
  {
    id: "circle",
    label: "Círculo",
    palette: { top: "#fbd0de", bottom: "#f4adc4", edge: "#d788a3", stroke: "#d992aa" },
  },
  {
    id: "square",
    label: "Quadrado",
    palette: { top: "#dcebb2", bottom: "#bfd384", edge: "#98ac5e", stroke: "#9ab060" },
  },
  {
    id: "triangle",
    label: "Triângulo",
    palette: { top: "#d6eefb", bottom: "#add7ee", edge: "#80b1cc", stroke: "#86b5cf" },
  },
  {
    id: "star",
    label: "Estrela",
    palette: { top: "#fff8c9", bottom: "#f5e393", edge: "#d4ba5b", stroke: "#d9c066" },
  },
  {
    id: "diamond",
    label: "Losango",
    palette: { top: "#e7d4ee", bottom: "#cfaed9", edge: "#a983b5", stroke: "#ae89ba" },
  },
  {
    id: "plus",
    label: "Mais",
    palette: { top: "#ffe6bf", bottom: "#f6c88a", edge: "#d49f5c", stroke: "#d8a564" },
  },
  {
    id: "egg",
    label: "Ovo",
    palette: { top: "#ffd8c7", bottom: "#f2b39a", edge: "#cf8b72", stroke: "#d49178" },
  },
  {
    id: "pentagon",
    label: "Pentágono",
    palette: { top: "#cde8d2", bottom: "#a4cfa9", edge: "#7daa83", stroke: "#82af88" },
  },
  {
    id: "blob",
    label: "Nuvem",
    palette: { top: "#e2d4c8", bottom: "#c9b4a3", edge: "#a38d7c", stroke: "#a89281" },
  },
  {
    id: "flower",
    label: "Flor",
    palette: { top: "#fad3e2", bottom: "#eea7c2", edge: "#cc7f9d", stroke: "#d186a3" },
  },
  {
    id: "star4",
    label: "Estrela Guia",
    palette: { top: "#cde4f7", bottom: "#9fc5e8", edge: "#749ec4", stroke: "#7aa3c8" },
  },
];

const INITIAL_SHAPES: ShapeData[] = [ALL_SHAPES[0], ALL_SHAPES[1], ALL_SHAPES[2]];
const INITIAL_TARGETS: ShapeData[] = [ALL_SHAPES[1], ALL_SHAPES[2], ALL_SHAPES[0]];

const SPARKLE_OFFSETS = [
  { x: -46, y: -32, size: 15, delay: 0 },
  { x: 46, y: -30, size: 13, delay: 0.05 },
  { x: -52, y: 12, size: 12, delay: 0.08 },
  { x: 52, y: 14, size: 14, delay: 0.03 },
  { x: -24, y: -48, size: 11, delay: 0.07 },
  { x: 26, y: 42, size: 12, delay: 0.06 },
];

function shuffleArray<T>(array: T[]): T[] {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function renderShapeGeometry(kind: ShapeKind) {
  switch (kind) {
    case "circle":
      return <circle cx="50" cy="48" r="39" />;
    case "square":
      return <rect x="13" y="11" width="74" height="74" rx="16" ry="16" />;
    case "triangle":
      return <path d="M50 11 L89 83 Q91 87 86 87 L14 87 Q9 87 11 83 Z" />;
    case "star":
      return (
        <polygon points="50,9 62,36 91,38 69,56 76,85 50,69 24,85 31,56 9,38 38,36" />
      );
    case "diamond":
      return <polygon points="50,9 88,48 50,87 12,48" />;
    case "plus":
      return (
        <path d="M37 11 H63 Q66 11 66 14 V34 H86 Q89 34 89 37 V60 Q89 63 86 63 H66 V83 Q66 86 63 86 H37 Q34 86 34 83 V63 H14 Q11 63 11 60 V37 Q11 34 14 34 H34 V14 Q34 11 37 11 Z" />
      );
    case "egg":
      return (
        <path d="M50 10 C71 10 83 39 83 61 C83 80 69 88 50 88 C31 88 17 80 17 61 C17 39 29 10 50 10 Z" />
      );
    case "pentagon":
      return <polygon points="50,10 88,38 74,84 26,84 12,38" />;
    case "blob":
      return (
        <path d="M32 76 H70 C81 76 89 68 89 58 C89 49 82 42 73 41 C71 27 59 18 46 21 C36 23 29 31 28 41 C18 42 11 50 11 59 C11 69 20 76 32 76 Z" />
      );
    case "flower":
      return (
        <path d="M50 38 C32 9 11 30 40 48 C11 66 32 87 50 58 C68 87 89 66 60 48 C89 30 68 9 50 38 Z" />
      );
    case "star4":
      return <polygon points="50,9 60,38 89,48 60,58 50,87 40,58 11,48 40,38" />;
  }
}

function WoodenShapeSvg({
  shape,
  elevated = false,
}: {
  shape: ShapeData;
  elevated?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const gradId = `wood-grad-${shape.id}-${uid}`;
  const clipId = `wood-clip-${shape.id}-${uid}`;

  return (
    <svg
      viewBox="0 0 100 100"
      className="h-full w-full overflow-visible select-none pointer-events-none"
      style={{
        filter: elevated
          ? "drop-shadow(0 14px 18px rgba(124, 96, 62, 0.28))"
          : "drop-shadow(0 5px 8px rgba(124, 96, 62, 0.2))",
      }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="18%" y1="10%" x2="82%" y2="92%">
          <stop offset="0%" stopColor={shape.palette.top} />
          <stop offset="100%" stopColor={shape.palette.bottom} />
        </linearGradient>
        <clipPath id={clipId}>{renderShapeGeometry(shape.id)}</clipPath>
      </defs>

      {/* Espessura inferior de madeira (efeito 3D tátil de bloco Montessori) */}
      <g
        transform="translate(0, 4.5)"
        fill={shape.palette.edge}
        stroke={shape.palette.edge}
        strokeWidth="5"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {renderShapeGeometry(shape.id)}
      </g>

      {/* Corpo principal pastel fosco */}
      <g
        fill={`url(#${gradId})`}
        stroke={shape.palette.stroke}
        strokeWidth="4.2"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {renderShapeGeometry(shape.id)}
      </g>

      {/* Textura delicada de veios de madeira + brilho superior suave */}
      <g clipPath={`url(#${clipId})`} opacity="0.16" stroke="#8a6c4c" strokeWidth="1.6" fill="none">
        <path d="M6 28 Q50 22 94 30" />
        <path d="M6 48 Q50 54 94 46" />
        <path d="M6 68 Q50 63 94 71" />
      </g>
      <g clipPath={`url(#${clipId})`}>
        <ellipse
          cx="38"
          cy="28"
          rx="20"
          ry="9"
          transform="rotate(-18 38 28)"
          fill="#ffffff"
          opacity="0.34"
        />
      </g>
    </svg>
  );
}

function WoodenSocketSvg({
  shape,
  isHighlighted,
}: {
  shape: ShapeData;
  isHighlighted: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const clipId = `socket-clip-${shape.id}-${uid}`;

  return (
    <svg
      viewBox="0 0 100 100"
      className="h-full w-full overflow-visible select-none pointer-events-none"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>{renderShapeGeometry(shape.id)}</clipPath>
      </defs>

      {/* Brilho acolhedor quando a peça correta se aproxima do encaixe */}
      {isHighlighted && (
        <g
          fill="none"
          stroke="#fff9c4"
          strokeWidth="12"
          strokeLinejoin="round"
          strokeLinecap="round"
          opacity="0.85"
          style={{ filter: "blur(3px)" }}
        >
          {renderShapeGeometry(shape.id)}
        </g>
      )}

      {/* Borda inferior clara simulando luz no rebaixo escavado da madeira */}
      <g
        transform="translate(0, 2)"
        fill="none"
        stroke="#f7ebd8"
        strokeWidth="4.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        opacity="0.8"
      >
        {renderShapeGeometry(shape.id)}
      </g>

      {/* Interior escavado no tabuleiro de madeira */}
      <g
        fill={isHighlighted ? "#d8bf97" : "#cdb086"}
        stroke={isHighlighted ? "#f5e393" : "#b5956a"}
        strokeWidth="3.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {renderShapeGeometry(shape.id)}
      </g>

      {/* Sombra interna superior para sensação real de cavidade */}
      <g clipPath={`url(#${clipId})`}>
        <g
          transform="translate(0, 5)"
          fill="none"
          stroke="#9e7f55"
          strokeWidth="7"
          strokeLinejoin="round"
          opacity="0.24"
        >
          {renderShapeGeometry(shape.id)}
        </g>
      </g>

      {/* Contorno pontilhado suave dentro do rebaixo */}
      <g
        fill="none"
        stroke={isHighlighted ? "#fffdf2" : "#9c7e58"}
        strokeWidth="2.4"
        strokeDasharray="6 6"
        strokeLinejoin="round"
        strokeLinecap="round"
        opacity={isHighlighted ? 0.9 : 0.42}
      >
        {renderShapeGeometry(shape.id)}
      </g>
    </svg>
  );
}

function SparkleStarSvg({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 28 28" className="h-full w-full overflow-visible" aria-hidden="true">
      <path
        d="M14 2 C15.6 9.8 18.2 12.4 26 14 C18.2 15.6 15.6 18.2 14 26 C12.4 18.2 9.8 15.6 2 14 C9.8 12.4 12.4 9.8 14 2 Z"
        fill={color}
        stroke="#ffffff"
        strokeWidth="1.2"
      />
    </svg>
  );
}

interface DraggableShapeProps {
  shape: ShapeData;
  round: number;
  sizeClass: string;
  matchedKinds: ShapeKind[];
  onMatch: () => void;
  onMismatch: (wrongTargetKind: ShapeKind) => void;
  onHoverTarget: (kind: ShapeKind | null) => void;
  areaRef: React.RefObject<HTMLDivElement | null>;
}

function DraggableShape({
  shape,
  round,
  sizeClass,
  matchedKinds,
  onMatch,
  onMismatch,
  onHoverTarget,
  areaRef,
}: DraggableShapeProps) {
  const shapeRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const findOverlappingTarget = useCallback((): ShapeKind | null => {
    if (!areaRef.current || !shapeRef.current) return null;
    const targets = areaRef.current.querySelectorAll<HTMLElement>("[data-target]");
    if (targets.length === 0) return null;

    const shapeRect = shapeRef.current.getBoundingClientRect();
    const shapeCenterX = shapeRect.left + shapeRect.width / 2;
    const shapeCenterY = shapeRect.top + shapeRect.height / 2;

    let closestKind: ShapeKind | null = null;
    let closestDistance = Infinity;

    targets.forEach((target) => {
      const targetKind = target.dataset.target as ShapeKind | undefined;
      if (!targetKind || matchedKinds.includes(targetKind)) return;

      const targetRect = target.getBoundingClientRect();
      const targetCenterX = targetRect.left + targetRect.width / 2;
      const targetCenterY = targetRect.top + targetRect.height / 2;

      // Margem gentil para o encaixe certo e detecção clara de encaixe errado
      const tolerance =
        Math.max(targetRect.width, targetRect.height) *
        (targetKind === shape.id ? 0.62 : 0.52);
      const distance = Math.hypot(shapeCenterX - targetCenterX, shapeCenterY - targetCenterY);

      if (distance <= tolerance && distance < closestDistance) {
        closestDistance = distance;
        closestKind = targetKind;
      }
    });

    return closestKind;
  }, [areaRef, matchedKinds, shape.id]);

  return (
    <motion.div
      layoutId={`shape-${round}-${shape.id}`}
      ref={shapeRef}
      className={`relative cursor-grab active:cursor-grabbing p-1.5 pointer-events-auto focus:outline-none focus-visible:ring-4 focus-visible:ring-zen-green/60 rounded-3xl ${sizeClass}`}
      drag
      dragSnapToOrigin={true}
      dragElastic={0.18}
      dragMomentum={false}
      onPointerDown={(event) => {
        event.stopPropagation();
        if (event.pointerType === "touch") return;
        soundManager.playPop();
      }}
      onTouchStart={(event) => {
        event.stopPropagation();
        soundManager.playPop();
      }}
      onDragStart={() => {
        setIsDragging(true);
      }}
      onDrag={() => {
        const over = findOverlappingTarget();
        onHoverTarget(over === shape.id ? shape.id : null);
      }}
      onDragEnd={(event) => {
        event.stopPropagation();
        setIsDragging(false);
        onHoverTarget(null);
        const targetKind = findOverlappingTarget();
        if (targetKind === shape.id) {
          onMatch();
        } else if (targetKind !== null) {
          onMismatch(targetKind);
        }
      }}
      whileHover={{ y: -2, scale: 1.02 }}
      whileDrag={{ scale: 1.04, zIndex: 50 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      style={{
        touchAction: "none",
        zIndex: isDragging ? 50 : 30,
      }}
      aria-label={`Arraste a forma ${shape.label}`}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onMatch();
        }
      }}
    >
      <WoodenShapeSvg shape={shape} elevated={isDragging} />
    </motion.div>
  );
}

// Tamanho consistente das peças em todas as rodadas (3, 4 ou 5 formas)
const PIECE_SIZE_CLASS =
  "h-[82px] w-[82px] sm:h-[94px] sm:w-[94px] md:h-[104px] md:w-[104px]";

function getRowLayoutClass(total: number) {
  if (total <= 3) {
    return "max-w-2xl gap-4 sm:gap-10 md:gap-14";
  }
  if (total === 4) {
    return "max-w-[220px] sm:max-w-3xl gap-x-3 gap-y-1.5 sm:gap-6 md:gap-10";
  }
  return "max-w-[290px] sm:max-w-4xl gap-x-2.5 gap-y-1.5 sm:gap-4 md:gap-7";
}

export default function ArrastarFormas() {
  const areaRef = useRef<HTMLDivElement>(null);
  const sparkleIdRef = useRef(0);
  const sparkleTimersRef = useRef<Set<number>>(new Set());
  const mismatchTimerRef = useRef<number | null>(null);
  const [round, setRound] = useState(1);
  const [matched, setMatched] = useState<ShapeKind[]>([]);
  const [hoveredTarget, setHoveredTarget] = useState<ShapeKind | null>(null);
  const [mismatchTarget, setMismatchTarget] = useState<ShapeKind | null>(null);
  const [sparkles, setSparkles] = useState<MatchSparkle[]>([]);
  const [isGameCompleted, setIsGameCompleted] = useState(false);

  useEffect(() => {
    const timers = sparkleTimersRef.current;
    return () => {
      if (mismatchTimerRef.current !== null) {
        window.clearTimeout(mismatchTimerRef.current);
      }
      timers.forEach((id) => window.clearTimeout(id));
      timers.clear();
    };
  }, []);

  // Rodada 1 determinística (círculo, quadrado e triângulo) para evitar mismatch de SSR
  const [roundConfig, setRoundConfig] = useState(() => ({
    activeShapes: INITIAL_SHAPES,
    targets: INITIAL_TARGETS,
    starts: INITIAL_SHAPES,
  }));

  const totalInRound = roundConfig.activeShapes.length;
  const showRoundCelebration = matched.length === totalInRound && !isGameCompleted && round < TOTAL_ROUNDS;
  const rowLayoutClass = getRowLayoutClass(totalInRound);

  const isMatched = useCallback((kind: ShapeKind) => matched.includes(kind), [matched]);

  const handleMismatch = (wrongTargetKind: ShapeKind) => {
    soundManager.playGentleMismatch();
    setMismatchTarget(wrongTargetKind);
    if (mismatchTimerRef.current !== null) {
      window.clearTimeout(mismatchTimerRef.current);
    }
    mismatchTimerRef.current = window.setTimeout(() => {
      setMismatchTarget(null);
      mismatchTimerRef.current = null;
    }, 520);
  };

  const handleRestart = () => {
    soundManager.playStarChime(0);
    setIsGameCompleted(false);
    setRound(1);
    setMatched([]);
    setHoveredTarget(null);
    setMismatchTarget(null);
    setSparkles([]);
    setRoundConfig({
      activeShapes: INITIAL_SHAPES,
      targets: INITIAL_TARGETS,
      starts: INITIAL_SHAPES,
    });
  };

  const handleMatch = (shape: ShapeData) => {
    setHoveredTarget(null);
    setMismatchTarget(null);
    if (matched.includes(shape.id)) return;

    const nextCount = matched.length + 1;
    if (nextCount >= roundConfig.activeShapes.length) {
      soundManager.playSuccess();
    } else {
      soundManager.playStarChime(nextCount);
    }

    setMatched((current) => (current.includes(shape.id) ? current : [...current, shape.id]));

    const newSparkle: MatchSparkle = {
      id: sparkleIdRef.current++,
      kind: shape.id,
      color: shape.palette.top,
    };
    setSparkles((prev) => [...prev.slice(-4), newSparkle]);
    const timerId = window.setTimeout(() => {
      sparkleTimersRef.current.delete(timerId);
      setSparkles((prev) => prev.filter((item) => item.id !== newSparkle.id));
    }, 1000);
    sparkleTimersRef.current.add(timerId);
  };

  useEffect(() => {
    if (isGameCompleted || matched.length !== roundConfig.activeShapes.length) return;

    // Ao concluir a última rodada, mostra a tela final de parabéns com botão para jogar novamente
    if (round >= TOTAL_ROUNDS) {
      const finishTimer = window.setTimeout(() => {
        soundManager.playNumberSound(10);
        setIsGameCompleted(true);
      }, 1050);
      return () => window.clearTimeout(finishTimer);
    }

    const nextRoundTimer = window.setTimeout(() => {
      setMatched([]);
      setHoveredTarget(null);
      setMismatchTarget(null);
      const newRound = round + 1;

      let selectedShapes: ShapeData[];
      if (newRound <= 3) {
        selectedShapes = shuffleArray(ALL_SHAPES.slice(0, 5)).slice(0, 3);
      } else if (newRound <= 7) {
        selectedShapes = shuffleArray(ALL_SHAPES.slice(0, 8)).slice(0, 4);
      } else {
        const advancedIds: ShapeKind[] = ["blob", "egg", "flower", "star4"];
        const advancedShapes = ALL_SHAPES.filter((s) => advancedIds.includes(s.id));
        const basicShapes = ALL_SHAPES.filter((s) => !advancedIds.includes(s.id));
        const guaranteed = shuffleArray(advancedShapes).slice(0, 2);
        const pool = shuffleArray([
          ...advancedShapes.filter((s) => !guaranteed.includes(s)),
          ...basicShapes,
        ]);
        selectedShapes = shuffleArray([...guaranteed, ...pool.slice(0, 3)]);
      }

      // Garante que a ordem dos encaixes seja diferente da ordem de cima
      let shuffledTargets = shuffleArray(selectedShapes);
      if (
        shuffledTargets.every((item, idx) => item.id === selectedShapes[idx].id) &&
        shuffledTargets.length > 1
      ) {
        shuffledTargets = [...shuffledTargets.slice(1), shuffledTargets[0]];
      }

      setRound(newRound);
      setRoundConfig({
        activeShapes: selectedShapes,
        targets: shuffledTargets,
        starts: shuffleArray(selectedShapes),
      });
    }, 1850);

    return () => window.clearTimeout(nextRoundTimer);
  }, [isGameCompleted, matched.length, round, roundConfig.activeShapes.length]);

  return (
    <div
      ref={areaRef}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[2rem] p-3 sm:p-5 md:p-6 text-zen-gray select-none"
      style={{
        touchAction: "none",
        background:
          "linear-gradient(180deg, #f9f5ec 0%, #f3ece0 52%, #e9decb 100%)",
      }}
      aria-label="Tabuleiro Montessori de encaixar formas. Arraste cada bloco colorido até o espaço com a mesma forma."
    >
      {/* Luz suave de janela e fundo acolhedor de quarto Montessori */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-55 blur-3xl"
          style={{ backgroundColor: "#fff4cf" }}
        />
        <div
          className="absolute -left-24 top-1/3 h-56 w-56 rounded-full opacity-40 blur-3xl"
          style={{ backgroundColor: "#e0f7ff" }}
        />
        {/* Arco decorativo muito sutil na parede */}
        <div
          className="absolute left-1/2 top-4 h-44 w-72 -translate-x-1/2 rounded-full opacity-25 blur-2xl"
          style={{ backgroundColor: "#ffffff" }}
        />
      </div>

      {/* Pontinhos visuais discretos de progresso da rodada (sem texto para não distrair) */}
      <div
        className="pointer-events-none relative z-10 flex items-center justify-center gap-2.5"
        aria-hidden="true"
      >
        {roundConfig.activeShapes.map((shape) => {
          const done = isMatched(shape.id);
          return (
            <motion.span
              key={`dot-${shape.id}`}
              className="h-3 w-3 rounded-full border-2 border-white shadow-xs"
              animate={{
                scale: done ? [1, 1.2, 1] : 1,
                backgroundColor: done ? shape.palette.bottom : "rgba(180, 160, 134, 0.35)",
              }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          );
        })}
      </div>

      {/* Zona Superior: Bandeja clara onde os blocos de madeira aguardam ser arrastados */}
      <div className="relative z-20 flex min-h-0 flex-1 items-center justify-center py-1 sm:py-2">
        <div
          className={`mx-auto flex w-full flex-wrap items-center justify-center ${rowLayoutClass}`}
        >
          {roundConfig.starts.map((shape) => {
            const match = isMatched(shape.id);
            return (
              <div
                key={`start-slot-${round}-${shape.id}`}
                className={`relative flex items-center justify-center ${PIECE_SIZE_CLASS}`}
              >
                {!match && (
                  <DraggableShape
                    shape={shape}
                    round={round}
                    sizeClass={PIECE_SIZE_CLASS}
                    matchedKinds={matched}
                    onMatch={() => handleMatch(shape)}
                    onMismatch={handleMismatch}
                    onHoverTarget={setHoveredTarget}
                    areaRef={areaRef}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Zona Inferior: Tabuleiro Montessori de madeira com encaixes escavados */}
      <div
        className="relative z-10 mx-auto w-full max-w-4xl shrink-0 rounded-[2rem] px-3 py-3 sm:px-6 sm:py-5 md:px-8 md:py-6"
        style={{
          background:
            "linear-gradient(180deg, #ecd8ba 0%, #e2c7a0 65%, #d9ba8e 100%)",
          borderTop: "2px solid rgba(255, 252, 245, 0.72)",
          borderBottom: "6px solid #c2a072",
          boxShadow:
            "0 14px 28px -12px rgba(120, 92, 58, 0.3), inset 0 2px 6px rgba(255, 250, 240, 0.45)",
        }}
      >
        {/* Textura muito suave de madeira no tabuleiro */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full rounded-[2rem] opacity-[0.14]"
          preserveAspectRatio="none"
          viewBox="0 0 400 160"
          aria-hidden="true"
        >
          <path d="M0 28 Q120 20 240 30 T400 26" fill="none" stroke="#8f6c43" strokeWidth="2" />
          <path d="M0 64 Q140 72 260 60 T400 68" fill="none" stroke="#8f6c43" strokeWidth="1.6" />
          <path d="M0 106 Q110 98 250 110 T400 102" fill="none" stroke="#8f6c43" strokeWidth="2" />
          <path d="M0 138 Q160 146 290 134 T400 142" fill="none" stroke="#8f6c43" strokeWidth="1.5" />
        </svg>

        {/* Brilho dourado suave no tabuleiro ao completar a rodada */}
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-[2rem]"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(255, 249, 196, 0.48) 0%, rgba(255, 249, 196, 0) 72%)",
          }}
          animate={{ opacity: showRoundCelebration || isGameCompleted ? 1 : 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          aria-hidden="true"
        />

        <div
          className={`relative z-10 mx-auto flex w-full flex-wrap items-center justify-center ${rowLayoutClass}`}
        >
          {roundConfig.targets.map((shape) => {
            const match = isMatched(shape.id);
            const highlighted = hoveredTarget === shape.id && !match;
            const isWrongFeedback = mismatchTarget === shape.id && !match;
            const activeSparkle = sparkles.find((s) => s.kind === shape.id);

            return (
              <motion.div
                key={`target-${round}-${shape.id}`}
                data-target={shape.id}
                className={`relative flex items-center justify-center p-1.5 ${PIECE_SIZE_CLASS}`}
                animate={isWrongFeedback ? { x: [0, -5, 5, -3, 0] } : { x: 0 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                aria-label={`Encaixe do ${shape.label}`}
              >
                <WoodenSocketSvg shape={shape} isHighlighted={highlighted} />

                {match && (
                  <motion.div
                    layoutId={`shape-${round}-${shape.id}`}
                    className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center p-1.5"
                    initial={{ scale: 0.94 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 120, damping: 16 }}
                  >
                    <WoodenShapeSvg shape={shape} />
                  </motion.div>
                )}

                {/* Estrelinhas pastéis comemorando o encaixe */}
                <AnimatePresence>
                  {activeSparkle && (
                    <div
                      key={activeSparkle.id}
                      className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
                      aria-hidden="true"
                    >
                      {SPARKLE_OFFSETS.map((sp, idx) => (
                        <motion.div
                          key={idx}
                          className="absolute"
                          style={{ width: sp.size, height: sp.size }}
                          initial={{ opacity: 0, x: 0, y: 0, scale: 0.4, rotate: 0 }}
                          animate={{
                            opacity: [0, 0.95, 0],
                            x: sp.x,
                            y: sp.y,
                            scale: [0.4, 1.02, 0.6],
                            rotate: idx % 2 === 0 ? 30 : -30,
                          }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.85, delay: sp.delay, ease: "easeOut" }}
                        >
                          <SparkleStarSvg color={idx % 2 === 0 ? "#fff9c4" : activeSparkle.color} />
                        </motion.div>
                      ))}
                    </div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Celebração suave entre rodadas intermediárias */}
      <AnimatePresence>
        {showRoundCelebration && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="pointer-events-none absolute inset-x-0 top-12 z-40 flex justify-center"
            aria-live="polite"
          >
            <div
              className="flex items-center gap-2 rounded-full border-4 border-white px-6 py-2 shadow-md"
              style={{ backgroundColor: "#d4e6a5", color: "#607d8b" }}
            >
              <span className="h-5 w-5" aria-hidden="true">
                <SparkleStarSvg color="#fff9c4" />
              </span>
              <span className="font-display text-lg font-black">Muito bem!</span>
              <span className="h-5 w-5" aria-hidden="true">
                <SparkleStarSvg color="#ffe0b2" />
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tela final central de Parabéns após concluir todos os níveis */}
      <AnimatePresence>
        {isGameCompleted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="absolute inset-0 z-50 flex items-center justify-center p-6"
            style={{ backgroundColor: "rgba(249, 245, 236, 0.82)", backdropFilter: "blur(6px)" }}
            role="status"
            aria-live="polite"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex w-full max-w-sm flex-col items-center gap-4 rounded-[2.5rem] border-4 border-white px-7 py-7 text-center shadow-xl sm:px-9 sm:py-8"
              style={{
                backgroundColor: "#fffcf5",
                boxShadow: "0 20px 44px -18px rgba(124, 96, 62, 0.35)",
              }}
            >
              {/* Estrelinhas comemorativas */}
              <div className="flex items-end justify-center gap-2" aria-hidden="true">
                <motion.div
                  className="h-9 w-9"
                  animate={{ y: [0, -4, 0], rotate: [-6, 4, -6] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <SparkleStarSvg color="#f8bbd0" />
                </motion.div>
                <motion.div
                  className="h-14 w-14"
                  animate={{ y: [0, -6, 0], scale: [1, 1.02, 1] }}
                  transition={{ duration: 3.0, repeat: Infinity, ease: "easeInOut" }}
                >
                  <SparkleStarSvg color="#ffe0b2" />
                </motion.div>
                <motion.div
                  className="h-9 w-9"
                  animate={{ y: [0, -4, 0], rotate: [6, -4, 6] }}
                  transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                >
                  <SparkleStarSvg color="#d4e6a5" />
                </motion.div>
              </div>

              <div className="space-y-1.5">
                <h2
                  className="font-display text-3xl font-black sm:text-4xl"
                  style={{ color: "#607d8b" }}
                >
                  Parabéns!
                </h2>
                <p
                  className="text-sm font-bold sm:text-base"
                  style={{ color: "rgba(96, 125, 139, 0.78)" }}
                >
                  Você completou todos os tabuleiros!
                </p>
              </div>

              <motion.button
                type="button"
                aria-label="Jogar novamente desde a primeira rodada"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                onClick={(event) => {
                  if (event.detail === 0) handleRestart();
                }}
                onPointerDown={(event) => {
                  event.preventDefault();
                  if (event.pointerType === "touch") return;
                  handleRestart();
                }}
                onTouchStart={(event) => {
                  event.preventDefault();
                  handleRestart();
                }}
                className="mt-2 inline-flex cursor-pointer items-center gap-2.5 rounded-full border-4 border-white px-7 py-3.5 font-display text-lg font-black shadow-md focus:outline-none focus-visible:ring-4 focus-visible:ring-zen-green/60 sm:text-xl"
                style={{
                  backgroundColor: "#d4e6a5",
                  color: "#607d8b",
                  boxShadow: "0 0 0 2px #ABBB6C, 0 10px 22px -8px rgba(154, 165, 87, 0.55)",
                  touchAction: "none",
                }}
              >
                <RotateCcw className="h-5 w-5" strokeWidth={2.8} aria-hidden="true" />
                <span>Jogar novamente</span>
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <p className="sr-only" aria-live="polite">
        {isGameCompleted
          ? "Parabéns! Você completou todas as rodadas. Toque em jogar novamente para recomeçar."
          : `Rodada ${round} de ${TOTAL_ROUNDS}. ${matched.length} de ${totalInRound} formas encaixadas.`}
      </p>
    </div>
  );
}
