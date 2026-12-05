"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { soundManager } from "@/lib/sounds";
import {
  ANIMAL_COLORS,
  StorybookAnimalSvg,
  type AnimalName,
} from "@/components/games/cores-bichinhos-illustrations";

interface Animal {
  name: AnimalName;
  label: string;
  colorIndex: number;
  pulse: number;
}

const PAGES: Omit<Animal, "pulse">[][] = [
  [
    { name: "gato", label: "Gato", colorIndex: 2 },
    { name: "cachorro", label: "Cachorro", colorIndex: 1 },
    { name: "coelho", label: "Coelho", colorIndex: 3 },
    { name: "passarinho", label: "Passarinho", colorIndex: 0 },
  ],
  [
    { name: "tartaruga", label: "Tartaruga", colorIndex: 3 },
    { name: "caracol", label: "Caracol", colorIndex: 5 },
    { name: "peixe", label: "Peixe", colorIndex: 2 },
    { name: "joaninha", label: "Joaninha", colorIndex: 0 },
  ],
  [
    { name: "minhoca", label: "Minhoca", colorIndex: 7 },
    { name: "ratinho", label: "Ratinho", colorIndex: 5 },
    { name: "esquilo", label: "Esquilo", colorIndex: 6 },
    { name: "porquinho", label: "Porquinho", colorIndex: 0 },
  ],
];

const SPARKLE_SPOTS = [
  { x: -42, y: -26, size: 12 },
  { x: 42, y: -24, size: 11 },
  { x: -38, y: 24, size: 10 },
  { x: 40, y: 26, size: 12 },
];

function MiniSparkle({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full overflow-visible" aria-hidden="true">
      <path
        d="M12 2 C13.4 8.4 15.6 10.6 22 12 C15.6 13.4 13.4 15.6 12 22 C10.6 15.6 8.4 13.4 2 12 C8.4 10.6 10.6 8.4 12 2 Z"
        fill={color}
        stroke="#ffffff"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export default function CoresDosBichinhos() {
  const [page, setPage] = useState(0);
  const [animals, setAnimals] = useState<Animal[]>(() =>
    PAGES[0].map((item) => ({ ...item, pulse: 0 })),
  );
  const [activeAnnouncement, setActiveAnnouncement] = useState<string>("");
  const [wigglingName, setWigglingName] = useState<AnimalName | null>(null);
  const wiggleTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (wiggleTimerRef.current !== null) {
        window.clearTimeout(wiggleTimerRef.current);
      }
    };
  }, []);

  const changeColor = (name: AnimalName) => {
    const animal = animals.find((item) => item.name === name);
    if (!animal) return;

    const nextIndex = (animal.colorIndex + 1) % ANIMAL_COLORS.length;
    soundManager.playStarChime(nextIndex);
    setAnimals((current) =>
      current.map((item) =>
        item.name === name
          ? { ...item, colorIndex: nextIndex, pulse: item.pulse + 1 }
          : item,
      ),
    );
    setWigglingName(name);
    if (wiggleTimerRef.current !== null) {
      window.clearTimeout(wiggleTimerRef.current);
    }
    wiggleTimerRef.current = window.setTimeout(() => {
      setWigglingName(null);
      wiggleTimerRef.current = null;
    }, 650);
    setActiveAnnouncement(`${animal.label} mudou para ${ANIMAL_COLORS[nextIndex].name}.`);
  };

  const changePage = (nextPage: number) => {
    const normalized = (nextPage + PAGES.length) % PAGES.length;
    soundManager.playPop();
    setPage(normalized);
    setAnimals(PAGES[normalized].map((item) => ({ ...item, pulse: 0 })));
    setActiveAnnouncement(`Página ${normalized + 1} de ${PAGES.length}.`);
  };

  return (
    <div
      className="relative flex h-full min-h-0 w-full flex-col justify-between overflow-hidden rounded-[2rem] p-3.5 sm:p-5 md:p-6 text-zen-gray select-none"
      style={{
        touchAction: "none",
        background:
          "linear-gradient(180deg, #fffcf5 0%, #f8f3e8 65%, #f1e9d8 100%)",
      }}
      onTouchStart={(event) => event.preventDefault()}
      aria-label="Cores dos Bichinhos. Toque em cada animal para vê-lo mudar para cores pastéis."
    >
      {/* Fundo suave estilo quartinho Montessori com arco-íris pastel ao fundo */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute -right-20 -top-20 h-60 w-60 rounded-full opacity-45 blur-3xl"
          style={{ backgroundColor: "#ffe0b2" }}
        />
        <div
          className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full opacity-45 blur-3xl"
          style={{ backgroundColor: "#e0f7ff" }}
        />
        <svg
          viewBox="0 0 400 180"
          className="absolute left-1/2 top-2 w-72 -translate-x-1/2 opacity-25 sm:w-96"
        >
          <path d="M36 165 A164 164 0 0 1 364 165" fill="none" stroke="#f8bbd0" strokeWidth="14" strokeLinecap="round" />
          <path d="M56 165 A144 144 0 0 1 344 165" fill="none" stroke="#ffe0b2" strokeWidth="14" strokeLinecap="round" />
          <path d="M76 165 A124 124 0 0 1 324 165" fill="none" stroke="#fff9c4" strokeWidth="14" strokeLinecap="round" />
          <path d="M96 165 A104 104 0 0 1 304 165" fill="none" stroke="#d4e6a5" strokeWidth="14" strokeLinecap="round" />
          <path d="M116 165 A84 84 0 0 1 284 165" fill="none" stroke="#cdebfa" strokeWidth="14" strokeLinecap="round" />
        </svg>
      </div>

      {/* Grade 2x2 de bichinhos ilustrados com preenchimento total da cor pastel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`page-${page}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8, transition: { duration: 0.4, ease: "easeInOut" } }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative z-10 mx-auto grid min-h-0 flex-1 w-full max-w-3xl grid-cols-2 gap-3 sm:gap-5"
        >
          {animals.map((animal) => {
            const theme = ANIMAL_COLORS[animal.colorIndex];

            return (
              <motion.button
                key={animal.name}
                type="button"
                aria-label={`${animal.label}, cor ${theme.name}. Toque para mudar a cor.`}
                className="relative flex min-h-0 flex-col items-center justify-center overflow-hidden rounded-[2rem] border-4 border-white px-2 py-2 shadow-sm cursor-pointer transition-colors duration-500 focus:outline-none focus-visible:ring-4 focus-visible:ring-zen-green/60 sm:px-4 sm:py-3"
                style={{
                  backgroundColor: theme.cardBg,
                  boxShadow: "0 10px 24px -14px rgba(96, 125, 139, 0.25)",
                  touchAction: "none",
                }}
                whileHover={{ y: -2, scale: 1.015 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                onClick={(event) => {
                  if (event.detail === 0) changeColor(animal.name);
                }}
                onPointerDown={(event) => {
                  event.preventDefault();
                  if (event.pointerType === "touch") return;
                  changeColor(animal.name);
                }}
                onTouchStart={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  changeColor(animal.name);
                }}
              >
                {/* Onda de cor suave ao trocar a cor do bichinho */}
                <AnimatePresence>
                  {animal.pulse > 0 && (
                    <motion.span
                      key={`ripple-${animal.pulse}`}
                      initial={{ opacity: 0.72, scale: 0.35 }}
                      animate={{ opacity: 0, scale: 1.9 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.75, ease: "easeOut" }}
                      className="pointer-events-none absolute h-28 w-28 rounded-full"
                      style={{
                        background: `radial-gradient(circle, ${theme.fill} 0%, rgba(255,255,255,0) 72%)`,
                      }}
                      aria-hidden="true"
                    />
                  )}
                </AnimatePresence>

                {/* Estrelinhas pastéis comemorando a nova cor */}
                <AnimatePresence>
                  {animal.pulse > 0 && (
                    <div
                      key={`sparkles-${animal.pulse}`}
                      className="pointer-events-none absolute inset-0 flex items-center justify-center"
                      aria-hidden="true"
                    >
                      {SPARKLE_SPOTS.map((sp, idx) => (
                        <motion.div
                          key={idx}
                          className="absolute"
                          style={{ width: sp.size, height: sp.size }}
                          initial={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
                          animate={{
                            opacity: [0, 0.95, 0],
                            x: sp.x,
                            y: sp.y,
                            scale: [0.4, 1.02, 0.55],
                            rotate: idx % 2 === 0 ? 30 : -30,
                          }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.8, delay: idx * 0.04, ease: "easeOut" }}
                        >
                          <MiniSparkle color={idx % 2 === 0 ? "#fff9c4" : theme.fill} />
                        </motion.div>
                      ))}
                    </div>
                  )}
                </AnimatePresence>

                {/* Bichinho ilustrado em SVG que muda de cor suavemente */}
                <motion.div
                  className="relative z-10 flex h-24 w-28 items-center justify-center sm:h-28 sm:w-32 md:h-32 md:w-36"
                  style={{ filter: "drop-shadow(0 6px 10px rgba(96, 125, 139, 0.14))" }}
                  animate={
                    wigglingName === animal.name
                      ? { y: [0, -6, 0], rotate: [0, -5, 5, 0] }
                      : { y: 0, rotate: 0 }
                  }
                  transition={{ duration: 0.65, ease: "easeInOut" }}
                >
                  <StorybookAnimalSvg name={animal.name} theme={theme} />
                </motion.div>

                {/* Nome do bichinho + bolinha e nome da cor atual */}
                <div className="relative z-10 mt-1 flex flex-col items-center gap-0.5">
                  <span
                    className="font-display text-sm font-black leading-tight sm:text-base md:text-lg"
                    style={{ color: "#607d8b" }}
                  >
                    {animal.label}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-2.5 py-0.5 text-[11px] font-bold shadow-2xs sm:text-xs" style={{ color: "#607d8b" }}>
                    <span
                      className="h-2.5 w-2.5 rounded-full border"
                      style={{
                        backgroundColor: theme.fill,
                        borderColor: theme.stroke,
                        transition: "background-color 0.5s ease-in-out",
                      }}
                      aria-hidden="true"
                    />
                    {theme.name}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Navegação suave entre as 3 páginas de bichinhos */}
      <nav
        className="relative z-10 mt-3 flex shrink-0 items-center justify-center gap-5 sm:mt-4"
        aria-label="Trocar grupo de bichinhos"
      >
        <motion.button
          type="button"
          aria-label="Página anterior de bichinhos"
          className="flex h-11 w-14 cursor-pointer items-center justify-center rounded-full border-4 border-white shadow-sm focus:outline-none focus-visible:ring-4 focus-visible:ring-zen-green/60 sm:h-12 sm:w-16"
          style={{
            backgroundColor: "#d4e6a5",
            color: "#607d8b",
            boxShadow: "0 0 0 2px #ABBB6C, 0 6px 14px -6px rgba(154, 165, 87, 0.5)",
            touchAction: "none",
          }}
          whileHover={{ y: -2, scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          onClick={(event) => {
            if (event.detail === 0) changePage(page - 1);
          }}
          onPointerDown={(event) => {
            event.preventDefault();
            if (event.pointerType === "touch") return;
            changePage(page - 1);
          }}
          onTouchStart={(event) => {
            event.preventDefault();
            event.stopPropagation();
            changePage(page - 1);
          }}
        >
          <ChevronLeft size={24} strokeWidth={2.8} aria-hidden="true" />
        </motion.button>

        {/* Indicadores visuais das páginas */}
        <div className="flex items-center gap-2" aria-hidden="true">
          {PAGES.map((_, idx) => (
            <span
              key={idx}
              className="h-2.5 rounded-full transition-all duration-500"
              style={{
                width: idx === page ? 24 : 10,
                backgroundColor: idx === page ? "#ABBB6C" : "rgba(96, 125, 139, 0.22)",
              }}
            />
          ))}
        </div>

        <motion.button
          type="button"
          aria-label="Próxima página de bichinhos"
          className="flex h-11 w-14 cursor-pointer items-center justify-center rounded-full border-4 border-white shadow-sm focus:outline-none focus-visible:ring-4 focus-visible:ring-zen-green/60 sm:h-12 sm:w-16"
          style={{
            backgroundColor: "#d4e6a5",
            color: "#607d8b",
            boxShadow: "0 0 0 2px #ABBB6C, 0 6px 14px -6px rgba(154, 165, 87, 0.5)",
            touchAction: "none",
          }}
          whileHover={{ y: -2, scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          onClick={(event) => {
            if (event.detail === 0) changePage(page + 1);
          }}
          onPointerDown={(event) => {
            event.preventDefault();
            if (event.pointerType === "touch") return;
            changePage(page + 1);
          }}
          onTouchStart={(event) => {
            event.preventDefault();
            event.stopPropagation();
            changePage(page + 1);
          }}
        >
          <ChevronRight size={24} strokeWidth={2.8} aria-hidden="true" />
        </motion.button>
      </nav>

      <p className="sr-only" aria-live="polite">
        {activeAnnouncement || `Página ${page + 1} de ${PAGES.length}.`}
      </p>
    </div>
  );
}
