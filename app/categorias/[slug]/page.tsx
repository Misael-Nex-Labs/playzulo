import { games } from "@/lib/games";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/ui/SiteHeader";
import SiteFooter from "@/components/ui/SiteFooter";
import GameCard from "@/components/ui/GameCard";

const siteUrl = "https://playzulo.vercel.app";

const categories = [
  {
    slug: "tocar-na-tela",
    title: "Jogos de tocar na tela",
    description:
      "Atividades simples para a criança tocar, observar uma resposta suave e explorar no próprio ritmo.",
    gameSlugs: ["tocar-nas-bolhas", "o-jardim-que-acorda", "toque-nas-estrelas", "sol"],
  },
  {
    slug: "cores",
    title: "Jogos de cores",
    description:
      "Experiências em tons pastéis para conhecer cores de um jeito tranquilo e seguro.",
    gameSlugs: ["cores-dos-bichinhos"],
  },
  {
    slug: "formas",
    title: "Jogos de formas",
    description:
      "Atividades de reconhecimento de círculos, quadrados e triângulos com feedback visual suave.",
    gameSlugs: ["arrastar-formas"],
  },
  {
    slug: "memoria",
    title: "Jogos de memória",
    description:
      "Jogos de observação e pares, sem cronômetro, pontuação competitiva ou pressão para acertar rápido.",
    gameSlugs: ["memoria-dos-bichinhos"],
  },
  {
    slug: "numeros",
    title: "Jogos de números",
    description:
      "Atividades de contagem e quantidades em tons pastéis, sem pressa e sem estímulo competitivo.",
    gameSlugs: ["numeros"],
  },
  {
    slug: "letras",
    title: "Jogos de vogais",
    description:
      "Atividades para descobrir as vogais e palavras que começam com cada uma, sem pressa e sem estímulo competitivo.",
    gameSlugs: ["letrinha"],
  },
] as const;

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);

  if (!category) return {};

  return {
    title: `${category.title} grátis | PlayZulo`,
    description: `${category.description} Jogos educativos gratuitos, seguros e de baixa estimulação para crianças de 1 a 5 anos.`,
    alternates: {
      canonical: `/categorias/${category.slug}`,
    },
    openGraph: {
      title: `${category.title} grátis | PlayZulo`,
      description: category.description,
      url: `/categorias/${category.slug}`,
      type: "website",
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);

  if (!category) {
    notFound();
  }

  const categoryGames = category.gameSlugs
    .map((gameSlug) => games.find((game) => game.slug === gameSlug))
    .filter((game): game is (typeof games)[number] => Boolean(game));

  const categoryUrl = `${siteUrl}/categorias/${category.slug}`;
  const categoryItemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${category.title} do PlayZulo`,
    description: category.description,
    url: categoryUrl,
    itemListElement: categoryGames.map((game, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${siteUrl}/jogos/${game.slug}`,
      name: game.title,
      description: game.shortDescription,
    })),
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Início",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Categorias",
        item: `${siteUrl}/jogos`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: category.title,
        item: categoryUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(categoryItemListJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="flex min-h-screen flex-col bg-zen-bg text-zen-gray font-sans">
        <SiteHeader active="jogos" />

        <main className="mx-auto w-full max-w-6xl flex-1 space-y-14 px-6 pb-20 pt-8 sm:pt-12">
          <header className="mx-auto max-w-3xl space-y-4 text-center">
            <h1 className="font-display text-4xl font-bold tracking-tight text-zen-gray sm:text-5xl md:text-6xl">
              {category.title}
            </h1>
            <p className="text-lg font-medium leading-relaxed text-zen-gray/80 md:text-xl">
              {category.description}
            </p>
          </header>

          <section
            className={`mx-auto grid gap-7 ${
              categoryGames.length === 1
                ? "max-w-md grid-cols-1"
                : "grid-cols-1 md:grid-cols-2"
            }`}
          >
            {categoryGames.map((game, index) => (
              <GameCard key={game.slug} game={game} priority={index < 2} />
            ))}
          </section>

          <section className="rounded-[2.5rem] border-4 border-white bg-white/80 p-8 text-center shadow-xs md:p-10 space-y-4">
            <h2 className="font-display text-2xl font-bold text-zen-gray">
              Quer ver todos juntos?
            </h2>
            <p className="mx-auto max-w-2xl font-medium text-zen-gray/80">
              A coleção completa reúne jogos de toque, formas, cores, memória, números e vogais em um só lugar.
            </p>
            <Link
              href="/jogos"
              className="inline-flex items-center justify-center rounded-full border-2 border-[#ABBB6C] bg-[#d4e6a5] px-8 py-3.5 font-display text-base font-bold text-[#4b6470] shadow-xs transition-all duration-500 hover:-translate-y-0.5 hover:shadow-sm"
            >
              Ver todos os jogos
            </Link>
          </section>
        </main>

        <SiteFooter />
      </div>
    </>
  );
}
