"use client";

import { motion, type Variants } from "framer-motion";
import {
  Pointer,
  Palette,
  Shapes,
  Brain,
  Calculator,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Clock,
  Heart,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { games } from "@/lib/games";
import SiteHeader from "@/components/ui/SiteHeader";
import SiteFooter from "@/components/ui/SiteFooter";
import GameCard from "@/components/ui/GameCard";

const cardVariants: Variants = {
  initial: {
    opacity: 0.25,
    y: 12,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const categories = [
  { name: "Tocar na Tela", slug: "tocar-na-tela", icon: Pointer, bg: "#e0f7ff" },
  { name: "Cores", slug: "cores", icon: Palette, bg: "#ffe0b2" },
  { name: "Formas", slug: "formas", icon: Shapes, bg: "#f8bbd0" },
  { name: "Memória", slug: "memoria", icon: Brain, bg: "#fff9c4" },
  { name: "Números", slug: "numeros", icon: Calculator, bg: "#e5d2ed" },
  { name: "Vogais", slug: "letras", icon: BookOpen, bg: "#d4e6a5" },
];

const HERO_PREVIEW_SLUGS = [
  "sol",
  "toque-nas-estrelas",
  "o-jardim-que-acorda",
  "arrastar-formas",
] as const;

const FEATURED_SLUGS = [
  "sol",
  "letrinha",
  "toque-nas-estrelas",
  "arrastar-formas",
  "o-jardim-que-acorda",
  "cores-dos-bichinhos",
] as const;

const heroPreviewGames = HERO_PREVIEW_SLUGS.map((slug) =>
  games.find((game) => game.slug === slug),
).filter((game): game is (typeof games)[number] => Boolean(game));

const featuredGames = FEATURED_SLUGS.map((slug) =>
  games.find((game) => game.slug === slug),
).filter((game): game is (typeof games)[number] => Boolean(game));

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-zen-bg text-zen-gray font-sans">
      {/* Brilhos pastéis ambientais bem sutis */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute -right-28 -top-24 h-96 w-96 rounded-full opacity-35 blur-[100px]"
          style={{ backgroundColor: "#ffe0b2" }}
        />
        <div
          className="absolute -left-28 top-1/3 h-80 w-80 rounded-full opacity-35 blur-[100px]"
          style={{ backgroundColor: "#e0f7ff" }}
        />
      </div>

      <SiteHeader active="home" />

      <main className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-6 pb-20">
        {/* Hero editorial acolhedor com prévia visual real dos jogos */}
        <section className="grid items-center gap-10 pb-16 pt-6 sm:pt-10 md:grid-cols-12 md:gap-8 lg:gap-12 lg:py-16">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex flex-col items-center space-y-6 text-center md:col-span-7 md:items-start md:text-left"
          >
            <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-zen-gray sm:text-5xl lg:text-6xl">
              Jogos calmos e gratuitos para crianças pequenas
            </h1>

            <p className="max-w-xl text-lg font-medium leading-relaxed text-zen-gray/80 sm:text-xl">
              Um ambiente seguro e de baixa estimulação, feito com carinho para descobertas tranquilas de 1 a 5 anos, sempre no ritmo da criança.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1 md:justify-start">
              <Link
                href="/jogos"
                className="inline-flex items-center gap-2.5 rounded-full border-2 border-[#ABBB6C] bg-[#d4e6a5] px-8 py-4 font-display text-lg font-bold text-[#4b6470] shadow-sm transition-all duration-500 hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-4 focus-visible:ring-zen-green/60 sm:text-xl"
              >
                Ver todos os jogos
                <ArrowRight size={20} aria-hidden="true" />
              </Link>
              <Link
                href="/sobre"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white bg-white/85 px-6 py-4 font-display text-base font-bold text-zen-gray shadow-xs transition-all duration-500 hover:-translate-y-0.5 hover:bg-white focus:outline-none focus-visible:ring-4 focus-visible:ring-zen-green/50"
              >
                Nosso Manifesto
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2 text-xs font-bold text-zen-gray/70 sm:gap-6 sm:text-sm md:justify-start">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={16} className="text-[#7d9748]" aria-hidden="true" />
                Sem interrupções
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={16} className="text-[#c69445]" aria-hidden="true" />
                Sem pressa
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Heart size={16} className="text-[#d48ba5]" aria-hidden="true" />
                100% grátis
              </span>
            </div>
          </motion.div>

          {/* Mosaico suave 2x2 com capas reais dos jogos */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="mx-auto grid w-full max-w-md grid-cols-2 gap-3.5 sm:gap-4 md:col-span-5 md:max-w-none"
          >
            {heroPreviewGames.map((game, idx) => (
              <Link
                key={game.slug}
                href={`/jogos/${game.slug}`}
                className={`group relative block aspect-square w-full overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-md focus:outline-none focus-visible:ring-4 focus-visible:ring-zen-green/60 ${
                  idx % 2 === 1 ? "sm:translate-y-4" : ""
                }`}
                style={{ aspectRatio: "1 / 1" }}
              >
                <Image
                  src={game.image}
                  alt={game.title}
                  fill
                  priority={idx < 2}
                  sizes="(max-width: 768px) 45vw, 22vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-x-2.5 bottom-2.5 truncate rounded-full bg-white/90 px-3 py-1 text-center font-display text-xs font-bold text-zen-gray shadow-xs backdrop-blur-xs">
                  {game.title}
                </span>
              </Link>
            ))}
          </motion.div>
        </section>

        {/* Categorias com 6 cores pastéis distintas */}
        <section className="space-y-8 py-12">
          <h2 className="font-display text-2xl font-bold text-zen-gray sm:text-3xl">
            Explorar por tema
          </h2>

          <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-6">
            {categories.map((cat, idx) => (
              <motion.div
                key={cat.slug}
                variants={cardVariants}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: idx * 0.06 }}
              >
                <Link
                  href={`/categorias/${cat.slug}`}
                  className="group flex h-full flex-col items-center justify-center rounded-[2rem] border-4 border-white bg-white p-5 shadow-xs transition-all duration-500 hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-4 focus-visible:ring-zen-green/60"
                >
                  <div
                    className="mb-3.5 flex h-14 w-14 items-center justify-center rounded-full transition-transform duration-500 group-hover:scale-[1.03]"
                    style={{ backgroundColor: cat.bg }}
                  >
                    <cat.icon size={28} className="text-zen-gray" aria-hidden="true" />
                  </div>
                  <span className="text-center font-display text-sm font-bold leading-tight text-zen-gray sm:text-base">
                    {cat.name}
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Jogos em destaque usando o GameCard unificado */}
        <section className="space-y-8 py-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-zen-gray sm:text-3xl">
              Jogos em destaque
            </h2>
            <Link
              href="/jogos"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-zen-gray/80 transition-colors duration-400 hover:text-zen-gray"
            >
              Ver todos os {games.length} jogos
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {featuredGames.map((game, idx) => (
              <motion.div
                key={game.slug}
                variants={cardVariants}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true, amount: 0.12 }}
                transition={{ delay: Math.min(idx * 0.06, 0.25) }}
                className="h-full"
              >
                <GameCard game={game} />
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
