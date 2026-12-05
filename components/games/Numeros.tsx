"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, type TargetAndTransition } from "framer-motion";
import { soundManager } from "@/lib/sounds";

interface NumberTheme {
  value: number;
  word: string;
  itemLabel: string;
  bg: string;
  accent: string;
  stroke: string;
  getAnimate: (index: number) => TargetAndTransition;
}

const NUMBER_THEMES: NumberTheme[] = [
  {
    value: 1,
    word: "Um",
    itemLabel: "Sol brilhando",
    bg: "#ffe0b2",
    accent: "#b57a3c",
    stroke: "#e2b274",
    getAnimate: () => ({
      opacity: [0, 1],
      scale: [0.55, 1.02, 1],
      rotate: [0, 20, 0],
    }),
  },
  {
    value: 2,
    word: "Dois",
    itemLabel: "Nuvens flutuando",
    bg: "#e0f7ff",
    accent: "#4f84a8",
    stroke: "#98c7e0",
    getAnimate: (i) => ({
      opacity: [0, 1],
      x: [i % 2 === 0 ? -16 : 16, i % 2 === 0 ? 5 : -5, 0],
      scale: [0.72, 1],
    }),
  },
  {
    value: 3,
    word: "Três",
    itemLabel: "Flores desabrochando",
    bg: "#f8bbd0",
    accent: "#ad6780",
    stroke: "#dc95ae",
    getAnimate: () => ({
      opacity: [0, 1],
      scale: [0.4, 1.02, 1],
      rotate: [-14, 5, 0],
      y: [10, 0],
    }),
  },
  {
    value: 4,
    word: "Quatro",
    itemLabel: "Folhas na brisa",
    bg: "#d4e6a5",
    accent: "#6e843c",
    stroke: "#9eb368",
    getAnimate: (i) => ({
      opacity: [0, 1],
      scale: [0.6, 1.02, 1],
      y: [-16, 4, 0],
      x: [i % 2 === 0 ? -8 : 8, 0],
      rotate: [i % 2 === 0 ? -16 : 16, 0],
    }),
  },
  {
    value: 5,
    word: "Cinco",
    itemLabel: "Estrelas cintilando",
    bg: "#fff9c4",
    accent: "#a98736",
    stroke: "#dfca78",
    getAnimate: (i) => ({
      opacity: [0, 1],
      scale: [0.45, 1.02, 0.96, 1],
      rotate: [0, i % 2 === 0 ? 14 : -14, 0],
    }),
  },
  {
    value: 6,
    word: "Seis",
    itemLabel: "Gotinhas de chuva",
    bg: "#e0f7ff",
    accent: "#4f84a8",
    stroke: "#98c7e0",
    getAnimate: () => ({
      opacity: [0, 1],
      y: [-18, 3, 0],
      scale: [0.6, 1.02, 1],
    }),
  },
  {
    value: 7,
    word: "Sete",
    itemLabel: "Passarinhos cantando",
    bg: "#ffe0b2",
    accent: "#b57a3c",
    stroke: "#e2b274",
    getAnimate: (i) => ({
      opacity: [0, 1],
      scale: [0.6, 1.02, 1],
      y: [12, -6, 0],
      x: [i % 2 === 0 ? -7 : 7, 0],
      rotate: [-6, 4, 0],
    }),
  },
  {
    value: 8,
    word: "Oito",
    itemLabel: "Bolhas subindo",
    bg: "#f8bbd0",
    accent: "#ad6780",
    stroke: "#dc95ae",
    getAnimate: (i) => ({
      opacity: [0, 1],
      y: [18, -5, 0],
      x: [0, i % 2 === 0 ? 5 : -5, 0],
      scale: [0.45, 1.02, 1],
    }),
  },
  {
    value: 9,
    word: "Nove",
    itemLabel: "Corações pulsando",
    bg: "#f8bbd0",
    accent: "#ad6780",
    stroke: "#dc95ae",
    getAnimate: () => ({
      opacity: [0, 1],
      scale: [0.45, 1.02, 0.95, 1.02, 1],
    }),
  },
  {
    value: 10,
    word: "Dez",
    itemLabel: "Maçãs no pomar",
    bg: "#d4e6a5",
    accent: "#6e843c",
    stroke: "#9eb368",
    getAnimate: (i) => ({
      opacity: [0, 1],
      scale: [0.55, 1],
      rotate: [0, i % 2 === 0 ? 10 : -10, i % 2 === 0 ? -5 : 5, 0],
    }),
  },
];

function NumberItemSvg({ num }: { num: number }) {
  switch (num) {
    case 1: // Sol
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full overflow-visible" aria-hidden="true">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <g key={a} transform={`rotate(${a} 32 32)`}>
              <path d="M32 5 C35 10 35 15 32 18 C29 15 29 10 32 5 Z" fill="#ffe0b2" stroke="#dfa65a" strokeWidth="1.5" />
            </g>
          ))}
          <circle cx="32" cy="32" r="15" fill="#fff5b8" stroke="#dfa65a" strokeWidth="2.4" />
          <circle cx="27" cy="31" r="1.8" fill="#607d8b" />
          <circle cx="37" cy="31" r="1.8" fill="#607d8b" />
          <circle cx="24" cy="35" r="2.4" fill="#f8bbd0" opacity="0.8" />
          <circle cx="40" cy="35" r="2.4" fill="#f8bbd0" opacity="0.8" />
          <path d="M28 36 Q32 40 36 36" fill="none" stroke="#607d8b" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 2: // Nuvem
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full overflow-visible" aria-hidden="true">
          <path
            d="M14 44 H50 C56 44 60 39 60 34 C60 29 56 25 51 25 C49 18 43 14 36 15 C30 15 25 19 23 24 C17 24 12 29 12 35 C8 36 7 44 14 44 Z"
            fill="#e4f6ff"
            stroke="#8bbdd8"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle cx="28" cy="33" r="1.7" fill="#607d8b" />
          <circle cx="38" cy="33" r="1.7" fill="#607d8b" />
          <path d="M30 37 Q33 40 36 37" fill="none" stroke="#607d8b" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 3: // Flor
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full overflow-visible" aria-hidden="true">
          {[0, 72, 144, 216, 288].map((a) => (
            <g key={a} transform={`rotate(${a} 32 32)`}>
              <circle cx="32" cy="18" r="10.5" fill="#f8bbd0" stroke="#d48ba5" strokeWidth="2" />
            </g>
          ))}
          <circle cx="32" cy="32" r="9.5" fill="#fff6bd" stroke="#d8b95c" strokeWidth="2" />
        </svg>
      );
    case 4: // Folha
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full overflow-visible" aria-hidden="true">
          <path
            d="M14 48 C14 24 30 12 52 12 C52 34 40 50 16 50 Z"
            fill="#cde39e"
            stroke="#7f994a"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M12 52 Q28 36 46 18" fill="none" stroke="#7f994a" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M26 38 L24 28 M35 29 L43 31" fill="none" stroke="#7f994a" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 5: // Estrela
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full overflow-visible" aria-hidden="true">
          <polygon
            points="32,8 39,23 55,25 43,36 46,53 32,45 18,53 21,36 9,25 25,23"
            fill="#fff6b8"
            stroke="#d8b856"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <circle cx="27" cy="32" r="1.7" fill="#607d8b" />
          <circle cx="37" cy="32" r="1.7" fill="#607d8b" />
          <path d="M29 37 Q32 40 35 37" fill="none" stroke="#607d8b" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 6: // Gotinha
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full overflow-visible" aria-hidden="true">
          <path
            d="M32 10 C42 25 48 34 48 41 C48 50 41 56 32 56 C23 56 16 50 16 41 C16 34 22 25 32 10 Z"
            fill="#cdebfa"
            stroke="#79afc9"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <ellipse cx="26" cy="38" rx="3.5" ry="7" transform="rotate(14 26 38)" fill="#ffffff" opacity="0.7" />
        </svg>
      );
    case 7: // Passarinho
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full overflow-visible" aria-hidden="true">
          <path d="M16 36 L6 28 L10 40 Z" fill="#e8b878" stroke="#c9934c" strokeWidth="2" strokeLinejoin="round" />
          <ellipse cx="33" cy="36" rx="17" ry="13" fill="#ffe0b2" stroke="#d8a35c" strokeWidth="2.4" />
          <path d="M22 36 C26 27 38 29 39 38 C33 42 26 42 22 36 Z" fill="#f4cb8d" stroke="#d8a35c" strokeWidth="2" />
          <path d="M49 32 L58 35 L49 39 Z" fill="#f0a868" stroke="#c9864c" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="42" cy="32" r="2" fill="#607d8b" />
        </svg>
      );
    case 8: // Bolha
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full overflow-visible" aria-hidden="true">
          <circle cx="32" cy="32" r="22" fill="#fde6ee" stroke="#dc95ae" strokeWidth="2.6" />
          <circle cx="32" cy="32" r="18" fill="#f8bbd0" opacity="0.45" />
          <ellipse cx="24" cy="23" rx="6.5" ry="3.8" transform="rotate(-32 24 23)" fill="#ffffff" opacity="0.85" />
          <circle cx="40" cy="40" r="2.6" fill="#ffffff" opacity="0.7" />
        </svg>
      );
    case 9: // Coração
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full overflow-visible" aria-hidden="true">
          <path
            d="M32 52 C14 40 10 28 16 20 C21 14 28 16 32 22 C36 16 43 14 48 20 C54 28 50 40 32 52 Z"
            fill="#f8bbd0"
            stroke="#d48ba5"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <ellipse cx="23" cy="25" rx="4.5" ry="2.6" transform="rotate(-32 23 25)" fill="#ffffff" opacity="0.55" />
        </svg>
      );
    case 10: // Maçã
    default:
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full overflow-visible" aria-hidden="true">
          <path d="M32 20 Q33 12 38 10" fill="none" stroke="#a68464" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M33 17 Q43 10 47 16 Q41 22 33 19 Z" fill="#b4c979" stroke="#7f994a" strokeWidth="2" strokeLinejoin="round" />
          <path
            d="M32 22 C22 18 14 26 15 38 C16 49 24 55 32 52 C40 55 48 49 49 38 C50 26 42 18 32 22 Z"
            fill="#f7b5b5"
            stroke="#cf8282"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <ellipse cx="24" cy="31" rx="3.5" ry="6.5" transform="rotate(-16 24 31)" fill="#ffffff" opacity="0.45" />
        </svg>
      );
  }
}

export default function Numeros() {
  const [selectedNumber, setSelectedNumber] = useState<number>(1);
  const [animCycle, setAnimCycle] = useState<number>(0);
  const [countedIndices, setCountedIndices] = useState<number[]>([]);

  const currentTheme =
    NUMBER_THEMES.find((t) => t.value === selectedNumber) || NUMBER_THEMES[0];

  const triggerNumber = (num: number) => {
    soundManager.playNumberSound(num);
    setSelectedNumber(num);
    setCountedIndices([]);
    setAnimCycle((c) => c + 1);
  };

  const handleItemTap = (index: number) => {
    soundManager.playStarChime(index);
    setCountedIndices((prev) =>
      prev.includes(index) ? prev : [...prev, index],
    );
  };

  return (
    <div
      className="relative flex h-full min-h-0 w-full flex-col justify-between overflow-hidden rounded-[2rem] p-3 sm:p-5 md:p-6 text-zen-gray select-none"
      style={{
        touchAction: "none",
        backgroundColor: "#fffcf5",
      }}
    >
      {/* Fundo suave decorativo */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-45 blur-3xl transition-colors duration-700"
          style={{ backgroundColor: currentTheme.bg }}
        />
        <div
          className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full opacity-35 blur-3xl transition-colors duration-700"
          style={{ backgroundColor: currentTheme.bg }}
        />
      </div>

      {/* Palco Principal: Número em destaque + Objetos ilustrados animados */}
      <div className="relative z-10 flex min-h-0 flex-1 flex-col items-center justify-center gap-4 sm:flex-row sm:gap-7 md:gap-9">
        {/* Cartão do Número Grande */}
        <AnimatePresence mode="wait">
          <motion.button
            key={`num-card-${currentTheme.value}-${animCycle}`}
            type="button"
            aria-label={`Número ${currentTheme.value}, ${currentTheme.word}. Toque para ouvir e animar novamente.`}
            onClick={(event) => {
              if (event.detail === 0) triggerNumber(currentTheme.value);
            }}
            onPointerDown={(event) => {
              event.preventDefault();
              if (event.pointerType === "touch") return;
              triggerNumber(currentTheme.value);
            }}
            onTouchStart={(event) => {
              event.preventDefault();
              triggerNumber(currentTheme.value);
            }}
            initial={{ opacity: 0, scale: 0.9, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.4 } }}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex shrink-0 cursor-pointer flex-col items-center justify-center rounded-[2.25rem] border-4 border-white px-7 py-3.5 shadow-md sm:px-9 sm:py-5 focus:outline-none focus-visible:ring-4 focus-visible:ring-zen-green/60"
            style={{
              backgroundColor: currentTheme.bg,
              boxShadow: `0 12px 26px -12px ${currentTheme.stroke}`,
              touchAction: "none",
            }}
          >
            <span
              className="font-display text-5xl font-black leading-tight sm:text-7xl md:text-8xl"
              style={{ color: currentTheme.accent }}
            >
              {currentTheme.value}
            </span>
            <span className="mt-0.5 font-display text-lg font-bold text-zen-gray sm:text-2xl">
              {currentTheme.word}
            </span>
          </motion.button>
        </AnimatePresence>

        {/* Área de Contagem com Ilustrações Autorais em SVG */}
        <div className="flex min-h-0 w-full max-w-md flex-1 items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={`items-${currentTheme.value}-${animCycle}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.4 } }}
              transition={{ duration: 0.45 }}
              className={`grid place-items-center gap-2.5 sm:gap-3.5 ${
                currentTheme.value === 1
                  ? "grid-cols-1"
                  : currentTheme.value <= 4
                    ? "grid-cols-2"
                    : currentTheme.value <= 6
                      ? "grid-cols-3"
                      : "grid-cols-5"
              }`}
            >
              {Array.from({ length: currentTheme.value }, (_, index) => {
                const isCounted = countedIndices.includes(index);
                const itemSizeClass =
                  currentTheme.value === 1
                    ? "h-28 w-28 sm:h-36 sm:w-36"
                    : currentTheme.value <= 4
                      ? "h-18 w-18 sm:h-22 sm:w-22"
                      : "h-14 w-14 sm:h-16 sm:w-16 md:h-[4.5rem] md:w-[4.5rem]";
                return (
                  <motion.button
                    key={`${currentTheme.value}-item-${index}`}
                    type="button"
                    aria-label={`Contar ${index + 1}`}
                    initial={{ opacity: 0, scale: 0.45 }}
                    animate={
                      isCounted
                        ? { scale: [1, 1.02, 1], rotate: [0, 7, -5, 0], opacity: 1 }
                        : currentTheme.getAnimate(index)
                    }
                    whileTap={{ scale: 0.95 }}
                    transition={{
                      duration: 0.6,
                      delay: isCounted ? 0 : index * 0.07,
                      ease: "easeOut",
                    }}
                    onClick={(event) => {
                      if (event.detail === 0) handleItemTap(index);
                    }}
                    onPointerDown={(event) => {
                      event.preventDefault();
                      if (event.pointerType === "touch") return;
                      handleItemTap(index);
                    }}
                    onTouchStart={(event) => {
                      event.preventDefault();
                      handleItemTap(index);
                    }}
                    className={`relative flex cursor-pointer items-center justify-center rounded-2xl border-3 border-white p-2 shadow-sm transition-colors duration-500 focus:outline-none focus-visible:ring-4 focus-visible:ring-zen-green/60 ${itemSizeClass}`}
                    style={{
                      touchAction: "none",
                      backgroundColor: isCounted ? currentTheme.bg : "rgba(255, 255, 255, 0.9)",
                    }}
                  >
                    <NumberItemSvg num={currentTheme.value} />
                    <span className="absolute -bottom-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-white font-display text-[11px] font-black text-zen-gray shadow-xs">
                      {index + 1}
                    </span>
                  </motion.button>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Barra Inferior: Todos os números de 1 a 10 sempre visíveis */}
      <nav
        aria-label="Escolha um número de 1 a 10"
        className="relative z-10 mx-auto mt-2 w-full max-w-3xl shrink-0 rounded-[1.75rem] border-2 border-white bg-white/80 p-2 shadow-sm"
      >
        <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-10 sm:gap-2">
          {NUMBER_THEMES.map((item) => {
            const isSelected = item.value === selectedNumber;
            return (
              <motion.button
                key={item.value}
                type="button"
                aria-label={`Número ${item.value}`}
                aria-pressed={isSelected}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                onClick={(event) => {
                  if (event.detail === 0) triggerNumber(item.value);
                }}
                onPointerDown={(event) => {
                  event.preventDefault();
                  if (event.pointerType === "touch") return;
                  triggerNumber(item.value);
                }}
                onTouchStart={(event) => {
                  event.preventDefault();
                  triggerNumber(item.value);
                }}
                className="flex h-11 cursor-pointer items-center justify-center rounded-2xl font-display text-lg font-black transition-all duration-400 focus:outline-none focus-visible:ring-4 focus-visible:ring-zen-green/60 sm:h-12 sm:text-xl"
                style={{
                  backgroundColor: item.bg,
                  color: item.accent,
                  border: isSelected
                    ? `3px solid ${item.accent}`
                    : "2px solid rgba(255, 255, 255, 0.9)",
                  opacity: isSelected ? 1 : 0.84,
                  touchAction: "none",
                }}
              >
                {item.value}
              </motion.button>
            );
          })}
        </div>
      </nav>

      <p className="sr-only" aria-live="polite">
        Número selecionado {currentTheme.value}, {currentTheme.word}, {currentTheme.itemLabel}.
      </p>
    </div>
  );
}
