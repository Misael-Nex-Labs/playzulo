import Image from "next/image";
import Link from "next/link";

interface SiteHeaderProps {
  active?: "home" | "jogos" | "sobre" | "privacidade";
}

export default function SiteHeader({ active }: SiteHeaderProps) {
  const navItems = [
    { id: "jogos", label: "Jogos", href: "/jogos" },
    { id: "sobre", label: "Sobre", href: "/sobre" },
    { id: "privacidade", label: "Privacidade", href: "/privacidade" },
  ] as const;

  return (
    <header className="relative z-20 w-full">
      <nav
        aria-label="Navegação principal"
        className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5 sm:py-6"
      >
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 rounded-full bg-white/80 py-1.5 pl-2.5 pr-4 shadow-xs border border-white transition-all duration-500 hover:bg-white hover:shadow-sm focus:outline-none focus-visible:ring-4 focus-visible:ring-zen-green/50"
        >
          <Image
            src="/zulo_symbol.png"
            alt="Símbolo PlayZulo"
            width={30}
            height={30}
            className="h-7 w-7 object-contain transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <span className="font-display text-lg font-bold tracking-tight text-zen-gray">
            PlayZulo
          </span>
        </Link>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {navItems.map((item) => {
            const isCurrent = active === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={isCurrent ? "page" : undefined}
                className="rounded-full px-3.5 py-2 text-sm font-bold transition-all duration-500 focus:outline-none focus-visible:ring-4 focus-visible:ring-zen-green/50 sm:px-4"
                style={{
                  backgroundColor: isCurrent ? "#d4e6a5" : "transparent",
                  color: isCurrent ? "#4f6875" : "rgba(96, 125, 139, 0.78)",
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
