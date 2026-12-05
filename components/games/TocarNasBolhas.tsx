"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { soundManager } from "@/lib/sounds";

interface Bubble {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
}

const COLORS = [
  "var(--color-zen-blue)", 
  "var(--color-zen-pink)", 
  "var(--color-zen-yellow)", 
  "var(--color-zen-cream)"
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

export default function TocarNasBolhas() {
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [poppedCount, setPoppedCount] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);
  const nextParticleId = useRef(0);
  const bubblesRef = useRef<Bubble[]>([]);
  const poppedCountRef = useRef(0);

  useEffect(() => {
    bubblesRef.current = bubbles;
  }, [bubbles]);

  useEffect(() => {
    poppedCountRef.current = poppedCount;
  }, [poppedCount]);

  const spawnBubble = useCallback(() => {
    if (!containerRef.current) return;

    const { width, height } = containerRef.current.getBoundingClientRect();
    if (width <= 0 || height <= 0) return;

    const size = Math.random() * 36 + 74;

    // Margem reduzida para espalhar mais as bolhas
    const safePadding = width < 600 ? 15 : 40;

    const availableWidth = Math.max(10, width - size - safePadding * 2);
    const availableHeight = Math.max(10, height - size - safePadding * 2);

    // Tenta escolher uma posição espaçada das bolhas já na tela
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
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    };

    const { maxBubbles } = getBubbleProgression(poppedCountRef.current);

    setBubbles((prev) => {
      if (prev.length >= maxBubbles) return prev;
      return [...prev, newBubble];
    });
  }, []);

  // Progressão suave e calma: começa sem demora e aumenta gradualmente
  // o limite de bolhas e o ritmo conforme a criança brinca.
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

    // Primeira bolha aparece suavemente logo após abrir o jogo
    timer = window.setTimeout(tick, 650);

    return () => {
      cancelled = true;
      if (timer !== null) window.clearTimeout(timer);
    };
  }, [spawnBubble]);

  // Se a criança estourar a última bolha da tela, traz outra de forma calma sem deixar vazio longo
  useEffect(() => {
    if (bubbles.length !== 0 || poppedCount === 0) return;

    const quickTimer = window.setTimeout(() => {
      spawnBubble();
    }, 750);

    return () => window.clearTimeout(quickTimer);
  }, [bubbles.length, poppedCount, spawnBubble]);

  const popBubble = (bubble: Bubble) => {
    soundManager.playPop();

    // Haptics are not part of PlayZulo's low-stim feedback. The calming
    // experience relies on the soft wood-block sound + the visual pop only.
    setPoppedCount(prev => prev + 1);

    // Criar partículas exatamente no centro da bolha
    const centerX = bubble.x + bubble.size / 2;
    const centerY = bubble.y + bubble.size / 2;

    const newParticles: Particle[] = Array.from({ length: 6 }).map(() => ({
      id: nextParticleId.current++,
      x: centerX,
      y: centerY,
      vx: (Math.random() - 0.5) * 85,
      vy: (Math.random() - 0.5) * 85,
      color: bubble.color,
    }));

    setParticles((prev) => [...prev, ...newParticles]);
    setBubbles((prev) => prev.filter((b) => b.id !== bubble.id));

    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !newParticles.find(np => np.id === p.id)));
    }, 1200);
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full bg-zen-bg overflow-hidden cursor-pointer rounded-[2rem]"
      style={{ touchAction: "none" }}
    >
      <p className="sr-only" aria-live="polite">Bolhas estouradas: {poppedCount}</p>
      {/* Camada de Partículas */}
      <AnimatePresence>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0.8, scale: 1 }}
            animate={{ 
              x: p.vx, 
              y: p.vy, 
              scale: 0, 
              opacity: 0 
            }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute w-3 h-3 rounded-full pointer-events-none z-30"
            style={{ 
              left: p.x, 
              top: p.y, 
              backgroundColor: p.color, 
              filter: "blur(1px)" 
            }}
          />
        ))}
      </AnimatePresence>

      {/* Camada de Bolhas */}
      <AnimatePresence>
        {bubbles.map((bubble) => (
          <motion.div
            key={bubble.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: 1, 
              opacity: 1,
              // Flutuação suave
              y: [0, -15, 0], 
              x: [0, 5, 0],
            }}
            exit={{ 
              scale: 1.5, 
              opacity: 0, 
              filter: "blur(10px)",
              pointerEvents: "none" 
            }}
            transition={{ 
              scale: { type: "spring", stiffness: 100, damping: 15 },
              y: { repeat: Infinity, duration: 4, ease: "easeInOut" },
              x: { repeat: Infinity, duration: 3, ease: "easeInOut" }
            }}
            onPointerDown={(e) => {
              e.stopPropagation();
              // On iOS Safari (and dual-input devices) `pointerType` may be
              // "touch" even though `PointerEvent` exists in `window`, so the
              // pointer handler skips touch pointers and the paired touch
              // handler below guarantees the pop fires everywhere.
              if (e.pointerType === "touch") return;
              popBubble(bubble);
            }}
            onTouchStart={(event) => {
              // Always fire the action on touch (iOS Safari reports `PointerEvent`
              // in `window` but never fires pointer events for touch input).
              // `preventDefault` keeps the pointer from also firing the action
              // on dual-input devices.
              event.preventDefault();
              popBubble(bubble);
            }}
            className="absolute rounded-full shadow-lg border-2 border-white/40 z-20"
            style={{
              left: bubble.x,
              top: bubble.y,
              width: bubble.size,
              height: bubble.size,
              background: `radial-gradient(circle at 30% 30%, white 0%, transparent 15%), radial-gradient(circle at 70% 70%, transparent 0%, rgba(255,255,255,0.1) 100%), ${bubble.color}`,
              backdropFilter: "blur(4px)",
              boxShadow: `inset -10px -10px 20px rgba(0,0,0,0.05), inset 10px 10px 20px rgba(255,255,255,0.4)`,
            }}
          >
            {/* Brilho de Reflexo Interno */}
            <div className="absolute top-[15%] left-[15%] w-[25%] h-[25%] bg-white/40 rounded-full blur-[2px]" />
          </motion.div>
        ))}
      </AnimatePresence>

    </div>
  );
}
