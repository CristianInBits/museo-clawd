import type { ThemeColors, ThemeStyle } from 'claude-code'

import { FORTALEZA, KATANA, RONIN } from './bushido'
import { DRAKKAR, JARL, THOR, YGGDRASIL } from './valhalla'
import { ORACULO, SANTUARIO, ZEUS } from './olimpo'
import { FALANGE, HOPLITA, TERMOPILAS } from './esparta'
import { ANUBIS, FARAON, JEROGLIFICOS } from './kemet'
import { ANILLOS, SINGULARIDAD, TESELADO } from './espacio'
import { ABETO, ALDEA, TRINEO } from './nochebuena'
import { makeColors } from './make-colors.js'

// Los temas de museo-clawd, tres o más por sala: la paleta de cada uno para la
// aplicación, el tinte de su cristal, su escena de fondo, el motivo de su indicador
// y lo que dice el Clawd pintor cuando lo pones.
//
// Las escenas se mueven despacio con animaciones CSS dentro de su <style>, que la
// aplicación de escritorio ejecuta en el fondo (el 14 de noviembre de 2026 todavía no
// lo hacía; el 16 de noviembre ya movía Neón nocturno). Cada escena es además un
// cuadro que queda bien quieto: cada elemento animado tiene una posición fija buena
// en sus propios atributos, la que se ve con «reducir movimiento» en el sistema. El
// indicador se mueve con SMIL.

// La aplicación guarda el dibujo mientras la escena se llama igual: cada cambio de
// los dibujos sube esta versión para que la aplicación los pida otra vez.
export const VERSION_ESCENAS = 'v5'

export type Tema = {
  id: string
  nombre: string
  /** El nombre de su sala del Museo, que es su familia. */
  familia: string
  /** El color del cristal, o '' para que la aplicación use el color de panel de la paleta. */
  tinte: string
  bocadillo: string
  colores: ThemeColors
  problemas: string[]
  escena: string
  motivo: string
  /** Cómo se ven los mensajes de la conversación; sin él, como los dibuja la aplicación. */
  estilo?: ThemeStyle
}

export type Sala = { id: string; nombre: string }

/** Las salas del Museo, en el orden en que se enseñan sus botones. */
export const SALAS: Sala[] = [
  { id: 'neon', nombre: 'Neón nocturno' },
  { id: 'aurora', nombre: 'Aurora' },
  { id: 'bushido', nombre: 'Bushidō' },
  { id: 'espacio', nombre: 'Espacio profundo' },
  { id: 'valhalla', nombre: 'Valhalla' },
  { id: 'olimpo', nombre: 'Olimpo' },
  { id: 'esparta', nombre: 'Esparta' },
  { id: 'kemet', nombre: 'Kemet' },
  { id: 'nochebuena', nombre: 'Nochebuena' },
]

type Anclas = [string, string, string, string, string, string, string]
type Papeles = { accent: string; danger: string; success: string; warning: string; pro: string }
type Git = { added: string; removed: string; modified: string; merged: string }

// Anclas: página, tarjetas, paneles, menús, texto principal, secundario y apagado.
function paleta(nombre: string, id: string, a: Anclas, roles: Papeles, git?: Git) {
  return makeColors({
    label: nombre,
    id: `museo-clawd-${id}`,
    only: 'dark',
    roles,
    dark: {
      gray: {
        anchors: {
          'surface-0': a[0],
          'surface-1': a[1],
          'surface-2': a[2],
          'surface-3': a[3],
          'text-primary': a[4],
          'text-secondary': a[5],
          'text-muted': a[6],
        },
      },
      ...(git !== undefined && { git }),
    },
  })
}

const QUIETO = '@media (prefers-reduced-motion: reduce){*{animation:none!important}}'

// --- Circuito -------------------------------------------------------------------

// Cada impulso recorre su pista con traslaciones por tramos: el porcentaje de cada
// fotograma es lo recorrido hasta esa esquina entre la longitud total de la pista
// (850, 420 y 710 unidades).
const P1 = 'M0 90H120V200H290V260H680'
const P2 = 'M420 0V70H540V160H680'
const P3 = 'M310 0V120H480V230H620V400'
function impulso(clase: string, color: string, nucleo: string, x: number, y: number): string {
  return `<g class="i ${clase}" transform="translate(${x} ${y})"><circle r="5" fill="${color}" filter="url(#brillo)"/><circle r="2.5" fill="${nucleo}"/></g>`
}
function nodo(clase: string, x: number, y: number, r: number, color: string): string {
  return `<circle class="n ${clase}" cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
}
const CIRCUITO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 400" preserveAspectRatio="xMidYMid slice">
<style>
.i{animation-timing-function:linear;animation-iteration-count:infinite}
.i1{animation-name:p1;animation-duration:9s}
.i2{animation-name:p2;animation-duration:7s;animation-delay:-3s}
.i3{animation-name:p3;animation-duration:11s;animation-delay:-5s}
@keyframes p1{0%{transform:translate(0px,90px)}14.12%{transform:translate(120px,90px)}27.06%{transform:translate(120px,200px)}47.06%{transform:translate(290px,200px)}54.12%{transform:translate(290px,260px)}100%{transform:translate(680px,260px)}}
@keyframes p2{0%{transform:translate(420px,0px)}16.67%{transform:translate(420px,70px)}45.24%{transform:translate(540px,70px)}66.67%{transform:translate(540px,160px)}100%{transform:translate(680px,160px)}}
@keyframes p3{0%{transform:translate(310px,0px)}16.9%{transform:translate(310px,120px)}40.85%{transform:translate(480px,120px)}56.34%{transform:translate(480px,230px)}76.06%{transform:translate(620px,230px)}100%{transform:translate(620px,400px)}}
.n{animation-name:late;animation-timing-function:ease-in-out;animation-iteration-count:infinite}
.n1{animation-duration:4s}.n2{animation-duration:5s;animation-delay:-2s}.n3{animation-duration:6s;animation-delay:-1s}.n4{animation-duration:4.5s;animation-delay:-3s}
@keyframes late{0%,100%{opacity:.35}50%{opacity:1}}
${QUIETO}
</style>
<defs>
<radialGradient id="cian" cx="15%" cy="10%" r="60%"><stop offset="0" stop-color="#52e4ff" stop-opacity=".28"/><stop offset="1" stop-color="#52e4ff" stop-opacity="0"/></radialGradient>
<radialGradient id="violeta" cx="90%" cy="95%" r="65%"><stop offset="0" stop-color="#8a5ce0" stop-opacity=".45"/><stop offset="1" stop-color="#8a5ce0" stop-opacity="0"/></radialGradient>
<filter id="brillo" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3.5"/></filter>
</defs>
<rect width="680" height="400" fill="#060a18"/>
<rect width="680" height="400" fill="url(#cian)"/>
<rect width="680" height="400" fill="url(#violeta)"/>
<path fill="none" stroke="#223059" stroke-width="1.5" vector-effect="non-scaling-stroke" d="${P1}M40 400V250H190${P2}${P3}M120 200V400M560 260V400M0 330H90"/>
<path fill="none" stroke="#52e4ff" stroke-width="5" opacity=".5" filter="url(#brillo)" d="M0 90H120V200H290M420 0V70H540V160"/>
<path fill="none" stroke="#52e4ff" stroke-width="1.6" vector-effect="non-scaling-stroke" d="M0 90H120V200H290M420 0V70H540V160"/>
${impulso('i1', '#52e4ff', '#e4ecff', 205, 200)}${impulso('i2', '#52e4ff', '#e4ecff', 540, 115)}${impulso('i3', '#ffc857', '#fff4de', 480, 175)}
${nodo('n1', 290, 200, 4, '#ffc857')}${nodo('n2', 540, 160, 4, '#7ff5a8')}${nodo('n3', 480, 120, 3.5, '#c9a4ff')}${nodo('n4', 190, 250, 3.5, '#52e4ff')}
</svg>`

// --- Horizonte ------------------------------------------------------------------

// Las líneas del suelo quietas van a distancias de perspectiva; cuando la animación
// corre, cada una baja desde el horizonte y se aclara.
const SUELO = [8, 20, 38, 64, 102, 155]
  .map(
    (y, i) =>
      `<line class="linea" style="animation-delay:-${i}s" x1="0" x2="680" y1="245" y2="245" transform="translate(0 ${y})"/>`,
  )
  .join('')
const HORIZONTE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 400" preserveAspectRatio="xMidYMid slice">
<style>
.sol{animation:late-sol 8s ease-in-out infinite}
@keyframes late-sol{0%,100%{opacity:.75}50%{opacity:.92}}
.linea{animation:avanza 6s cubic-bezier(.55,0,1,1) infinite}
@keyframes avanza{from{transform:translateY(0px);stroke-opacity:.1}to{transform:translateY(155px);stroke-opacity:.75}}
${QUIETO}
</style>
<defs>
<radialGradient id="violeta" cx="12%" cy="8%" r="55%"><stop offset="0" stop-color="#8a5ce0" stop-opacity=".7"/><stop offset="1" stop-color="#8a5ce0" stop-opacity="0"/></radialGradient>
<radialGradient id="cian" cx="92%" cy="92%" r="55%"><stop offset="0" stop-color="#52e4ff" stop-opacity=".45"/><stop offset="1" stop-color="#52e4ff" stop-opacity="0"/></radialGradient>
<linearGradient id="sol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc857"/><stop offset="1" stop-color="#ff6f8e"/></linearGradient>
<clipPath id="suelo"><rect x="0" y="245" width="680" height="155"/></clipPath>
</defs>
<rect width="680" height="400" fill="#07060f"/>
<rect width="680" height="400" fill="url(#violeta)"/>
<rect width="680" height="400" fill="url(#cian)"/>
<circle class="sol" cx="340" cy="245" r="72" fill="url(#sol)" opacity=".85"/>
<g fill="#07060f"><rect x="260" y="205" width="160" height="3"/><rect x="260" y="218" width="160" height="4"/><rect x="260" y="231" width="160" height="6"/></g>
<rect x="0" y="245" width="680" height="155" fill="#07060f"/>
<path fill="none" stroke="#ff6f8e" stroke-opacity=".55" vector-effect="non-scaling-stroke" d="M0 245H680M340 245L-400 400M340 245L-100 400M340 245L100 400M340 245L230 400M340 245L340 400M340 245L450 400M340 245L580 400M340 245L780 400M340 245L1080 400"/>
<g clip-path="url(#suelo)" stroke="#ff6f8e" stroke-opacity=".6" vector-effect="non-scaling-stroke">${SUELO}</g>
</svg>`

// --- Constelación ---------------------------------------------------------------

// Dos señales recorren los hilos: (60,70) a (620,150), 695,6 unidades, y (80,360) a
// (600,320), 608,7 unidades. Quietas, cada una espera a mitad de un hilo.
const NODOS: [number, number, number, string][] = [
  [60, 70, 3, '#e4ecff'], [165, 140, 4, '#52e4ff'], [125, 260, 3, '#e4ecff'], [250, 220, 3.5, '#c9a4ff'],
  [350, 100, 4, '#c9a4ff'], [475, 180, 4, '#52e4ff'], [435, 300, 3.5, '#ffc857'], [515, 60, 3, '#e4ecff'],
  [620, 150, 3.5, '#7ff5a8'], [600, 320, 3, '#e4ecff'], [80, 360, 3, '#e4ecff'], [300, 350, 3, '#e4ecff'],
]
const CONSTELACION = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 400" preserveAspectRatio="xMidYMid slice">
<style>
.h{animation:late 6s ease-in-out infinite}
.h2{animation-duration:7s;animation-delay:-2s}.h3{animation-duration:5s;animation-delay:-1s}.h4{animation-duration:8s;animation-delay:-3s}
@keyframes late{0%,100%{opacity:.3}50%{opacity:.9}}
.s1{animation:q1 10s linear infinite}
.s2{animation:q2 12s linear infinite;animation-delay:-4s}
@keyframes q1{0%{transform:translate(60px,70px)}18.14%{transform:translate(165px,140px)}34.92%{transform:translate(250px,220px)}57.37%{transform:translate(350px,100px)}78.71%{transform:translate(475px,180px)}100%{transform:translate(620px,150px)}}
@keyframes q2{0%{transform:translate(80px,360px)}18.02%{transform:translate(125px,260px)}39.58%{transform:translate(250px,220px)}72.7%{transform:translate(435px,300px)}100%{transform:translate(600px,320px)}}
${QUIETO}
</style>
<defs>
<radialGradient id="violeta" cx="75%" cy="20%" r="60%"><stop offset="0" stop-color="#8a5ce0" stop-opacity=".4"/><stop offset="1" stop-color="#8a5ce0" stop-opacity="0"/></radialGradient>
<radialGradient id="cian" cx="10%" cy="90%" r="55%"><stop offset="0" stop-color="#1fa3c7" stop-opacity=".35"/><stop offset="1" stop-color="#1fa3c7" stop-opacity="0"/></radialGradient>
<filter id="brillo" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="4"/></filter>
</defs>
<rect width="680" height="400" fill="#060a18"/>
<rect width="680" height="400" fill="url(#violeta)"/>
<rect width="680" height="400" fill="url(#cian)"/>
<path fill="none" stroke="#3a4d86" stroke-width="1.2" vector-effect="non-scaling-stroke" d="M60 70L165 140L125 260L250 220L165 140M250 220L350 100L475 180L435 300L250 220M350 100L515 60L620 150L475 180M435 300L600 320L620 150M125 260L80 360M435 300L300 350L125 260"/>
<g filter="url(#brillo)">
<circle class="h" cx="165" cy="140" r="8" fill="#52e4ff" opacity=".7"/><circle class="h h2" cx="350" cy="100" r="8" fill="#c9a4ff" opacity=".6"/>
<circle class="h h3" cx="475" cy="180" r="8" fill="#52e4ff" opacity=".7"/><circle class="h h4" cx="435" cy="300" r="8" fill="#ffc857" opacity=".6"/>
</g>
${NODOS.map(([x, y, r, c]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('')}
<g class="s1" transform="translate(300 160)"><circle r="6" fill="#52e4ff" filter="url(#brillo)"/><circle r="2.5" fill="#fff4de"/></g>
<g class="s2" transform="translate(342 260)"><circle r="6" fill="#ffc857" filter="url(#brillo)"/><circle r="2.5" fill="#fff4de"/></g>
</svg>`

// --- Aurora: Boreal, Austral y Bruma ---------------------------------------------

// Las cortinas de Boreal ondulan de verdad: sus dos orillas son ondas que avanzan a lo
// largo de la cortina. Cada fotograma es la misma figura con la fase corrida, y la
// aplicación pasa de uno a otro con la propiedad CSS d, así que la onda avanza y no da
// saltos al dar la vuelta. La segunda onda de cada orilla corre el doble de deprisa,
// para que la forma no se repita siempre igual.
type Onda = { base: number; a1: number; l1: number; a2: number; l2: number }

function orilla(o: Onda, fase: number): [number, number][] {
  const puntos: [number, number][] = []
  for (let x = -40; x <= 370; x += 41) {
    const y = o.base + o.a1 * Math.sin((2 * Math.PI * x) / o.l1 + fase) + o.a2 * Math.sin((2 * Math.PI * x) / o.l2 + 2 * fase + 1)
    puntos.push([x, Math.round(y * 10) / 10])
  }

  return puntos
}

// Una curva suave por unos puntos (Catmull-Rom pasada a cúbicas), sin el punto de partida.
function suave(p: [number, number][]): string {
  const r = (n: number) => Math.round(n * 10) / 10
  let d = ''
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[Math.max(i - 1, 0)] as [number, number]
    const b = p[i] as [number, number]
    const c = p[i + 1] as [number, number]
    const e = p[Math.min(i + 2, p.length - 1)] as [number, number]
    d += `C${r(b[0] + (c[0] - a[0]) / 6)} ${r(b[1] + (c[1] - a[1]) / 6)} ${r(c[0] - (e[0] - b[0]) / 6)} ${r(c[1] - (e[1] - b[1]) / 6)} ${c[0]} ${c[1]}`
  }

  return d
}

function formaCortina(arriba: Onda, abajo: Onda, fase: number): string {
  const sup = orilla(arriba, fase)
  const inf = orilla(abajo, fase).reverse()
  const [x0, y0] = sup[0] as [number, number]
  const [x1, y1] = inf[0] as [number, number]

  return `M${x0} ${y0}${suave(sup)}L${x1} ${y1}${suave(inf)}Z`
}

// Los fotogramas de una cortina: ocho fases en una vuelta, y el último es el primero.
function ondula(nombre: string, arriba: Onda, abajo: Onda): string {
  let k = `@keyframes ${nombre}{`
  for (let j = 0; j < 8; j++) {
    k += `${j === 0 ? '0%,100%' : `${j * 12.5}%`}{d:path("${formaCortina(arriba, abajo, (j * Math.PI) / 4)}")}`
  }

  return `${k}}`
}

const VERDE_ARRIBA: Onda = { base: 34, a1: 11, l1: 230, a2: 5, l2: 120 }
const VERDE_ABAJO: Onda = { base: 99, a1: 8, l1: 260, a2: 4, l2: 140 }
const TURQUESA_ARRIBA: Onda = { base: 60, a1: 10, l1: 200, a2: 4, l2: 110 }
const TURQUESA_ABAJO: Onda = { base: 112, a1: 7, l1: 240, a2: 3, l2: 130 }

// Los rayos de Boreal: tres grupos que repiten su rayo cada 105 unidades, a 35 unidades
// uno de otro, y todos avanzan 105 unidades por vuelta, así que fluyen hacia un lado,
// con la onda, sin saltos. Además, cada grupo late a su ritmo.
const rayos = (x: number, y0: number, y1: number) =>
  [...Array(6)].map((_, k) => `M${x + 105 * (k - 1)} ${y0}V${y1}`).join('')

const BOREAL = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 150" preserveAspectRatio="xMidYMid slice">
<style>
.c1{animation:onda1 16s linear infinite,brilla 6s ease-in-out infinite}
.c2{animation:onda2 21s linear -7s infinite,brilla 7.5s ease-in-out -3s infinite}
${ondula('onda1', VERDE_ARRIBA, VERDE_ABAJO)}
${ondula('onda2', TURQUESA_ARRIBA, TURQUESA_ABAJO)}
@keyframes brilla{50%{opacity:.7}}
.flujo{animation:flujo 17s linear infinite}
@keyframes flujo{to{transform:translateX(-105px)}}
.r{animation:rayos 5s ease-in-out infinite}.r2{animation-duration:6.5s;animation-delay:-2s}.r3{animation-duration:4.2s;animation-delay:-3s}
@keyframes rayos{0%,100%{opacity:.2}50%{opacity:.65}}
.e{animation:titila 4s ease-in-out infinite}.e2{animation-duration:5.5s;animation-delay:-2s}
@keyframes titila{50%{opacity:.2}}
${QUIETO}
</style>
<defs>
<linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#020812"/><stop offset="1" stop-color="#0a1f2e"/></linearGradient>
<linearGradient id="verde" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ff5a8" stop-opacity="0"/><stop offset=".45" stop-color="#7ff5a8" stop-opacity=".75"/><stop offset="1" stop-color="#2fb86c" stop-opacity="0"/></linearGradient>
<linearGradient id="turquesa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2dd4bf" stop-opacity="0"/><stop offset=".5" stop-color="#2dd4bf" stop-opacity=".55"/><stop offset="1" stop-color="#2dd4bf" stop-opacity="0"/></linearGradient>
<filter id="suave" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>
<filter id="rayo" x="-50%" y="-10%" width="200%" height="120%"><feGaussianBlur stdDeviation="1.5"/></filter>
</defs>
<rect width="330" height="150" fill="url(#cielo)"/>
<g fill="#e4ecff"><circle cx="20" cy="15" r=".8"/><circle cx="70" cy="8" r=".7"/><circle class="e" cx="140" cy="20" r=".9"/><circle cx="210" cy="10" r=".7"/><circle class="e e2" cx="280" cy="18" r=".8"/><circle cx="310" cy="40" r=".6"/><circle cx="45" cy="45" r=".6"/></g>
<g filter="url(#suave)">
<path class="c1" fill="url(#verde)" d="${formaCortina(VERDE_ARRIBA, VERDE_ABAJO, 0)}"/>
<path class="c2" fill="url(#turquesa)" d="${formaCortina(TURQUESA_ARRIBA, TURQUESA_ABAJO, 0)}"/>
</g>
<g class="flujo" stroke="url(#verde)" stroke-width="2" filter="url(#rayo)">
<path class="r" opacity=".45" d="${rayos(15, 25, 95)}"/><path class="r r2" opacity=".45" d="${rayos(50, 20, 92)}"/><path class="r r3" opacity=".45" d="${rayos(85, 30, 100)}"/>
</g>
<path fill="#04080f" d="M0 150V118L30 104L52 114L80 96L110 112L140 100L170 116L205 92L240 110L270 102L300 115L330 106V150Z"/>
</svg>`

const AUSTRAL = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 150" preserveAspectRatio="xMidYMid slice">
<style>
.c1{animation:ondula1 12s ease-in-out infinite alternate}
.c2{animation:ondula2 10s ease-in-out -4s infinite alternate}
@keyframes ondula1{from{transform:translate(8px,-1px) translate(165px,95px) skewX(-4deg) scale(1,1.05) translate(-165px,-95px)}to{transform:translate(-10px,1px) translate(165px,95px) skewX(4deg) scale(1,.95) translate(-165px,-95px)}}
@keyframes ondula2{from{transform:translate(-8px,1px) translate(165px,105px) skewX(3deg) scale(1,.95) translate(-165px,-105px)}to{transform:translate(9px,-1px) translate(165px,105px) skewX(-4deg) scale(1,1.06) translate(-165px,-105px)}}
.reflejo{animation:reflejo 6s ease-in-out infinite}.reflejo2{animation-duration:7.5s;animation-delay:-3s}
@keyframes reflejo{0%,100%{stroke-opacity:.18;transform:translateX(0px)}50%{stroke-opacity:.55;transform:translateX(5px)}}
.e{animation:titila 4.5s ease-in-out infinite}.e2{animation-duration:6s;animation-delay:-2.5s}
@keyframes titila{50%{opacity:.2}}
${QUIETO}
</style>
<defs>
<linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07051a"/><stop offset="1" stop-color="#1a0f2e"/></linearGradient>
<linearGradient id="rosa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6f8e" stop-opacity="0"/><stop offset=".45" stop-color="#ff6f8e" stop-opacity=".7"/><stop offset="1" stop-color="#ff6f8e" stop-opacity="0"/></linearGradient>
<linearGradient id="lila" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a78bfa" stop-opacity="0"/><stop offset=".5" stop-color="#a78bfa" stop-opacity=".6"/><stop offset="1" stop-color="#a78bfa" stop-opacity="0"/></linearGradient>
<radialGradient id="ambar" cx="50%" cy="100%" r="60%"><stop offset="0" stop-color="#ffc857" stop-opacity=".35"/><stop offset="1" stop-color="#ffc857" stop-opacity="0"/></radialGradient>
<filter id="suave" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>
<filter id="agua" x="-10%" y="-200%" width="120%" height="500%"><feGaussianBlur stdDeviation="2"/></filter>
</defs>
<rect width="330" height="150" fill="url(#cielo)"/>
<rect width="330" height="112" fill="url(#ambar)"/>
<g fill="#e4ecff"><circle class="e" cx="30" cy="12" r=".8"/><circle cx="95" cy="22" r=".7"/><circle class="e e2" cx="170" cy="9" r=".9"/><circle cx="240" cy="25" r=".7"/><circle cx="300" cy="12" r=".8"/></g>
<g filter="url(#suave)">
<path class="c1" fill="url(#lila)" d="M-30 20C50 5 100 50 170 30S290 45 360 20V80C290 100 210 75 140 92S30 88 -30 98Z"/>
<path class="c2" fill="url(#rosa)" d="M-30 45C40 25 120 70 190 48S300 66 360 42V92C280 112 200 86 130 104S20 100 -30 108Z"/>
</g>
<rect y="112" width="330" height="38" fill="#0b0718"/>
<g stroke="#ff6f8e" stroke-width="2" filter="url(#agua)">
<path class="reflejo" stroke-opacity=".4" d="M40 120H140M90 134H220"/><path class="reflejo reflejo2" stroke-opacity=".4" d="M180 126H300M20 142H110"/>
</g>
</svg>`

const BRUMA = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 150" preserveAspectRatio="xMidYMid slice">
<style>
.b1{animation:deriva1 9s ease-in-out infinite alternate,late1 7s ease-in-out infinite}
.b2{animation:deriva2 11s ease-in-out -4s infinite alternate,late2 8.5s ease-in-out -3s infinite}
.b3{animation:deriva3 13s ease-in-out -7s infinite alternate,late1 6s ease-in-out -2s infinite}
.b4{animation:deriva4 18s ease-in-out -5s infinite alternate,late2 5s ease-in-out infinite}
@keyframes deriva1{from{transform:translate(100px,45px) scale(.9) translate(-100px,-45px)}to{transform:translate(165px,68px) scale(1.15) translate(-100px,-45px)}}
@keyframes deriva2{from{transform:translate(250px,85px) scale(1.1) translate(-250px,-85px)}to{transform:translate(175px,70px) scale(.88) translate(-250px,-85px)}}
@keyframes deriva3{from{transform:translate(160px,145px) scale(1) translate(-160px,-145px)}to{transform:translate(225px,128px) scale(1.2) translate(-160px,-145px)}}
@keyframes deriva4{from{transform:translate(55px,105px)}to{transform:translate(275px,40px)}}
@keyframes late1{0%,100%{opacity:1}50%{opacity:.5}}
@keyframes late2{0%,100%{opacity:.95}50%{opacity:.45}}
${QUIETO}
</style>
<defs>
<linearGradient id="fondo" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#081428"/><stop offset=".55" stop-color="#0c2a3e"/><stop offset="1" stop-color="#1b1640"/></linearGradient>
<radialGradient id="turquesa"><stop offset="0" stop-color="#2dd4bf" stop-opacity=".65"/><stop offset="1" stop-color="#2dd4bf" stop-opacity="0"/></radialGradient>
<radialGradient id="lila"><stop offset="0" stop-color="#a78bfa" stop-opacity=".6"/><stop offset="1" stop-color="#a78bfa" stop-opacity="0"/></radialGradient>
<radialGradient id="verde"><stop offset="0" stop-color="#4ade80" stop-opacity=".4"/><stop offset="1" stop-color="#4ade80" stop-opacity="0"/></radialGradient>
<radialGradient id="claro"><stop offset="0" stop-color="#5eead4" stop-opacity=".5"/><stop offset="1" stop-color="#5eead4" stop-opacity="0"/></radialGradient>
</defs>
<rect width="330" height="150" fill="url(#fondo)"/>
<ellipse class="b1" cx="100" cy="45" rx="120" ry="60" fill="url(#turquesa)"/>
<ellipse class="b2" cx="250" cy="85" rx="110" ry="65" fill="url(#lila)"/>
<ellipse class="b3" cx="160" cy="145" rx="140" ry="45" fill="url(#verde)"/>
<ellipse class="b4" cx="0" cy="0" rx="48" ry="32" fill="url(#claro)" transform="translate(150 80)"/>
</svg>`

// --- Los motivos del indicador: pequeños y con SMIL, que en el indicador sí se mueve ---

const M_CIRCUITO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 22"><path fill="none" stroke="#3a4d86" stroke-width="1.5" d="M2 16H12V6H26V16H38"/><circle r="2.6" fill="#52e4ff"><animateMotion dur="1.6s" repeatCount="indefinite" path="M2 16H12V6H26V16H38"/></circle></svg>`
const M_HORIZONTE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 22"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc857"/><stop offset="1" stop-color="#ff6f8e"/></linearGradient><clipPath id="c"><rect x="0" y="0" width="40" height="15"/></clipPath></defs><circle cx="20" cy="15" r="9" fill="url(#s)" clip-path="url(#c)"><animate attributeName="opacity" values=".55;1;.55" dur="1.8s" repeatCount="indefinite"/></circle><path stroke="#ff6f8e" stroke-opacity=".7" d="M2 15H38M2 19H38"/></svg>`
const M_CONSTELACION = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 22"><path stroke="#3a4d86" stroke-width="1.2" fill="none" d="M6 14L20 6L34 14"/><circle cx="6" cy="14" r="3" fill="#52e4ff"><animate attributeName="opacity" values=".25;1;.25" dur="1.5s" repeatCount="indefinite"/></circle><circle cx="20" cy="6" r="3" fill="#c9a4ff"><animate attributeName="opacity" values=".25;1;.25" dur="1.5s" begin=".5s" repeatCount="indefinite"/></circle><circle cx="34" cy="14" r="3" fill="#ffc857"><animate attributeName="opacity" values=".25;1;.25" dur="1.5s" begin="1s" repeatCount="indefinite"/></circle></svg>`
function cortina(arriba: string, abajo: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 22"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${arriba}" stop-opacity="0"/><stop offset=".5" stop-color="${arriba}" stop-opacity=".95"/><stop offset="1" stop-color="${abajo}" stop-opacity="0"/></linearGradient></defs><path fill="url(#g)" d="M0 6C8 2 14 10 22 6S34 8 40 4V16C32 20 24 14 16 18S6 16 0 19Z"><animateTransform attributeName="transform" type="translate" values="0 0;3 -1;0 0" dur="2.4s" repeatCount="indefinite"/></path></svg>`
}
const M_BRUMA = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 22"><defs><radialGradient id="g"><stop offset="0" stop-color="#2dd4bf" stop-opacity=".95"/><stop offset="1" stop-color="#2dd4bf" stop-opacity="0"/></radialGradient></defs><circle cx="20" cy="11" r="8" fill="url(#g)"><animate attributeName="r" values="6;10;6" dur="2s" repeatCount="indefinite"/></circle></svg>`

// Los motivos de Bushidō. Ronin: el sol rojo que se pinta de una sola pincelada, como
// un círculo zen (ensō), y se desvanece; quieto, se queda pintado.
const M_RONIN = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 22"><circle cx="20" cy="11" r="7.6" fill="none" stroke="#c63d3a" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="47.8" stroke-dashoffset="4" transform="rotate(-80 20 11)"><animate attributeName="stroke-dashoffset" values="47.8;4;4" keyTimes="0;.65;1" dur="2.2s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0" keyTimes="0;.8;1" dur="2.2s" repeatCount="indefinite"/></circle></svg>`
// Katana: un destello que recorre la hoja, de la guarda a la punta.
const HOJA = 'M10.2 15.4Q24 10 37.5 3'
const M_KATANA = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 22"><path d="M9.2 16.2L2.8 19.3" stroke="#b83535" stroke-width="2.8" stroke-linecap="round"/><path d="M8 13.4L10.6 18.6" stroke="#b89862" stroke-width="1.7" stroke-linecap="round"/><path d="${HOJA}" fill="none" stroke="#89939b" stroke-width="1.9" stroke-linecap="round"/><circle r="1.5" fill="#f1ebdf"><animateMotion dur="1.6s" repeatCount="indefinite" path="${HOJA}"/><animate attributeName="opacity" values="0;1;0" dur="1.6s" repeatCount="indefinite"/></circle></svg>`
// Fortaleza: una banda de niebla que pasa por delante de un castillo diminuto.
const M_FORTALEZA = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 22"><circle cx="32" cy="5" r="2.6" fill="#e5d9c6" opacity=".85"/><path fill="#3a363f" d="M13 19.5H27L25.8 16.4H14.2Z"/><rect x="15" y="12.8" width="10" height="3.8" fill="#7a727e"/><path fill="#0c0c0f" stroke="#e5d9c6" stroke-opacity=".55" stroke-width=".5" d="M10.5 13.6Q13 13.4 15.5 12L17 10.6H23L24.5 12Q27 13.4 29.5 13.6Q26 14 20 13.8Q14 14 10.5 13.6Z"/><rect x="16.8" y="7.4" width="6.4" height="3.4" fill="#7a727e"/><path fill="#0c0c0f" stroke="#e5d9c6" stroke-opacity=".55" stroke-width=".5" d="M13.5 8.2Q16 8 18 6.4L20 4.6L22 6.4Q24 8 26.5 8.2Q23.5 8.6 20 8.4Q16.5 8.6 13.5 8.2Z"/><path d="M18.6 4.9l-.8-1.6M21.4 4.9l.8-1.6" stroke="#b89862" stroke-width=".7" stroke-linecap="round"/><rect x="2" y="16.6" width="15" height="2.2" rx="1.1" fill="#e5d9c6" opacity=".4"><animateTransform attributeName="transform" type="translate" values="0 0;18 0;0 0" dur="3.2s" repeatCount="indefinite"/></rect></svg>`

// Los motivos de Espacio profundo.
const ORBITA = 'M6 12A14 3.6 0 1 0 34 12A14 3.6 0 1 0 6 12'
const M_SINGULARIDAD = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 22"><ellipse cx="20" cy="12" rx="14" ry="3.6" fill="none" stroke="#ffb066" stroke-width="1.6" opacity=".55"><animate attributeName="opacity" values=".35;.8;.35" dur="2.2s" repeatCount="indefinite"/></ellipse><circle cx="20" cy="11" r="5" fill="#000" stroke="#ffe7c2" stroke-width=".9"/><path d="M6 12A14 3.6 0 0 0 34 12" fill="none" stroke="#ffd9a0" stroke-width="1.8"/><circle r="1.3" fill="#fff6e6"><animateMotion dur="1.8s" repeatCount="indefinite" path="${ORBITA}"/></circle></svg>`
const M_ANILLOS = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 22"><defs><linearGradient id="p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2c393"/><stop offset=".45" stop-color="#3a2f27"/><stop offset="1" stop-color="#0b0b10"/></linearGradient></defs><path d="M8 13A12 3 -12 0 1 32 9" fill="none" stroke="#e9d3a8" stroke-width="1" opacity=".7"/><circle cx="20" cy="11" r="6" fill="url(#p)"/><path d="M8 13A12 3 -12 0 0 32 9" fill="none" stroke="#f3e2c0" stroke-width="1.2"/><circle r="1.2" fill="#e9d3a8"><animateMotion dur="3s" repeatCount="indefinite" path="M2 13A18 5 -12 1 0 38 9A18 5 -12 1 0 2 13"/></circle></svg>`
function marco(retraso: number): string {
  const a = `dur="1.8s" begin="${retraso}s" repeatCount="indefinite"`
  return `<rect fill="none" stroke="#ffb866" stroke-width=".9"><animate attributeName="x" values="2;19" ${a}/><animate attributeName="y" values="1;10" ${a}/><animate attributeName="width" values="36;2" ${a}/><animate attributeName="height" values="20;2" ${a}/><animate attributeName="opacity" values="0;.9;.2" ${a}/></rect>`
}
const M_TESELADO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 22">${marco(0)}${marco(-0.6)}${marco(-1.2)}<circle cx="20" cy="11" r="1.2" fill="#fff3dd"/></svg>`

// Los motivos de Valhalla: el drakkar que se mece sobre el agua, con su farol; el casco
// con cuernos del jarl, con un brillo que lo cruza; el árbol del mundo, con una mota de
// luz que sube por el tronco; y el martillo de Thor, junto a un rayo que destella.
const M_DRAKKAR = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 22"><path d="M1 19Q7 17 13 19T25 19T37 19" fill="none" stroke="#345567" stroke-width="1.4"/><g><animateTransform attributeName="transform" type="rotate" values="-6 20 16;6 20 16;-6 20 16" dur="2.6s" repeatCount="indefinite"/><path d="M20 15V2" stroke="#acb9b7" stroke-width="1"/><path d="M14 3H26L27 11Q20 12.5 13 11Z" fill="#647c72"/><path d="M6 13Q20 19 34 13Q34 9 37 7.5L37.5 8.5Q35.5 10 35.5 14Q20 21 7 15.5Q4 12 5 9.5L6 10Q5.5 12 6 13Z" fill="#acb9b7"/><circle cx="6.5" cy="11" r="1.2" fill="#d6a35f"/></g></svg>`
const M_JARL = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 22"><defs><clipPath id="cupula"><path d="M12 15C12 8 15.5 4 20 3C24.5 4 28 8 28 15Z"/></clipPath></defs><path d="M12.6 10.5C8.6 9.6 6.6 7 6.4 2.6C8 5.8 10.2 7.4 13.4 8Z" fill="#d6a35f"/><path d="M27.4 10.5C31.4 9.6 33.4 7 33.6 2.6C32 5.8 29.8 7.4 26.6 8Z" fill="#d6a35f"/><path d="M12 15C12 8 15.5 4 20 3C24.5 4 28 8 28 15Z" fill="#1d2f43" stroke="#acb9b7" stroke-width=".8"/><g clip-path="url(#cupula)"><rect x="13" y="2" width="2.4" height="14" fill="#fff3d6" opacity=".55" transform="skewX(-12)"><animate attributeName="x" values="10;30;30" keyTimes="0;.6;1" dur="2.6s" repeatCount="indefinite"/></rect></g><path d="M11 14.6H29V17H11Z" fill="#acb9b7"/><path d="M19 16.5H21V21H19Z" fill="#acb9b7"/></svg>`
const M_THOR = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 22"><path d="M17 11H20L21 21H16Z" fill="#647c72"/><path d="M8 3.5H25Q23.5 7.2 25 11H8Q9.5 7.2 8 3.5Z" fill="#acb9b7"/><path d="M11 7.2C13 6 15 6 17 7.2C19 8.4 21 8.4 23 7.2" stroke="#345567" stroke-width=".8" fill="none"/><path d="M33 0.5L28.5 9H32L29 17L37 6H33L36 0.5Z" fill="#fff3d6" opacity="0"><animate attributeName="opacity" values="0;1;.2;.9;0;0" keyTimes="0;.05;.1;.15;.25;1" dur="2.4s" repeatCount="indefinite"/></path></svg>`
const M_YGGDRASIL = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 22"><path d="M15 21Q19 17 18.5 12Q17 8 10 5.5M18.5 12Q21 7 29 4.5M18 9.5Q19 5 21.5 1.5M23 21Q20 17 21 12Q22 9 25 8M5 21Q12 19 19 20Q27 19 35 21" stroke="#647c72" stroke-width="1.7" fill="none" stroke-linecap="round"/><circle r="1.3" fill="#d6a35f"><animateMotion dur="2.2s" repeatCount="indefinite" path="M19.5 20Q21 15 19 11T21 3"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.2;.75;1" dur="2.2s" repeatCount="indefinite"/></circle></svg>`

// Los motivos de Olimpo: la fachada del templo, con la puerta que brilla; el rayo de oro,
// que destella entre dos estrellas; y la corona de laurel con el fuego del trípode.
const M_SANTUARIO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 22"><circle cx="20" cy="11" r="9.5" fill="#c5a46d" opacity=".16"><animate attributeName="opacity" values=".08;.3;.08" dur="3.2s" repeatCount="indefinite"/></circle><path d="M9 7.6L20 3.4L31 7.6Z" fill="#eee8dc"/><rect x="9" y="7.6" width="22" height="1.8" fill="#eee8dc"/><rect x="18.4" y="10.6" width="3.2" height="5.8" fill="#c5a46d"><animate attributeName="opacity" values=".5;1;.7;1;.5" dur="2.6s" repeatCount="indefinite"/></rect><g fill="#eee8dc"><rect x="10.4" y="9.4" width="2.4" height="7"/><rect x="15.2" y="9.4" width="2.4" height="7"/><rect x="22.4" y="9.4" width="2.4" height="7"/><rect x="27.2" y="9.4" width="2.4" height="7"/></g><rect x="8.4" y="16.4" width="23.2" height="1.6" fill="#eee8dc"/><rect x="7.4" y="18" width="25.2" height="1.6" fill="#a8b9c9"/><circle cx="20" cy="3.1" r=".9" fill="#c5a46d"/></svg>`
const M_ZEUS = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 22"><path d="M23.5 .8H30L24.6 8.6H28.6L16.4 21.4L20.2 11.6H16.4Z" fill="#c5a46d" stroke="#f3dca6" stroke-width=".6" stroke-linejoin="round"/><path d="M23.5 .8H30L24.6 8.6H28.6L16.4 21.4L20.2 11.6H16.4Z" fill="#fff6dc" opacity="0"><animate attributeName="opacity" values="0;0;.9;0;0" keyTimes="0;.55;.62;.75;1" dur="2.6s" repeatCount="indefinite"/></path><path d="M9 3.4L9.7 5.3L11.6 6L9.7 6.7L9 8.6L8.3 6.7L6.4 6L8.3 5.3Z" fill="#f3dca6"><animate attributeName="opacity" values=".2;1;.2" dur="1.8s" repeatCount="indefinite"/></path><path d="M33 13.4L33.5 14.7L34.8 15.2L33.5 15.7L33 17L32.5 15.7L31.2 15.2L32.5 14.7Z" fill="#f3dca6"><animate attributeName="opacity" values="1;.2;1" dur="2.2s" repeatCount="indefinite"/></path></svg>`
const M_ORACULO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 22"><path d="M17.2 19.2A8.2 8.2 0 0 1 14.2 5.7M22.8 19.2A8.2 8.2 0 0 0 25.8 5.7" stroke="#a8864c" stroke-width=".9" fill="none"/><g fill="#c5a46d"><ellipse cx="15.3" cy="18.2" rx="2.5" ry="1.05" transform="rotate(195 15.3 18.2)"/><ellipse cx="24.7" cy="18.2" rx="2.5" ry="1.05" transform="rotate(-15 24.7 18.2)"/><ellipse cx="12.6" cy="15" rx="2.5" ry="1.05" transform="rotate(225 12.6 15)"/><ellipse cx="27.4" cy="15" rx="2.5" ry="1.05" transform="rotate(-45 27.4 15)"/><ellipse cx="11.8" cy="10.8" rx="2.5" ry="1.05" transform="rotate(255 11.8 10.8)"/><ellipse cx="28.2" cy="10.8" rx="2.5" ry="1.05" transform="rotate(-75 28.2 10.8)"/><ellipse cx="13.3" cy="6.8" rx="2.5" ry="1.05" transform="rotate(285 13.3 6.8)"/><ellipse cx="26.7" cy="6.8" rx="2.5" ry="1.05" transform="rotate(-105 26.7 6.8)"/></g><path d="M17.4 15.8H22.6L21.8 17.2H18.2Z" fill="#b58a48"/><g transform="translate(20 15.6)"><g><animateTransform attributeName="transform" type="scale" values="1 1;.9 1.15;1.06 .9;1 1" dur="1.2s" repeatCount="indefinite"/><path transform="translate(-20 -15.6)" d="M20 15.6C18.2 14.8 18.4 12.6 19.3 11.3C19.5 12.5 20.2 12.7 20.3 11.8C20.9 10.6 20.7 9.3 20.1 8.2C22 9.4 22.6 11.8 22 13.6C21.6 14.8 20.9 15.5 20 15.6Z" fill="#ffd27a"/></g></g></svg>`

// Los motivos de Esparta: el casco corintio con su cresta roja, con un brillo que lo
// cruza; tres escudos con la lambda, con un destello que corre por las puntas de las lanzas;
// y el paso entre dos montañas, con el horizonte rojo que late y el guardián.
const M_HOPLITA = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 22"><defs><clipPath id="casco"><path d="M12.4 12.6C12 8.8 14.4 6 18.4 5.6C23.4 5.2 26.8 8 27.2 12.4C27.4 14.6 27.6 16.6 29 18.6L25.4 18.4L23.6 16.2L22.6 18.8C20 20.2 17.2 21 14.6 21.4C14.2 19.4 14.4 17 14.2 15.4L12.2 14.8Z"/></clipPath><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3cd8a"/><stop offset=".5" stop-color="#b68a4b"/><stop offset="1" stop-color="#4a3018"/></linearGradient></defs><path d="M13 6C12 2 16 .6 21 .8C26 1 30 3.5 31 8C31.5 11 30.5 14 29.5 16C28.8 12 27.6 9 25.5 7.4C22 5.6 17 5.4 13 6Z" fill="#b8403a"/><path d="M12.4 12.6C12 8.8 14.4 6 18.4 5.6C23.4 5.2 26.8 8 27.2 12.4C27.4 14.6 27.6 16.6 29 18.6L25.4 18.4L23.6 16.2L22.6 18.8C20 20.2 17.2 21 14.6 21.4C14.2 19.4 14.4 17 14.2 15.4L12.2 14.8Z" fill="url(#b)"/><path d="M12.6 11.6C14.4 10.8 16.6 11 18.4 12.4C16.8 13 15.2 13.2 13.8 13.2L13.8 16.2L12.6 15.6Z" fill="#151519"/><g clip-path="url(#casco)"><rect x="8" y="2" width="2.6" height="22" fill="#fff3d6" opacity=".6" transform="skewX(-14)"><animate attributeName="x" values="6;34;34" keyTimes="0;.55;1" dur="2.8s" repeatCount="indefinite"/></rect></g></svg>`
const M_FALANGE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 22"><defs><radialGradient id="e" cx=".35" cy=".35" r=".8"><stop offset="0" stop-color="#f3cd8a"/><stop offset=".55" stop-color="#b68a4b"/><stop offset="1" stop-color="#4a3018"/></radialGradient></defs><path d="M11.6 21V4M22.6 21V4M33.6 21V4" stroke="#ddd0b8" stroke-width=".9" opacity=".7"/><path d="M11.6 1L12.6 4.2H10.6ZM22.6 1L23.6 4.2H21.6ZM33.6 1L34.6 4.2H32.6Z" fill="#d9b06a"/><circle cx="31" cy="13.6" r="6.2" fill="url(#e)" stroke="#3a2614" stroke-width=".6"/><path d="M28.4 16.4L31 10.2L33.6 16.4" stroke="#a3302f" stroke-width="1.1" fill="none"/><circle cx="20" cy="13.6" r="6.2" fill="url(#e)" stroke="#3a2614" stroke-width=".6"/><path d="M17.4 16.4L20 10.2L22.6 16.4" stroke="#a3302f" stroke-width="1.1" fill="none"/><circle cx="9" cy="13.6" r="6.2" fill="url(#e)" stroke="#3a2614" stroke-width=".6"/><path d="M6.4 16.4L9 10.2L11.6 16.4" stroke="#a3302f" stroke-width="1.1" fill="none"/><path d="M0 -1.6L1 0L0 1.6L-1 0Z" fill="#fff6dc"><animateMotion dur="2.4s" repeatCount="indefinite" path="M11.6 2.4L22.6 2.4L33.6 2.4" keyPoints="0;.5;1;1" keyTimes="0;.25;.5;1" calcMode="linear"/><animate attributeName="opacity" values="0;1;1;1;0;0" keyTimes="0;.05;.25;.45;.5;1" dur="2.4s" repeatCount="indefinite"/></path></svg>`
const M_TERMOPILAS = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 22"><defs><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1416" stop-opacity="0"/><stop offset=".65" stop-color="#a8372c"/><stop offset=".85" stop-color="#f08a45"/><stop offset="1" stop-color="#5a1c20"/></linearGradient></defs><path d="M9 1H31V22H9Z" fill="url(#c)"><animate attributeName="opacity" values=".75;1;.75" dur="3s" repeatCount="indefinite"/></path><path d="M0 22V1L8 3L13 12L16 22Z" fill="#151519"/><path d="M40 22V2L33 5L28 13L25 22Z" fill="#151519"/><path d="M8 3L13 12L16 22M33 5L28 13L25 22" stroke="#c4462f" stroke-width=".6" fill="none" opacity=".7"/><path d="M14 22Q20 18.6 26 22Z" fill="#0b0a0d"/><g fill="#0b0a0d"><path d="M18.6 5.5V20.2H19.3V5.5Z"/><path d="M18.95 4L19.6 6H18.3Z" fill="#d9b06a"/><circle cx="20.6" cy="11.4" r="1.2"/><path d="M19.9 12.3H21.3L21.9 16.4L21.3 20H20.8L20.6 17L20.3 20H19.8L19.6 16.4Z"/><circle cx="21.9" cy="14.4" r="2.2"/><path d="M19.8 10.6C20 9.4 21.4 9 22.4 9.6C23 10 23.2 10.8 23.1 11.6C22.7 10.8 22 10.4 21.2 10.6Z" fill="#3a0f12"/></g></svg>`

// Los motivos de Kemet: el nemes de frente, con sus franjas, la cobra y un brillo que lo
// cruza; la cabeza de chacal de Anubis, que sacude una oreja; y un cartucho cuyos tres
// signos se encienden uno tras otro.
const M_FARAON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 22"><defs><pattern id="f" patternUnits="userSpaceOnUse" width="40" height="2.6"><rect width="40" height="1.4" fill="#d8b25e"/><rect y="1.4" width="40" height="1.2" fill="#1d5389"/></pattern><clipPath id="n"><path d="M20 1.2C26 1.2 30 4 30.6 9L33.6 21L27.4 21L26 14C25.4 16.6 22.8 18 20 18C17.2 18 14.6 16.6 14 14L12.6 21L6.4 21L9.4 9C10 4 14 1.2 20 1.2Z"/></clipPath></defs><path d="M20 1.2C26 1.2 30 4 30.6 9L33.6 21L27.4 21L26 14C25.4 16.6 22.8 18 20 18C17.2 18 14.6 16.6 14 14L12.6 21L6.4 21L9.4 9C10 4 14 1.2 20 1.2Z" fill="url(#f)"/><path d="M20 4.6C23.4 4.6 25.2 7.2 25.2 10.8C25.2 14.4 22.8 16.8 20 16.8C17.2 16.8 14.8 14.4 14.8 10.8C14.8 7.2 16.6 4.6 20 4.6Z" fill="#0a0f15"/><path d="M15.2 6.6H24.8" stroke="#e6c272" stroke-width="1.2"/><path d="M16.6 9.6H18.8M21.2 9.6H23.4" stroke="#e6c272" stroke-width=".9"/><path d="M19 16.6H21L21.2 21H18.8Z" fill="#0a0f15"/><path d="M19 18H21M19 19.6H21" stroke="#c9a052" stroke-width=".5"/><path d="M20 5.8C19 4.6 19.2 3 20 2.2C20.8 3 21 4.6 20 5.8Z" fill="#e6c272"/><g clip-path="url(#n)"><rect x="4" y="0" width="2.4" height="22" fill="#fff6dc" opacity=".55" transform="skewX(-14)"><animate attributeName="x" values="4;38;38" keyTimes="0;.5;1" dur="3s" repeatCount="indefinite"/></rect></g></svg>`
const M_ANUBIS = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 22"><path d="M27 16L30.5 9.6C31.4 7.6 30.8 5.6 29.2 4.8L28.6 4.6L29.6 0.6L27 4.2L25 3.8C22.6 5 20.6 6.6 17.6 7.6C14.6 8.6 11 8.8 7.6 9.6L7 10.6C11 11.2 14.8 11.4 18.4 12.4C20.8 13 22.4 14.6 23 16Z" fill="#0a0f15" stroke="#c9a052" stroke-width=".5" stroke-opacity=".6"/><g><animateTransform attributeName="transform" type="rotate" values="0 25.6 4;0 25.6 4;-16 25.6 4;4 25.6 4;0 25.6 4" keyTimes="0;.7;.78;.86;1" dur="3.2s" repeatCount="indefinite"/><path d="M24.4 4.4L25.2 -0.4L27 4Z" fill="#0a0f15" stroke="#c9a052" stroke-width=".5" stroke-opacity=".6"/></g><path d="M21.4 6.8C22.6 6.2 24 6.4 24.6 7C24 7.6 22.6 7.6 21.4 6.8ZM24.6 7L26.6 6.6" stroke="#e6c272" stroke-width=".7" fill="none"/><path d="M7.4 10.2L17 11" stroke="#c9a052" stroke-width=".5" opacity=".7"/><path d="M22.6 16.6C25 15.4 28.6 15.4 31 16.4" stroke="#c9a052" stroke-width="1.4" fill="none"/><path d="M22 18.6C24.8 17.2 29 17.2 31.8 18.4" stroke="#1c807c" stroke-width="1.4" fill="none"/><path d="M21.4 20.6C24.6 19 29.4 19 32.6 20.4" stroke="#2a5f9a" stroke-width="1.4" fill="none"/></svg>`
const M_JEROGLIFICOS = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 22"><path d="M10 3.6H30C33.6 3.6 35.6 6.6 35.6 11C35.6 15.4 33.6 18.4 30 18.4H10C6.4 18.4 4.4 15.4 4.4 11C4.4 6.6 6.4 3.6 10 3.6ZM37.6 3.6V18.4" stroke="#c9a052" stroke-width="1.4" fill="#16202a"/><path d="M11.2 16.6V10.4M8.6 10.4H13.8M11.2 10.4C9.4 10.4 9.4 6 11.2 6C13 6 13 10.4 11.2 10.4" stroke="#e6c272" stroke-width="1.1" stroke-linecap="round" fill="none" opacity=".35"><animate attributeName="opacity" values=".35;1;.35;.35" keyTimes="0;0.10;0.30;1" dur="3.6s" repeatCount="indefinite"/></path><path d="M16.2 10C17.8 8 22.2 8 23.8 10C22.2 11.4 17.8 11.4 16.2 10ZM20 9.2A.6 .6 0 1 0 20.01 9.2M19 11.2L18 14.6M21 11.2Q22.6 14 24 13.4" stroke="#e6c272" stroke-width="1.1" stroke-linecap="round" fill="none" opacity=".35"><animate attributeName="opacity" values=".35;1;.35;.35" keyTimes="0;0.35;0.55;1" dur="3.6s" repeatCount="indefinite"/></path><path d="M29.4 11m-3.2 0a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0 -6.4 0M29.4 11m-.7 0a.7 .7 0 1 0 1.4 0a.7 .7 0 1 0 -1.4 0" stroke="#e6c272" stroke-width="1.1" stroke-linecap="round" fill="none" opacity=".35"><animate attributeName="opacity" values=".35;1;.35;.35" keyTimes="0;0.60;0.80;1" dur="3.6s" repeatCount="indefinite"/></path></svg>`

// Los motivos de Nochebuena: el abeto con sus luces, que parpadean cada una a su ritmo, y la
// estrella, que late; la casa nevada, con la ventana encendida, el humo de la chimenea y
// copos que caen; y el trineo con dos renos, que cruza la luna dejando chispas de oro.
const M_ABETO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 22"><defs><radialGradient id="g"><stop offset="0" stop-color="#f1c88b" stop-opacity=".9"/><stop offset="1" stop-color="#f1c88b" stop-opacity="0"/></radialGradient></defs><circle cx="20" cy="3.2" r="4.6" fill="url(#g)" opacity=".5"><animate attributeName="opacity" values=".2;.75;.2" dur="2s" repeatCount="indefinite"/></circle><path d="M20 3.6L25.6 9.2H23.2L28.2 14.2H25.4L30.8 19.6H9.2L14.6 14.2H11.8L16.8 9.2H14.4Z" fill="#1f5c46"/><path d="M20 3.6L25.6 9.2H23.2L28.2 14.2H25.4L30.8 19.6H20Z" fill="#0b241c" opacity=".35"/><rect x="18.8" y="19.6" width="2.4" height="2.2" fill="#5a3a22"/><circle cx="17.8" cy="10.8" r="1.15" fill="#ffd88f"><animate attributeName="opacity" values="1;.25;1" dur="1.3s" repeatCount="indefinite"/></circle><circle cx="22.2" cy="12.4" r="1.15" fill="#ff8f94"><animate attributeName="opacity" values="1;.25;1" dur="1.7s" begin="-.5s" repeatCount="indefinite"/></circle><circle cx="15.8" cy="16.8" r="1.15" fill="#fff1cf"><animate attributeName="opacity" values="1;.25;1" dur="1.5s" begin="-.9s" repeatCount="indefinite"/></circle><circle cx="20.6" cy="17.6" r="1.15" fill="#ffd88f"><animate attributeName="opacity" values="1;.25;1" dur="1.9s" begin="-.3s" repeatCount="indefinite"/></circle><circle cx="25.2" cy="16.4" r="1.15" fill="#ff8f94"><animate attributeName="opacity" values="1;.25;1" dur="1.2s" begin="-.7s" repeatCount="indefinite"/></circle><path d="M20 .3L20.7 2.2L22.8 2.3L21.1 3.6L21.7 5.5L20 4.4L18.3 5.5L18.9 3.6L17.2 2.3L19.3 2.2Z" fill="#e3b76a"/></svg>`
const M_ALDEA = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 22"><rect y="19.4" width="40" height="2.6" fill="#7f95b0" opacity=".6"/><path d="M11.4 19.4V11.8L19 6.2L26.6 11.8V19.4Z" fill="#4a3326"/><rect x="22.8" y="5.4" width="2.6" height="4.6" fill="#3b2a25"/><rect x="22.4" y="4.6" width="3.4" height="1.3" rx=".65" fill="#eef3f6"/><path d="M9.6 12.6L19 5.2L28.4 12.6L26.8 13L19 7.2L11.2 13Z" fill="#eef3f6"/><rect x="17" y="13" width="4" height="4" fill="#f1c88b"><animate attributeName="opacity" values="1;.55;.95;.6;1" dur="2.8s" repeatCount="indefinite"/></rect><path d="M19 13V17M17 14.8H21" stroke="#2a1a10" stroke-width=".5"/><g fill="#c8d2de"><circle cx="24.1" cy="3.6" r="1"><animate attributeName="cy" values="3.6;-2.4" dur="2.4s" repeatCount="indefinite"/><animate attributeName="cx" values="24.1;26.4" dur="2.4s" repeatCount="indefinite"/><animate attributeName="r" values="1;2.6" dur="2.4s" repeatCount="indefinite"/><animate attributeName="opacity" values=".85;0" dur="2.4s" repeatCount="indefinite"/></circle><circle cx="24.1" cy="3.6" r="1"><animate attributeName="cy" values="3.6;-2.4" dur="2.4s" begin="-1.2s" repeatCount="indefinite"/><animate attributeName="cx" values="24.1;26.4" dur="2.4s" begin="-1.2s" repeatCount="indefinite"/><animate attributeName="r" values="1;2.6" dur="2.4s" begin="-1.2s" repeatCount="indefinite"/><animate attributeName="opacity" values=".85;0" dur="2.4s" begin="-1.2s" repeatCount="indefinite"/></circle></g><g fill="#edf2ee"><circle cx="5" cy="0" r=".75"><animate attributeName="cy" values="-1;21" dur="3.2s" repeatCount="indefinite"/></circle><circle cx="33.5" cy="0" r=".75"><animate attributeName="cy" values="-1;21" dur="2.8s" begin="-1.5s" repeatCount="indefinite"/></circle><circle cx="37.5" cy="0" r=".6"><animate attributeName="cy" values="-1;21" dur="3.6s" begin="-.6s" repeatCount="indefinite"/></circle><circle cx="2" cy="0" r=".6"><animate attributeName="cy" values="-1;21" dur="3s" begin="-2.2s" repeatCount="indefinite"/></circle></g></svg>`
const RENITO = 'M22.2 8.6A2.2 .95 0 1 0 26.6 8.6A2.2 .95 0 1 0 22.2 8.6Z'
const M_TRINEO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 22"><circle cx="25" cy="10.5" r="9.5" fill="#f2e6c6"/><circle cx="22" cy="8" r="2.4" fill="#ddcfa6" opacity=".6"/><circle cx="28.4" cy="13.4" r="2" fill="#ddcfa6" opacity=".6"/><g><animateTransform attributeName="transform" type="translate" values="-6 3;10 -2" dur="3.6s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.8;1" dur="3.6s" repeatCount="indefinite"/><g fill="#f3d58f"><circle cx="12.2" cy="11.8" r=".7"/><circle cx="10.2" cy="12.4" r=".55" opacity=".65"/><circle cx="8.4" cy="12.6" r=".45" opacity=".35"/></g><g fill="#0c1525" stroke="#0c1525" stroke-linecap="round"><path d="M13.4 8.4H14.8L15.6 10H19.4C20 10 20.4 9.6 20.6 9L21.4 9.2C21.2 10.6 20.4 11.4 19.2 11.4H14Z" stroke="none"/><path d="M13 12.4H19.8C20.8 12.4 21.6 11.8 21.6 11" fill="none" stroke-width=".6"/><circle cx="17" cy="8.6" r="1.5" stroke="none"/><circle cx="17.4" cy="6.7" r=".95" stroke="none"/><path d="M16.5 6.1L18.3 5.9L16.2 4.5Z" stroke="none"/><path d="M18.6 8.4L23 8.2M26.8 7.4L29 7" fill="none" stroke-width=".35"/><path d="${RENITO}" stroke="none"/><path d="M25.8 8.2L27 6.4L28.2 6.7M26.8 6.2L26.2 4.8M27.2 6L27.9 4.9M23 9.2L22 10.4M25.6 9.2L26.8 10.2" fill="none" stroke-width=".6"/><g transform="translate(6 -1.2)"><path d="${RENITO}" stroke="none"/><path d="M25.8 8.2L27 6.4L28.2 6.7M26.8 6.2L26.2 4.8M27.2 6L27.9 4.9M23 9.2L22 10.4M25.6 9.2L26.8 10.2" fill="none" stroke-width=".6"/></g></g></g></svg>`

// La paleta de Espacio profundo, solo de noche: negros cálidos, acento de luz de
// estrella y oro para pro.
function paletaEspacio(nombre: string, id: string) {
  return paleta(nombre, id, ['#07070a', '#0c0c11', '#111118', '#17171f', '#f2ede4', '#c4bcae', '#948c80'],
    { accent: '#8fb8ff', danger: '#ff6b5b', success: '#6fcf97', warning: '#ffb000', pro: '#e9c27a' })
}

// La paleta de Bushidō, solo de noche: negro carbón y texto pergamino. El acento es
// carmesí, un poco más frío que el de los dibujos, y el peligro va en bermellón: el
// código pinta las palabras clave con el acento y los nombres con el peligro, y con
// dos rojos iguales no se distinguirían. Éxito verde musgo, aviso oro e índigo acero
// para pro.
function paletaBushido(nombre: string, id: string) {
  return paleta(nombre, id, ['#101116', '#15161c', '#1a1b22', '#202129', '#e5d9c6', '#c2b7a6', '#988f82'],
    { accent: '#b8354a', danger: '#e8742a', success: '#8aa86a', warning: '#d9a441', pro: '#7f9cc4' })
}

// Los mensajes de Bushidō. Los de la persona, en una hoja de pergamino con tinta oscura y un
// sello carmesí en la esquina de abajo a la derecha. Las respuestas, en un panel de tinta casi
// opaco, con una pincelada carmesí a la izquierda que se afina en las puntas. Las filas de
// herramientas, en pizarra. Los dibujos llevan `slice`: las esquinas salen a su tamaño y lo
// de en medio se estira, así que valen para un mensaje de cualquier largo. Los títulos no
// llevan color propio, porque también pueden salir sobre el pergamino.
const ESTILO_BUSHIDO: ThemeStyle = {
  Heading: { fontFamily: ['serif'], fontWeight: 'semibold', letterSpacing: 0.2 },
  UserMessage: {
    color: '#1b1a1e',
    backgroundColor: '#ddd0bb',
    fill: {
      vector: {
        viewBox: 96,
        slice: [12, 30, 26, 14],
        paths: [
          { d: 'M3 1L14 0H66L93 1L96 4V70L95 93L91 96L66 95H14L4 96L0 92L1 70V12Z', color: '#ddd0bb' },
          { d: 'M74 77L87 76L88 89L75 90Z', color: '#b83535' },
          { d: 'M77.5 80H84.5M81 80V86.5M78 86.5H84', strokeWidth: 1.2, color: '#ddd0bb' },
        ],
      },
    },
    paddingTop: 11,
    paddingBottom: 12,
    paddingLeft: 18,
    paddingRight: 34,
  },
  AssistantMessage: {
    backgroundColor: '#131419f0',
    fill: {
      vector: {
        viewBox: 96,
        slice: [16, 8, 16, 12],
        paths: [
          { d: 'M0 0H96V96H0Z', color: '#131419f0' },
          { d: 'M3.4 2L5 16V80L3.8 94L2.6 80L2 16Z', color: '#b83535' },
        ],
      },
    },
    paddingY: 10,
    paddingLeft: 20,
    paddingRight: 16,
  },
  ToolUse: { color: '#c2b7a6', backgroundColor: '#1a1b22', borderColor: '#373238', radius: 2, paddingX: 10 },
}

// La paleta de Valhalla, solo de noche: azul noche nórdico y texto gris hielo. El acento
// es azul hielo, el aviso lleva el ámbar del fuego, el éxito es verde musgo, el peligro
// rojo óxido y pro un violeta frío, para que en el código no se junten dos colores.
function paletaValhalla(nombre: string, id: string) {
  return paleta(nombre, id, ['#101b26', '#142231', '#18283a', '#1d2f43', '#e4ecea', '#b3c1bf', '#8c9d9c'],
    { accent: '#7fb3c9', danger: '#e2625a', success: '#a3d4ae', warning: '#d6a35f', pro: '#a597d6' })
}

// Los mensajes de Valhalla. Los de la persona van tallados en una tabla de madera oscura, con
// las esquinas cortadas, vetas y un clavo de hierro en cada una. Las respuestas, en un panel
// azul noche casi opaco con una trenza a la izquierda, de un cabo azul hielo y otro ámbar,
// que se repite a lo alto entre dos runas, las dos primeras del futhark. Todos los colores
// de los dibujos contrastan 3 a 1 o más con las letras claras: si no, la aplicación pintaría
// el color de fondo otra vez debajo de las palabras y taparía las vetas.
const TABLA = 'M8 1H88L95 8V88L88 95H8L1 88V8Z'
const cabo = (x0: number, x1: number) =>
  `M${x0} 20${[20, 36, 52].map(y => `C${x0} ${y + 4} ${x1} ${y + 4} ${x1} ${y + 8}C${x1} ${y + 12} ${x0} ${y + 12} ${x0} ${y + 16}`).join('')}`
const ESTILO_VALHALLA: ThemeStyle = {
  Heading: { fontFamily: ['sans'], fontWeight: 'bold', letterSpacing: 0.6 },
  UserMessage: {
    color: '#f1e6d4',
    backgroundColor: '#3a2b20',
    fill: {
      vector: {
        viewBox: 96,
        slice: [16, 16, 16, 16],
        paths: [
          { d: TABLA, color: '#3a2b20' },
          { d: 'M2 27H16C34 24 60 31 80 27H94M2 58H16C36 62 62 54 80 58H94M2 71H16C40 68 58 74 80 71H94', strokeWidth: 1.2, color: '#2d2018' },
          { d: 'M2 40H16C40 44 56 36 80 41H94M2 49H16C34 47 64 52 80 48H94', strokeWidth: 1, color: '#483526' },
          { d: TABLA, strokeWidth: 1.6, color: '#94683a' },
          {
            d: [[8.5, 8.5], [87.5, 8.5], [8.5, 87.5], [87.5, 87.5]].map(([x, y]) => `M${x! - 1.8} ${y}a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0Z`).join(''),
            color: '#6f7c7e',
          },
        ],
      },
    },
    paddingY: 12,
    paddingX: 22,
  },
  AssistantMessage: {
    backgroundColor: '#0d1620f0',
    fill: {
      vector: {
        viewBox: [96, 88],
        slice: [20, 8, 20, 16],
        repeat: true,
        paths: [
          { d: 'M0 0H96V88H0Z', color: '#0d1620f0' },
          { d: 'M0 0H14V88H0Z', color: '#16242f' },
          { d: 'M14 0H15V88H14Z', color: '#345567' },
          { d: cabo(3.5, 10.5), strokeWidth: 1.7, color: '#53849a' },
          { d: cabo(10.5, 3.5), strokeWidth: 1.7, color: '#94683a' },
          { d: 'M2 18.5H12M2 69.5H12', strokeWidth: 1, color: '#53849a' },
          { d: 'M4.5 3V15.5M4.5 8L10 4M4.5 12L10 8M4 85V73L10 77V85', strokeWidth: 1.5, color: '#53849a' },
        ],
      },
    },
    paddingY: 10,
    paddingLeft: 28,
    paddingRight: 16,
  },
  ToolUse: { color: '#b3c1bf', backgroundColor: '#142231', borderColor: '#345567', radius: 2, paddingX: 10 },
}

// La paleta de Olimpo, solo de noche: azul noche y texto blanco mármol. El acento es el azul
// celestial, el aviso lleva el oro olímpico, el éxito es verde oliva, el peligro rojo
// terracota y pro un lila, para que en el código no se junten dos colores.
function paletaOlimpo(nombre: string, id: string) {
  return paleta(nombre, id, ['#111d32', '#15233b', '#1a2a45', '#20314f', '#eee8dc', '#bcc3cc', '#8e99ab'],
    { accent: '#8fb6e0', danger: '#e0735a', success: '#a8c48a', warning: '#d6b46f', pro: '#b9a0e0' })
}

// Los mensajes de Olimpo. Los de la persona van en una placa de mármol con las esquinas
// vaciadas, vetas grises y un filete de oro. Las respuestas, en un panel azul noche casi
// opaco con una greca de oro a la izquierda, que se repite a lo alto entre dos rosetas. Las
// cinco vueltas de la greca van centradas, y así una respuesta de una línea enseña una entera.
const MARMOL = 'M12 1.5H84A10.5 10.5 0 0 0 94.5 12V84A10.5 10.5 0 0 0 84 94.5H12A10.5 10.5 0 0 0 1.5 84V12A10.5 10.5 0 0 0 12 1.5Z'
const GRECA = [19.75, 31.75, 43.75, 55.75, 67.75].map(y => `M2.5 ${y}H12.5V${y + 8.5}H6V${y + 3.5}H9.5`).join('')
const ESTILO_OLIMPO: ThemeStyle = {
  Heading: { fontFamily: ['serif'], fontWeight: 'bold', letterSpacing: 1 },
  UserMessage: {
    color: '#141b28',
    backgroundColor: '#d9d4c8',
    fill: {
      vector: {
        viewBox: 96,
        slice: [18, 18, 18, 18],
        paths: [
          { d: MARMOL, color: '#d9d4c8' },
          { d: 'M7 34C24 30 34 44 52 40C66 37 76 46 89 42M7 66C22 70 36 58 50 62C68 67 78 58 89 61', strokeWidth: 1.6, color: '#cdc8bc' },
          { d: 'M34 41C42 48 48 52 62 53M50 62C58 56 66 54 78 55', strokeWidth: 0.8, color: '#c8c3b7' },
          { d: MARMOL, strokeWidth: 1.4, color: '#f0ece2' },
          { d: 'M15.3 5.5H80.7A14.4 14.4 0 0 0 90.5 15.3V80.7A14.4 14.4 0 0 0 80.7 90.5H15.3A14.4 14.4 0 0 0 5.5 80.7V15.3A14.4 14.4 0 0 0 15.3 5.5Z', strokeWidth: 1.1, color: '#a07c36' },
        ],
      },
    },
    paddingY: 13,
    paddingX: 22,
  },
  AssistantMessage: {
    backgroundColor: '#0f1a2df0',
    fill: {
      vector: {
        viewBox: 96,
        slice: [18, 8, 18, 16],
        repeat: true,
        paths: [
          { d: 'M0 0H96V96H0Z', color: '#0f1a2df0' },
          { d: 'M0 0H15V96H0Z', color: '#182842' },
          { d: 'M2.5 17V79M1 16.5H14M1 79.5H14', strokeWidth: 1.4, color: '#94733a' },
          { d: GRECA, strokeWidth: 1.4, color: '#94733a' },
          { d: 'M3.3 8a4.2 4.2 0 1 0 8.4 0a4.2 4.2 0 1 0 -8.4 0ZM3.3 88a4.2 4.2 0 1 0 8.4 0a4.2 4.2 0 1 0 -8.4 0Z', strokeWidth: 1.2, color: '#94733a' },
          { d: 'M6 8a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM6 88a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0Z', color: '#94733a' },
        ],
      },
    },
    paddingY: 10,
    paddingLeft: 29,
    paddingRight: 16,
  },
  ToolUse: { color: '#bcc3cc', backgroundColor: '#15233b', borderColor: '#5c4d30', radius: 2, paddingX: 10 },
}

// La paleta de Esparta, solo de noche: negro carbón y texto marfil. El acento es el bronce;
// el peligro, el rojo espartano; y como el ámbar de los avisos se confundiría con el
// bronce, el aviso es un amarillo oliva, el éxito un verde jade y pro un azul acero.
function paletaEsparta(nombre: string, id: string) {
  return paleta(nombre, id, ['#151519', '#1a1a1f', '#1f1f25', '#26262d', '#ddd0b8', '#b7ad9c', '#9a9286'],
    { accent: '#c99a5e', danger: '#d9564d', success: '#8fc0a0', warning: '#d2d46a', pro: '#8ea7c9' })
}

// Un disco como trazado, para los remaches, los escudos y las luces.
const punto = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`

// Los mensajes de Esparta. Los de la persona van en una placa de bronce oscuro con un marco
// y tres remaches en cada esquina. Las respuestas, en un panel negro carbón casi opaco con
// una lanza a la izquierda: la punta arriba, el regatón abajo y, por el asta, una fila de
// escudos rojos que se repite a lo alto. El escudo del medio va centrado, y así una respuesta
// de una línea enseña uno entero.
const REMACHES = [[4.7, 4.7], [14, 4.7], [4.7, 14]].flatMap(([x, y]) => [[x!, y!], [96 - x!, y!], [x!, 96 - y!], [96 - x!, 96 - y!]])
const discos = (r: number) => [28, 48, 68].map(y => punto(8.5, y, r)).join('')
const ESTILO_ESPARTA: ThemeStyle = {
  Heading: { fontFamily: ['sans'], fontWeight: 'bold', letterSpacing: 1.2 },
  UserMessage: {
    color: '#f3e9d6',
    backgroundColor: '#4a3319',
    fill: {
      vector: {
        viewBox: 96,
        slice: [18, 18, 18, 18],
        paths: [
          { d: 'M4 1H92A3 3 0 0 1 95 4V92A3 3 0 0 1 92 95H4A3 3 0 0 1 1 92V4A3 3 0 0 1 4 1Z', color: '#664723' },
          { d: 'M8.5 8.5H87.5V87.5H8.5Z', color: '#4a3319' },
          { d: 'M1.6 92V4A2.4 2.4 0 0 1 4 1.6H92M87.5 8.5V87.5H8.5', strokeWidth: 1.2, color: '#94703c' },
          { d: 'M94.4 4V92A2.4 2.4 0 0 1 92 94.4H4M8.5 87.5V8.5H87.5', strokeWidth: 1.2, color: '#2f200f' },
          { d: REMACHES.map(([x, y]) => punto(x! + 0.6, y! + 0.7, 2.4)).join(''), color: '#2f200f' },
          { d: REMACHES.map(([x, y]) => punto(x!, y!, 2.2)).join(''), color: '#94703c' },
        ],
      },
    },
    paddingY: 14,
    paddingX: 22,
  },
  AssistantMessage: {
    backgroundColor: '#121216f0',
    fill: {
      vector: {
        viewBox: 96,
        slice: [18, 8, 18, 18],
        repeat: true,
        paths: [
          { d: 'M0 0H96V96H0Z', color: '#121216f0' },
          { d: 'M0 0H17V96H0Z', color: '#1e1c20' },
          { d: 'M17 0H18V96H17Z', color: '#5a432c' },
          { d: 'M8.5 11V86', strokeWidth: 1.8, color: '#7a5833' },
          { d: 'M8.5 1L11.6 8.6L9.4 14H7.6L5.4 8.6Z', color: '#6a7378' },
          { d: 'M7.4 83H9.6L10.4 86L8.5 95L6.6 86Z', color: '#94683a' },
          { d: discos(6.6), color: '#94683a' },
          { d: discos(5.3), color: '#a3302c' },
          { d: discos(2.9), strokeWidth: 0.9, color: '#b94c43' },
          { d: discos(1.3), color: '#94683a' },
        ],
      },
    },
    paddingY: 10,
    paddingLeft: 32,
    paddingRight: 16,
  },
  ToolUse: { color: '#b7ad9c', backgroundColor: '#1a1a1f', borderColor: '#5a432c', radius: 2, paddingX: 10 },
}

// La paleta de Kemet, solo de noche: negro profundo y texto arenisca. El acento es el
// turquesa de la fayenza; el peligro, la cornalina; el éxito, la malaquita; el aviso, el oro;
// y pro, el lapislázuli: las piedras de las joyas egipcias, todas distintas en el código.
function paletaKemet(nombre: string, id: string) {
  return paleta(nombre, id, ['#101820', '#141d27', '#18232f', '#1d2a37', '#ece2c8', '#c7b896', '#9a8e74'],
    { accent: '#3cb8ae', danger: '#e0603c', success: '#8fca7a', warning: '#e3b44f', pro: '#7f9fe6' })
}

// Los mensajes de Kemet. Los de la persona van en un cartucho, el anillo que rodeaba los
// nombres de los reyes: papiro con tinta oscura, un anillo de lapislázuli con su hilo de oro
// y la barra del nudo a la derecha. Las respuestas, en un panel de piedra oscura casi opaco
// con la cenefa de bloques de las tumbas a la izquierda, que se repite a lo alto con
// `repeat`. El oro de la cenefa va apagado para que el texto claro contraste con él: si no,
// la aplicación pintaría el color de fondo otra vez debajo de las palabras.
// Cinco bloques de 16 puntos: uno en cada esquina y tres en medio, los que se repiten.
const BLOQUES = (['#1f5c8f', '#1c807c', '#b4492f'] as const).map((color, i) => ({
  d: [i, i + 3].filter(n => n < 5).map(n => `M2 ${16 * n + 2}H8V${16 * n + 14}H2Z`).join(''),
  color,
}))
const ESTILO_KEMET: ThemeStyle = {
  Heading: { fontFamily: ['serif'], fontWeight: 'semibold', letterSpacing: 0.8 },
  UserMessage: {
    color: '#17130e',
    backgroundColor: '#dac598',
    fill: {
      vector: {
        viewBox: 96,
        slice: [20, 26, 20, 20],
        paths: [
          { d: 'M18 1.5H70A16 16 0 0 1 86 17.5V78.5A16 16 0 0 1 70 94.5H18A16 16 0 0 1 2 78.5V17.5A16 16 0 0 1 18 1.5Z', color: '#dac598' },
          { d: 'M18 1.5H70A16 16 0 0 1 86 17.5V78.5A16 16 0 0 1 70 94.5H18A16 16 0 0 1 2 78.5V17.5A16 16 0 0 1 18 1.5Z', strokeWidth: 3, color: '#1f5c8f' },
          { d: 'M18 5H70A12.5 12.5 0 0 1 82.5 17.5V78.5A12.5 12.5 0 0 1 70 91H18A12.5 12.5 0 0 1 5.5 78.5V17.5A12.5 12.5 0 0 1 18 5Z', strokeWidth: 1, color: '#a67c2e' },
          { d: 'M87.5 2H92.5V94H87.5Z', color: '#1f5c8f' },
        ],
      },
    },
    paddingTop: 13,
    paddingBottom: 13,
    paddingLeft: 20,
    paddingRight: 32,
  },
  AssistantMessage: {
    backgroundColor: '#0f161df0',
    fill: {
      vector: {
        viewBox: [96, 80],
        slice: [16, 8, 16, 12],
        repeat: true,
        paths: [{ d: 'M0 0H96V80H0Z', color: '#0f161df0' }, { d: 'M0 0H1V80H0ZM9 0H10V80H9Z', color: '#94702f' }, ...BLOQUES],
      },
    },
    paddingY: 10,
    paddingLeft: 24,
    paddingRight: 16,
  },
  ToolUse: { color: '#c7b896', backgroundColor: '#141d27', borderColor: '#4a4029', radius: 2, paddingX: 10 },
}

// Los mensajes de Nochebuena. Los de la persona van en papel de regalo oscuro, para que se lean
// los enlaces, que la aplicación pinta claros, con un pespunte y una cinta roja con su lazo. Las respuestas, en un panel con una
// guirnalda de luces a la izquierda, que baja de una estrella y acaba en una bola. El panel
// es verde abeto en Abeto y azul noche en Aldea y Trineo, y va opaco del todo: las luces son
// claras como las letras, así que la aplicación pinta el color de fondo otra vez debajo de
// las palabras, y con un panel transparente se vería el parche.
const LUCES = ([['#f1c88b', 12.8, 26], ['#d9535a', 5.2, 48], ['#edf2ee', 12.8, 70]] as const).flatMap(([color, x, y]) => [
  { d: punto(x, y, 4.6), color: `${color}38` as const },
  { d: punto(x, y, 2.3), color },
])
const PESPUNTE = [...Array(9)].map((_, i) => (i < 7 ? `M${33.5 + 8 * i} 5h5M${33.5 + 8 * i} 91h5` : '') + `M91 ${13.5 + 8 * i}v5`).join('')
type Hex = `#${string}`
function estiloNochebuena(panel: Hex, fila: Hex, borde: Hex, texto: Hex): ThemeStyle {
  return {
    Heading: { fontFamily: ['serif'], fontWeight: 'semibold', letterSpacing: 0.3 },
    UserMessage: {
      color: '#f6ead6',
      backgroundColor: '#432e20',
      fill: {
        vector: {
          viewBox: 96,
          slice: [28, 16, 12, 32],
          repeat: true,
          paths: [
            { d: 'M6 1H90L95 6V90L90 95H6L1 90V6Z', color: '#432e20' },
            { d: PESPUNTE, strokeWidth: 1.2, color: '#9a7040' },
            { d: 'M12 1H20V95H12Z', color: '#b83b42' },
            { d: 'M13.4 1H14.4V95H13.4ZM17.6 1H18.6V95H17.6Z', color: '#c9565c' },
            { d: 'M15 16L7.5 25.5L11.5 25L12.5 27.5L18 17Z', color: '#a5323a' },
            { d: 'M17 16L24.5 25.5L20.5 25L19.5 27.5L14 17Z', color: '#a5323a' },
            { d: 'M16 16C11 7 2.6 6 3 12C3.4 18 10 18.4 16 16Z', color: '#c8474e' },
            { d: 'M16 16C21 7 29.4 6 29 12C28.6 18 22 18.4 16 16Z', color: '#c8474e' },
            { d: 'M13.4 12.8H18.6V18.6H13.4Z', color: '#8f2a33' },
          ],
        },
      },
      paddingY: 12,
      paddingLeft: 38,
      paddingRight: 20,
    },
    AssistantMessage: {
      backgroundColor: panel,
      fill: {
        vector: {
          viewBox: 96,
          slice: [16, 8, 16, 20],
          repeat: true,
          paths: [
            { d: 'M0 0H96V96H0Z', color: panel },
            { d: 'M9 12V16C9 21 12.8 21 12.8 26C12.8 36 5.2 38 5.2 48C5.2 58 12.8 60 12.8 70C12.8 75 9 75 9 80V84', strokeWidth: 1.2, color: '#3f7d62' },
            ...LUCES,
            { d: 'M9 2L10.4 6.1L14.7 6.1L11.3 8.7L12.5 12.9L9 10.4L5.5 12.9L6.7 8.7L3.3 6.1L7.6 6.1Z', color: '#e3b76a' },
            { d: 'M7.6 82H10.4V84.4H7.6Z', color: '#e3b76a' },
            { d: punto(9, 88.4, 4.4), color: '#b83b42' },
            { d: punto(7.6, 87, 1.2), color: '#e08a8e' },
          ],
        },
      },
      paddingY: 10,
      paddingLeft: 30,
      paddingRight: 16,
    },
    ToolUse: { color: texto, backgroundColor: fila, borderColor: borde, radius: 2, paddingX: 10 },
  }
}
const ESTILO_ABETO = estiloNochebuena('#10211b', '#172c25', '#2d5345', '#bccbc3')
const ESTILO_NOCHE = estiloNochebuena('#101a2b', '#172439', '#35496b', '#bac4d0')

// La paleta de Nochebuena, solo de noche, con el texto blanco nieve: el gris va teñido de
// verde abeto en Abeto y de azul noche en Aldea y Trineo. El acento es el verde abeto; el
// aviso, el oro cálido de la estrella; el peligro, el rojo navideño; el éxito, un verde
// lima; y pro, el azul de la noche. Con el oro de acento, el aviso ámbar se habría
// confundido con él, como el bronce de Esparta.
const GRIS_ABETO: Anclas = ['#0f1f1a', '#132620', '#172c25', '#1c332b', '#edf2ee', '#bccbc3', '#8fa59a']
const GRIS_NOCHE: Anclas = ['#0f1828', '#131e31', '#172439', '#1c2b43', '#edf2ee', '#bac4d0', '#8e9aab']
function paletaNochebuena(nombre: string, id: string, gris: Anclas) {
  return paleta(nombre, id, gris, { accent: '#3fae7f', danger: '#b83b42', success: '#a3cf6e', warning: '#e3b76a', pro: '#8aa4e6' })
}

// Los mensajes de Neón nocturno, con los colores de cada tema. Los de la persona van en un
// rótulo oscuro con el borde de tubo de neón: tres trazos transparentes hacen el resplandor.
// Las respuestas, en un panel con una pista de circuito a la izquierda, que se repite a lo
// alto entre dos conectores y lleva un nodo encendido en medio. Los fondos van opacos del
// todo: el neón es tan claro como las letras, así que la aplicación pinta el color de fondo
// otra vez debajo de las palabras.
const ROTULO = 'M16 6H80A10 10 0 0 1 90 16V80A10 10 0 0 1 80 90H16A10 10 0 0 1 6 80V16A10 10 0 0 1 16 6Z'
const PISTA = 'M9 11.5V24L4.5 28.5V38L9 42.5V53.5L13.5 58V67.5L9 72V84.5'
type Neon = { tubo: Hex; otro: Hex; pista: Hex; rotulo: Hex; letra: Hex; panel: Hex; banda: Hex; fila: Hex; texto: Hex }
function estiloNeon(n: Neon): ThemeStyle {
  return {
    Heading: { color: n.tubo, fontFamily: ['sans'], fontWeight: 'semibold', letterSpacing: 0.6 },
    UserMessage: {
      color: n.letra,
      backgroundColor: n.rotulo,
      fill: {
        vector: {
          viewBox: 96,
          slice: [20, 20, 20, 20],
          paths: [
            { d: ROTULO, color: n.rotulo },
            { d: ROTULO, strokeWidth: 11, color: `${n.tubo}14` },
            { d: ROTULO, strokeWidth: 7, color: `${n.tubo}24` },
            { d: ROTULO, strokeWidth: 4, color: `${n.tubo}48` },
            { d: ROTULO, strokeWidth: 2, color: n.tubo },
            { d: ROTULO, strokeWidth: 0.7, color: '#ffffff' },
          ],
        },
      },
      paddingY: 17,
      paddingX: 24,
    },
    AssistantMessage: {
      backgroundColor: n.panel,
      fill: {
        vector: {
          viewBox: 96,
          slice: [18, 8, 18, 19],
          repeat: true,
          paths: [
            { d: 'M0 0H96V96H0Z', color: n.panel },
            { d: 'M0 0H18V96H0Z', color: n.banda },
            { d: 'M18 0H19V96H18ZM13 25H14V37H13ZM4 59H5V71H4Z', color: n.pista },
            { d: PISTA, strokeWidth: 1.4, color: n.pista },
            { d: 'M4.5 29V37.6M13.5 58.4V67', strokeWidth: 4, color: `${n.tubo}38` },
            { d: 'M4.5 29V37.6M13.5 58.4V67', strokeWidth: 1.5, color: n.tubo },
            { d: [[13.5, 24], [13.5, 38], [4.5, 58], [4.5, 72]].map(([x, y]) => punto(x!, y!, 1.7)).join(''), color: n.otro },
            { d: punto(9, 48, 5.4), color: `${n.tubo}38` },
            { d: punto(9, 48, 2.6), color: n.tubo },
            { d: punto(9, 48, 1.1), color: '#ffffff' },
            { d: punto(9, 8, 3.4) + punto(9, 88, 3.4), strokeWidth: 1.5, color: n.tubo },
            { d: punto(9, 8, 1.2) + punto(9, 88, 1.2), color: n.otro },
          ],
        },
      },
      paddingY: 10,
      paddingLeft: 33,
      paddingRight: 16,
    },
    ToolUse: { color: n.texto, backgroundColor: n.fila, borderColor: n.pista, radius: 4, paddingX: 10 },
  }
}
const NEON_MARINO = { otro: '#ffc857', pista: '#3a4d86', panel: '#080d1f', banda: '#0d1430', fila: '#0d1430', texto: '#a3b3da' } as const
const ESTILO_CIRCUITO = estiloNeon({ ...NEON_MARINO, tubo: '#52e4ff', rotulo: '#0a1a30', letra: '#e6f9ff' })
const ESTILO_CONSTELACION = estiloNeon({ ...NEON_MARINO, tubo: '#c9a4ff', rotulo: '#171233', letra: '#f3ecff' })
const ESTILO_HORIZONTE = estiloNeon({
  tubo: '#e879f9', otro: '#ffc857', pista: '#5a3d80', rotulo: '#200e2e', letra: '#ffecfc',
  panel: '#0b0918', banda: '#17122d', fila: '#17122d', texto: '#c4b5e0',
})

// Los mensajes de Aurora, con los colores de cada tema. Los de la persona van en una placa de
// hielo oscuro con las esquinas desiguales, el borde escarchado y dos grietas en dos de las
// esquinas. Las respuestas, en un panel de noche polar con una cortina de luz a la izquierda,
// hecha de rayos de largo distinto: como cada rayo es una tira horizontal, la cortina se
// repite a lo alto sin que se note el corte. Los fondos van opacos del todo, como en Neón
// nocturno, porque la luz es tan clara como las letras.
const HIELO = 'M10 1.5H82L94.5 11V87L89 94.5H15L1.5 85V8Z'
const ESCARCHA = 'M5.7 4.7L10.5 18M5.7 4.7L19 9M91.8 90.8L86 77M91.8 90.8L77 86.5'
const flecos = (parte: number) => [...Array(48)].map((_, i) => {
  const largo = (10 + 4 * Math.sin((i * Math.PI) / 15) + 2 * Math.sin((i * 2 * Math.PI) / 5)) * parte
  return `M2.5 ${2 * i}h${largo.toFixed(1)}v2h-${largo.toFixed(1)}Z`
}).join('')
type Polar = { luz: Hex; punta: Hex; hielo: Hex; faceta: Hex; letra: Hex; panel: Hex; fila: Hex; borde: Hex; texto: Hex }
function estiloAurora(p: Polar): ThemeStyle {
  return {
    Heading: { color: p.luz, fontFamily: ['sans'], fontWeight: 'semibold', letterSpacing: 0.4 },
    UserMessage: {
      color: p.letra,
      backgroundColor: p.hielo,
      fill: {
        vector: {
          viewBox: 96,
          slice: [20, 20, 20, 20],
          paths: [
            { d: HIELO, color: p.hielo },
            { d: 'M10 1.5H82L94.5 11L88 9L80 6H13L6 11L1.5 8ZM94.5 11V87L91 82V14Z', color: p.faceta },
            { d: HIELO, strokeWidth: 6, color: `${p.luz}1c` },
            { d: HIELO, strokeWidth: 3, color: `${p.luz}38` },
            { d: HIELO, strokeWidth: 1.2, color: '#d8eef6' },
            { d: ESCARCHA, strokeWidth: 0.8, color: '#d8eef6a0' },
          ],
        },
      },
      paddingY: 13,
      paddingX: 24,
    },
    AssistantMessage: {
      backgroundColor: p.panel,
      fill: {
        vector: {
          viewBox: 96,
          slice: [18, 8, 18, 20],
          repeat: true,
          paths: [
            { d: 'M0 0H96V96H0Z', color: p.panel },
            { d: flecos(1), color: `${p.punta}50` },
            { d: flecos(0.66), color: `${p.luz}48` },
            { d: flecos(0.36), color: `${p.luz}80` },
            { d: 'M0 0H6V96H0Z', color: `${p.luz}28` },
            { d: 'M1.5 0H3.5V96H1.5Z', color: p.luz },
            { d: 'M2.1 0H2.9V96H2.1Z', color: '#ffffffb0' },
          ],
        },
      },
      paddingY: 10,
      paddingLeft: 32,
      paddingRight: 16,
    },
    ToolUse: { color: p.texto, backgroundColor: p.fila, borderColor: p.borde, radius: 3, paddingX: 10 },
  }
}
const ESTILO_BOREAL = estiloAurora({
  luz: '#7ff5a8', punta: '#2dd4bf', hielo: '#0e2a38', faceta: '#1b4454', letra: '#eafaf6',
  panel: '#040d16', fila: '#081723', borde: '#1f4a50', texto: '#a9cfc4',
})
const ESTILO_AUSTRAL = estiloAurora({
  luz: '#ff8fb1', punta: '#a78bfa', hielo: '#261a42', faceta: '#40305f', letra: '#fdf0f6',
  panel: '#0a071c', fila: '#120e2b', borde: '#4a3565', texto: '#d6bfd6',
})
const ESTILO_BRUMA = estiloAurora({
  luz: '#5eead4', punta: '#a78bfa', hielo: '#15304f', faceta: '#264b70', letra: '#eef6fd',
  panel: '#081428', fila: '#0d1d38', borde: '#2a4a70', texto: '#a8bfd6',
})

// Los mensajes de Espacio profundo, con los colores de cada tema. Los de la persona van en una
// placa de nave de metal negro cálido, con dos esquinas cortadas, un filo de luz que se afina
// por arriba y por la izquierda, y un piloto encendido. Las respuestas, en un panel casi negro
// con una estrella arriba a la izquierda y, por su eje, tres planetas en sus órbitas, que se
// repiten a lo alto. El del anillo va centrado, y así una respuesta de una línea enseña uno
// entero. Los fondos van opacos del todo, porque la luz es tan clara como las letras.
// El tramo de la placa que se estira mide solo 8 de alto, como en un mensaje de una línea: con
// 56, la aplicación lo aplastaba y dejaba ver una cuña de la esquina cortada.
const PLACA = 'M14 1.5H91A3.5 3.5 0 0 1 94.5 5V34L82 46.5H5A3.5 3.5 0 0 1 1.5 43V14Z'
const orbita = (y: number) => `M2 ${y - 2.4}Q9 ${y + 2.4} 16 ${y - 2.4}`
const sombra = (y: number, r: number) => `M${9 - r} ${y}a${r} ${r} 0 0 0 ${2 * r} 0Z`
type Astros = { luz: Hex; cerca: Hex; anillado: Hex; lejos: Hex }
function estiloEspacio(a: Astros): ThemeStyle {
  return {
    Heading: { color: a.luz, fontFamily: ['sans'], fontWeight: 'semibold', letterSpacing: 0.8 },
    UserMessage: {
      color: '#f6f0e6',
      backgroundColor: '#1d1915',
      fill: {
        vector: {
          viewBox: [96, 48],
          slice: [20, 20, 20, 20],
          paths: [
            { d: PLACA, color: '#1d1915' },
            { d: 'M14 6H90V32L80 42H6V16Z', strokeWidth: 0.8, color: '#322b23' },
            { d: PLACA, strokeWidth: 1.2, color: '#6e5a3c' },
            { d: 'M1.5 32V14L14 1.5H80', strokeWidth: 6, color: `${a.luz}20` },
            { d: 'M0.8 32L0.6 13.6L13.6 0.6L80 0.8V2L14.4 3L3 14.4L2 32Z', color: a.luz },
            { d: punto(88, 8.5, 3.6), color: `${a.luz}38` },
            { d: punto(88, 8.5, 1.5), color: a.luz },
            { d: 'M9 38.5H11V40H9ZM13 38.5H15V40H13ZM17 38.5H19V40H17Z', color: '#6e5a3c' },
          ],
        },
      },
      paddingY: 14,
      paddingX: 24,
    },
    AssistantMessage: {
      backgroundColor: '#08080b',
      fill: {
        vector: {
          viewBox: 96,
          slice: [18, 8, 18, 19],
          repeat: true,
          paths: [
            { d: 'M0 0H96V96H0Z', color: '#08080b' },
            { d: 'M18 0H18.8V96H18Z', color: '#2c2822' },
            { d: 'M8.7 12H9.3V86H8.7Z', color: '#4a4236' },
            { d: orbita(28) + orbita(48) + orbita(68), strokeWidth: 0.7, color: '#6b6050' },
            { d: [[3.5, 21], [14.5, 36], [4, 40], [14, 58], [3.2, 62], [14.8, 75], [4, 84], [14.5, 90]].map(([x, y]) => punto(x!, y!, 0.55)).join(''), color: '#bcd0ffa0' },
            { d: punto(9, 28, 2.3), color: a.cerca },
            { d: 'M2.46 49.87A6.8 1.9 -16 0 1 15.54 46.13', strokeWidth: 1, color: '#8d7d63' },
            { d: punto(9, 48, 4.2), color: a.anillado },
            { d: punto(9, 68, 2.9), color: a.lejos },
            { d: sombra(28, 2.3) + sombra(48, 4.2) + sombra(68, 2.9), color: '#00000078' },
            { d: 'M2.46 49.87A6.8 1.9 -16 0 0 15.54 46.13', strokeWidth: 1.1, color: '#f0dcb4' },
            { d: punto(9, 8, 7), color: `${a.luz}20` },
            { d: punto(9, 8, 4.6), color: `${a.luz}48` },
            { d: punto(9, 8, 2.8), color: a.luz },
            { d: punto(9, 8, 1.4), color: '#ffffff' },
            { d: punto(9, 87.5, 1.5), color: '#948c80' },
          ],
        },
      },
      paddingY: 10,
      paddingLeft: 33,
      paddingRight: 16,
    },
    ToolUse: { color: '#c4bcae', backgroundColor: '#111118', borderColor: '#4a4032', radius: 2, paddingX: 10 },
  }
}
const ESTILO_SINGULARIDAD = estiloEspacio({ luz: '#ffcf8a', cerca: '#8fb8ff', anillado: '#ff9a4a', lejos: '#d8bf96' })
const ESTILO_ANILLOS = estiloEspacio({ luz: '#f3e2c0', cerca: '#8fb8ff', anillado: '#d8bf96', lejos: '#c98a5e' })
const ESTILO_TESELADO = estiloEspacio({ luz: '#ffb866', cerca: '#ffe2b8', anillado: '#ff9a4a', lejos: '#a88f6c' })

// --- La tabla ---------------------------------------------------------------------

const NEON_GIT: Git = { added: '#2fb86c', removed: '#ff6f8e', modified: '#ffc857', merged: '#c9a4ff' }

function nuevoTema(
  id: string,
  nombre: string,
  familia: string,
  tinte: string,
  bocadillo: string,
  hecha: { theme: ThemeColors; problems: string[] },
  escena: string,
  motivo: string,
  estilo?: ThemeStyle,
): Tema {
  return {
    id,
    nombre,
    familia,
    tinte,
    bocadillo,
    colores: hecha.theme,
    problemas: hecha.problems,
    escena: conPrefijo(id, escena),
    motivo: conPrefijo(`${id}-m`, motivo),
    ...(estilo !== undefined && { estilo }),
  }
}

// Pone delante de cada id del dibujo el de su tema, para que dos dibujos juntos
// en una misma página no se roben los degradados ni los filtros.
function conPrefijo(prefijo: string, svg: string): string {
  return svg.replace(/id="([^"]+)"/g, `id="${prefijo}-$1"`).replace(/url\(#([^)]+)\)/g, `url(#${prefijo}-$1)`)
}

export const TEMAS: Tema[] = [
  nuevoTema('circuito', 'Circuito', 'Neón nocturno', '#0d1430', 'Circuito: impulsos de luz recorren las pistas.',
    paleta('Circuito', 'circuito', ['#060a18', '#0a1126', '#0d1430', '#131c40', '#e4ecff', '#a3b3da', '#8090c0'],
      { accent: '#52e4ff', danger: '#ff5f6d', success: '#7ff5a8', warning: '#ffc857', pro: '#c9a4ff' }, NEON_GIT),
    CIRCUITO, M_CIRCUITO, ESTILO_CIRCUITO),
  nuevoTema('horizonte', 'Horizonte', 'Neón nocturno', '#0c081e', 'Horizonte: la cuadrícula avanza hacia ti bajo el sol.',
    paleta('Horizonte', 'horizonte', ['#07060f', '#0c0a19', '#110d22', '#17122d', '#f3eaff', '#c4b5e0', '#9a8cc0'],
      { accent: '#e879f9', danger: '#ff5f6d', success: '#7ff5a8', warning: '#ffc857', pro: '#52e4ff' }),
    HORIZONTE, M_HORIZONTE, ESTILO_HORIZONTE),
  nuevoTema('constelacion', 'Constelación', 'Neón nocturno', '#0d1430', 'Constelación: señales que viajan entre los nodos.',
    paleta('Constelación', 'constelacion', ['#060a18', '#0a1126', '#0d1430', '#131c40', '#e4ecff', '#a3b3da', '#8090c0'],
      { accent: '#c9a4ff', danger: '#ff5f6d', success: '#7ff5a8', warning: '#ffc857', pro: '#52e4ff' }),
    CONSTELACION, M_CONSTELACION, ESTILO_CONSTELACION),
  nuevoTema('boreal', 'Boreal', 'Aurora', '#04121c', 'Boreal: cortinas verdes que ondulan sobre las montañas.',
    paleta('Boreal', 'boreal', ['#020812', '#061019', '#081723', '#0c1e2c', '#e6f7f1', '#a9cfc4', '#7fa79c'],
      { accent: '#5eead4', danger: '#ff5f6d', success: '#a3e635', warning: '#ffc857', pro: '#a78bfa' }),
    BOREAL, cortina('#7ff5a8', '#2fb86c'), ESTILO_BOREAL),
  nuevoTema('austral', 'Austral', 'Aurora', '#120a24', 'Austral: cortinas rosa y lila sobre el mar, con su reflejo.',
    paleta('Austral', 'austral', ['#07051a', '#0d0a22', '#120e2b', '#181335', '#fbeaf2', '#d6bfd6', '#a993b8'],
      { accent: '#ff8fb1', danger: '#ff5533', success: '#7ff5a8', warning: '#ffc857', pro: '#a78bfa' }),
    AUSTRAL, cortina('#ff6f8e', '#a78bfa'), ESTILO_AUSTRAL),
  nuevoTema('bruma', 'Bruma', 'Aurora', '#0a1830', 'Bruma: luces suaves que derivan despacio.',
    paleta('Bruma', 'bruma', ['#081428', '#0b1a30', '#0d1d38', '#12243f', '#e6f0fa', '#a8bfd6', '#7f97b3'],
      { accent: '#8ea2ff', danger: '#ff5f6d', success: '#4ade80', warning: '#ffc857', pro: '#2dd4bf' }),
    BRUMA, M_BRUMA, ESTILO_BRUMA),
  nuevoTema('ronin', 'Ronin', 'Bushidō', '#140e10', 'Ronin: un guerrero solo ante un sol rojo enorme.',
    paletaBushido('Ronin', 'ronin'), RONIN, M_RONIN, ESTILO_BUSHIDO),
  nuevoTema('katana', 'Katana', 'Bushidō', '#0e1014', 'Katana: una hoja de acero que cruza la noche.',
    paletaBushido('Katana', 'katana'), KATANA, M_KATANA, ESTILO_BUSHIDO),
  nuevoTema('fortaleza', 'Fortaleza', 'Bushidō', '#101116', 'Fortaleza: un castillo sobre la colina, entre niebla y luna.',
    paletaBushido('Fortaleza', 'fortaleza'), FORTALEZA, M_FORTALEZA, ESTILO_BUSHIDO),
  nuevoTema('singularidad', 'Singularidad', 'Espacio profundo', '#0a0806', 'Singularidad: la luz se curva alrededor de un agujero negro.',
    paletaEspacio('Singularidad', 'singularidad'), SINGULARIDAD, M_SINGULARIDAD, ESTILO_SINGULARIDAD),
  nuevoTema('anillos', 'Anillos', 'Espacio profundo', '#07090f', 'Anillos: un gigante de gas iluminado de lado por una estrella lejana.',
    paletaEspacio('Anillos', 'anillos'), ANILLOS, M_ANILLOS, ESTILO_ANILLOS),
  nuevoTema('teselado', 'Teselado', 'Espacio profundo', '#0b0805', 'Teselado: marcos de luz que se pierden en la distancia.',
    paletaEspacio('Teselado', 'teselado'), TESELADO, M_TESELADO, ESTILO_TESELADO),
  nuevoTema('drakkar', 'Drakkar', 'Valhalla', '#0f1a24', 'Drakkar: un barco vikingo que se mece entre los fiordos.',
    paletaValhalla('Drakkar', 'drakkar'), DRAKKAR, M_DRAKKAR, ESTILO_VALHALLA),
  nuevoTema('jarl', 'Jarl', 'Valhalla', '#111a23', 'Jarl: un guerrero nórdico en la cresta nevada, junto a su piedra rúnica.',
    paletaValhalla('Jarl', 'jarl'), JARL, M_JARL, ESTILO_VALHALLA),
  nuevoTema('yggdrasil', 'Yggdrasil', 'Valhalla', '#0e191c', 'Yggdrasil: el árbol del mundo, con runas que despiertan.',
    paletaValhalla('Yggdrasil', 'yggdrasil'), YGGDRASIL, M_YGGDRASIL, ESTILO_VALHALLA),
  nuevoTema('thor', 'Thor', 'Valhalla', '#0d1620', 'Thor: el dios del trueno alza su martillo en la tormenta.',
    paletaValhalla('Thor', 'thor'), THOR, M_THOR, ESTILO_VALHALLA),
  nuevoTema('santuario', 'Santuario', 'Olimpo', '#14233b', 'Santuario: un templo de mármol sobre las nubes, a la luz del ocaso.',
    paletaOlimpo('Santuario', 'santuario'), SANTUARIO, M_SANTUARIO, ESTILO_OLIMPO),
  nuevoTema('zeus', 'Zeus', 'Olimpo', '#111d33', 'Zeus: un rayo de oro cruza la tormenta.',
    paletaOlimpo('Zeus', 'zeus'), ZEUS, M_ZEUS, ESTILO_OLIMPO),
  nuevoTema('oraculo', 'Oráculo', 'Olimpo', '#121c30', 'Oráculo: el busto laureado, a la luz del trípode de Delfos.',
    paletaOlimpo('Oráculo', 'oraculo'), ORACULO, M_ORACULO, ESTILO_OLIMPO),
  nuevoTema('hoplita', 'Hoplita', 'Esparta', '#17141a', 'Hoplita: un casco corintio de bronce con su cresta roja.',
    paletaEsparta('Hoplita', 'hoplita'), HOPLITA, M_HOPLITA, ESTILO_ESPARTA),
  nuevoTema('falange', 'Falange', 'Esparta', '#181416', 'Falange: escudos y lanzas en formación, fila tras fila.',
    paletaEsparta('Falange', 'falange'), FALANGE, M_FALANGE, ESTILO_ESPARTA),
  nuevoTema('termopilas', 'Termópilas', 'Esparta', '#1a1214', 'Termópilas: un hoplita guarda el paso ante el horizonte rojo.',
    paletaEsparta('Termópilas', 'termopilas'), TERMOPILAS, M_TERMOPILAS, ESTILO_ESPARTA),
  nuevoTema('faraon', 'Faraón', 'Kemet', '#121820', 'Faraón: el perfil del rey con su nemes, ante el disco solar.',
    paletaKemet('Faraón', 'faraon'), FARAON, M_FARAON, ESTILO_KEMET),
  nuevoTema('anubis', 'Anubis', 'Kemet', '#10171e', 'Anubis: el dios chacal junto a la balanza del juicio.',
    paletaKemet('Anubis', 'anubis'), ANUBIS, M_ANUBIS, ESTILO_KEMET),
  nuevoTema('jeroglificos', 'Jeroglíficos', 'Kemet', '#17130e', 'Jeroglíficos: una sala de columnas grabadas, con un haz de sol.',
    paletaKemet('Jeroglíficos', 'jeroglificos'), JEROGLIFICOS, M_JEROGLIFICOS, ESTILO_KEMET),
  nuevoTema('abeto', 'Abeto', 'Nochebuena', '#10211b', 'Abeto: un árbol de Navidad con sus luces, su estrella y los regalos en la nieve.',
    paletaNochebuena('Abeto', 'abeto', GRIS_ABETO), ABETO, M_ABETO, ESTILO_ABETO),
  nuevoTema('aldea', 'Aldea', 'Nochebuena', '#111d30', 'Aldea: un pueblo nevado de casas de madera, con humo en las chimeneas.',
    paletaNochebuena('Aldea', 'aldea', GRIS_NOCHE), ALDEA, M_ALDEA, ESTILO_NOCHE),
  nuevoTema('trineo', 'Trineo', 'Nochebuena', '#0f1a2c', 'Trineo: Papá Noel y sus renos cruzan la luna.',
    paletaNochebuena('Trineo', 'trineo', GRIS_NOCHE), TRINEO, M_TRINEO, ESTILO_NOCHE),
]

/** El tema por su nombre, con o sin tildes y en mayúsculas o minúsculas. */
export function buscar(nombre: string): Tema | undefined {
  const limpio = nombre.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

  return TEMAS.find(t => t.id === limpio)
}

/** El nombre de escena de un tema, con la versión de los dibujos. */
export function escenaDe(t: Tema): string {
  return `${t.id}-${VERSION_ESCENAS}`
}

/** El tema que dibuja una escena, por su nombre. */
export function porEscena(escena: string): Tema | undefined {
  return TEMAS.find(t => escenaDe(t) === escena)
}

/** La sala de un tema. */
export function salaDe(t: Tema): Sala {
  return SALAS.find(s => s.nombre === t.familia) ?? (SALAS[0] as Sala)
}

/** Los temas de una sala, en su orden. */
export function temasDe(sala: Sala): Tema[] {
  return TEMAS.filter(t => t.familia === sala.nombre)
}
