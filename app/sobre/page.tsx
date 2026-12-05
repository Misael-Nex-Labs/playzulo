import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Heart, ShieldCheck, Sparkles, Brain } from "lucide-react";
import SiteHeader from "@/components/ui/SiteHeader";
import SiteFooter from "@/components/ui/SiteFooter";

export const metadata: Metadata = {
  title: "Sobre Nós | PlayZulo",
  description:
    "Descubra a filosofia por trás do PlayZulo e como criamos um ambiente digital seguro e de baixa estimulação para bebês e crianças pequenas.",
};

export default function SobrePage() {
  return (
    <div className="flex min-h-screen flex-col bg-zen-bg text-zen-gray font-sans">
      <SiteHeader active="sobre" />

      <main className="mx-auto w-full max-w-4xl flex-1 space-y-14 px-6 pb-20 pt-8 sm:pt-12">
        <header className="space-y-5 text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-zen-pink/30 text-[#d48ba5]">
            <Heart size={30} fill="currentColor" aria-hidden="true" />
          </div>
          <h1 className="font-display text-4xl font-bold tracking-tight text-zen-gray sm:text-5xl md:text-6xl">
            O Manifesto PlayZulo
          </h1>
          <p className="mx-auto max-w-2xl text-lg font-medium leading-relaxed text-zen-gray/80 md:text-2xl">
            Acreditamos que o primeiro contato da criança com a tecnologia deve ser um momento de calma, descoberta e segurança.
          </p>
        </header>

        <div className="space-y-8">
          <section className="relative overflow-hidden rounded-[2.5rem] border-4 border-white bg-white p-8 shadow-xs md:p-11 space-y-5">
            <div className="pointer-events-none absolute right-0 top-0 h-56 w-56 -translate-y-1/2 translate-x-1/4 rounded-full bg-zen-blue/25 blur-3xl" />
            <h2 className="flex items-center gap-3 font-display text-2xl font-bold sm:text-3xl">
              <Sparkles className="text-[#6ca1bf]" size={26} aria-hidden="true" />
              Por que “Baixa Estimulação”?
            </h2>
            <div className="space-y-4 text-base font-medium leading-relaxed text-zen-gray/80 sm:text-lg">
              <p>
                A internet está cheia de jogos frenéticos, com cores neon piscantes, sirenes e uma chuva de estímulos desenhados para viciar a mente infantil. Isso pode causar irritabilidade e sobrecarga sensorial em bebês e crianças pequenas (1 a 5 anos).
              </p>
              <p>
                O PlayZulo vai na direção oposta. Nós adotamos o “Manifesto Zen”, com paletas de cores pastéis, sons suaves de madeira ou sinos e interações lentas. A ideia não é prender a criança por horas, mas oferecer alguns minutos de aprendizado de causa e efeito com total tranquilidade.
              </p>
            </div>
          </section>

          <section className="relative overflow-hidden rounded-[2.5rem] border-4 border-white bg-white p-8 shadow-xs md:p-11 space-y-5">
            <div className="pointer-events-none absolute left-0 top-0 h-56 w-56 -translate-x-1/4 -translate-y-1/2 rounded-full bg-zen-green/20 blur-3xl" />
            <h2 className="flex items-center gap-3 font-display text-2xl font-bold sm:text-3xl">
              <ShieldCheck className="text-[#7d9748]" size={26} aria-hidden="true" />
              Segurança em Primeiro Lugar
            </h2>
            <div className="space-y-4 text-base font-medium leading-relaxed text-zen-gray/80 sm:text-lg">
              <p>
                Como pais e criadores, sabemos o quão assustador é deixar uma criança de 2 anos segurar um celular. Por isso, construímos regras inegociáveis para o PlayZulo:
              </p>
              <ul className="mt-4 list-disc space-y-2.5 pl-6">
                <li><strong>Livre de interrupções intrusivas.</strong> Nada de pop-ups, sirenes ou botões enganosos que tirem a criança do jogo de repente.</li>
                <li><strong>Zero pressão.</strong> Não existem “vidas”, “game over”, contadores de tempo ou placares competitivos. A criança brinca no próprio ritmo.</li>
                <li><strong>100% gratuito.</strong> Queremos que qualquer família tenha acesso a um ambiente digital saudável e seguro para brincar.</li>
              </ul>
            </div>
          </section>

          <section className="relative overflow-hidden rounded-[2.5rem] border-4 border-white bg-white p-8 shadow-xs md:p-11 space-y-5">
            <div className="pointer-events-none absolute bottom-0 right-0 h-56 w-56 translate-x-1/4 translate-y-1/2 rounded-full bg-zen-yellow/25 blur-3xl" />
            <h2 className="flex items-center gap-3 font-display text-2xl font-bold sm:text-3xl">
              <Brain className="text-[#c69445]" size={26} aria-hidden="true" />
              Foco no Desenvolvimento
            </h2>
            <div className="space-y-4 text-base font-medium leading-relaxed text-zen-gray/80 sm:text-lg">
              <p>
                Cada jogo é desenhado com um propósito simples, seja entender causa e efeito ao tocar em bolhas e estrelas, seja explorar cores, formas, números e vogais.
              </p>
              <p>
                Nosso maior objetivo é que, ao desligar a tela, a criança volte para o mundo real calma e curiosa, pronta para brincar com seus brinquedos físicos.
              </p>
            </div>
          </section>
        </div>

        <div className="pt-4 text-center">
          <Link
            href="/jogos"
            className="inline-flex items-center gap-3 rounded-full border-2 border-[#ABBB6C] bg-[#d4e6a5] px-10 py-4 font-display text-xl font-bold text-[#4b6470] shadow-sm transition-all duration-500 hover:-translate-y-0.5 hover:shadow-md"
          >
            Conhecer os Jogos
            <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
