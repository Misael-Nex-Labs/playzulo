"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { soundManager } from "@/lib/sounds";
import {
  TOTAL_ROUNDS,
  VOWELS,
  WordIllustration,
  type VowelKey,
} from "@/components/games/letrinha-illustrations";

function getFigureAnimation(letter: VowelKey) {
  switch (letter) {
    case "A":
      return { rotate: [0, -3, 2.5, 0], scale: [0.92, 1.02, 1] };
    case "E":
      return { rotate: [0, 7, -5, 0], scale: [0.9, 1.02, 1] };
    case "I":
      return { y: [8, -3, 0], scale: [0.92, 1.01, 1] };
    case "O":
      return { rotate: [0, -6, 5, -2, 0], scale: [0.92, 1.01, 1] };
    case "U":
      return { y: [0, -6, 0], rotate: [0, -3, 3, 0], scale: [0.92, 1.02, 1] };
  }
}

export default function Letrinha() {
  const [roundIndex, setRoundIndex] = useState<number>(0);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  // A primeira vogal já começa aberta no palco, então já conta como vista na rodada
  const [visitedIndices, setVisitedIndices] = useState<number[]>([0]);
  const [animCycle, setAnimCycle] = useState<number>(0);

  const currentVowel = VOWELS[selectedIndex];
  const currentEntry = currentVowel.rounds[roundIndex];
  const currentPalette = currentEntry.palette;
  const allVisited = visitedIndices.length === VOWELS.length;

  const selectVowel = (index: number) => {
    soundManager.playStarChime(VOWELS[index].noteIndex);
    setSelectedIndex(index);
    setAnimCycle((cycle) => cycle + 1);
    setVisitedIndices((prev) => (prev.includes(index) ? prev : [...prev, index]));
  };

  const goToNextRound = () => {
    soundManager.playSuccess();
    setRoundIndex((currentRound) => (currentRound + 1) % TOTAL_ROUNDS);
    setSelectedIndex(0);
    // O A da nova rodada já aparece aberto, então começa marcado como visto
    setVisitedIndices([0]);
    setAnimCycle((cycle) => cycle + 1);
  };

  return (
    <div
      className="relative flex h-full min-h-0 w-full flex-col justify-between overflow-hidden rounded-[2rem] p-4 sm:p-6 md:p-7 text-zen-gray select-none"
      style={{
        touchAction: "none",
        backgroundColor: "#fffcf5",
      }}
      aria-label="Jogo das Vogais. Toque em A, E, I, O ou U para ver a figura e a palavra de cada vogal."
    >
      {/* Fundo suave que acompanha delicadamente a cor da vogal escolhida */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-45 blur-3xl transition-colors duration-700"
          style={{ backgroundColor: currentPalette.bg }}
        />
        <div
          className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full opacity-35 blur-3xl transition-colors duration-700"
          style={{ backgroundColor: currentPalette.bg }}
        />
      </div>

      {/* Botão suave no canto superior direito para avançar de rodada quando todas as 5 vogais forem vistas */}
      <AnimatePresence>
        {allVisited && (
          <motion.button
            key={`next-round-${roundIndex}`}
            type="button"
            aria-label="Ir para a próxima rodada de palavras"
            initial={{ opacity: 0, scale: 0.78, y: -6 }}
            animate={{ opacity: 1, scale: [1, 1.02, 1], y: 0 }}
            exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.4, ease: "easeInOut" } }}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            transition={{
              opacity: { duration: 0.5, ease: "easeOut" },
              y: { duration: 0.5, ease: "easeOut" },
              scale: { duration: 3.2, repeat: Infinity, ease: "easeInOut" },
            }}
            onClick={(event) => {
              if (event.detail === 0) goToNextRound();
            }}
            onPointerDown={(event) => {
              event.preventDefault();
              if (event.pointerType === "touch") return;
              goToNextRound();
            }}
            onTouchStart={(event) => {
              event.preventDefault();
              goToNextRound();
            }}
            className="absolute right-4 top-4 z-30 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border-4 border-white shadow-md focus:outline-none focus-visible:ring-4 focus-visible:ring-zen-green/60 sm:right-6 sm:top-6 sm:h-16 sm:w-16"
            style={{
              backgroundColor: "#d4e6a5",
              color: "#607d8b",
              boxShadow: "0 0 0 2px #ABBB6C, 0 10px 24px -8px rgba(154, 165, 87, 0.55)",
              touchAction: "none",
            }}
          >
            <ArrowRight className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={3} aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Palco Principal centralizado: Vogal em destaque + Figura ilustrada da palavra */}
      <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center py-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${roundIndex}-${currentVowel.letter}-${animCycle}`}
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96, transition: { duration: 0.4, ease: "easeInOut" } }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex w-full max-w-2xl flex-col items-center justify-center gap-4 sm:flex-row sm:gap-7 md:gap-9"
          >
            {/* Bloco Grande da Vogal */}
            <motion.button
              type="button"
              aria-label={`Vogal ${currentVowel.letter} de ${currentEntry.word}. Toque para ouvir novamente.`}
              onClick={(event) => {
                // Native button clicks cover keyboard activation only; pointer
                // and touch input are handled by their immediate event handlers.
                if (event.detail === 0) selectVowel(selectedIndex);
              }}
              onPointerDown={(event) => {
                event.preventDefault();
                if (event.pointerType === "touch") return;
                selectVowel(selectedIndex);
              }}
              onTouchStart={(event) => {
                event.preventDefault();
                selectVowel(selectedIndex);
              }}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="flex h-32 w-32 shrink-0 cursor-pointer items-center justify-center rounded-[2.25rem] border-4 border-white shadow-md focus:outline-none focus-visible:ring-4 focus-visible:ring-zen-green/60 sm:h-44 sm:w-44 md:h-52 md:w-52"
              style={{
                backgroundColor: currentPalette.bg,
                boxShadow: `0 12px 28px -12px ${currentPalette.stroke}`,
                touchAction: "none",
              }}
            >
              <span
                className="font-display text-7xl font-black leading-none sm:text-8xl md:text-[7.5rem]"
                style={{ color: currentPalette.accent }}
              >
                {currentVowel.letter}
              </span>
            </motion.button>

            {/* Cartão da Figura Ilustrada + Palavra com a inicial destacada apenas na cor */}
            <motion.button
              type="button"
              aria-label={`${currentEntry.word}. Toque na figura para animar e ouvir o som suave.`}
              onClick={(event) => {
                if (event.detail === 0) selectVowel(selectedIndex);
              }}
              onPointerDown={(event) => {
                event.preventDefault();
                if (event.pointerType === "touch") return;
                selectVowel(selectedIndex);
              }}
              onTouchStart={(event) => {
                event.preventDefault();
                selectVowel(selectedIndex);
              }}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="flex w-full max-w-[260px] cursor-pointer flex-col items-center justify-center gap-2 rounded-[2.25rem] border-4 border-white px-6 py-4 shadow-md focus:outline-none focus-visible:ring-4 focus-visible:ring-zen-green/60 sm:max-w-[300px] sm:py-5"
              style={{
                backgroundColor: currentPalette.softBg,
                boxShadow: "0 12px 30px -14px rgba(96, 125, 139, 0.22)",
                touchAction: "none",
              }}
            >
              <motion.div
                className="h-32 w-32 sm:h-36 sm:w-36 md:h-40 md:w-40"
                animate={getFigureAnimation(currentVowel.letter)}
                transition={{ duration: 0.85, ease: "easeInOut" }}
              >
                <WordIllustration id={currentEntry.id} />
              </motion.div>

              <span
                className="font-display text-3xl font-black tracking-normal sm:text-4xl"
                style={{ color: "#607d8b" }}
              >
                <span style={{ color: currentPalette.accent }}>
                  {currentEntry.initialChar}
                </span>
                {currentEntry.wordRest}
              </span>
            </motion.button>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Indicador discreto de rodada + Barra Inferior com as 5 vogais */}
      <div className="relative z-10 mx-auto flex w-full max-w-2xl shrink-0 flex-col items-center gap-2">
        <div className="flex items-center gap-2" aria-hidden="true">
          {Array.from({ length: TOTAL_ROUNDS }, (_, idx) => (
            <span
              key={idx}
              className="h-2 rounded-full transition-all duration-500"
              style={{
                width: idx === roundIndex ? 22 : 8,
                backgroundColor: idx === roundIndex ? currentPalette.stroke : "rgba(96, 125, 139, 0.2)",
              }}
            />
          ))}
        </div>

        <nav
          aria-label="Escolha uma vogal entre A, E, I, O e U"
          className="w-full rounded-[1.75rem] border-2 border-white bg-white/80 p-2 shadow-sm sm:p-2.5"
        >
          <div className="grid grid-cols-5 gap-2 sm:gap-3">
            {VOWELS.map((vowel, index) => {
              const isSelected = index === selectedIndex;
              const isVisited = visitedIndices.includes(index);
              const entry = vowel.rounds[roundIndex];
              const palette = entry.palette;

              return (
                <motion.button
                  key={vowel.letter}
                  type="button"
                  aria-label={`Letra ${vowel.letter}, ${entry.word}`}
                  aria-pressed={isSelected}
                  onClick={(event) => {
                    // Native button clicks cover keyboard activation only; pointer
                    // and touch input are handled by their immediate event handlers.
                    if (event.detail === 0) selectVowel(index);
                  }}
                  onPointerDown={(event) => {
                    event.preventDefault();
                    if (event.pointerType === "touch") return;
                    selectVowel(index);
                  }}
                  onTouchStart={(event) => {
                    event.preventDefault();
                    selectVowel(index);
                  }}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="relative flex h-14 cursor-pointer flex-col items-center justify-center rounded-2xl transition-all duration-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-zen-green/60 sm:h-18"
                  style={{
                    backgroundColor: palette.bg,
                    border: isSelected ? `3px solid ${palette.accent}` : "2px solid rgba(255, 255, 255, 0.9)",
                    opacity: isSelected ? 1 : 0.84,
                    boxShadow: isSelected
                      ? "0 8px 18px -8px rgba(96, 125, 139, 0.35)"
                      : "0 2px 6px rgba(96, 125, 139, 0.08)",
                    touchAction: "none",
                  }}
                >
                  {/* Pontinho sutil indicando vogal já explorada nesta rodada */}
                  {isVisited && (
                    <span
                      className="pointer-events-none absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-full border border-white"
                      style={{ backgroundColor: palette.accent }}
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className="font-display text-2xl font-black leading-none transition-colors duration-700 sm:text-3xl"
                    style={{ color: palette.accent }}
                  >
                    {vowel.letter}
                  </span>
                  <span
                    className="mt-0.5 hidden text-[11px] font-bold sm:block"
                    style={{ color: "#607d8b" }}
                  >
                    {entry.word}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </nav>
      </div>

      <p className="sr-only" aria-live="polite">
        Rodada {roundIndex + 1} de {TOTAL_ROUNDS}. Vogal {currentVowel.letter}, {currentEntry.word}.
      </p>
    </div>
  );
}
