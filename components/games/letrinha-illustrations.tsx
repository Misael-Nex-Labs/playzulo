"use client";

import React from "react";

export type VowelKey = "A" | "E" | "I" | "O" | "U";

export type WordIllustrationId =
  | "arvore"
  | "estrela"
  | "iglu"
  | "ovo"
  | "urso"
  | "abelha"
  | "elefante"
  | "ilha"
  | "ovelha"
  | "uva"
  | "aviao"
  | "esquilo"
  | "ioio"
  | "oculos"
  | "unicornio"
  | "abacaxi"
  | "espelho"
  | "igreja"
  | "onda"
  | "ukulele"
  | "arco-iris"
  | "escova"
  | "ima"
  | "osso"
  | "universo";

export interface VowelPalette {
  bg: string;
  softBg: string;
  accent: string;
  stroke: string;
}

export interface VowelWordEntry {
  id: WordIllustrationId;
  word: string;
  initialChar: string;
  wordRest: string;
  palette: VowelPalette;
}

export interface VowelTheme {
  letter: VowelKey;
  noteIndex: number;
  rounds: [
    VowelWordEntry,
    VowelWordEntry,
    VowelWordEntry,
    VowelWordEntry,
    VowelWordEntry,
  ];
}

const PALETTES = {
  mint: { bg: "#d4e6a5", softBg: "#edf5d8", accent: "#6e843c", stroke: "#9eb368" },
  cream: { bg: "#fff9c4", softBg: "#fffde6", accent: "#a98736", stroke: "#dfca78" },
  sky: { bg: "#e0f7ff", softBg: "#f0fbff", accent: "#4f84a8", stroke: "#98c7e0" },
  peach: { bg: "#ffe0b2", softBg: "#fff2de", accent: "#b57a3c", stroke: "#e2b274" },
  rose: { bg: "#f8bbd0", softBg: "#fde6ee", accent: "#ad6780", stroke: "#dc95ae" },
} as const satisfies Record<string, VowelPalette>;

export const TOTAL_ROUNDS = 5;

export const VOWELS: VowelTheme[] = [
  {
    letter: "A",
    noteIndex: 0,
    rounds: [
      { id: "arvore", word: "Árvore", initialChar: "Á", wordRest: "rvore", palette: PALETTES.mint },
      { id: "abelha", word: "Abelha", initialChar: "A", wordRest: "belha", palette: PALETTES.cream },
      { id: "aviao", word: "Avião", initialChar: "A", wordRest: "vião", palette: PALETTES.sky },
      { id: "abacaxi", word: "Abacaxi", initialChar: "A", wordRest: "bacaxi", palette: PALETTES.peach },
      { id: "arco-iris", word: "Arco-íris", initialChar: "A", wordRest: "rco-íris", palette: PALETTES.rose },
    ],
  },
  {
    letter: "E",
    noteIndex: 2,
    rounds: [
      { id: "estrela", word: "Estrela", initialChar: "E", wordRest: "strela", palette: PALETTES.cream },
      { id: "elefante", word: "Elefante", initialChar: "E", wordRest: "lefante", palette: PALETTES.sky },
      { id: "esquilo", word: "Esquilo", initialChar: "E", wordRest: "squilo", palette: PALETTES.peach },
      { id: "espelho", word: "Espelho", initialChar: "E", wordRest: "spelho", palette: PALETTES.rose },
      { id: "escova", word: "Escova", initialChar: "E", wordRest: "scova", palette: PALETTES.mint },
    ],
  },
  {
    letter: "I",
    noteIndex: 4,
    rounds: [
      { id: "iglu", word: "Iglu", initialChar: "I", wordRest: "glu", palette: PALETTES.sky },
      { id: "ilha", word: "Ilha", initialChar: "I", wordRest: "lha", palette: PALETTES.mint },
      { id: "ioio", word: "Ioiô", initialChar: "I", wordRest: "oiô", palette: PALETTES.rose },
      { id: "igreja", word: "Igreja", initialChar: "I", wordRest: "greja", palette: PALETTES.cream },
      { id: "ima", word: "Ímã", initialChar: "Í", wordRest: "mã", palette: PALETTES.peach },
    ],
  },
  {
    letter: "O",
    noteIndex: 5,
    rounds: [
      { id: "ovo", word: "Ovo", initialChar: "O", wordRest: "vo", palette: PALETTES.peach },
      { id: "ovelha", word: "Ovelha", initialChar: "O", wordRest: "velha", palette: PALETTES.rose },
      { id: "oculos", word: "Óculos", initialChar: "Ó", wordRest: "culos", palette: PALETTES.mint },
      { id: "onda", word: "Onda", initialChar: "O", wordRest: "nda", palette: PALETTES.sky },
      { id: "osso", word: "Osso", initialChar: "O", wordRest: "sso", palette: PALETTES.cream },
    ],
  },
  {
    letter: "U",
    noteIndex: 6,
    rounds: [
      { id: "urso", word: "Urso", initialChar: "U", wordRest: "rso", palette: PALETTES.rose },
      { id: "uva", word: "Uva", initialChar: "U", wordRest: "va", palette: PALETTES.peach },
      { id: "unicornio", word: "Unicórnio", initialChar: "U", wordRest: "nicórnio", palette: PALETTES.cream },
      { id: "ukulele", word: "Ukulele", initialChar: "U", wordRest: "kulele", palette: PALETTES.mint },
      { id: "universo", word: "Universo", initialChar: "U", wordRest: "niverso", palette: PALETTES.sky },
    ],
  },
];

// --- RODADA 1 ---

function ArvoreIllustration() {
  return (
    <svg viewBox="0 0 180 180" className="h-full w-full overflow-visible" aria-hidden="true">
      <ellipse cx="90" cy="156" rx="56" ry="13" fill="#d4e6a5" />
      <ellipse cx="90" cy="158" rx="44" ry="9" fill="#ABBB6C" opacity="0.55" />
      <path
        d="M80 154 L83 102 C83 98 97 98 97 102 L100 154 C94 157 86 157 80 154 Z"
        fill="#c6a382"
        stroke="#a78465"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M94 126 Q108 118 113 109"
        fill="none"
        stroke="#a78465"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="58" cy="86" r="28" fill="#a5ba6a" stroke="#8aa152" strokeWidth="3.5" />
      <circle cx="122" cy="86" r="28" fill="#9bb160" stroke="#8aa152" strokeWidth="3.5" />
      <circle cx="72" cy="58" r="30" fill="#b4c979" stroke="#8aa152" strokeWidth="3.5" />
      <circle cx="109" cy="58" r="29" fill="#a8bd6e" stroke="#8aa152" strokeWidth="3.5" />
      <circle cx="90" cy="48" r="31" fill="#bdd184" stroke="#8aa152" strokeWidth="3.5" />
      <circle cx="90" cy="78" r="34" fill="#b1c676" />
      <ellipse
        cx="78"
        cy="42"
        rx="14"
        ry="7.5"
        transform="rotate(-18 78 42)"
        fill="#eef7cf"
        opacity="0.7"
      />
      <circle cx="64" cy="78" r="6.5" fill="#f8bbd0" stroke="#d88fa8" strokeWidth="2" />
      <circle cx="114" cy="68" r="6" fill="#ffe0b2" stroke="#dba561" strokeWidth="2" />
      <circle cx="92" cy="92" r="5.5" fill="#fff9c4" stroke="#d8c16b" strokeWidth="2" />
      <circle cx="80" cy="58" r="5" fill="#f8bbd0" stroke="#d88fa8" strokeWidth="2" />
    </svg>
  );
}

function EstrelaIllustration() {
  return (
    <svg viewBox="0 0 180 180" className="h-full w-full overflow-visible" aria-hidden="true">
      <circle cx="90" cy="92" r="68" fill="#fff9c4" opacity="0.65" />
      <circle cx="90" cy="92" r="52" fill="#ffe0b2" opacity="0.4" />
      <path
        d="M34 44 L37 51 L44 54 L37 57 L34 64 L31 57 L24 54 L31 51 Z"
        fill="#ffe0b2"
        stroke="#e2ae6c"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M148 48 L150.5 54 L156.5 56.5 L150.5 59 L148 65 L145.5 59 L139.5 56.5 L145.5 54 Z"
        fill="#f8bbd0"
        stroke="#d88fa8"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="144" cy="130" r="4.5" fill="#e0f7ff" stroke="#98c7e0" strokeWidth="1.8" />
      <circle cx="38" cy="128" r="4" fill="#fff9c4" stroke="#dfca78" strokeWidth="1.8" />
      <polygon
        points="90,22 108,62 152,68 119,99 127,144 90,122 53,144 61,99 28,68 72,62"
        fill="#fff6b8"
        stroke="#dfba5e"
        strokeWidth="7"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <ellipse
        cx="80"
        cy="60"
        rx="12"
        ry="6.5"
        transform="rotate(-20 80 60)"
        fill="#ffffff"
        opacity="0.68"
      />
      <circle cx="68" cy="98" r="6.5" fill="#f8bbd0" opacity="0.82" />
      <circle cx="112" cy="98" r="6.5" fill="#f8bbd0" opacity="0.82" />
      <g stroke="#607d8b" strokeWidth="3.8" strokeLinecap="round" fill="none">
        <path d="M71 86 Q76 80 81 86" />
        <path d="M99 86 Q104 80 109 86" />
        <path d="M82 99 Q90 108 98 99" />
      </g>
    </svg>
  );
}

function IgluIllustration() {
  return (
    <svg viewBox="0 0 180 180" className="h-full w-full overflow-visible" aria-hidden="true">
      <g fill="#ffffff" stroke="#a6cde2" strokeWidth="1.8">
        <circle cx="38" cy="40" r="4.5" />
        <circle cx="144" cy="36" r="4" />
        <circle cx="122" cy="26" r="3" />
        <circle cx="62" cy="28" r="3.2" />
      </g>
      <ellipse cx="90" cy="146" rx="68" ry="15" fill="#e6f6ff" stroke="#bddcf0" strokeWidth="3" />
      <path
        d="M32 142 C32 82 56 54 90 54 C124 54 148 82 148 142 Z"
        fill="#f2faff"
        stroke="#9cc4dc"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M35 140 C36 86 58 58 88 56 C67 66 56 96 54 140 Z"
        fill="#d9effc"
        opacity="0.7"
      />
      <g stroke="#a8cde3" strokeWidth="2.8" fill="none" strokeLinecap="round">
        <path d="M44 108 Q90 102 136 108" />
        <path d="M55 82 Q90 77 125 82" />
        <path d="M76 58 L74 80" />
        <path d="M106 58 L108 80" />
        <path d="M62 82 L58 106" />
        <path d="M90 80 L90 105" />
        <path d="M118 82 L122 106" />
        <path d="M52 108 L48 140" />
        <path d="M132 108 L136 140" />
      </g>
      <path
        d="M68 143 L68 114 C68 97 112 97 112 114 L112 143 Z"
        fill="#e3f4fe"
        stroke="#92bdd7"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M78 143 L78 119 C78 107 102 107 102 119 L102 143 Z" fill="#7293aa" />
      <ellipse cx="90" cy="134" rx="8" ry="6" fill="#fff9c4" opacity="0.65" />
    </svg>
  );
}

function OvoIllustration() {
  return (
    <svg viewBox="0 0 180 180" className="h-full w-full overflow-visible" aria-hidden="true">
      <ellipse cx="90" cy="154" rx="54" ry="11" fill="#e5d5bc" opacity="0.55" />
      <ellipse
        cx="38"
        cy="132"
        rx="14"
        ry="7"
        transform="rotate(-24 38 132)"
        fill="#b8cc82"
        stroke="#92a75c"
        strokeWidth="2.5"
      />
      <ellipse
        cx="142"
        cy="132"
        rx="14"
        ry="7"
        transform="rotate(24 142 132)"
        fill="#b8cc82"
        stroke="#92a75c"
        strokeWidth="2.5"
      />
      <ellipse cx="90" cy="126" rx="52" ry="18" fill="#c7a57c" stroke="#ac8960" strokeWidth="3.5" />
      <path
        d="M90 34 C116 34 131 74 131 102 C131 128 113 142 90 142 C67 142 49 128 49 102 C49 74 64 34 90 34 Z"
        fill="#fff7e2"
        stroke="#dfb479"
        strokeWidth="4.2"
      />
      <ellipse
        cx="75"
        cy="72"
        rx="10"
        ry="19"
        transform="rotate(14 75 72)"
        fill="#ffffff"
        opacity="0.72"
      />
      <circle cx="106" cy="70" r="6.5" fill="#f8bbd0" opacity="0.85" />
      <circle cx="72" cy="108" r="7.5" fill="#d4e6a5" opacity="0.85" />
      <circle cx="109" cy="106" r="6" fill="#cfeafa" opacity="0.9" />
      <circle cx="92" cy="88" r="5" fill="#ffe0b2" opacity="0.95" />
      <circle cx="90" cy="54" r="4" fill="#ffe0b2" opacity="0.85" />
      <path
        d="M36 126 C40 152 65 158 90 158 C115 158 140 152 144 126 C128 138 110 142 90 142 C70 142 52 138 36 126 Z"
        fill="#d9bc96"
        stroke="#b6936a"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M48 139 Q90 150 132 139"
        fill="none"
        stroke="#b6936a"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M58 148 Q90 155 122 148"
        fill="none"
        stroke="#c19e74"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function UrsoIllustration() {
  return (
    <svg viewBox="0 0 180 180" className="h-full w-full overflow-visible" aria-hidden="true">
      <ellipse cx="90" cy="158" rx="48" ry="10" fill="#e8cfd8" opacity="0.6" />
      <circle cx="52" cy="48" r="18" fill="#d8b692" stroke="#b38e6a" strokeWidth="3.8" />
      <circle cx="52" cy="48" r="9.5" fill="#f8bbd0" opacity="0.8" />
      <circle cx="128" cy="48" r="18" fill="#d8b692" stroke="#b38e6a" strokeWidth="3.8" />
      <circle cx="128" cy="48" r="9.5" fill="#f8bbd0" opacity="0.8" />
      <ellipse cx="90" cy="126" rx="40" ry="34" fill="#d8b692" stroke="#b38e6a" strokeWidth="3.8" />
      <ellipse cx="90" cy="130" rx="23" ry="20" fill="#fff3de" />
      <ellipse
        cx="52"
        cy="122"
        rx="13"
        ry="19"
        transform="rotate(24 52 122)"
        fill="#d8b692"
        stroke="#b38e6a"
        strokeWidth="3.5"
      />
      <ellipse
        cx="128"
        cy="122"
        rx="13"
        ry="19"
        transform="rotate(-24 128 122)"
        fill="#d8b692"
        stroke="#b38e6a"
        strokeWidth="3.5"
      />
      <ellipse cx="64" cy="150" rx="16" ry="12" fill="#d8b692" stroke="#b38e6a" strokeWidth="3.5" />
      <ellipse cx="64" cy="151" rx="8.5" ry="6" fill="#fff3de" />
      <ellipse cx="116" cy="150" rx="16" ry="12" fill="#d8b692" stroke="#b38e6a" strokeWidth="3.5" />
      <ellipse cx="116" cy="151" rx="8.5" ry="6" fill="#fff3de" />
      <circle cx="90" cy="78" r="40" fill="#d8b692" stroke="#b38e6a" strokeWidth="3.8" />
      <ellipse cx="90" cy="89" rx="18" ry="14" fill="#fff4e0" />
      <circle cx="64" cy="88" r="6.5" fill="#f8bbd0" opacity="0.78" />
      <circle cx="116" cy="88" r="6.5" fill="#f8bbd0" opacity="0.78" />
      <circle cx="74" cy="74" r="4.3" fill="#607d8b" />
      <circle cx="75.5" cy="72.4" r="1.4" fill="#ffffff" />
      <circle cx="106" cy="74" r="4.3" fill="#607d8b" />
      <circle cx="107.5" cy="72.4" r="1.4" fill="#ffffff" />
      <ellipse cx="90" cy="84" rx="6" ry="4.4" fill="#607d8b" />
      <path
        d="M83 92 Q90 99 97 92"
        fill="none"
        stroke="#607d8b"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

// --- RODADA 2 ---

function AbelhaIllustration() {
  return (
    <svg viewBox="0 0 180 180" className="h-full w-full overflow-visible" aria-hidden="true">
      {/* Trilha pontilhada suave de voo */}
      <path
        d="M22 132 Q40 120 48 128"
        fill="none"
        stroke="#b5c78e"
        strokeWidth="3"
        strokeDasharray="5 7"
        strokeLinecap="round"
      />
      {/* Asinhas translúcidas */}
      <ellipse
        cx="78"
        cy="60"
        rx="24"
        ry="15"
        transform="rotate(-28 78 60)"
        fill="#e0f7ff"
        stroke="#a3cce0"
        strokeWidth="3.2"
      />
      <ellipse
        cx="112"
        cy="58"
        rx="22"
        ry="14"
        transform="rotate(24 112 58)"
        fill="#eefaff"
        stroke="#a3cce0"
        strokeWidth="3.2"
      />
      {/* Anteninhas */}
      <path d="M56 70 Q44 48 36 52" fill="none" stroke="#607d8b" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="35" cy="52" r="4.5" fill="#607d8b" />
      <path d="M68 64 Q62 42 54 44" fill="none" stroke="#607d8b" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="53" cy="44" r="4.5" fill="#607d8b" />
      {/* Ferrãozinho arredondado */}
      <path d="M142 102 L156 105 L142 110 Z" fill="#607d8b" />
      {/* Corpo fofo da abelha */}
      <ellipse cx="94" cy="102" rx="50" ry="36" fill="#fff5b8" stroke="#dfb95c" strokeWidth="4" />
      {/* Listras suaves em cinza-ardósia */}
      <path d="M88 67 C96 86 96 118 88 137" fill="none" stroke="#6d8290" strokeWidth="11" strokeLinecap="round" />
      <path d="M114 70 C121 88 121 116 114 134" fill="none" stroke="#6d8290" strokeWidth="10" strokeLinecap="round" />
      {/* Contorno por cima das listras */}
      <ellipse cx="94" cy="102" rx="50" ry="36" fill="none" stroke="#dfb95c" strokeWidth="4" />
      {/* Rostinho fofo à esquerda */}
      <circle cx="62" cy="96" r="4.2" fill="#607d8b" />
      <circle cx="63.3" cy="94.6" r="1.3" fill="#ffffff" />
      <circle cx="58" cy="108" r="6" fill="#f8bbd0" opacity="0.82" />
      <path d="M52 107 Q58 114 66 109" fill="none" stroke="#607d8b" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function ElefanteIllustration() {
  return (
    <svg viewBox="0 0 180 180" className="h-full w-full overflow-visible" aria-hidden="true">
      <ellipse cx="90" cy="156" rx="52" ry="11" fill="#dfeaee" opacity="0.8" />
      {/* Orelhas grandes e acolhedoras */}
      <ellipse cx="44" cy="84" rx="28" ry="34" fill="#b7cdd9" stroke="#8ca8b8" strokeWidth="3.8" />
      <ellipse cx="46" cy="86" rx="17" ry="22" fill="#f8bbd0" opacity="0.72" />
      <ellipse cx="136" cy="84" rx="28" ry="34" fill="#b7cdd9" stroke="#8ca8b8" strokeWidth="3.8" />
      <ellipse cx="134" cy="86" rx="17" ry="22" fill="#f8bbd0" opacity="0.72" />
      {/* Corpinho sentado */}
      <ellipse cx="90" cy="128" rx="38" ry="28" fill="#b7cdd9" stroke="#8ca8b8" strokeWidth="3.8" />
      {/* Patinhas */}
      <ellipse cx="64" cy="146" rx="15" ry="12" fill="#c3d7e2" stroke="#8ca8b8" strokeWidth="3.5" />
      <ellipse cx="116" cy="146" rx="15" ry="12" fill="#c3d7e2" stroke="#8ca8b8" strokeWidth="3.5" />
      <circle cx="58" cy="151" r="3" fill="#fffcf5" />
      <circle cx="65" cy="153" r="3" fill="#fffcf5" />
      <circle cx="115" cy="153" r="3" fill="#fffcf5" />
      <circle cx="122" cy="151" r="3" fill="#fffcf5" />
      {/* Cabeça redonda */}
      <circle cx="90" cy="84" r="38" fill="#c3d7e2" stroke="#8ca8b8" strokeWidth="3.8" />
      {/* Bochechas e olhos */}
      <circle cx="67" cy="92" r="6" fill="#f8bbd0" opacity="0.75" />
      <circle cx="113" cy="92" r="6" fill="#f8bbd0" opacity="0.75" />
      <circle cx="74" cy="79" r="4.2" fill="#607d8b" />
      <circle cx="75.4" cy="77.5" r="1.4" fill="#ffffff" />
      <circle cx="106" cy="79" r="4.2" fill="#607d8b" />
      <circle cx="107.4" cy="77.5" r="1.4" fill="#ffffff" />
      {/* Tromba fofa curvada para cima */}
      <path
        d="M83 94 C83 114 96 122 108 114 C114 110 112 102 105 104 C99 106 96 102 97 94"
        fill="#c3d7e2"
        stroke="#8ca8b8"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IlhaIllustration() {
  return (
    <svg viewBox="0 0 180 180" className="h-full w-full overflow-visible" aria-hidden="true">
      {/* Solzinho suave ao fundo */}
      <circle cx="136" cy="44" r="17" fill="#fff5b8" stroke="#e2b866" strokeWidth="3" />
      {/* Mar calmo em pastel azul */}
      <ellipse cx="90" cy="146" rx="70" ry="18" fill="#cdebfa" stroke="#98c7e0" strokeWidth="3" />
      {/* Ondinhas delicadas */}
      <path d="M36 149 Q48 143 60 149" fill="none" stroke="#8ebed8" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M118 151 Q130 145 142 151" fill="none" stroke="#8ebed8" strokeWidth="2.6" strokeLinecap="round" />
      {/* Monte de areia da ilha */}
      <path
        d="M36 142 C44 112 68 104 90 104 C112 104 136 112 144 142 Z"
        fill="#ffe4b8"
        stroke="#dfb476"
        strokeWidth="3.8"
        strokeLinejoin="round"
      />
      {/* Tronco curvo do coqueiro */}
      <path
        d="M84 114 Q76 84 94 56"
        fill="none"
        stroke="#c6a382"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <path
        d="M84 114 Q76 84 94 56"
        fill="none"
        stroke="#a78465"
        strokeWidth="3"
        strokeDasharray="2 9"
        strokeLinecap="round"
      />
      {/* Folhas macias do coqueiro */}
      <path d="M94 56 Q62 42 46 62 Q68 62 94 56 Z" fill="#a8bd6e" stroke="#859b4d" strokeWidth="3" strokeLinejoin="round" />
      <path d="M94 56 Q72 28 58 34 Q78 44 94 56 Z" fill="#bdd184" stroke="#859b4d" strokeWidth="3" strokeLinejoin="round" />
      <path d="M94 56 Q124 38 140 58 Q118 60 94 56 Z" fill="#a8bd6e" stroke="#859b4d" strokeWidth="3" strokeLinejoin="round" />
      <path d="M94 56 Q116 28 128 36 Q112 46 94 56 Z" fill="#bdd184" stroke="#859b4d" strokeWidth="3" strokeLinejoin="round" />
      {/* Coquinhos */}
      <circle cx="88" cy="63" r="5" fill="#b48f6e" />
      <circle cx="98" cy="64" r="5" fill="#a58160" />
    </svg>
  );
}

function OvelhaIllustration() {
  return (
    <svg viewBox="0 0 180 180" className="h-full w-full overflow-visible" aria-hidden="true">
      <ellipse cx="90" cy="156" rx="52" ry="10" fill="#e8dcc8" opacity="0.6" />
      {/* Patinhas */}
      <rect x="62" y="124" width="12" height="28" rx="6" fill="#d9bca0" stroke="#b6977a" strokeWidth="3.2" />
      <rect x="106" y="124" width="12" height="28" rx="6" fill="#d9bca0" stroke="#b6977a" strokeWidth="3.2" />
      {/* Lã fofa em formato de nuvem */}
      <g fill="#fffdf7" stroke="#d9cfbd" strokeWidth="3.5">
        <circle cx="62" cy="86" r="24" />
        <circle cx="118" cy="86" r="24" />
        <circle cx="58" cy="112" r="22" />
        <circle cx="122" cy="112" r="22" />
        <circle cx="90" cy="70" r="26" />
        <circle cx="90" cy="118" r="26" />
      </g>
      <circle cx="90" cy="98" r="34" fill="#fffdf7" />
      {/* Orelhinhas caídas */}
      <ellipse cx="52" cy="88" rx="14" ry="8" transform="rotate(-24 52 88)" fill="#ebd2ba" stroke="#c3a487" strokeWidth="3.2" />
      <ellipse cx="128" cy="88" rx="14" ry="8" transform="rotate(24 128 88)" fill="#ebd2ba" stroke="#c3a487" strokeWidth="3.2" />
      {/* Rostinho suave */}
      <ellipse cx="90" cy="96" rx="28" ry="26" fill="#f5e1cd" stroke="#c7a88b" strokeWidth="3.5" />
      {/* Topetinho de lã */}
      <circle cx="80" cy="72" r="10" fill="#fffdf7" stroke="#d9cfbd" strokeWidth="2.8" />
      <circle cx="92" cy="69" r="11" fill="#fffdf7" stroke="#d9cfbd" strokeWidth="2.8" />
      <circle cx="103" cy="73" r="9.5" fill="#fffdf7" stroke="#d9cfbd" strokeWidth="2.8" />
      {/* Olhos, bochechas e sorriso */}
      <circle cx="79" cy="94" r="3.8" fill="#607d8b" />
      <circle cx="80.2" cy="92.8" r="1.2" fill="#ffffff" />
      <circle cx="101" cy="94" r="3.8" fill="#607d8b" />
      <circle cx="102.2" cy="92.8" r="1.2" fill="#ffffff" />
      <circle cx="71" cy="102" r="5.2" fill="#f8bbd0" opacity="0.8" />
      <circle cx="109" cy="102" r="5.2" fill="#f8bbd0" opacity="0.8" />
      <path d="M85 104 Q90 110 95 104" fill="none" stroke="#607d8b" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}

function UvaIllustration() {
  return (
    <svg viewBox="0 0 180 180" className="h-full w-full overflow-visible" aria-hidden="true">
      <ellipse cx="90" cy="158" rx="40" ry="9" fill="#e6d6e2" opacity="0.6" />
      {/* Cabinho e folhinha verde musgo */}
      <path d="M90 54 Q92 34 104 28" fill="none" stroke="#a68464" strokeWidth="5" strokeLinecap="round" />
      <path
        d="M90 46 Q62 28 48 44 Q60 62 90 52 Z"
        fill="#b4c979"
        stroke="#8aa152"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M96 44 Q122 30 132 46 Q118 60 96 50 Z"
        fill="#a5ba6a"
        stroke="#8aa152"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* Cacho de uvas em lavanda/rosa pastel */}
      {[
        { cx: 64, cy: 76, fill: "#d9b8db" },
        { cx: 90, cy: 74, fill: "#e3c5e6" },
        { cx: 116, cy: 76, fill: "#d5b2d8" },
        { cx: 74, cy: 100, fill: "#e3c5e6" },
        { cx: 104, cy: 100, fill: "#d9b8db" },
        { cx: 89, cy: 122, fill: "#e3c5e6" },
        { cx: 89, cy: 142, fill: "#d5b2d8" },
      ].map((grape, idx) => (
        <g key={idx}>
          <circle cx={grape.cx} cy={grape.cy} r="17" fill={grape.fill} stroke="#b28bb7" strokeWidth="3.5" />
          <circle cx={grape.cx - 5} cy={grape.cy - 5} r="4" fill="#ffffff" opacity="0.55" />
        </g>
      ))}
    </svg>
  );
}

// --- RODADA 3 ---

function AviaoIllustration() {
  return (
    <svg viewBox="0 0 180 180" className="h-full w-full overflow-visible" aria-hidden="true">
      {/* Nuvem fofa ao fundo */}
      <path
        d="M26 140 H150 C158 140 164 134 164 127 C164 120 158 115 151 115 C148 106 138 101 128 103 C122 96 110 96 104 104 C98 102 92 106 90 112 C82 110 74 114 71 121 C64 117 53 119 48 126 C40 125 32 130 26 140 Z"
        fill="#ffffff"
        opacity="0.82"
      />
      {/* Asa traseira */}
      <path
        d="M42 86 L28 60 L54 68 L62 84 Z"
        fill="#ffe0b2"
        stroke="#d8a35c"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Asa superior */}
      <path
        d="M84 74 L68 42 L104 48 L112 74 Z"
        fill="#f8bbd0"
        stroke="#d48ba5"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Fuselagem arredondada */}
      <path
        d="M36 92 C42 74 72 68 118 70 C142 71 156 80 156 92 C156 104 142 112 116 112 C72 112 42 108 36 92 Z"
        fill="#d4e6a5"
        stroke="#8fa557"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Janelinhas */}
      <circle cx="88" cy="88" r="8" fill="#e0f7ff" stroke="#7ea8c2" strokeWidth="3" />
      <circle cx="112" cy="88" r="8" fill="#e0f7ff" stroke="#7ea8c2" strokeWidth="3" />
      {/* Asa inferior em primeiro plano */}
      <path
        d="M82 102 L64 130 L102 124 L112 102 Z"
        fill="#f8bbd0"
        stroke="#d48ba5"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Hélice fofa na ponta */}
      <ellipse cx="158" cy="92" rx="4.5" ry="18" fill="#fff9c4" stroke="#d8b85c" strokeWidth="2.8" />
      <circle cx="156" cy="92" r="5" fill="#ffe0b2" stroke="#d8a35c" strokeWidth="2.8" />
    </svg>
  );
}

function EsquiloIllustration() {
  return (
    <svg viewBox="0 0 180 180" className="h-full w-full overflow-visible" aria-hidden="true">
      <ellipse cx="92" cy="156" rx="50" ry="10" fill="#e8dcc8" opacity="0.6" />
      {/* Cauda grande e bem fofa */}
      <path
        d="M110 138 C148 138 158 94 144 64 C132 40 102 44 102 68 C102 82 116 82 118 96 C120 112 108 122 102 128 Z"
        fill="#deb080"
        stroke="#b88859"
        strokeWidth="3.8"
        strokeLinejoin="round"
      />
      <path
        d="M116 128 C140 124 146 92 135 70 C128 56 112 58 112 70"
        fill="none"
        stroke="#f7dfc2"
        strokeWidth="7"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Corpinho sentado */}
      <ellipse cx="82" cy="124" rx="28" ry="30" fill="#deb080" stroke="#b88859" strokeWidth="3.8" />
      <ellipse cx="76" cy="128" rx="16" ry="19" fill="#fff4e0" />
      {/* Orelhinhas */}
      <ellipse cx="66" cy="48" rx="9" ry="14" transform="rotate(-12 66 48)" fill="#deb080" stroke="#b88859" strokeWidth="3.5" />
      <ellipse cx="96" cy="48" rx="9" ry="14" transform="rotate(12 96 48)" fill="#deb080" stroke="#b88859" strokeWidth="3.5" />
      <ellipse cx="66" cy="49" rx="4.5" ry="7" fill="#f8bbd0" opacity="0.75" />
      <ellipse cx="96" cy="49" rx="4.5" ry="7" fill="#f8bbd0" opacity="0.75" />
      {/* Cabeça */}
      <circle cx="80" cy="76" r="28" fill="#deb080" stroke="#b88859" strokeWidth="3.8" />
      {/* Bochecha fofa e rostinho */}
      <circle cx="62" cy="84" r="6" fill="#f8bbd0" opacity="0.78" />
      <circle cx="68" cy="72" r="4" fill="#607d8b" />
      <circle cx="69.2" cy="70.8" r="1.3" fill="#ffffff" />
      <circle cx="90" cy="72" r="4" fill="#607d8b" />
      <circle cx="91.2" cy="70.8" r="1.3" fill="#ffffff" />
      <ellipse cx="77" cy="81" rx="4.5" ry="3.4" fill="#607d8b" />
      <path d="M72 88 Q77 93 83 88" fill="none" stroke="#607d8b" strokeWidth="2.8" strokeLinecap="round" />
      {/* Bolotinha (noz) nas patinhas */}
      <ellipse cx="56" cy="116" rx="11" ry="13" fill="#cfa274" stroke="#9e744b" strokeWidth="3" />
      <path d="M44 110 C46 101 66 101 68 110 Z" fill="#a7805c" stroke="#856343" strokeWidth="2.6" />
      {/* Patinhas segurando */}
      <ellipse cx="66" cy="118" rx="9" ry="7" fill="#deb080" stroke="#b88859" strokeWidth="3" />
    </svg>
  );
}

function IoioIllustration() {
  return (
    <svg viewBox="0 0 180 180" className="h-full w-full overflow-visible" aria-hidden="true">
      {/* Cordinha curva divertida subindo */}
      <path
        d="M92 64 C92 38 118 28 134 38 C146 46 140 62 126 60 C115 58 116 44 128 40"
        fill="none"
        stroke="#8daec0"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <ellipse cx="90" cy="158" rx="42" ry="9" fill="#d8eaf5" opacity="0.7" />
      {/* Lado traseiro do ioiô de madeira */}
      <circle cx="98" cy="108" r="46" fill="#ffe0b2" stroke="#d8a35c" strokeWidth="3.8" />
      {/* Lado frontal do ioiô em anéis pastéis */}
      <circle cx="86" cy="108" r="46" fill="#e0f7ff" stroke="#86b8d4" strokeWidth="4" />
      <circle cx="86" cy="108" r="32" fill="#f8bbd0" stroke="#d88fa8" strokeWidth="3.2" />
      <circle cx="86" cy="108" r="17" fill="#fff9c4" stroke="#dfca78" strokeWidth="3" />
      {/* Estrelinha delicada no centro do ioiô */}
      <polygon
        points="86,96 89,103 97,104 91,109 93,117 86,113 79,117 81,109 75,104 83,103"
        fill="#ffe0b2"
        stroke="#d8a35c"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Brilho suave */}
      <path d="M58 84 Q70 72 86 72" fill="none" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

function OculosIllustration() {
  return (
    <svg viewBox="0 0 180 180" className="h-full w-full overflow-visible" aria-hidden="true">
      <ellipse cx="90" cy="144" rx="58" ry="10" fill="#ecdcc4" opacity="0.6" />
      {/* Hastes suaves atrás */}
      <path d="M26 88 Q36 52 54 54" fill="none" stroke="#c78d4e" strokeWidth="6" strokeLinecap="round" />
      <path d="M154 88 Q144 52 126 54" fill="none" stroke="#c78d4e" strokeWidth="6" strokeLinecap="round" />
      {/* Ponte central */}
      <path d="M80 94 Q90 84 100 94" fill="none" stroke="#c78d4e" strokeWidth="7" strokeLinecap="round" />
      {/* Lente esquerda */}
      <circle cx="54" cy="98" r="30" fill="#e0f7ff" stroke="#d49c5c" strokeWidth="7.5" />
      <path d="M40 86 Q48 78 58 80" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
      <circle cx="64" cy="108" r="3.5" fill="#ffffff" opacity="0.75" />
      {/* Lente direita */}
      <circle cx="126" cy="98" r="30" fill="#e0f7ff" stroke="#d49c5c" strokeWidth="7.5" />
      <path d="M112 86 Q120 78 130 80" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
      <circle cx="136" cy="108" r="3.5" fill="#ffffff" opacity="0.75" />
      {/* Brilhozinhos fofos em volta */}
      <path d="M90 42 L92.5 48 L98.5 50.5 L92.5 53 L90 59 L87.5 53 L81.5 50.5 L87.5 48 Z" fill="#fff5b8" stroke="#dfba5e" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="30" cy="130" r="4" fill="#f8bbd0" />
      <circle cx="150" cy="128" r="4" fill="#d4e6a5" />
    </svg>
  );
}

function UnicornioIllustration() {
  return (
    <svg viewBox="0 0 180 180" className="h-full w-full overflow-visible" aria-hidden="true">
      <ellipse cx="90" cy="158" rx="48" ry="10" fill="#efd8e0" opacity="0.65" />
      {/* Crina pastel fofa em ondas */}
      <path
        d="M104 54 C134 52 146 74 138 96 C148 106 144 128 124 134 C116 116 116 86 104 54 Z"
        fill="#f8bbd0"
        stroke="#d88fa8"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M112 68 C134 72 138 92 128 108"
        fill="none"
        stroke="#e0f7ff"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M114 84 C132 90 134 110 122 122"
        fill="none"
        stroke="#fff9c4"
        strokeWidth="8"
        strokeLinecap="round"
      />
      {/* Pescoço e corpo suave */}
      <path
        d="M66 106 L64 152 C78 158 104 158 118 152 L114 102 Z"
        fill="#fffdf8"
        stroke="#d6c6cf"
        strokeWidth="3.8"
        strokeLinejoin="round"
      />
      {/* Orelhinhas */}
      <path d="M62 66 L54 40 L76 54 Z" fill="#fffdf8" stroke="#d6c6cf" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M63 60 L59 47 L71 55 Z" fill="#f8bbd0" opacity="0.75" />
      <path d="M104 60 L116 38 L114 66 Z" fill="#fffdf8" stroke="#d6c6cf" strokeWidth="3.5" strokeLinejoin="round" />
      {/* Chifre dourado pastel */}
      <path
        d="M80 54 L90 18 L100 54 Z"
        fill="#ffe0b2"
        stroke="#d8a35c"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path d="M84 42 L96 40" stroke="#d8a35c" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M86 32 L94 30" stroke="#d8a35c" strokeWidth="2.4" strokeLinecap="round" />
      {/* Franjinha pastel */}
      <path d="M74 56 Q88 46 104 56 Q92 66 74 56 Z" fill="#e0f7ff" stroke="#98c7e0" strokeWidth="2.8" />
      {/* Cabeça e focinho rosa clarinho */}
      <ellipse cx="86" cy="88" rx="34" ry="30" fill="#fffdf8" stroke="#d6c6cf" strokeWidth="3.8" />
      <ellipse cx="76" cy="100" rx="22" ry="15" fill="#fde6ee" />
      {/* Olhinho feliz e bochecha */}
      <path d="M72 82 Q78 76 84 82" fill="none" stroke="#607d8b" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M96 82 Q102 76 108 82" fill="none" stroke="#607d8b" strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="64" cy="94" r="5.5" fill="#f8bbd0" opacity="0.85" />
      <circle cx="108" cy="94" r="5.5" fill="#f8bbd0" opacity="0.85" />
      <circle cx="70" cy="99" r="2.2" fill="#ad6780" opacity="0.7" />
      <circle cx="82" cy="99" r="2.2" fill="#ad6780" opacity="0.7" />
      <path d="M71 106 Q76 111 82 106" fill="none" stroke="#607d8b" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}

// --- RODADA 4 ---

function AbacaxiIllustration() {
  return (
    <svg viewBox="0 0 180 180" className="h-full w-full overflow-visible" aria-hidden="true">
      <ellipse cx="90" cy="158" rx="44" ry="9" fill="#ebd9be" opacity="0.6" />
      {/* Coroa de folhas verde menta */}
      <path d="M90 66 Q66 36 52 44 Q68 62 84 72 Z" fill="#9fb566" stroke="#7d9346" strokeWidth="3" strokeLinejoin="round" />
      <path d="M90 66 Q114 36 128 44 Q112 62 96 72 Z" fill="#9fb566" stroke="#7d9346" strokeWidth="3" strokeLinejoin="round" />
      <path d="M90 64 Q76 26 90 18 Q104 26 90 64 Z" fill="#b4ca7b" stroke="#7d9346" strokeWidth="3.2" strokeLinejoin="round" />
      <path d="M84 68 Q60 54 48 64 Q64 74 82 74 Z" fill="#b4ca7b" stroke="#7d9346" strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M96 68 Q120 54 132 64 Q116 74 98 74 Z" fill="#b4ca7b" stroke="#7d9346" strokeWidth="2.8" strokeLinejoin="round" />
      {/* Corpo fofo do abacaxi */}
      <ellipse cx="90" cy="112" rx="40" ry="44" fill="#ffe39f" stroke="#d9a452" strokeWidth="4" />
      {/* Linhas cruzadas suaves */}
      <g stroke="#e0ad5d" strokeWidth="2.4" opacity="0.65" strokeLinecap="round">
        <path d="M62 84 L116 138" />
        <path d="M76 72 L126 122" />
        <path d="M54 102 L102 150" />
        <path d="M118 84 L64 138" />
        <path d="M104 72 L54 122" />
        <path d="M126 102 L78 150" />
      </g>
      {/* Rostinho doce no centro */}
      <circle cx="77" cy="108" r="3.8" fill="#607d8b" />
      <circle cx="103" cy="108" r="3.8" fill="#607d8b" />
      <circle cx="69" cy="116" r="5.5" fill="#f8bbd0" opacity="0.8" />
      <circle cx="111" cy="116" r="5.5" fill="#f8bbd0" opacity="0.8" />
      <path d="M84 117 Q90 123 96 117" fill="none" stroke="#607d8b" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function EspelhoIllustration() {
  return (
    <svg viewBox="0 0 180 180" className="h-full w-full overflow-visible" aria-hidden="true">
      <ellipse cx="90" cy="160" rx="34" ry="8" fill="#efd8e0" opacity="0.6" />
      {/* Cabo do espelho de mão */}
      <path
        d="M82 118 L80 152 C80 158 100 158 100 152 L98 118 Z"
        fill="#f8bbd0"
        stroke="#d48ba5"
        strokeWidth="3.8"
        strokeLinejoin="round"
      />
      <circle cx="90" cy="144" r="4" fill="#fff9c4" />
      {/* Moldura oval pastel */}
      <ellipse cx="90" cy="74" rx="46" ry="52" fill="#f8bbd0" stroke="#d48ba5" strokeWidth="4" />
      {/* Vidro azul-céu reflexivo */}
      <ellipse cx="90" cy="74" rx="35" ry="41" fill="#e0f7ff" stroke="#a6cde2" strokeWidth="3" />
      {/* Reflexos suaves diagonais */}
      <path d="M68 62 L92 40" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" opacity="0.85" />
      <path d="M72 82 L106 50" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" opacity="0.7" />
      {/* Estrelinhas de brilho */}
      <path d="M142 42 L144.5 48 L150.5 50.5 L144.5 53 L142 59 L139.5 53 L133.5 50.5 L139.5 48 Z" fill="#fff5b8" stroke="#dfba5e" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M36 96 L38 101 L43 103 L38 105 L36 110 L34 105 L29 103 L34 101 Z" fill="#ffe0b2" stroke="#d8a35c" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

function IgrejaIllustration() {
  return (
    <svg viewBox="0 0 180 180" className="h-full w-full overflow-visible" aria-hidden="true">
      {/* Graminha suave na base */}
      <ellipse cx="90" cy="156" rx="64" ry="12" fill="#d4e6a5" />
      <ellipse cx="90" cy="158" rx="48" ry="8" fill="#ABBB6C" opacity="0.45" />

      {/* Cruz arredondada no topo da torre */}
      <path
        d="M90 18 V39 M81 26 H99"
        fill="none"
        stroke="#c99352"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Telhado pontudo da torre */}
      <path
        d="M66 64 L90 36 L114 64 Z"
        fill="#f2b8a2"
        stroke="#c9856d"
        strokeWidth="3.8"
        strokeLinejoin="round"
      />

      {/* Torre do sino */}
      <rect
        x="70"
        y="64"
        width="40"
        height="34"
        rx="4"
        fill="#fffaf0"
        stroke="#d6c29e"
        strokeWidth="3.8"
      />
      {/* Janela do sino em arco */}
      <path
        d="M80 92 V78 C80 71 100 71 100 78 V92 Z"
        fill="#e0f7ff"
        stroke="#92bdd7"
        strokeWidth="2.8"
      />
      {/* Sininho dourado pastel */}
      <path
        d="M86 85 C86 79 94 79 94 85 L96 89 H84 Z"
        fill="#ffe0b2"
        stroke="#c99352"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="90" cy="90" r="1.8" fill="#c99352" />

      {/* Corpo principal da igreja */}
      <rect
        x="42"
        y="98"
        width="96"
        height="56"
        rx="6"
        fill="#fffaf0"
        stroke="#d6c29e"
        strokeWidth="3.8"
      />

      {/* Telhado principal lateral */}
      <path
        d="M32 102 L90 74 L148 102 Z"
        fill="#f2b8a2"
        stroke="#c9856d"
        strokeWidth="3.8"
        strokeLinejoin="round"
      />

      {/* Rosácea circular pastel */}
      <circle cx="90" cy="108" r="10" fill="#e0f7ff" stroke="#92bdd7" strokeWidth="3" />
      <path d="M90 99 V117 M81 108 H99" stroke="#ffffff" strokeWidth="2.2" />

      {/* Janelinhas laterais em arco */}
      <path
        d="M52 138 V122 C52 115 66 115 66 122 V138 Z"
        fill="#e0f7ff"
        stroke="#92bdd7"
        strokeWidth="2.8"
      />
      <path
        d="M114 138 V122 C114 115 128 115 128 122 V138 Z"
        fill="#e0f7ff"
        stroke="#92bdd7"
        strokeWidth="2.8"
      />

      {/* Porta acolhedora de madeira em arco */}
      <path
        d="M76 154 V132 C76 121 104 121 104 132 V154 Z"
        fill="#cfa984"
        stroke="#a7805c"
        strokeWidth="3.6"
        strokeLinejoin="round"
      />
      <line x1="90" y1="124" x2="90" y2="153" stroke="#a7805c" strokeWidth="2.4" />
      <circle cx="85" cy="140" r="2" fill="#fff9c4" />
      <circle cx="95" cy="140" r="2" fill="#fff9c4" />
    </svg>
  );
}

function OndaIllustration() {
  return (
    <svg viewBox="0 0 180 180" className="h-full w-full overflow-visible" aria-hidden="true">
      {/* Gotinhas suaves no ar */}
      <circle cx="48" cy="54" r="5.5" fill="#cdebfa" stroke="#8ab8d4" strokeWidth="2.4" />
      <circle cx="66" cy="38" r="4" fill="#e0f7ff" stroke="#8ab8d4" strokeWidth="2.2" />
      <circle cx="136" cy="58" r="4.5" fill="#e0f7ff" stroke="#8ab8d4" strokeWidth="2.2" />
      {/* Onda principal curvada */}
      <path
        d="M24 142 C24 94 56 54 104 54 C132 54 146 72 138 90 C131 105 112 104 106 94 C102 86 112 80 116 84 C104 70 80 78 78 102 C76 122 98 130 156 128 L156 148 L24 148 Z"
        fill="#a8d5ee"
        stroke="#6f9fbe"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Faixa mais clara de espuma e movimento */}
      <path
        d="M42 134 C44 98 68 68 106 66"
        fill="none"
        stroke="#e8f8ff"
        strokeWidth="7"
        strokeLinecap="round"
        opacity="0.8"
      />
      {/* Espuminha fofa na crista da onda */}
      <g fill="#ffffff" stroke="#9ec8e0" strokeWidth="2.4">
        <circle cx="110" cy="88" r="9" />
        <circle cx="122" cy="92" r="7.5" />
        <circle cx="101" cy="96" r="6.5" />
      </g>
      {/* Ondinha suave na base */}
      <path d="M24 146 Q56 134 90 146 T156 146" fill="none" stroke="#6f9fbe" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function UkuleleIllustration() {
  return (
    <svg viewBox="0 0 180 180" className="h-full w-full overflow-visible" aria-hidden="true">
      {/* Notas musicais suaves flutuando */}
      <path d="M36 62 V42 L48 38 V58" fill="none" stroke="#8daec0" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="33" cy="63" r="4.5" fill="#8daec0" />
      <circle cx="45" cy="59" r="4.5" fill="#8daec0" />
      <circle cx="144" cy="116" r="4.5" fill="#d88fa8" />
      <path d="M148 116 V98 L156 96" fill="none" stroke="#d88fa8" strokeWidth="3.2" strokeLinecap="round" />
      {/* Ukulele inclinado suavemente */}
      <g transform="rotate(-34 90 92)">
        {/* Mão (headstock) e tarraxas */}
        <rect x="79" y="18" width="22" height="24" rx="7" fill="#c79e76" stroke="#9f7954" strokeWidth="3.2" />
        <circle cx="75" cy="25" r="3.5" fill="#fff9c4" stroke="#c8a852" strokeWidth="2" />
        <circle cx="75" cy="35" r="3.5" fill="#fff9c4" stroke="#c8a852" strokeWidth="2" />
        <circle cx="105" cy="25" r="3.5" fill="#fff9c4" stroke="#c8a852" strokeWidth="2" />
        <circle cx="105" cy="35" r="3.5" fill="#fff9c4" stroke="#c8a852" strokeWidth="2" />
        {/* Braço */}
        <rect x="83" y="40" width="14" height="44" rx="4" fill="#d9b793" stroke="#9f7954" strokeWidth="3.2" />
        {/* Corpo em formato de 8 */}
        <circle cx="90" cy="96" r="24" fill="#ffe0b2" stroke="#c99352" strokeWidth="3.8" />
        <circle cx="90" cy="128" r="31" fill="#ffe0b2" stroke="#c99352" strokeWidth="3.8" />
        <circle cx="90" cy="112" r="24" fill="#ffe0b2" />
        {/* Boca (roseta) e cavalete */}
        <circle cx="90" cy="104" r="11" fill="#9f7954" stroke="#f8bbd0" strokeWidth="3.5" />
        <rect x="76" y="130" width="28" height="7" rx="3.5" fill="#9f7954" />
        {/* Cordas delicadas */}
        <g stroke="#fffdf5" strokeWidth="1.6" opacity="0.85">
          <line x1="86" y1="42" x2="86" y2="132" />
          <line x1="90" y1="42" x2="90" y2="132" />
          <line x1="94" y1="42" x2="94" y2="132" />
        </g>
      </g>
    </svg>
  );
}

// --- RODADA 5 ---

function ArcoIrisIllustration() {
  return (
    <svg viewBox="0 0 180 180" className="h-full w-full overflow-visible" aria-hidden="true">
      {/* Arcos pastéis do arco-íris */}
      <path d="M26 124 A64 64 0 0 1 154 124" fill="none" stroke="#f8bbd0" strokeWidth="14" strokeLinecap="round" />
      <path d="M40 124 A50 50 0 0 1 140 124" fill="none" stroke="#ffe0b2" strokeWidth="14" strokeLinecap="round" />
      <path d="M54 124 A36 36 0 0 1 126 124" fill="none" stroke="#fff9c4" strokeWidth="14" strokeLinecap="round" />
      <path d="M68 124 A22 22 0 0 1 112 124" fill="none" stroke="#d4e6a5" strokeWidth="12" strokeLinecap="round" />
      <path d="M78 124 A12 12 0 0 1 102 124" fill="none" stroke="#cdebfa" strokeWidth="10" strokeLinecap="round" />
      {/* Nuvem esquerda */}
      <g fill="#ffffff" stroke="#d5e5f0" strokeWidth="3">
        <circle cx="34" cy="128" r="16" />
        <circle cx="52" cy="122" r="18" />
        <circle cx="68" cy="130" r="14" />
        <rect x="34" y="126" width="34" height="18" rx="8" stroke="none" />
      </g>
      {/* Nuvem direita */}
      <g fill="#ffffff" stroke="#d5e5f0" strokeWidth="3">
        <circle cx="112" cy="130" r="14" />
        <circle cx="128" cy="122" r="18" />
        <circle cx="146" cy="128" r="16" />
        <rect x="112" y="126" width="34" height="18" rx="8" stroke="none" />
      </g>
      {/* Estrelinhas suaves */}
      <circle cx="90" cy="36" r="4" fill="#fff5b8" stroke="#dfba5e" strokeWidth="1.8" />
      <circle cx="38" cy="54" r="3.5" fill="#ffe0b2" />
      <circle cx="144" cy="56" r="3.5" fill="#e0f7ff" />
    </svg>
  );
}

function EscovaIllustration() {
  return (
    <svg viewBox="0 0 180 180" className="h-full w-full overflow-visible" aria-hidden="true">
      {/* Bolhinhas de espuma fofas */}
      <circle cx="54" cy="48" r="10" fill="#e0f7ff" stroke="#9cc8e0" strokeWidth="2.6" />
      <circle cx="74" cy="36" r="7" fill="#ffffff" stroke="#9cc8e0" strokeWidth="2.4" />
      <circle cx="38" cy="70" r="6" fill="#ffffff" stroke="#9cc8e0" strokeWidth="2.2" />
      <circle cx="126" cy="64" r="6.5" fill="#e0f7ff" stroke="#9cc8e0" strokeWidth="2.2" />
      {/* Escova de dentes inclinada suavemente */}
      <g transform="rotate(-32 92 94)">
        {/* Cerdas macias */}
        <rect x="44" y="64" width="34" height="22" rx="6" fill="#ffffff" stroke="#a6cde2" strokeWidth="3.2" />
        <line x1="53" y1="66" x2="53" y2="84" stroke="#cfe7f5" strokeWidth="2.5" />
        <line x1="61" y1="66" x2="61" y2="84" stroke="#cfe7f5" strokeWidth="2.5" />
        <line x1="69" y1="66" x2="69" y2="84" stroke="#cfe7f5" strokeWidth="2.5" />
        {/* Pastinha de dente ondulada pastel */}
        <path
          d="M44 68 C48 54 68 52 78 62 C72 68 54 70 44 68 Z"
          fill="#f8bbd0"
          stroke="#d48ba5"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Cabo pastel verde menta */}
        <rect x="38" y="84" width="118" height="18" rx="9" fill="#b4c979" stroke="#859b4d" strokeWidth="3.8" />
        {/* Detalhe emborrachado no cabo */}
        <rect x="100" y="88" width="42" height="10" rx="5" fill="#e6f2c7" />
      </g>
    </svg>
  );
}

function ImaIllustration() {
  return (
    <svg viewBox="0 0 180 180" className="h-full w-full overflow-visible" aria-hidden="true">
      {/* Ondinhas magnéticas suaves atraindo estrelinhas */}
      <path d="M52 46 Q60 38 68 46" fill="none" stroke="#98c7e0" strokeWidth="3" strokeLinecap="round" />
      <path d="M112 46 Q120 38 128 46" fill="none" stroke="#98c7e0" strokeWidth="3" strokeLinecap="round" />
      <path d="M90 28 L92.5 34 L98.5 36.5 L92.5 39 L90 45 L87.5 39 L81.5 36.5 L87.5 34 Z" fill="#fff5b8" stroke="#dfba5e" strokeWidth="1.8" strokeLinejoin="round" />
      {/* Corpo em ferradura do ímã */}
      <path
        d="M46 66 V108 C46 136 66 154 90 154 C114 154 134 136 134 108 V66 H108 V108 C108 120 100 128 90 128 C80 128 72 120 72 108 V66 Z"
        fill="#f2a7b8"
        stroke="#c9788b"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Pontas metálicas suaves */}
      <rect x="46" y="56" width="26" height="22" rx="5" fill="#e6eef3" stroke="#9bb1bf" strokeWidth="3.6" />
      <rect x="108" y="56" width="26" height="22" rx="5" fill="#e6eef3" stroke="#9bb1bf" strokeWidth="3.6" />
      {/* Brilho suave no arco */}
      <path d="M58 114 C60 132 74 142 90 142" fill="none" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}

function OssoIllustration() {
  return (
    <svg viewBox="0 0 180 180" className="h-full w-full overflow-visible" aria-hidden="true">
      <ellipse cx="90" cy="144" rx="54" ry="10" fill="#ebe1c8" opacity="0.65" />
      <g transform="rotate(-14 90 92)">
        {/* Forma clássica fofa de ossinho */}
        <path
          d="M52 74 C36 62 22 76 32 90 C20 102 36 120 52 106 L128 106 C144 120 160 102 148 90 C158 76 144 62 128 74 Z"
          fill="#fffaf0"
          stroke="#d5c29e"
          strokeWidth="4.2"
          strokeLinejoin="round"
        />
        {/* Reflexo suave */}
        <path d="M62 84 H116" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" opacity="0.85" />
        {/* Sombra interna sutil na borda inferior */}
        <path d="M58 100 H122" stroke="#f0e4cc" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
      </g>
    </svg>
  );
}

function UniversoIllustration() {
  return (
    <svg viewBox="0 0 180 180" className="h-full w-full overflow-visible" aria-hidden="true">
      {/* Disco sereno de céu noturno pastel */}
      <circle cx="90" cy="90" r="68" fill="#324968" stroke="#85a6c2" strokeWidth="4" />
      {/* Estrelinhas suaves */}
      <circle cx="48" cy="56" r="3" fill="#fff9c4" />
      <circle cx="132" cy="54" r="3.5" fill="#ffe0b2" />
      <circle cx="126" cy="126" r="3" fill="#e0f7ff" />
      <circle cx="54" cy="128" r="2.8" fill="#f8bbd0" />
      <path d="M114 42 L116 47 L121 49 L116 51 L114 56 L112 51 L107 49 L112 47 Z" fill="#fff9c4" />
      {/* Luazinha crescente no canto */}
      <path d="M58 44 A10 10 0 1 0 68 58 A8 8 0 1 1 58 44 Z" fill="#fff9c4" />
      {/* Anel traseiro do planeta */}
      <ellipse
        cx="90"
        cy="94"
        rx="54"
        ry="15"
        transform="rotate(-18 90 94)"
        fill="none"
        stroke="#ffe0b2"
        strokeWidth="7"
      />
      {/* Planeta pastel fofo */}
      <circle cx="90" cy="92" r="28" fill="#f8bbd0" stroke="#d88fa8" strokeWidth="3.5" />
      <path d="M66 86 Q90 96 114 84" fill="none" stroke="#fff9c4" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
      <circle cx="80" cy="80" r="5" fill="#ffffff" opacity="0.35" />
      {/* Parte frontal do anel cruzando o planeta */}
      <path
        d="M39 111 A54 15 -18 0 0 141 77"
        fill="none"
        stroke="#fff5ba"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WordIllustration({ id }: { id: WordIllustrationId }) {
  switch (id) {
    case "arvore":
      return <ArvoreIllustration />;
    case "estrela":
      return <EstrelaIllustration />;
    case "iglu":
      return <IgluIllustration />;
    case "ovo":
      return <OvoIllustration />;
    case "urso":
      return <UrsoIllustration />;
    case "abelha":
      return <AbelhaIllustration />;
    case "elefante":
      return <ElefanteIllustration />;
    case "ilha":
      return <IlhaIllustration />;
    case "ovelha":
      return <OvelhaIllustration />;
    case "uva":
      return <UvaIllustration />;
    case "aviao":
      return <AviaoIllustration />;
    case "esquilo":
      return <EsquiloIllustration />;
    case "ioio":
      return <IoioIllustration />;
    case "oculos":
      return <OculosIllustration />;
    case "unicornio":
      return <UnicornioIllustration />;
    case "abacaxi":
      return <AbacaxiIllustration />;
    case "espelho":
      return <EspelhoIllustration />;
    case "igreja":
      return <IgrejaIllustration />;
    case "onda":
      return <OndaIllustration />;
    case "ukulele":
      return <UkuleleIllustration />;
    case "arco-iris":
      return <ArcoIrisIllustration />;
    case "escova":
      return <EscovaIllustration />;
    case "ima":
      return <ImaIllustration />;
    case "osso":
      return <OssoIllustration />;
    case "universo":
      return <UniversoIllustration />;
  }
}
