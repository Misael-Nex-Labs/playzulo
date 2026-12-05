"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { soundManager } from "@/lib/sounds";

interface BubblePalette {
  tint: string;
  rim: string;
  particle: string;
}

interface Bubble {
  id: number;
  x: number;
  y: number;
  size: number;
  palette: BubblePalette;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
}

interface PopRing {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
}

const BUBBLE_PALETTES: BubblePalette[] = [
  { tint: "rgba(248, 187, 208, 0.56)", rim: "rgba(248, 187, 208, 0.9)", particle: "#f8bbd0" }, // Rosa chá
  { tint: "rgba(205, 235, 250, 0.62)", rim: "rgba(173, 219, 245, 0.95)", particle: "#bfe5f8" }, // Azul céu
  { tint: "rgba(255, 224, 178, 0.58)", rim: "rgba(255, 214, 153, 0.9)", particle: "#ffe0b2" }, // Amarelo pêssego
  { tint: "rgba(225, 204, 240, 0.54)", rim: "rgba(213, 186, 235, 0.9)", particle: "#e1ccf0" }, // Lavanda suave
  { tint: "rgba(208, 238, 222, 0.58)", rim: "rgba(178, 224, 200, 0.9)", particle: "#c4ead6" }, // Menta suave
];

function getBubbleProgression(poppedCount: number) {
  if (poppedCount < 4) {
    return { maxBubbles: 4, spawnDelay: 1650 };
  }
  if (poppedCount < 10) {
    return { maxBubbles: 6, spawnDelay: 1450 };
  }
  if (poppedCount < 18) {
    return { maxBubbles: 8, spawnDelay: 1250 };
  }
  return { maxBubbles: 9, spawnDelay: 1100 };
}

function SoftCloudSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 76" className={className} aria-hidden="true">
      <path
        d="M36 62 H144 C159 62 170 52 170 39 C170 27 160 18 148 18 C145 18 142 18.6 139 19.8 C134 9 122 3 108 3 C92 3 79 12 74 24 C70 21.5 65 20 59 20 C45 20 34 30 33 43 C23 44 16 50 16 56 C16 60 24 62 36 62 Z"
        fill="#ffffff"
        fillOpacity="0.62"
      />
    </svg>
  );
}

export default function TocarNasBolhas() {
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [rings, setRings] = useState<PopRing[]>([]);
  const [poppedCount, setPoppedCount] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);
  const nextParticleId = useRef(0);
  const nextRingId = useRef(0);
  const bubblesRef = useRef<Bubble[]>([]);
  const poppedCountRef = useRef(0);
  const cleanupTimersRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    bubblesRef.current = bubbles;
  }, [bubbles]);

  useEffect(() => {
    poppedCountRef.current = poppedCount;
  }, [poppedCount]);

  useEffect(() => {
    const timers = cleanupTimersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      timers.clear();
    };
  }, []);

  const spawnBubble = useCallback(() => {
    if (!containerRef.current) return;

    const { width, height } = containerRef.current.getBoundingClientRect();
    if (width <= 0 || height <= 0) return;

    const size = Math.random() * 36 + 76;
    const safePadding = width < 600 ? 16 : 42;
    const availableWidth = Math.max(10, width - size - safePadding * 2);
    const availableHeight = Math.max(10, height - size - safePadding * 2);

    let bestX = Math.random() * availableWidth + safePadding;
    let bestY = Math.random() * availableHeight + safePadding;
    let bestMinDist = -1;

    for (let attempt = 0; attempt < 6; attempt++) {
      const candidateX = Math.random() * availableWidth + safePadding;
      const candidateY = Math.random() * availableHeight + safePadding;
      const candidateCenterX = candidateX + size / 2;
      const candidateCenterY = candidateY + size / 2;

      const minDist = bubblesRef.current.reduce((closest, existing) => {
        const dist = Math.hypot(
          candidateCenterX - (existing.x + existing.size / 2),
          candidateCenterY - (existing.y + existing.size / 2),
        );
        return Math.min(closest, dist);
      }, Infinity);

      if (minDist > bestMinDist) {
        bestMinDist = minDist;
        bestX = candidateX;
        bestY = candidateY;
      }
      if (minDist >= size * 1.15) break;
    }

    const newBubble: Bubble = {
      id: nextId.current++,
      x: bestX,
      y: bestY,
      size,
      palette: BUBBLE_PALETTES[Math.floor(Math.random() * BUBBLE_PALETTES.length)],
    };

    const { maxBubbles } = getBubbleProgression(poppedCountRef.current);

    setBubbles((prev) => {
      if (prev.length >= maxBubbles) return prev;
      return [...prev, newBubble];
    });
  }, []);

  useEffect(() => {
    let cancelled = false;
    let timer: number | null = null;

    const tick = () => {
      if (cancelled) return;
      const { maxBubbles, spawnDelay } = getBubbleProgression(poppedCountRef.current);

      if (bubblesRef.current.length < maxBubbles) {
        spawnBubble();
      }

      timer = window.setTimeout(tick, spawnDelay);
    };

    timer = window.setTimeout(tick, 650);

    return () => {
      cancelled = true;
      if (timer !== null) window.clearTimeout(timer);
    };
  }, [spawnBubble]);

  useEffect(() => {
    if (bubbles.length !== 0 || poppedCount === 0) return;

    const quickTimer = window.setTimeout(() => {
      spawnBubble();
    }, 750);

    return () => window.clearTimeout(quickTimer);
  }, [bubbles.length, poppedCount, spawnBubble]);

  const popBubble = (bubble: Bubble) => {
    soundManager.playPop();
    setPoppedCount((prev) => prev + 1);

    const centerX = bubble.x + bubble.size / 2;
    const centerY = bubble.y + bubble.size / 2;

    const ringId = nextRingId.current++;
    setRings((prev) => [
      ...prev.slice(-6),
      { id: ringId, x: centerX, y: centerY, size: bubble.size, color: bubble.palette.rim },
    ]);

    const newParticles: Particle[] = Array.from({ length: 7 }, (_, idx) => {
      const angle = (idx / 7) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
      const dist = 36 + Math.random() * 28;
      return {
        id: nextParticleId.current++,
        x: centerX,
        y: centerY,
        vx: Math.cos(angle) * dist,
        vy: Math.sin(angle) * dist,
        size: 8 + Math.random() * 6,
        color: idx % 2 === 0 ? bubble.palette.particle : "#ffffff",
      };
    });

    setParticles((prev) => [...prev.slice(-24), ...newParticles]);
    setBubbles((prev) => prev.filter((b) => b.id !== bubble.id));

    const particleIds = new Set(newParticles.map((p) => p.id));
    const timerId = window.setTimeout(() => {
      cleanupTimersRef.current.delete(timerId);
      setParticles((prev) => prev.filter((p) => !particleIds.has(p.id)));
      setRings((prev) => prev.filter((r) => r.id !== ringId));
    }, 950);
    cleanupTimersRef.current.add(timerId);
  };

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full overflow-hidden rounded-[2rem] cursor-pointer select-none"
      style={{
        touchAction: "none",
        background:
          "linear-gradient(180deg, #c6e6fa 0%, #dff5ff 50%, #dff7ee 100%)",
      }}
      aria-label="Céu pastel de bolhas de sabão. Toque nas bolhas para estourá-las suavemente."
    >
      {/* Nuvens fofas e difusas ao fundo (combinando com a capa do jogo) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.div
          className="absolute left-[4%] top-[12%] w-36 opacity-80 blur-[1px] sm:w-48"
          animate={{ x: [0, 24, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        >
          <SoftCloudSvg className="h-auto w-full" />
        </motion.div>
        <motion.div
          className="absolute right-[6%] top-[18%] w-32 opacity-75 blur-[1px] sm:w-44"
          animate={{ x: [0, -22, 0] }}
          transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        >
          <SoftCloudSvg className="h-auto w-full" />
        </motion.div>
        <motion.div
          className="absolute bottom-[8%] left-[20%] w-40 opacity-55 blur-[2px] sm:w-56"
          animate={{ x: [0, 18, 0] }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        >
          <SoftCloudSvg className="h-auto w-full" />
        </motion.div>
      </div>

      <p className="sr-only" aria-live="polite">
        Bolhas estouradas: {poppedCount}
      </p>

      {/* Anéis suaves de estouro */}
      <AnimatePresence>
        {rings.map((ring) => (
          <motion.span
            key={ring.id}
            initial={{ opacity: 0.75, scale: 0.85 }}
            animate={{ opacity: 0, scale: 1.55 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="pointer-events-none absolute z-20 rounded-full"
            style={{
              left: ring.x - ring.size / 2,
              top: ring.y - ring.size / 2,
              width: ring.size,
              height: ring.size,
              border: `3px solid ${ring.color}`,
            }}
            aria-hidden="true"
          />
        ))}
      </AnimatePresence>

      {/* Gotinhas suaves ao estourar */}
      <AnimatePresence>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0.9, scale: 1 }}
            animate={{
              x: p.vx,
              y: p.vy,
              scale: 0.2,
              opacity: 0,
            }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="pointer-events-none absolute z-30 rounded-full"
            style={{
              left: p.x - p.size / 2,
              top: p.y - p.size / 2,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              boxShadow: "0 0 6px rgba(255, 255, 255, 0.8)",
            }}
            aria-hidden="true"
          />
        ))}
      </AnimatePresence>

      {/* Camada de Bolhas furta-cor pastéis */}
      <AnimatePresence>
        {bubbles.map((bubble) => (
          <motion.button
            key={bubble.id}
            type="button"
            aria-label="Bolha de sabão. Toque para estourar."
            initial={{ scale: 0.2, opacity: 0 }}
            animate={{
              scale: 1,
              opacity: 1,
              y: [0, -14, 0],
              x: [0, 6, 0],
            }}
            exit={{
              scale: 1.35,
              opacity: 0,
              filter: "blur(6px)",
              pointerEvents: "none",
              transition: { duration: 0.4, ease: "easeOut" },
            }}
            transition={{
              scale: { type: "spring", stiffness: 95, damping: 16 },
              opacity: { duration: 0.5, ease: "easeOut" },
              y: { repeat: Infinity, duration: 4.6, ease: "easeInOut" },
              x: { repeat: Infinity, duration: 3.8, ease: "easeInOut" },
            }}
            onClick={(e) => {
              if (e.detail === 0) popBubble(bubble);
            }}
            onPointerDown={(e) => {
              e.stopPropagation();
              if (e.pointerType === "touch") return;
              popBubble(bubble);
            }}
            onTouchStart={(event) => {
              event.preventDefault();
              event.stopPropagation();
              popBubble(bubble);
            }}
            className="absolute z-20 cursor-pointer rounded-full focus:outline-none focus-visible:ring-4 focus-visible:ring-white/80"
            style={{
              left: bubble.x,
              top: bubble.y,
              width: bubble.size,
              height: bubble.size,
              touchAction: "none",
              border: "2px solid rgba(255, 255, 255, 0.72)",
              background: `radial-gradient(circle at 30% 28%, rgba(255, 255, 255, 0.85) 0%, rgba(255, 255, 255, 0.12) 28%, ${bubble.palette.tint} 72%, rgba(255, 255, 255, 0.5) 100%)`,
              boxShadow: `inset -8px -10px 18px ${bubble.palette.rim}, inset 8px 8px 16px rgba(255, 255, 255, 0.72), 0 8px 20px -8px rgba(96, 125, 139, 0.2)`,
            }}
          >
            {/* Reflexo principal de bolha de sabão */}
            <span
              className="pointer-events-none absolute left-[18%] top-[16%] h-[24%] w-[30%] -rotate-24 rounded-full bg-white/75 blur-[1px]"
              aria-hidden="true"
            />
            {/* Pontinho de luz secundário */}
            <span
              className="pointer-events-none absolute bottom-[22%] right-[22%] h-[11%] w-[11%] rounded-full bg-white/60"
              aria-hidden="true"
            />
          </motion.button>
        ))}
      </AnimatePresence>
    </div>
  );
}
