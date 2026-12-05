import Image from "next/image";
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="relative z-10 mt-auto w-full border-t border-zen-gray/10 bg-white/60 px-6 py-10 backdrop-blur-xs">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex flex-col items-center gap-1.5 text-center md:items-start md:text-left">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-display text-base font-bold text-zen-gray"
          >
            <Image
              src="/zulo_symbol.png"
              alt="PlayZulo"
              width={24}
              height={24}
              className="h-6 w-6 object-contain"
            />
            PlayZulo © 2026
          </Link>
          <p className="text-sm font-medium text-zen-gray/70">
            Feito com carinho para crianças de 1 a 5 anos · Desenvolvido por Misael Lima
          </p>
        </div>

        <nav aria-label="Links do rodapé" className="flex flex-wrap items-center justify-center gap-6 text-sm font-bold text-zen-gray/80">
          <Link href="/" className="transition-colors duration-400 hover:text-zen-gray">
            Início
          </Link>
          <Link href="/jogos" className="transition-colors duration-400 hover:text-zen-gray">
            Jogos
          </Link>
          <Link href="/sobre" className="transition-colors duration-400 hover:text-zen-gray">
            Sobre
          </Link>
          <Link href="/privacidade" className="transition-colors duration-400 hover:text-zen-gray">
            Privacidade
          </Link>
        </nav>
      </div>
    </footer>
  );
}
