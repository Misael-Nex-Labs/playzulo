import { Metadata } from "next";
import { games } from "@/lib/games";
import CategoryFilter from "@/components/ui/CategoryFilter";
import SiteHeader from "@/components/ui/SiteHeader";
import SiteFooter from "@/components/ui/SiteFooter";

const siteUrl = "https://playzulo.vercel.app";

export const metadata: Metadata = {
  title: "Jogos Educativos Gratuitos para Crianças | PlayZulo",
  description:
    "Explore nossa coleção de jogos de baixa estimulação. Seguros, educativos e desenhados para bebês e crianças de 1 a 5 anos.",
  alternates: {
    canonical: "/jogos",
  },
  openGraph: {
    title: "Jogos Educativos Gratuitos para Crianças | PlayZulo",
    description:
      "Explore jogos infantis gratuitos, seguros e com baixa estimulação para crianças de 1 a 5 anos.",
    url: "/jogos",
    type: "website",
  },
};

const gamesItemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Jogos educativos gratuitos do PlayZulo",
  description: "Coleção de jogos infantis gratuitos, seguros e de baixa estimulação.",
  itemListElement: games.map((game, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: `${siteUrl}/jogos/${game.slug}`,
    name: game.title,
    description: game.shortDescription,
  })),
};

export default function GamesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(gamesItemListJsonLd) }}
      />
      <div className="flex min-h-screen flex-col bg-zen-bg text-zen-gray font-sans">
        <SiteHeader active="jogos" />

        <main className="mx-auto w-full max-w-6xl flex-1 space-y-14 px-6 pb-20 pt-8 sm:pt-12">
          <header className="mx-auto max-w-2xl space-y-4 text-center">
            <h1 className="font-display text-4xl font-bold tracking-tight text-zen-gray sm:text-5xl md:text-6xl">
              Todos os Jogos
            </h1>
            <p className="text-lg font-medium leading-relaxed text-zen-gray/80 md:text-xl">
              Jogos educativos gratuitos para crianças de 1 a 5 anos, sem pressa e feitos para brincar com calma.
            </p>
          </header>

          <section>
            <CategoryFilter games={games} />
          </section>

          <section className="rounded-[2.5rem] border-4 border-white bg-[#fef2f6] p-8 text-center shadow-xs md:p-11">
            <h2 className="font-display text-2xl font-bold text-zen-gray">
              Novas experiências estão chegando
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base font-medium leading-relaxed text-zen-gray/80 md:text-lg">
              A coleção cresce aos poucos com jogos de <strong>alfabetização, números, música e vocabulário</strong>, sempre no ritmo tranquilo do PlayZulo.
            </p>
          </section>
        </main>

        <SiteFooter />
      </div>
    </>
  );
}
