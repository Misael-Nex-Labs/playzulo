"use client";

import { useState } from "react";
import { Game } from "@/lib/games";
import { motion, AnimatePresence } from "framer-motion";
import GameCard from "@/components/ui/GameCard";

interface CategoryFilterProps {
  games: Game[];
}

type CategoryOption = {
  label: string;
  matches: (game: Game) => boolean;
};

const CATEGORIES: CategoryOption[] = [
  { label: "Todos", matches: () => true },
  { label: "Tocar", matches: (game: Game) => game.category === "tocar" },
  { label: "Cores", matches: (game: Game) => game.category === "cores" },
  { label: "Formas", matches: (game: Game) => game.category === "formas" },
  { label: "Memória", matches: (game: Game) => game.category === "memoria" },
  { label: "Números", matches: (game: Game) => game.category === "numeros" },
  { label: "Vogais", matches: (game: Game) => game.category === "letras" },
];

export default function CategoryFilter({ games }: CategoryFilterProps) {
  const [selected, setSelected] = useState<string>("Todos");

  const selectedCategory =
    CATEGORIES.find((category) => category.label === selected) ?? CATEGORIES[0];
  const filteredGames = games.filter(selectedCategory.matches);

  return (
    <div className="space-y-10">
      {/* Botões de Filtro */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
        {CATEGORIES.map((cat) => {
          const isSelected = selected === cat.label;
          return (
            <button
              key={cat.label}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelected(cat.label)}
              className="cursor-pointer rounded-full px-5 py-2.5 text-sm font-bold transition-all duration-400 focus:outline-none focus-visible:ring-4 focus-visible:ring-zen-green/60 sm:px-6 sm:py-3"
              style={{
                backgroundColor: isSelected ? "#d4e6a5" : "#ffffff",
                color: isSelected ? "#4b6470" : "rgba(96, 125, 139, 0.72)",
                border: isSelected ? "2px solid #ABBB6C" : "2px solid rgba(255, 255, 255, 0.9)",
                boxShadow: isSelected
                  ? "0 6px 16px -8px rgba(154, 165, 87, 0.55)"
                  : "0 2px 8px rgba(96, 125, 139, 0.06)",
              }}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Grid de Jogos */}
      <motion.div
        layout
        className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filteredGames.map((game, index) => (
            <motion.div
              layout
              key={game.slug}
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.4 } }}
              transition={{
                duration: 0.45,
                delay: Math.min(index * 0.06, 0.3),
                ease: "easeOut",
              }}
              className="h-full"
            >
              <GameCard game={game} priority={index < 3} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredGames.length === 0 && (
        <div className="py-16 text-center opacity-60">
          <p className="text-xl font-bold">Nenhum jogo encontrado nesta categoria.</p>
        </div>
      )}
    </div>
  );
}
