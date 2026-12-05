"use client";

import { Game } from "@/lib/games";
import {
  ArrowLeft,
  Play,
  Clock,
  ShieldCheck,
  ChevronRight,
  Heart,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
} from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { gameComponents } from "@/lib/game-registry";
import { soundManager } from "@/lib/sounds";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import SiteHeader from "@/components/ui/SiteHeader";
import SiteFooter from "@/components/ui/SiteFooter";

interface GameViewProps {
  game: Game;
  otherGames: Game[];
}

export default function GameView({ game, otherGames }: GameViewProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const stageRef = useRef<HTMLElement>(null);
  const router = useRouter();

  useEffect(() => {
    const syncFullscreen = () => {
      if (!document.fullscreenElement) {
        setIsExpanded(false);
      }
    };
    document.addEventListener("fullscreenchange", syncFullscreen);
    return () => {
      document.removeEventListener("fullscreenchange", syncFullscreen);
    };
  }, []);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isExpanded && !document.fullscreenElement) {
        setIsExpanded(false);
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isExpanded]);

  const startGame = () => {
    if (isPlaying) return;
    setIsPlaying(true);
    try {
      soundManager.unlock();
    } catch {}
  };

  const toggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    soundManager.setMuted(next);
  };

  const toggleFullscreen = async () => {
    if (document.fullscreenElement) {
      try {
        await document.exitFullscreen();
      } catch {}
      setIsExpanded(false);
      return;
    }

    if (isExpanded) {
      setIsExpanded(false);
      return;
    }

    const stage = stageRef.current;
    if (stage && typeof stage.requestFullscreen === "function") {
      try {
        await stage.requestFullscreen();
        setIsExpanded(true);
        return;
      } catch {
        // Fallback CSS fullscreen para dispositivos como iOS Safari
      }
    }
    setIsExpanded(true);
  };

  // Prioriza sugestões da mesma faixa etária na barra lateral
  const suggestedGames = [
    ...otherGames.filter((other) => other.ageRange === game.ageRange),
    ...otherGames.filter((other) => other.ageRange !== game.ageRange),
  ].slice(0, 4);

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-zen-bg text-zen-gray font-sans">
      {/* Background Decorativo Dinâmico */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-25" aria-hidden="true">
        <div
          className="absolute -right-24 -top-24 h-96 w-96 rounded-full blur-[100px]"
          style={{ backgroundColor: `var(--${game.color})` }}
        />
        <div
          className="absolute -left-24 top-1/2 h-64 w-64 rounded-full blur-[80px]"
          style={{ backgroundColor: `var(--${game.color})` }}
        />
      </div>

      <SiteHeader active="jogos" />

      <main className="relative z-10 mx-auto w-full max-w-5xl flex-1 px-6 pb-20 pt-2">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          {/* Linha superior: Voltar + Controles discretos para pais (Som e Tela cheia) */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => router.back()}
              className="group inline-flex cursor-pointer items-center gap-2 text-sm font-bold text-zen-gray/70 transition-colors hover:text-zen-gray"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-xs transition-transform duration-500 group-hover:scale-[1.02]">
                <ArrowLeft size={16} aria-hidden="true" />
              </span>
              Voltar
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Ativar som dos jogos" : "Silenciar som dos jogos"}
                aria-pressed={isMuted}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white bg-white/85 px-3.5 py-2 text-xs font-bold text-zen-gray shadow-xs transition-colors duration-400 hover:bg-white focus:outline-none focus-visible:ring-4 focus-visible:ring-zen-green/50"
              >
                {isMuted ? (
                  <VolumeX size={15} aria-hidden="true" />
                ) : (
                  <Volume2 size={15} aria-hidden="true" />
                )}
                <span>{isMuted ? "Som desligado" : "Som ligado"}</span>
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={isExpanded ? "Sair da tela cheia" : "Abrir jogo em tela cheia"}
                aria-pressed={isExpanded}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white bg-white/85 px-3.5 py-2 text-xs font-bold text-zen-gray shadow-xs transition-colors duration-400 hover:bg-white focus:outline-none focus-visible:ring-4 focus-visible:ring-zen-green/50"
              >
                {isExpanded ? (
                  <Minimize2 size={15} aria-hidden="true" />
                ) : (
                  <Maximize2 size={15} aria-hidden="true" />
                )}
                <span className="hidden sm:inline">{isExpanded ? "Sair" : "Tela cheia"}</span>
              </button>
            </div>
          </div>

          {/* Header do Jogo */}
          <header className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="space-y-2.5">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full border border-white bg-white/90 px-3.5 py-1 text-xs font-bold text-zen-gray shadow-2xs">
                  {game.ageRange}
                </span>
                <span className="rounded-full border border-white bg-white/90 px-3.5 py-1 text-xs font-bold capitalize text-zen-gray/75 shadow-2xs">
                  {game.category}
                </span>
              </div>
              <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-zen-gray md:text-5xl">
                {game.title}
              </h1>
            </div>

            <div className="hidden items-center gap-3 rounded-full border border-white bg-white/75 px-4 py-2.5 text-xs font-bold text-zen-gray/75 shadow-2xs md:flex">
              <ShieldCheck size={15} className="text-[#7d9748]" aria-hidden="true" />
              <span>Sem interrupções · Sem pressa · Grátis</span>
            </div>
          </header>

          {/* Área do Jogo (suporta modo expandido / tela cheia com saída discreta) */}
          <section
            ref={stageRef}
            className={
              isExpanded
                ? "fixed inset-0 z-50 flex h-screen w-screen items-center justify-center bg-zen-bg p-3 sm:p-5"
                : "relative aspect-[4/5] w-full overflow-hidden rounded-[2.75rem] border-[8px] border-white bg-white/50 shadow-xl backdrop-blur-md md:aspect-video md:border-[12px]"
            }
          >
            {isExpanded && (
              <div className="absolute left-2 top-2 z-50 flex items-center gap-1.5 rounded-full bg-white/55 p-1 opacity-45 backdrop-blur-xs transition-opacity duration-400 hover:opacity-100 focus-within:opacity-100">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Ativar som" : "Silenciar som"}
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/80 text-zen-gray shadow-2xs transition-colors hover:bg-white"
                >
                  {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
                </button>
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  aria-label="Sair da tela cheia"
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/80 text-zen-gray shadow-2xs transition-colors hover:bg-white"
                >
                  <Minimize2 size={14} />
                </button>
              </div>
            )}

            <div className={isExpanded ? "relative h-full w-full overflow-hidden rounded-[2rem]" : "relative h-full w-full"}>
              <AnimatePresence mode="wait">
                {isPlaying && gameComponents[game.slug] ? (
                  <motion.div
                    key="game-canvas"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45 }}
                    className="absolute inset-0 z-20 h-full w-full"
                  >
                    {gameComponents[game.slug]}
                  </motion.div>
                ) : (
                  <motion.div
                    key="start-screen"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 1.03, filter: "blur(6px)" }}
                    transition={{ duration: 0.45 }}
                    className="absolute inset-0 flex flex-col items-center justify-center gap-5 overflow-hidden p-6 sm:gap-6 md:p-8"
                    style={{
                      background:
                        "linear-gradient(180deg, #fffcf5 0%, #f8f3e8 100%)",
                    }}
                  >
                    {/* Halo suave da cor do jogo */}
                    <div
                      className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-3xl"
                      style={{ backgroundColor: `var(--${game.color})` }}
                      aria-hidden="true"
                    />

                    {/* Cartão nítido da capa real do jogo */}
                    <motion.div
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                      className="relative z-10 h-36 w-36 overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-lg sm:h-44 sm:w-44 md:h-52 md:w-52"
                    >
                      <Image
                        src={game.image}
                        alt={game.title}
                        fill
                        sizes="(max-width: 768px) 180px, 220px"
                        priority
                        className="object-cover"
                      />
                    </motion.div>

                    <p className="relative z-10 max-w-md px-4 text-center text-base font-bold text-zen-gray/85 sm:text-lg">
                      {game.shortDescription}
                    </p>

                    <motion.button
                      type="button"
                      aria-label={`Começar o jogo ${game.title}`}
                      whileHover={{ y: -2, scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      className="relative z-30 inline-flex cursor-pointer items-center gap-3 rounded-full border-2 border-[#ABBB6C] font-display text-lg font-bold shadow-md transition-shadow hover:shadow-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-zen-green/60 sm:text-2xl"
                      style={{
                        backgroundColor: "#d4e6a5",
                        color: "#4b6470",
                        padding: "16px 38px",
                        touchAction: "manipulation",
                      }}
                      onClick={(event) => {
                        if (event.detail === 0) startGame();
                      }}
                      onPointerDown={(event) => {
                        event.preventDefault();
                        if (event.pointerType === "touch") return;
                        startGame();
                      }}
                      onTouchStart={(event) => {
                        event.preventDefault();
                        startGame();
                      }}
                    >
                      <Play className="h-5 w-5 sm:h-6 sm:w-6" fill="currentColor" aria-hidden="true" />
                      <span>Jogar agora</span>
                    </motion.button>

                    <div className="relative z-10 flex flex-wrap items-center justify-center gap-5 text-xs font-bold text-zen-gray/55">
                      <span className="inline-flex items-center gap-1.5">
                        <ShieldCheck size={14} aria-hidden="true" /> Seguro
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={14} aria-hidden="true" /> Sem pressão
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Heart size={14} aria-hidden="true" /> Grátis
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </section>

          {/* Informações de SEO e Descrição */}
          <section className="mt-8 grid gap-10 md:grid-cols-3">
            <div className="space-y-8 md:col-span-2">
              <div className="space-y-4">
                <h2 className="flex items-center gap-2.5 font-display text-2xl font-bold">
                  <span className="h-7 w-2 rounded-full bg-zen-green" aria-hidden="true" />
                  Sobre o Jogo
                </h2>
                <div className="whitespace-pre-line text-base font-medium leading-relaxed text-zen-gray/80 sm:text-lg">
                  {game.fullDescription}
                </div>
              </div>

              <div className="space-y-4 border-t border-zen-gray/10 pt-8">
                <h2 className="flex items-center gap-2.5 font-display text-2xl font-bold">
                  <span className="h-7 w-2 rounded-full bg-zen-yellow" aria-hidden="true" />
                  Como Brincar
                </h2>
                <ol className="grid gap-3 text-sm font-medium text-zen-gray/80 md:text-base">
                  {[
                    "Toque em jogar e deixe a criança explorar a tela no próprio ritmo.",
                    "Observe junto, nomeando cores, formas, letras ou bichinhos com frases curtas.",
                    "Quando ela quiser parar, volte aos jogos sem cobrança de acertos ou pontuação.",
                  ].map((step, index) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 rounded-3xl border-2 border-white bg-white/75 p-4 shadow-2xs"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-zen-cream font-display text-xs font-bold text-zen-gray">
                        {index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* FAQ Section */}
              <div className="space-y-4 border-t border-zen-gray/10 pt-8">
                <h2 className="font-display text-xl font-bold">Dúvidas Comuns</h2>
                <div className="grid gap-3.5">
                  {game.faq.map((item, i) => (
                    <div
                      key={i}
                      className="rounded-3xl border-2 border-white bg-white/75 p-5 shadow-2xs"
                    >
                      <h3 className="mb-1.5 font-display text-base font-bold text-zen-gray">
                        {item.question}
                      </h3>
                      <p className="text-sm font-medium leading-relaxed text-zen-gray/80">
                        {item.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <aside>
              <div className="space-y-5 rounded-[2.25rem] border-4 border-white bg-white p-6 shadow-xs">
                <h2 className="font-display text-xl font-bold text-zen-gray">Mais Jogos</h2>
                <div className="grid gap-3">
                  {suggestedGames.map((other) => (
                    <Link
                      key={other.slug}
                      href={`/jogos/${other.slug}`}
                      className="group flex items-center gap-3.5 rounded-2xl p-2 transition-colors duration-400 hover:bg-zen-bg"
                    >
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 border-white shadow-2xs">
                        <Image
                          src={other.image}
                          alt={other.title}
                          fill
                          sizes="64px"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className="truncate font-display text-sm font-bold text-zen-gray transition-colors group-hover:text-[#6e843c]">
                          {other.title}
                        </h3>
                        <p className="text-xs font-bold text-zen-gray/60">{other.ageRange}</p>
                      </div>
                    </Link>
                  ))}
                </div>
                <Link
                  href="/jogos"
                  className="flex items-center justify-center gap-1.5 rounded-full border-2 border-white bg-zen-bg py-3 text-xs font-bold uppercase tracking-wider text-zen-gray transition-colors duration-400 hover:bg-zen-cream"
                >
                  Ver todos os jogos <ChevronRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </section>
        </motion.div>
      </main>

      <SiteFooter />
    </div>
  );
}
