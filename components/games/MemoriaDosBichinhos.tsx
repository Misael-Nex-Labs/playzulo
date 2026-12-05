"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { soundManager } from "@/lib/sounds";
import Image from "next/image";

type Animal =
  | "elefante"
  | "leao"
  | "girafa"
  | "passarinho"
  | "coelho"
  | "raposa"
  | "urso"
  | "gato";

type Card = {
  id: number;
  animal: Animal;
  faceUp: boolean;
  matched: boolean;
};

const LEVEL_PAIRS = [2, 2, 4, 4, 4, 4, 5, 5, 5, 6] as const;

const ANIMALS: Animal[] = [
  "elefante",
  "leao",
  "girafa",
  "passarinho",
  "coelho",
  "raposa",
  "urso",
  "gato",
];

const ANIMAL_LABELS: Record<Animal, string> = {
  elefante: "Elefante",
  leao: "Leão",
  girafa: "Girafa",
  passarinho: "Passarinho",
  coelho: "Coelho",
  raposa: "Raposa",
  urso: "Urso",
  gato: "Gato",
};

const ANIMAL_IMAGES: Record<Animal, string> = {
  elefante: "/images/elephant.png",
  leao: "/images/lion.png",
  girafa: "/images/giraffe.png",
  passarinho: "/images/bird.png",
  coelho: "/images/rabbit.png",
  raposa: "/images/fox.png",
  urso: "/images/bear.png",
  gato: "/images/cat.png",
};

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Estado inicial determinístico para SSR (sem Math.random durante a renderização)
function createDeterministicLevel1(): Card[] {
  const order: Animal[] = ["elefante", "leao", "leao", "elefante"];
  return order.map((animal, id) => ({
    id,
    animal,
    faceUp: false,
    matched: false,
  }));
}

function createCards(level: number): Card[] {
  const animals = ANIMALS.slice(0, LEVEL_PAIRS[level - 1]);
  return shuffle([...animals, ...animals]).map((animal, id) => ({
    id,
    animal,
    faceUp: false,
    matched: false,
  }));
}

function SparkleStar({ color }: { color: string }) {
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

function AnimalIllustration({ animal }: { animal: Animal }) {
  const imgSrc = ANIMAL_IMAGES[animal];
  const label = ANIMAL_LABELS[animal];

  return (
    <div className="pointer-events-none flex h-full w-full select-none flex-col items-center justify-center gap-1 p-2 sm:gap-2">
      <div className="relative mb-1 h-[65%] w-[75%] sm:mb-2">
        <Image
          src={imgSrc}
          alt={label}
          fill
          className="object-contain drop-shadow-sm"
          sizes="(max-width: 768px) 30vw, 15vw"
          draggable={false}
        />
      </div>
      <span className="font-display text-sm font-bold leading-none text-zen-gray capitalize sm:text-base md:text-lg">
        {label}
      </span>
    </div>
  );
}

function CardBack() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl border-4 border-[#c5a877] bg-[#d8bd91] shadow-[0_5px_0_#b99b6d]">
      <div className="absolute inset-3 rounded-2xl border-2 border-[#b99b6d]/60" />
      <div className="absolute inset-x-5 top-1/2 h-px bg-[#b99b6d]/40 shadow-[0_-11px_0_#b99b6d33,0_11px_0_#b99b6d33]" />
      <div className="relative flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#b99b6d]/70 bg-[#ead4ad]/60 text-2xl text-zen-gray/70">
        ✦
      </div>
    </div>
  );
}

export default function MemoriaDosBichinhos() {
  const [level, setLevel] = useState(1);
  const [cards, setCards] = useState<Card[]>(createDeterministicLevel1);
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [isChecking, setIsChecking] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const transitionRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pairCount = LEVEL_PAIRS[level - 1];
  const matchedPairs = useMemo(() => cards.filter((card) => card.matched).length / 2, [cards]);
  const complete = matchedPairs === pairCount;
  const gameFinished = level === LEVEL_PAIRS.length && complete;
  const columns =
    cards.length <= 4
      ? "grid-cols-2"
      : cards.length <= 8
        ? "grid-cols-4"
        : cards.length === 10
          ? "grid-cols-5"
          : "grid-cols-3 sm:grid-cols-6";

  useEffect(
    () => () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (transitionRef.current) clearTimeout(transitionRef.current);
    },
    [],
  );

  useEffect(() => {
    if (!complete || isChecking) return;
    soundManager.playSuccess();
    if (level === LEVEL_PAIRS.length) {
      return;
    }
    transitionRef.current = setTimeout(() => {
      setCards((current) => current.map((c) => ({ ...c, faceUp: false, matched: false })));

      transitionRef.current = setTimeout(() => {
        setLevel((current) => current + 1);
        setCards(createCards(level + 1));
        setFlippedIds([]);
      }, 600);
    }, 1150);
  }, [complete, isChecking, level]);

  const turnCard = (id: number) => {
    if (isChecking || complete || gameFinished) return;
    const card = cards.find((item) => item.id === id);
    if (!card || card.faceUp || card.matched || flippedIds.includes(id)) return;

    soundManager.playPop();
    const nextFlipped = [...flippedIds, id];
    setCards((current) =>
      current.map((item) => (item.id === id ? { ...item, faceUp: true } : item)),
    );
    if (nextFlipped.length === 1) {
      setFlippedIds(nextFlipped);
      return;
    }

    const [firstId, secondId] = nextFlipped;
    const first = cards.find((item) => item.id === firstId);
    const second = cards.find((item) => item.id === secondId);
    setFlippedIds([]);
    if (!first || !second) return;
    setIsChecking(true);

    if (first.animal === second.animal) {
      soundManager.playStarChime(matchedPairs + 1);
      setCards((current) =>
        current.map((item) =>
          item.id === firstId || item.id === secondId
            ? { ...item, faceUp: true, matched: true }
            : item,
        ),
      );
      setIsChecking(false);
      return;
    }

    timeoutRef.current = setTimeout(() => {
      soundManager.playGentleMismatch();
      setCards((current) =>
        current.map((item) =>
          item.id === firstId || item.id === secondId ? { ...item, faceUp: false } : item,
        ),
      );
      setIsChecking(false);
    }, 1150);
  };

  const restart = () => {
    soundManager.playStarChime(0);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (transitionRef.current) clearTimeout(transitionRef.current);
    setCards((current) => current.map((c) => ({ ...c, faceUp: false, matched: false })));
    setFlippedIds([]);
    setIsChecking(false);

    transitionRef.current = setTimeout(() => {
      setLevel(1);
      setCards(createCards(1));
    }, 550);
  };

  return (
    <div
      className="relative flex h-full min-h-0 w-full flex-col items-center justify-between overflow-hidden rounded-[2rem] p-3 text-zen-gray select-none sm:p-5 md:p-7"
      style={{
        touchAction: "none",
        background:
          "linear-gradient(180deg, #faf5e8 0%, #f5edd9 55%, #eee2c6 100%)",
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          background:
            "radial-gradient(circle at 15% 12%, var(--color-zen-blue), transparent 36%), radial-gradient(circle at 85% 85%, var(--color-zen-pink), transparent 34%)",
        }}
        aria-hidden="true"
      />

      {/* Indicador discreto de progresso das fases */}
      <div className="pointer-events-none relative z-10 flex items-center gap-1.5" aria-hidden="true">
        {LEVEL_PAIRS.map((_, idx) => {
          const isCurrent = idx + 1 === level;
          const isDone = idx + 1 < level || gameFinished;
          return (
            <span
              key={idx}
              className="h-2 rounded-full transition-all duration-500"
              style={{
                width: isCurrent ? 20 : 8,
                backgroundColor: isCurrent
                  ? "#ABBB6C"
                  : isDone
                    ? "#d4e6a5"
                    : "rgba(96, 125, 139, 0.2)",
              }}
            />
          );
        })}
      </div>

      {/* Tabuleiro de Cartas */}
      <div className="relative z-10 flex min-h-0 flex-1 w-full items-center justify-center py-2">
        <div
          className={`grid w-full ${
            cards.length <= 4
              ? "max-w-[min(92vw,24rem)]"
              : cards.length <= 8
                ? "max-w-[min(92vw,42rem)]"
                : "max-w-[min(92vw,52rem)]"
          } ${columns} gap-2 sm:gap-3 md:gap-4`}
          style={{ perspective: 1000 }}
        >
          {cards.map((card) => {
            const faceUp = card.faceUp || card.matched;
            return (
              <motion.button
                key={card.id}
                type="button"
                aria-label={faceUp ? ANIMAL_LABELS[card.animal] : "Virar carta"}
                className="relative aspect-square min-w-0 cursor-pointer rounded-3xl outline-none focus-visible:ring-4 focus-visible:ring-zen-green/60"
                style={{ touchAction: "none" }}
                onClick={(event) => {
                  if (event.detail === 0) turnCard(card.id);
                }}
                onPointerDown={(event) => {
                  if (event.pointerType === "touch") return;
                  turnCard(card.id);
                }}
                onTouchStart={(event) => {
                  event.preventDefault();
                  turnCard(card.id);
                }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.div
                  className="absolute inset-0 h-full w-full"
                  animate={{ rotateY: faceUp ? 180 : 0 }}
                  transition={{ duration: 0.55, ease: "easeInOut" }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div className="absolute inset-0 h-full w-full" style={{ backfaceVisibility: "hidden" }}>
                    <CardBack />
                  </div>
                  <div
                    className="absolute inset-0 flex h-full w-full items-center justify-center rounded-3xl border-4 bg-zen-bg shadow-md transition-colors duration-500"
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                      borderColor: card.matched ? "#ABBB6C" : "rgba(255, 255, 255, 0.85)",
                    }}
                  >
                    <AnimalIllustration animal={card.animal} />
                  </div>
                </motion.div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Celebração suave entre níveis */}
      <AnimatePresence>
        {complete && !gameFinished && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="pointer-events-none absolute inset-x-0 top-12 z-30 flex justify-center"
            aria-live="polite"
          >
            <div
              className="flex items-center gap-2 rounded-full border-4 border-white px-6 py-2 shadow-md"
              style={{ backgroundColor: "#d4e6a5", color: "#607d8b" }}
            >
              <span className="h-5 w-5" aria-hidden="true">
                <SparkleStar color="#fff9c4" />
              </span>
              <span className="font-display text-lg font-black">Muito bem!</span>
              <span className="h-5 w-5" aria-hidden="true">
                <SparkleStar color="#ffe0b2" />
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tela Final de Parabéns centralizada */}
      <AnimatePresence>
        {gameFinished && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="absolute inset-0 z-40 flex items-center justify-center p-6"
            style={{ backgroundColor: "rgba(250, 245, 232, 0.84)", backdropFilter: "blur(6px)" }}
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
              <div className="flex items-end justify-center gap-2" aria-hidden="true">
                <motion.div
                  className="h-9 w-9"
                  animate={{ y: [0, -4, 0], rotate: [-6, 4, -6] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <SparkleStar color="#f8bbd0" />
                </motion.div>
                <motion.div
                  className="h-14 w-14"
                  animate={{ y: [0, -6, 0], scale: [1, 1.02, 1] }}
                  transition={{ duration: 3.0, repeat: Infinity, ease: "easeInOut" }}
                >
                  <SparkleStar color="#ffe0b2" />
                </motion.div>
                <motion.div
                  className="h-9 w-9"
                  animate={{ y: [0, -4, 0], rotate: [6, -4, 6] }}
                  transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                >
                  <SparkleStar color="#d4e6a5" />
                </motion.div>
              </div>

              <div className="space-y-1.5">
                <h2 className="font-display text-3xl font-black sm:text-4xl" style={{ color: "#607d8b" }}>
                  Parabéns!
                </h2>
                <p className="text-sm font-bold sm:text-base" style={{ color: "rgba(96, 125, 139, 0.78)" }}>
                  Você encontrou todos os bichinhos!
                </p>
              </div>

              <motion.button
                type="button"
                aria-label="Jogar novamente desde o primeiro nível"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                onClick={(event) => {
                  if (event.detail === 0) restart();
                }}
                onPointerDown={(event) => {
                  event.preventDefault();
                  if (event.pointerType === "touch") return;
                  restart();
                }}
                onTouchStart={(event) => {
                  event.preventDefault();
                  restart();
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
        {gameFinished
          ? "Parabéns! Você encontrou todos os bichinhos!"
          : `Nível ${level} de ${LEVEL_PAIRS.length}. ${matchedPairs} de ${pairCount} pares encontrados.`}
      </p>
    </div>
  );
}
