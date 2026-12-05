import type { Metadata } from "next";
import Link from "next/link";
import { Baby, Cookie, ShieldCheck } from "lucide-react";
import SiteHeader from "@/components/ui/SiteHeader";
import SiteFooter from "@/components/ui/SiteFooter";

export const metadata: Metadata = {
  title: "Privacidade | PlayZulo",
  description:
    "Política de privacidade do PlayZulo, com jogos infantis gratuitos, sem login e sem coleta intencional de dados pessoais de crianças.",
};

export default function PrivacidadePage() {
  return (
    <div className="flex min-h-screen flex-col bg-zen-bg text-zen-gray font-sans">
      <SiteHeader active="privacidade" />

      <main className="mx-auto w-full max-w-4xl flex-1 space-y-12 px-6 pb-20 pt-8 sm:pt-12">
        <header className="space-y-5 text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-zen-blue/70 text-[#4f84a8]">
            <ShieldCheck size={30} aria-hidden="true" />
          </div>
          <h1 className="font-display text-4xl font-bold tracking-tight text-zen-gray sm:text-5xl md:text-6xl">
            Privacidade simples e clara
          </h1>
          <p className="mx-auto max-w-2xl text-lg font-medium leading-relaxed text-zen-gray/80 md:text-xl">
            O PlayZulo foi pensado para crianças pequenas e para famílias que querem uma experiência calma, gratuita e livre de interrupções.
          </p>
        </header>

        <div className="grid gap-6">
          <section className="space-y-4 rounded-[2.5rem] border-4 border-white bg-white p-8 shadow-xs md:p-10">
            <h2 className="flex items-center gap-3 font-display text-2xl font-bold">
              <Baby className="text-[#d48ba5]" size={26} aria-hidden="true" />
              Dados de crianças
            </h2>
            <p className="text-base font-medium leading-relaxed text-zen-gray/80 sm:text-lg">
              O PlayZulo não pede nome, e-mail, foto, localização, idade exata ou qualquer cadastro da criança. Os jogos funcionam sem login e sem área de conta.
            </p>
          </section>

          <section className="space-y-4 rounded-[2.5rem] border-4 border-white bg-white p-8 shadow-xs md:p-10">
            <h2 className="flex items-center gap-3 font-display text-2xl font-bold">
              <Cookie className="text-[#c69445]" size={26} aria-hidden="true" />
              Cookies e anúncios
            </h2>
            <p className="text-base font-medium leading-relaxed text-zen-gray/80 sm:text-lg">
              Atualmente o PlayZulo não exibe anúncios nem utiliza cookies de marketing. No futuro, se o site crescer e precisarmos ajudar a manter o projeto gratuito, poderemos exibir apenas anúncios não intrusivos, fora da área de brincadeira e sem pop-ups ou rastreamento de crianças. Qualquer mudança desse tipo será explicada com transparência nesta página.
            </p>
          </section>

          <section className="space-y-4 rounded-[2.5rem] border-4 border-white bg-white p-8 shadow-xs md:p-10">
            <h2 className="flex items-center gap-3 font-display text-2xl font-bold">
              <ShieldCheck className="text-[#7d9748]" size={26} aria-hidden="true" />
              Ambiente seguro
            </h2>
            <p className="text-base font-medium leading-relaxed text-zen-gray/80 sm:text-lg">
              O projeto é estático e não possui backend próprio, banco de dados, chat, compras internas ou mensagens entre usuários. A proposta é reduzir riscos e manter a brincadeira simples.
            </p>
          </section>
        </div>

        <section className="space-y-4 rounded-[2.5rem] border-4 border-white bg-zen-cream/65 p-8 text-center shadow-xs md:p-10">
          <h2 className="font-display text-2xl font-bold">Para pais e responsáveis</h2>
          <p className="mx-auto max-w-2xl font-medium leading-relaxed text-zen-gray/80">
            Recomendamos que crianças pequenas usem qualquer tela com acompanhamento de um adulto e por períodos curtos. O PlayZulo ajuda a tornar esse momento mais calmo, mas não substitui brincadeiras físicas, conversa e descanso.
          </p>
          <Link
            href="/jogos"
            className="inline-flex items-center justify-center rounded-full border-2 border-[#ABBB6C] bg-[#d4e6a5] px-8 py-3.5 font-display text-base font-bold text-[#4b6470] shadow-xs transition-all duration-500 hover:-translate-y-0.5 hover:shadow-sm"
          >
            Ver jogos seguros
          </Link>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
