// Sonidos del anillo hechos con Web Audio, sin archivos. Valores de la plantilla Theo Nolan.

export type Tono = "dial" | "click" | "bubble" | "pluck" | "wood" | "chime" | "glass";

const NOTAS = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
/** Se recuerda al ir y volver de un proyecto. */
export const preferencia = { silenciado: false };

let nota = 0;
let ctx: AudioContext | undefined;

/** Solo funciona dentro de un gesto de la persona; antes, el navegador no deja sonar nada. */
export async function desbloquear() {
  ctx ??= new AudioContext();
  // En iPhone permite que suene aunque el interruptor esté en silencio
  const sesion = (navigator as Navigator & { audioSession?: { type: string } }).audioSession;
  if (sesion) sesion.type = "playback";
  await ctx.resume();
  return ctx.state === "running";
}

export const listo = () => ctx?.state === "running";

/** Parciales [razón, amplitud, caída en segundos] */
const PARCIALES = {
  wood: { gain: 0.3, p: [[1, 1, 0.35], [4, 0.18, 0.06], [10, 0.05, 0.02]] },
  chime: { gain: 0.16, p: [[1, 1, 0.9], [2.4, 0.3, 0.5], [5.95, 0.08, 0.25]] },
  glass: { gain: 0.22, p: [[1, 1, 0.45], [2.76, 0.35, 0.25], [5.4, 0.12, 0.12]] },
};

export function tic(tono: Tono, volumen: number) {
  if (!ctx || ctx.state !== "running") return;
  const c = ctx, t = c.currentTime, nivel = Math.min(Math.max(volumen / 100, 0), 1);
  const out = c.createGain();
  out.connect(c.destination);

  const oscilador = (tipo: OscillatorType, desde: number, hasta: number, barrido: number, pico: number, subida: number, caida: number, destino: AudioNode = out) => {
    const o = c.createOscillator(), g = c.createGain();
    o.type = tipo;
    o.frequency.setValueAtTime(desde, t);
    if (hasta !== desde) o.frequency.exponentialRampToValueAtTime(hasta, t + barrido);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(pico, t + subida);
    g.gain.exponentialRampToValueAtTime(0.0001, t + caida);
    o.connect(g).connect(destino);
    o.start(t);
    o.stop(t + caida + 0.02);
  };
  const ruido = (dura: number, potencia: number, tipo: BiquadFilterType, frecuencia: number, q?: number) => {
    const largo = Math.ceil(c.sampleRate * dura), b = c.createBuffer(1, largo, c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < largo; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / largo) ** potencia;
    const s = c.createBufferSource(), f = c.createBiquadFilter();
    s.buffer = b;
    f.type = tipo;
    f.frequency.value = frecuencia;
    if (q) f.Q.value = q;
    s.connect(f).connect(out);
    s.start(t);
  };

  if (tono === "dial") {
    out.gain.value = nivel * 0.55;
    ruido(0.006, 4, "highpass", 3200);
    oscilador("sine", 1300, 500, 0.012, 0.5, 0.001, 0.016);
    return;
  }
  if (tono === "click") {
    out.gain.value = nivel * 0.9;
    ruido(0.012, 3, "bandpass", 2600, 1.2);
    return;
  }
  nota = (nota + 1 + Math.floor(Math.random() * 2)) % NOTAS.length;
  const n = NOTAS[nota];
  if (tono === "bubble") oscilador("sine", n * 0.6, n * 1.6, 0.06, Math.max(nivel * 0.35, 0.0001), 0.008, 0.1);
  else if (tono === "pluck") {
    const f = c.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.setValueAtTime(2400, t);
    f.frequency.exponentialRampToValueAtTime(300, t + 0.25);
    f.connect(out);
    oscilador("triangle", n / 2, n / 2, 0, Math.max(nivel * 0.4, 0.0001), 0.004, 0.3, f);
  } else {
    const base = tono === "wood" ? n : tono === "chime" ? n * 2 : 2300 * (0.97 + Math.random() * 0.06);
    out.gain.value = nivel * PARCIALES[tono].gain;
    for (const [razon, amp, caida] of PARCIALES[tono].p) oscilador("sine", base * razon, base * razon, 0, amp, 0.004, caida);
  }
}
