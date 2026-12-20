import type { ReactNode } from "react";
import type { Portada as Tipo, Proyecto } from "../datos";

const C = "#f4f1ea"; // claro
const O = "#0e0e0e"; // oscuro
const linea = { fill: "none", stroke: C, strokeWidth: 5 } as const;

const dibujos: Record<Tipo, ReactNode> = {
  mapa: (
    <>
      <path d="M0 170 120 120 260 190 400 130M90 0 140 130 110 300 170 500M400 330 260 300 110 300 0 360M260 190 260 300 310 500" {...linea} opacity=".45" />
      {[{ x: 130, y: 205, f: C, p: O }, { x: 275, y: 290, f: O, p: C }].map((m) => (
        <g key={m.x} transform={`translate(${m.x} ${m.y})`}>
          <path d="M0 78C-46 22-52 8-52-12a52 52 0 0 1 104 0C52 8 46 22 0 78Z" fill={m.f} />
          <circle cy="-12" r="19" fill={m.p} />
        </g>
      ))}
    </>
  ),
  pedidos: (
    <>
      <rect x="105" y="70" width="190" height="360" rx="24" fill={O} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(125 ${112 + i * 74})`}>
          <rect width="150" height="58" rx="8" fill={C} opacity={i ? 0.3 : 1} />
          <path d={i ? "M18 29h60" : "m18 29 10 10 18-20M62 29h66"} stroke={i ? C : O} strokeWidth="6" fill="none" />
        </g>
      ))}
    </>
  ),
  red: (
    <>
      <path d="M200 250 85 130M200 250 320 120M200 250 70 320M200 250 335 300M200 250 190 420M85 130 320 120M70 320 190 420 335 300" {...linea} />
      {[[85, 130, 22], [320, 120, 30], [70, 320, 28], [335, 300, 20], [190, 420, 24]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill={C} />)}
      <circle cx="200" cy="250" r="54" fill={O} />
      <path d="m208 212-30 44h20l-6 34 32-46h-20Z" fill={C} />
    </>
  ),
  matriz: (
    <>
      {[[0.95, 0.2, 0.05], [0.18, 0.9, 0.22], [0.05, 0.16, 1]].flatMap((fila, j) =>
        fila.map((v, i) => <rect key={`${i}${j}`} x={62 + i * 94} y={112 + j * 94} width="88" height="88" fill={i === j ? O : C} opacity={i === j ? v : v + 0.15} />),
      )}
    </>
  ),
  montanas: (
    <>
      <circle cx="275" cy="150" r="52" fill={C} />
      <path d="M0 330 90 210 160 285 250 180 400 340V500H0Z" fill={O} opacity=".55" />
      <path d="M0 410 120 300 210 375 310 290 400 380V500H0Z" fill={O} />
    </>
  ),
  procesos: (
    <>
      {[[50, 110, 120], [110, 165, 70], [170, 220, 150], [90, 275, 60], [230, 330, 120], [150, 385, 90]].map(([x, y, w], i) => (
        <rect key={y} x={x} y={y} width={w} height="36" fill={i % 2 ? "#e2a21b" : C} />
      ))}
      <path d="M250 80v370" stroke={O} strokeWidth="6" />
    </>
  ),
  cola: (
    <>
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={52 + i * 60} cy="250" r="25" fill={O} opacity={0.4 + i * 0.2} />)}
      <path d="M284 150v200" stroke={C} strokeWidth="6" />
      {[170, 250, 330].map((y) => <rect key={y} x="310" y={y - 28} width="56" height="56" rx="6" fill={C} />)}
    </>
  ),
  distribuciones: (
    <>
      <path d="M20 370C120 370 120 140 180 140S240 370 350 370Z" fill={C} />
      <path d="M60 370C165 370 165 175 222 175S280 370 385 370" fill="none" stroke={O} strokeWidth="7" strokeDasharray="14 11" />
      <path d="M20 370h365" stroke={O} strokeWidth="7" />
    </>
  ),
};

interface Props { proyecto: Proyecto; prioridad?: boolean; formato?: "vertical" | "ancho" | "tarjeta" }

export function Portada({ proyecto, prioridad = false, formato = "vertical" }: Props) {
  if (proyecto.imagen) {
    return <img src={proyecto.imagen} alt="" width="800" height="1000" loading={prioridad ? "eager" : "lazy"} />;
  }
  return (
    <svg viewBox={formato === "tarjeta" ? "0 50 400 400" : "0 0 400 500"} preserveAspectRatio={formato === "vertical" ? "xMidYMid slice" : "xMidYMid meet"} aria-hidden="true">
      <rect x="-1500" width="3400" height="500" fill={proyecto.color} />
      {dibujos[proyecto.portada]}
    </svg>
  );
}
