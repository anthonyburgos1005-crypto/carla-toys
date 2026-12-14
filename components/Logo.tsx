"use client";

import { motion, useAnimationControls } from "framer-motion";

const C = { amarillo: "#FFD000", rojo: "#FF3B30", azul: "#0095FF", verde: "#00C853", agua: "#0AA5B7" };

/** Osito sobre bloques. Cada pieza va separada para poder animarla. */
const piezas = [
  <path key="azul" fill={C.azul} d="M590 781H800V891H590a10 10 0 0 1-10-10V791a10 10 0 0 1 10-10Z" />,
  <path key="verde" fill={C.verde} d="M800 781H1010a10 10 0 0 1 10 10V881a10 10 0 0 1-10 10H965a55 55 0 0 0-110 0H800Z" />,
  <rect key="cubo" fill={C.rojo} x="620" y="662" width="119" height="119" rx="10" />,
  <circle key="bola" fill={C.azul} cx="920.5" cy="721.5" r="59.5" />,
  <path key="techo" fill={C.amarillo} d="M800 668 878 781H722Z" />,
  <g key="oso">
    <g fill={C.amarillo}><circle cx="697.5" cy="432" r="51" /><circle cx="902.5" cy="432" r="51" /><circle cx="800" cy="532" r="135.5" /></g>
    <g fill={C.rojo}><circle cx="748" cy="507" r="15.2" /><circle cx="852" cy="507" r="15.2" /></g>
    <path d="M750 563a53.8 53.8 0 0 0 100 0" fill="none" stroke={C.rojo} strokeWidth="20" strokeLinecap="round" />
  </g>,
];

function Letras() {
  return (
    <>
      <path fill="none" stroke={C.rojo} strokeWidth="31" strokeLinecap="round" d="M648 989a63 63 0 1 0 0 86" />
      <g fill="none" stroke={C.azul} strokeWidth="29"><ellipse cx="735.5" cy="1052" rx="45" ry="45.5" /><ellipse cx="1016.5" cy="1052" rx="45" ry="45.5" /></g>
      <g fill={C.azul}><rect x="766" y="995" width="30" height="114" rx="9" /><rect x="1047" y="995" width="30" height="114" rx="9" /></g>
      <g fill={C.rojo}>
        <rect x="820" y="995" width="30" height="114" rx="9" />
        <path d="M835 1056V1032C840 1006 855 992 880 992q11 0 11 11v9q0 11-11 10.5C860 1021 850 1033 850 1056Z" />
        <rect x="907" y="953" width="31" height="156" rx="9" />
      </g>
      <g fill="none" stroke={C.agua} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round">
        <path d="M668 1154.5H710M689 1156V1211" />
        <circle cx="763.5" cy="1182.5" r="29" />
        <path d="M818 1154.5 840 1187 862 1154.5M840 1187V1211" />
        <path d="M925 1162c-3-5-9-8-17-8-11 0-18 6-18 13.5 0 9 8 11.5 18 14 11 2.5 19 6 19 15.5 0 8.5-8 14-19 14-8 0-15-3-18-8.5" />
      </g>
    </>
  );
}

/** Logotipo completo, con la misma composición del original. */
export function Logo({ className = "" }: { className?: string }) {
  return <svg viewBox="515 372 570 856" role="img" aria-label="Carla Toys" className={className}>{piezas}<Letras /></svg>;
}

/** Versión horizontal para el encabezado: símbolo a la izquierda, nombre a la derecha. */
export function LogoHorizontal({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1140 520" role="img" aria-label="Carla Toys" className={className}>
      <g className="logo-saltarin" transform="translate(-578 -378)">{piezas}</g>
      <g transform="translate(-140 -1026) scale(1.185)"><Letras /></g>
    </svg>
  );
}

export function Simbolo({ className = "" }: { className?: string }) {
  return <svg viewBox="572 374 456 524" aria-hidden className={className}>{piezas}</svg>;
}

const SALTOS = [18, 18, 70, 96, 46, 150];
const GIROS = [0, 0, -14, 0, 0, 9];

/** Al tocarlo, los bloques saltan y el osito vuelve a caer encima. */
export function OsitoJugable({ className = "" }: { className?: string }) {
  const control = useAnimationControls();
  const saltar = () =>
    control.start((i: number) => ({
      y: [0, -SALTOS[i], 0, -SALTOS[i] * 0.22, 0],
      rotate: [0, GIROS[i], 0, 0, 0],
      transition: { duration: 0.95, delay: i * 0.035, times: [0, 0.36, 0.7, 0.85, 1], ease: ["easeOut", "easeIn", "easeOut", "easeIn"] },
    }));
  return (
    <button type="button" onClick={saltar} aria-label="Hacer saltar al osito" className={`block text-center ${className}`}>
      <span className="grid aspect-square place-items-center rounded-full bg-white">
        <svg viewBox="572 340 456 598" aria-hidden className="h-[70%] overflow-visible">
          {piezas.map((p, i) => <motion.g key={p.key} custom={i} animate={control} style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}>{p}</motion.g>)}
        </svg>
      </span>
      <span className="mt-4 inline-block font-display text-lg font-semibold underline decoration-amarillo decoration-4 underline-offset-4">Hazlo saltar</span>
    </button>
  );
}
