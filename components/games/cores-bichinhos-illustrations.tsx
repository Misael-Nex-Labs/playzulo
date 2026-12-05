"use client";

import React from "react";

export type AnimalName =
  | "gato"
  | "cachorro"
  | "coelho"
  | "passarinho"
  | "tartaruga"
  | "caracol"
  | "peixe"
  | "joaninha"
  | "minhoca"
  | "ratinho"
  | "esquilo"
  | "porquinho";

export interface AnimalColorTheme {
  name: string;
  fill: string;
  shade: string;
  stroke: string;
  cardBg: string;
}

export const ANIMAL_COLORS: AnimalColorTheme[] = [
  { name: "Rosa chá", fill: "#f8bbd0", shade: "#eb9eb9", stroke: "#c47491", cardBg: "#fef2f6" },
  { name: "Amarelo", fill: "#ffe0a3", shade: "#f3c97b", stroke: "#c69445", cardBg: "#fff8eb" },
  { name: "Azul céu", fill: "#cdebfa", shade: "#a7d7f0", stroke: "#6ca1bf", cardBg: "#f0f9fe" },
  { name: "Verde", fill: "#cde39e", shade: "#b3cc7d", stroke: "#7d9748", cardBg: "#f5faeb" },
  { name: "Creme", fill: "#fff6bd", shade: "#f0e18d", stroke: "#c2ab4d", cardBg: "#fffdf0" },
  { name: "Lilás", fill: "#e3c8ec", shade: "#cda8da", stroke: "#9b74ab", cardBg: "#f8f1fb" },
  { name: "Pêssego", fill: "#ffd0bc", shade: "#f2b296", stroke: "#c48066", cardBg: "#fff3ee" },
  { name: "Menta", fill: "#bde6dc", shade: "#98d3c5", stroke: "#61a192", cardBg: "#eefaf7" },
];

const transitionStyle: React.CSSProperties = {
  transition: "fill 0.55s ease-in-out, stroke 0.55s ease-in-out",
};

function GatoSvg({ theme }: { theme: AnimalColorTheme }) {
  return (
    <svg viewBox="0 0 140 124" className="h-full w-full overflow-visible" aria-hidden="true">
      {/* Rabinho curvado */}
      <path
        d="M98 96 C120 96 124 72 114 60"
        fill="none"
        stroke={theme.stroke}
        strokeWidth="12"
        strokeLinecap="round"
        style={transitionStyle}
      />
      <path
        d="M98 96 C120 96 124 72 114 60"
        fill="none"
        stroke={theme.fill}
        strokeWidth="6.5"
        strokeLinecap="round"
        style={transitionStyle}
      />
      {/* Corpo sentado */}
      <ellipse cx="68" cy="88" rx="30" ry="24" fill={theme.fill} stroke={theme.stroke} strokeWidth="3.2" style={transitionStyle} />
      <ellipse cx="68" cy="92" rx="16" ry="14" fill="#fffdf8" opacity="0.65" />
      {/* Orelhinhas pontudas */}
      <path d="M44 48 L39 20 L62 36 Z" fill={theme.fill} stroke={theme.stroke} strokeWidth="3.2" strokeLinejoin="round" style={transitionStyle} />
      <path d="M92 48 L97 20 L74 36 Z" fill={theme.fill} stroke={theme.stroke} strokeWidth="3.2" strokeLinejoin="round" style={transitionStyle} />
      <path d="M46 43 L44 27 L57 37 Z" fill={theme.shade} opacity="0.7" style={transitionStyle} />
      <path d="M90 43 L92 27 L79 37 Z" fill={theme.shade} opacity="0.7" style={transitionStyle} />
      {/* Cabeça */}
      <ellipse cx="68" cy="54" rx="30" ry="25" fill={theme.fill} stroke={theme.stroke} strokeWidth="3.2" style={transitionStyle} />
      {/* Reflexo suave */}
      <ellipse cx="56" cy="40" rx="10" ry="5" transform="rotate(-18 56 40)" fill="#ffffff" opacity="0.38" />
      {/* Bigodinhos */}
      <g stroke="#607d8b" strokeWidth="2" strokeLinecap="round" opacity="0.65">
        <line x1="32" y1="56" x2="45" y2="58" />
        <line x1="33" y1="63" x2="45" y2="62" />
        <line x1="104" y1="56" x2="91" y2="58" />
        <line x1="103" y1="63" x2="91" y2="62" />
      </g>
      {/* Rostinho */}
      <circle cx="56" cy="52" r="3.4" fill="#607d8b" />
      <circle cx="57" cy="50.8" r="1.1" fill="#ffffff" />
      <circle cx="80" cy="52" r="3.4" fill="#607d8b" />
      <circle cx="81" cy="50.8" r="1.1" fill="#ffffff" />
      <circle cx="48" cy="60" r="4.5" fill="#f8bbd0" opacity="0.7" />
      <circle cx="88" cy="60" r="4.5" fill="#f8bbd0" opacity="0.7" />
      <polygon points="65,57 71,57 68,61" fill="#607d8b" />
      <path d="M62 63 Q68 68 74 63" fill="none" stroke="#607d8b" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

function CachorroSvg({ theme }: { theme: AnimalColorTheme }) {
  return (
    <svg viewBox="0 0 140 124" className="h-full w-full overflow-visible" aria-hidden="true">
      {/* Rabinho alegre */}
      <path d="M98 92 Q118 82 114 66" fill="none" stroke={theme.stroke} strokeWidth="9" strokeLinecap="round" style={transitionStyle} />
      <path d="M98 92 Q118 82 114 66" fill="none" stroke={theme.shade} strokeWidth="5" strokeLinecap="round" style={transitionStyle} />
      {/* Corpo */}
      <ellipse cx="70" cy="88" rx="30" ry="24" fill={theme.fill} stroke={theme.stroke} strokeWidth="3.2" style={transitionStyle} />
      <ellipse cx="70" cy="92" rx="15" ry="13" fill="#fffdf8" opacity="0.65" />
      {/* Orelhas caídas fofas */}
      <ellipse cx="40" cy="54" rx="12" ry="22" transform="rotate(14 40 54)" fill={theme.shade} stroke={theme.stroke} strokeWidth="3.2" style={transitionStyle} />
      <ellipse cx="100" cy="54" rx="12" ry="22" transform="rotate(-14 100 54)" fill={theme.shade} stroke={theme.stroke} strokeWidth="3.2" style={transitionStyle} />
      {/* Cabeça */}
      <ellipse cx="70" cy="52" rx="28" ry="25" fill={theme.fill} stroke={theme.stroke} strokeWidth="3.2" style={transitionStyle} />
      {/* Focinho claro */}
      <ellipse cx="70" cy="61" rx="14" ry="10" fill="#fffdf8" opacity="0.82" />
      <ellipse cx="58" cy="37" rx="10" ry="5" transform="rotate(-18 58 37)" fill="#ffffff" opacity="0.38" />
      {/* Olhos, nariz e sorriso */}
      <circle cx="58" cy="48" r="3.5" fill="#607d8b" />
      <circle cx="59" cy="46.8" r="1.1" fill="#ffffff" />
      <circle cx="82" cy="48" r="3.5" fill="#607d8b" />
      <circle cx="83" cy="46.8" r="1.1" fill="#ffffff" />
      <ellipse cx="70" cy="57" rx="5.2" ry="3.8" fill="#607d8b" />
      <path d="M64 64 Q70 69 76 64" fill="none" stroke="#607d8b" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

function CoelhoSvg({ theme }: { theme: AnimalColorTheme }) {
  return (
    <svg viewBox="0 0 140 124" className="h-full w-full overflow-visible" aria-hidden="true">
      {/* Rabinho pompom */}
      <circle cx="102" cy="96" r="11" fill="#fffdf8" stroke={theme.stroke} strokeWidth="2.8" style={transitionStyle} />
      {/* Orelhas compridas */}
      <ellipse cx="56" cy="28" rx="9.5" ry="24" transform="rotate(-10 56 28)" fill={theme.fill} stroke={theme.stroke} strokeWidth="3.2" style={transitionStyle} />
      <ellipse cx="56" cy="29" rx="4.5" ry="15" transform="rotate(-10 56 29)" fill={theme.shade} opacity="0.7" style={transitionStyle} />
      <ellipse cx="84" cy="28" rx="9.5" ry="24" transform="rotate(10 84 28)" fill={theme.fill} stroke={theme.stroke} strokeWidth="3.2" style={transitionStyle} />
      <ellipse cx="84" cy="29" rx="4.5" ry="15" transform="rotate(10 84 29)" fill={theme.shade} opacity="0.7" style={transitionStyle} />
      {/* Corpo */}
      <ellipse cx="70" cy="92" rx="28" ry="22" fill={theme.fill} stroke={theme.stroke} strokeWidth="3.2" style={transitionStyle} />
      <ellipse cx="70" cy="95" rx="15" ry="12" fill="#fffdf8" opacity="0.65" />
      {/* Cabeça */}
      <ellipse cx="70" cy="60" rx="26" ry="23" fill={theme.fill} stroke={theme.stroke} strokeWidth="3.2" style={transitionStyle} />
      <circle cx="59" cy="57" r="3.4" fill="#607d8b" />
      <circle cx="60" cy="55.8" r="1.1" fill="#ffffff" />
      <circle cx="81" cy="57" r="3.4" fill="#607d8b" />
      <circle cx="82" cy="55.8" r="1.1" fill="#ffffff" />
      <circle cx="51" cy="65" r="4.5" fill="#f8bbd0" opacity="0.7" />
      <circle cx="89" cy="65" r="4.5" fill="#f8bbd0" opacity="0.7" />
      <ellipse cx="70" cy="63" rx="4" ry="2.8" fill="#607d8b" />
      <path d="M64 68 Q70 72 76 68" fill="none" stroke="#607d8b" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

function PassarinhoSvg({ theme }: { theme: AnimalColorTheme }) {
  return (
    <svg viewBox="0 0 140 124" className="h-full w-full overflow-visible" aria-hidden="true">
      {/* Patinhas */}
      <g stroke="#d29c64" strokeWidth="3" strokeLinecap="round">
        <line x1="60" y1="94" x2="58" y2="110" />
        <line x1="52" y1="110" x2="64" y2="110" />
        <line x1="78" y1="94" x2="80" y2="110" />
        <line x1="74" y1="110" x2="86" y2="110" />
      </g>
      {/* Cauda */}
      <path d="M36 68 L14 54 L22 76 Z" fill={theme.shade} stroke={theme.stroke} strokeWidth="3" strokeLinejoin="round" style={transitionStyle} />
      {/* Corpo redondinho */}
      <ellipse cx="70" cy="70" rx="34" ry="28" fill={theme.fill} stroke={theme.stroke} strokeWidth="3.2" style={transitionStyle} />
      {/* Barriguinha */}
      <ellipse cx="76" cy="78" rx="18" ry="13" fill="#fffdf8" opacity="0.58" />
      {/* Topetinho */}
      <path d="M72 42 Q76 28 84 34 Q82 40 78 43 Z" fill={theme.shade} stroke={theme.stroke} strokeWidth="2.4" strokeLinejoin="round" style={transitionStyle} />
      {/* Asinha */}
      <path d="M48 68 C54 52 78 56 80 74 C68 82 54 80 48 68 Z" fill={theme.shade} stroke={theme.stroke} strokeWidth="2.8" strokeLinejoin="round" style={transitionStyle} />
      {/* Bico */}
      <path d="M101 60 L118 65 L101 72 Z" fill="#f4be72" stroke="#c9934c" strokeWidth="2.6" strokeLinejoin="round" />
      {/* Olho e bochecha */}
      <circle cx="88" cy="59" r="3.6" fill="#607d8b" />
      <circle cx="89.2" cy="57.8" r="1.2" fill="#ffffff" />
      <circle cx="84" cy="68" r="4.8" fill="#f8bbd0" opacity="0.72" />
    </svg>
  );
}

function TartarugaSvg({ theme }: { theme: AnimalColorTheme }) {
  return (
    <svg viewBox="0 0 140 124" className="h-full w-full overflow-visible" aria-hidden="true">
      {/* Patinhas e rabinho */}
      <ellipse cx="44" cy="96" rx="12" ry="9" fill="#c7dca0" stroke="#89a358" strokeWidth="3" />
      <ellipse cx="88" cy="96" rx="12" ry="9" fill="#c7dca0" stroke="#89a358" strokeWidth="3" />
      <path d="M26 84 L15 80 L24 91 Z" fill="#c7dca0" stroke="#89a358" strokeWidth="2.6" strokeLinejoin="round" />
      {/* Cabeça fofa à direita */}
      <circle cx="108" cy="70" r="18" fill="#cde3a5" stroke="#89a358" strokeWidth="3.2" />
      <circle cx="114" cy="66" r="3.3" fill="#607d8b" />
      <circle cx="115" cy="64.8" r="1.1" fill="#ffffff" />
      <circle cx="112" cy="74" r="4.2" fill="#f8bbd0" opacity="0.72" />
      <path d="M108 77 Q114 82 120 77" fill="none" stroke="#607d8b" strokeWidth="2.3" strokeLinecap="round" />
      {/* Casco colorido principal */}
      <path
        d="M24 88 C24 44 46 30 66 30 C86 30 104 46 104 88 Z"
        fill={theme.fill}
        stroke={theme.stroke}
        strokeWidth="3.5"
        strokeLinejoin="round"
        style={transitionStyle}
      />
      {/* Desenho do casco */}
      <polygon points="65,44 79,54 74,72 56,72 51,54" fill={theme.shade} stroke={theme.stroke} strokeWidth="2.4" strokeLinejoin="round" style={transitionStyle} />
      <path d="M22 88 H106" stroke={theme.stroke} strokeWidth="6" strokeLinecap="round" style={transitionStyle} />
      <ellipse cx="52" cy="46" rx="9" ry="4.5" transform="rotate(-24 52 46)" fill="#ffffff" opacity="0.4" />
    </svg>
  );
}

function CaracolSvg({ theme }: { theme: AnimalColorTheme }) {
  return (
    <svg viewBox="0 0 140 124" className="h-full w-full overflow-visible" aria-hidden="true">
      {/* Anteninhas delicadas com pontinhas arredondadas */}
      <path d="M98 54 Q94 34 88 32" fill="none" stroke="#c4a482" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="87" cy="31" r="4" fill="#edd8be" stroke="#c4a482" strokeWidth="2.4" />
      <path d="M108 55 Q114 35 120 34" fill="none" stroke="#c4a482" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="121" cy="33" r="4" fill="#edd8be" stroke="#c4a482" strokeWidth="2.4" />

      {/* Corpinho fofo e cabecinha arredondada */}
      <path
        d="M22 96 C22 86 38 82 82 82 C88 60 100 50 112 52 C124 54 128 68 126 82 C124 96 112 104 92 104 H34 C25 104 22 100 22 96 Z"
        fill="#f7e9d4"
        stroke="#c9ab86"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />

      {/* Olhinhos gentis direto no rostinho, bochecha e sorriso */}
      <circle cx="104" cy="70" r="3.4" fill="#607d8b" />
      <circle cx="105" cy="68.8" r="1.1" fill="#ffffff" />
      <circle cx="117" cy="71" r="3.4" fill="#607d8b" />
      <circle cx="118" cy="69.8" r="1.1" fill="#ffffff" />
      <circle cx="100" cy="79" r="4.2" fill="#f8bbd0" opacity="0.78" />
      <circle cx="120" cy="80" r="3.8" fill="#f8bbd0" opacity="0.72" />
      <path d="M106 82 Q111 87 116 82" fill="none" stroke="#607d8b" strokeWidth="2.4" strokeLinecap="round" />

      {/* Concha arredondada colorida sobre as costas */}
      <circle
        cx="58"
        cy="66"
        r="31"
        fill={theme.fill}
        stroke={theme.stroke}
        strokeWidth="3.5"
        style={transitionStyle}
      />
      {/* Faixa interna suave da concha */}
      <circle
        cx="58"
        cy="66"
        r="21"
        fill={theme.shade}
        opacity="0.35"
        style={transitionStyle}
      />
      {/* Espiral limpa e harmoniosa */}
      <path
        d="M58 66 C58 59 66 59 66 66 C66 76 50 78 46 67 C42 54 55 44 68 48 C79 52 82 67 74 78"
        fill="none"
        stroke={theme.stroke}
        strokeWidth="3.3"
        strokeLinecap="round"
        style={transitionStyle}
      />
      {/* Brilho suave no topo da concha */}
      <ellipse cx="45" cy="49" rx="8" ry="4" transform="rotate(-28 45 49)" fill="#ffffff" opacity="0.45" />
    </svg>
  );
}

function PeixeSvg({ theme }: { theme: AnimalColorTheme }) {
  return (
    <svg viewBox="0 0 140 124" className="h-full w-full overflow-visible" aria-hidden="true">
      {/* Bolhinhas */}
      <circle cx="118" cy="40" r="4.5" fill="#e0f7ff" stroke="#8ab8d4" strokeWidth="2" />
      <circle cx="126" cy="28" r="3" fill="#ffffff" stroke="#8ab8d4" strokeWidth="1.8" />
      {/* Cauda */}
      <path
        d="M42 64 L16 40 C13 48 16 58 22 64 C16 70 13 80 16 88 Z"
        fill={theme.shade}
        stroke={theme.stroke}
        strokeWidth="3.2"
        strokeLinejoin="round"
        style={transitionStyle}
      />
      {/* Barbatana dorsal */}
      <path
        d="M54 38 C64 20 84 22 90 38 Z"
        fill={theme.shade}
        stroke={theme.stroke}
        strokeWidth="3"
        strokeLinejoin="round"
        style={transitionStyle}
      />
      {/* Corpo do peixe */}
      <ellipse cx="78" cy="64" rx="38" ry="28" fill={theme.fill} stroke={theme.stroke} strokeWidth="3.4" style={transitionStyle} />
      {/* Reflexo e barbatana lateral */}
      <ellipse cx="72" cy="48" rx="14" ry="5.5" transform="rotate(-10 72 48)" fill="#ffffff" opacity="0.42" />
      <path d="M68 68 C74 58 88 64 82 76 C76 80 68 76 68 68 Z" fill={theme.shade} stroke={theme.stroke} strokeWidth="2.6" style={transitionStyle} />
      {/* Olho, bochecha e sorriso */}
      <circle cx="98" cy="58" r="4" fill="#607d8b" />
      <circle cx="99.2" cy="56.8" r="1.3" fill="#ffffff" />
      <circle cx="95" cy="69" r="4.8" fill="#f8bbd0" opacity="0.72" />
      <path d="M104 71 Q109 75 114 70" fill="none" stroke="#607d8b" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

function JoaninhaSvg({ theme }: { theme: AnimalColorTheme }) {
  return (
    <svg viewBox="0 0 140 124" className="h-full w-full overflow-visible" aria-hidden="true">
      {/* Patinhas fofas apoiadas embaixo (visão lateral, igual à tartaruga e ao caracol) */}
      <g stroke="#5c7583" strokeWidth="3.8" strokeLinecap="round" fill="none">
        <path d="M44 92 L40 105 M37 105 H44" />
        <path d="M64 94 L62 106 M59 106 H66" />
        <path d="M84 92 L86 105 M83 105 H90" />
      </g>

      {/* Anteninhas fofas na frente da cabeça */}
      <path d="M104 54 Q112 36 122 38" fill="none" stroke="#5c7583" strokeWidth="3" strokeLinecap="round" />
      <circle cx="123" cy="38" r="3.6" fill="#5c7583" />
      <path d="M98 52 Q102 34 110 32" fill="none" stroke="#5c7583" strokeWidth="3" strokeLinecap="round" />
      <circle cx="111" cy="32" r="3.4" fill="#5c7583" />

      {/* Barriguinha escura suave embaixo da casca */}
      <path
        d="M28 88 C36 96 86 96 96 88 Z"
        fill="#6e8896"
        stroke="#5c7583"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* Cabecinha simpática na frente direita (perfil natural) */}
      <circle cx="99" cy="72" r="20" fill="#7c96a4" stroke="#5c7583" strokeWidth="3.2" />
      <circle cx="106" cy="67" r="3.8" fill="#fffdf8" />
      <circle cx="107" cy="67" r="2" fill="#435966" />
      <circle cx="102" cy="76" r="4.2" fill="#f8bbd0" opacity="0.78" />
      <path d="M104 81 Q110 85 116 80" fill="none" stroke="#fffdf8" strokeWidth="2.4" strokeLinecap="round" />

      {/* Casquinha / asa em domo nas costas (muda de cor suavemente) */}
      <path
        d="M24 88 C24 46 54 34 80 42 C92 46 98 64 96 88 Z"
        fill={theme.fill}
        stroke={theme.stroke}
        strokeWidth="3.5"
        strokeLinejoin="round"
        style={transitionStyle}
      />

      {/* Reflexo suave no topo do domo */}
      <ellipse cx="56" cy="49" rx="12" ry="4.8" transform="rotate(-16 56 49)" fill="#ffffff" opacity="0.45" />

      {/* Pintinhas clássicas da joaninha na asa */}
      <circle cx="44" cy="74" r="6" fill="#607d8b" opacity="0.82" />
      <circle cx="64" cy="62" r="6.2" fill="#607d8b" opacity="0.82" />
      <circle cx="76" cy="79" r="5.2" fill="#607d8b" opacity="0.82" />
      <circle cx="84" cy="57" r="4.2" fill="#607d8b" opacity="0.82" />
    </svg>
  );
}

function MinhocaSvg({ theme }: { theme: AnimalColorTheme }) {
  return (
    <svg viewBox="0 0 140 124" className="h-full w-full overflow-visible" aria-hidden="true">
      {/* Segmentos fofos da minhoquinha / lagartinha */}
      <circle cx="30" cy="86" r="15" fill={theme.shade} stroke={theme.stroke} strokeWidth="3.2" style={transitionStyle} />
      <circle cx="50" cy="78" r="17" fill={theme.fill} stroke={theme.stroke} strokeWidth="3.2" style={transitionStyle} />
      <circle cx="72" cy="86" r="17" fill={theme.shade} stroke={theme.stroke} strokeWidth="3.2" style={transitionStyle} />
      <circle cx="94" cy="76" r="18" fill={theme.fill} stroke={theme.stroke} strokeWidth="3.2" style={transitionStyle} />
      {/* Anteninhas fofas */}
      <path d="M100 42 Q96 26 90 28" fill="none" stroke={theme.stroke} strokeWidth="3" strokeLinecap="round" style={transitionStyle} />
      <circle cx="89" cy="28" r="3.5" fill={theme.shade} stroke={theme.stroke} strokeWidth="2" style={transitionStyle} />
      <path d="M112 42 Q118 26 124 28" fill="none" stroke={theme.stroke} strokeWidth="3" strokeLinecap="round" style={transitionStyle} />
      <circle cx="125" cy="28" r="3.5" fill={theme.shade} stroke={theme.stroke} strokeWidth="2" style={transitionStyle} />
      {/* Cabecinha */}
      <circle cx="106" cy="58" r="21" fill={theme.fill} stroke={theme.stroke} strokeWidth="3.4" style={transitionStyle} />
      <circle cx="99" cy="55" r="3.3" fill="#607d8b" />
      <circle cx="100" cy="53.8" r="1.1" fill="#ffffff" />
      <circle cx="114" cy="55" r="3.3" fill="#607d8b" />
      <circle cx="115" cy="53.8" r="1.1" fill="#ffffff" />
      <circle cx="94" cy="63" r="4.2" fill="#f8bbd0" opacity="0.72" />
      <circle cx="118" cy="63" r="4.2" fill="#f8bbd0" opacity="0.72" />
      <path d="M101 64 Q106 69 112 64" fill="none" stroke="#607d8b" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

function RatinhoSvg({ theme }: { theme: AnimalColorTheme }) {
  return (
    <svg viewBox="0 0 140 124" className="h-full w-full overflow-visible" aria-hidden="true">
      {/* Rabinho fino enroladinho */}
      <path d="M98 98 C122 100 128 80 116 74" fill="none" stroke={theme.stroke} strokeWidth="3.6" strokeLinecap="round" style={transitionStyle} />
      {/* Orelhas grandes redondas */}
      <circle cx="44" cy="40" r="18" fill={theme.fill} stroke={theme.stroke} strokeWidth="3.2" style={transitionStyle} />
      <circle cx="44" cy="40" r="10" fill={theme.shade} opacity="0.75" style={transitionStyle} />
      <circle cx="96" cy="40" r="18" fill={theme.fill} stroke={theme.stroke} strokeWidth="3.2" style={transitionStyle} />
      <circle cx="96" cy="40" r="10" fill={theme.shade} opacity="0.75" style={transitionStyle} />
      {/* Corpo */}
      <ellipse cx="70" cy="90" rx="28" ry="22" fill={theme.fill} stroke={theme.stroke} strokeWidth="3.2" style={transitionStyle} />
      <ellipse cx="70" cy="93" rx="14" ry="12" fill="#fffdf8" opacity="0.65" />
      {/* Cabeça */}
      <ellipse cx="70" cy="60" rx="26" ry="22" fill={theme.fill} stroke={theme.stroke} strokeWidth="3.2" style={transitionStyle} />
      {/* Bigodes */}
      <g stroke="#607d8b" strokeWidth="2" strokeLinecap="round" opacity="0.6">
        <line x1="36" y1="62" x2="49" y2="64" />
        <line x1="37" y1="69" x2="49" y2="68" />
        <line x1="104" y1="62" x2="91" y2="64" />
        <line x1="103" y1="69" x2="91" y2="68" />
      </g>
      <circle cx="59" cy="56" r="3.4" fill="#607d8b" />
      <circle cx="60" cy="54.8" r="1.1" fill="#ffffff" />
      <circle cx="81" cy="56" r="3.4" fill="#607d8b" />
      <circle cx="82" cy="54.8" r="1.1" fill="#ffffff" />
      <circle cx="70" cy="66" r="4.5" fill="#f8bbd0" stroke="#c47491" strokeWidth="2" />
    </svg>
  );
}

function EsquiloSvg({ theme }: { theme: AnimalColorTheme }) {
  return (
    <svg viewBox="0 0 140 124" className="h-full w-full overflow-visible" aria-hidden="true">
      {/* Cauda grande e bem fofa */}
      <path
        d="M84 100 C118 100 126 62 114 40 C104 22 80 28 82 46 C84 58 94 58 94 70 C94 82 84 88 80 92 Z"
        fill={theme.shade}
        stroke={theme.stroke}
        strokeWidth="3.2"
        strokeLinejoin="round"
        style={transitionStyle}
      />
      {/* Corpo */}
      <ellipse cx="62" cy="88" rx="24" ry="24" fill={theme.fill} stroke={theme.stroke} strokeWidth="3.2" style={transitionStyle} />
      <ellipse cx="56" cy="91" rx="13" ry="14" fill="#fffdf8" opacity="0.65" />
      {/* Orelhinhas */}
      <ellipse cx="48" cy="34" rx="7.5" ry="12" transform="rotate(-12 48 34)" fill={theme.fill} stroke={theme.stroke} strokeWidth="3" style={transitionStyle} />
      <ellipse cx="72" cy="34" rx="7.5" ry="12" transform="rotate(12 72 34)" fill={theme.fill} stroke={theme.stroke} strokeWidth="3" style={transitionStyle} />
      {/* Cabeça */}
      <circle cx="60" cy="56" r="23" fill={theme.fill} stroke={theme.stroke} strokeWidth="3.2" style={transitionStyle} />
      <circle cx="50" cy="53" r="3.4" fill="#607d8b" />
      <circle cx="51" cy="51.8" r="1.1" fill="#ffffff" />
      <circle cx="69" cy="53" r="3.4" fill="#607d8b" />
      <circle cx="70" cy="51.8" r="1.1" fill="#ffffff" />
      <circle cx="44" cy="61" r="4.5" fill="#f8bbd0" opacity="0.72" />
      <ellipse cx="58" cy="60" rx="3.8" ry="2.8" fill="#607d8b" />
      <path d="M53 65 Q58 70 63 65" fill="none" stroke="#607d8b" strokeWidth="2.3" strokeLinecap="round" />
    </svg>
  );
}

function PorquinhoSvg({ theme }: { theme: AnimalColorTheme }) {
  return (
    <svg viewBox="0 0 140 124" className="h-full w-full overflow-visible" aria-hidden="true">
      {/* Rabinho enroladinho */}
      <path d="M100 90 C116 90 118 76 108 76 C102 76 104 86 114 86" fill="none" stroke={theme.stroke} strokeWidth="3.4" strokeLinecap="round" style={transitionStyle} />
      {/* Orelhinhas dobradas */}
      <ellipse cx="44" cy="38" rx="11" ry="14" transform="rotate(-32 44 38)" fill={theme.shade} stroke={theme.stroke} strokeWidth="3.2" style={transitionStyle} />
      <ellipse cx="96" cy="38" rx="11" ry="14" transform="rotate(32 96 38)" fill={theme.shade} stroke={theme.stroke} strokeWidth="3.2" style={transitionStyle} />
      {/* Corpo gordinho */}
      <ellipse cx="70" cy="90" rx="32" ry="23" fill={theme.fill} stroke={theme.stroke} strokeWidth="3.2" style={transitionStyle} />
      {/* Cabeça redonda */}
      <ellipse cx="70" cy="56" rx="29" ry="25" fill={theme.fill} stroke={theme.stroke} strokeWidth="3.2" style={transitionStyle} />
      <ellipse cx="58" cy="40" rx="10" ry="5" transform="rotate(-18 58 40)" fill="#ffffff" opacity="0.38" />
      {/* Olhos */}
      <circle cx="57" cy="50" r="3.4" fill="#607d8b" />
      <circle cx="58" cy="48.8" r="1.1" fill="#ffffff" />
      <circle cx="83" cy="50" r="3.4" fill="#607d8b" />
      <circle cx="84" cy="48.8" r="1.1" fill="#ffffff" />
      {/* Focinho oval fofo de porquinho */}
      <ellipse cx="70" cy="62" rx="13" ry="9" fill={theme.shade} stroke={theme.stroke} strokeWidth="2.8" style={transitionStyle} />
      <circle cx="65.5" cy="62" r="2.2" fill="#607d8b" />
      <circle cx="74.5" cy="62" r="2.2" fill="#607d8b" />
      <path d="M64 74 Q70 78 76 74" fill="none" stroke="#607d8b" strokeWidth="2.3" strokeLinecap="round" />
    </svg>
  );
}

export function StorybookAnimalSvg({
  name,
  theme,
}: {
  name: AnimalName;
  theme: AnimalColorTheme;
}) {
  switch (name) {
    case "gato":
      return <GatoSvg theme={theme} />;
    case "cachorro":
      return <CachorroSvg theme={theme} />;
    case "coelho":
      return <CoelhoSvg theme={theme} />;
    case "passarinho":
      return <PassarinhoSvg theme={theme} />;
    case "tartaruga":
      return <TartarugaSvg theme={theme} />;
    case "caracol":
      return <CaracolSvg theme={theme} />;
    case "peixe":
      return <PeixeSvg theme={theme} />;
    case "joaninha":
      return <JoaninhaSvg theme={theme} />;
    case "minhoca":
      return <MinhocaSvg theme={theme} />;
    case "ratinho":
      return <RatinhoSvg theme={theme} />;
    case "esquilo":
      return <EsquiloSvg theme={theme} />;
    case "porquinho":
      return <PorquinhoSvg theme={theme} />;
  }
}
