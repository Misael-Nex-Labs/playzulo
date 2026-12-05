import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import type { Game } from "@/lib/games";

const CARD_SOFT_BG: Record<string, string> = {
  "zen-green": "#f3f8e6",
  "zen-pink": "#fef2f6",
  "zen-blue": "#eff9fe",
  "zen-yellow": "#fff7ea",
  "zen-cream": "#fffdf0",
};

interface GameCardProps {
  game: Game;
  priority?: boolean;
}

export default function GameCard({ game, priority = false }: GameCardProps) {
  const softBg = CARD_SOFT_BG[game.color] ?? "#ffffff";

  return (
    <Link
      href={`/jogos/${game.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[2.25rem] border-4 border-white shadow-sm transition-all duration-500 hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-4 focus-visible:ring-zen-green/60"
      style={{ backgroundColor: softBg }}
    >
      {/* Capa do jogo em 4:3 (paddingBottom garante altura estável em flex-col no Safari e HMR) */}
      <div
        className="relative w-full shrink-0 overflow-hidden bg-white/50"
        style={{ height: 0, paddingBottom: "75%" }}
      >
        <Image
          src={game.image}
          alt={game.title}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
        />
        <span className="absolute left-3.5 top-3.5 rounded-full border border-white/80 bg-white/92 px-3.5 py-1 text-xs font-bold text-zen-gray shadow-xs backdrop-blur-xs">
          {game.ageRange}
        </span>
      </div>

      {/* Conteúdo acolhedor */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-display text-2xl font-bold leading-snug text-zen-gray">
          {game.title}
        </h3>
        <p className="mt-2 mb-6 flex-1 text-sm font-medium leading-relaxed text-zen-gray/80">
          {game.shortDescription}
        </p>

        <span
          className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-white px-5 py-3 font-display text-base font-bold shadow-xs transition-colors duration-500 group-hover:bg-white"
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.82)",
            color: "#526c79",
          }}
        >
          <Play size={16} fill="currentColor" aria-hidden="true" />
          Jogar agora
        </span>
      </div>
    </Link>
  );
}
