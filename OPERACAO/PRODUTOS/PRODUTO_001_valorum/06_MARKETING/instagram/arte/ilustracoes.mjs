// Ilustrações e ícones da Valorum para o Instagram — desenhados em código (SVG), sem imagens de terceiros.
// Paleta da marca: azul-marinho #08172b/#12233d, dourado #c7aa70/#dcc28c/#a88b52, creme #f3efe6, branco.
// Uso: ILUSTRACOES[nome] (viewBox 0 0 400 400) e ICONES[nome] (traço, viewBox 0 0 24 24).

const defs = `<defs>
<linearGradient id="g-ouro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6d3a3"/><stop offset=".55" stop-color="#c7aa70"/><stop offset="1" stop-color="#9c7f45"/></linearGradient>
<linearGradient id="g-ouro2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcc28c"/><stop offset="1" stop-color="#a88b52"/></linearGradient>
<linearGradient id="g-navy" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1d3354"/><stop offset="1" stop-color="#08172b"/></linearGradient>
<linearGradient id="g-creme" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ece5d6"/></linearGradient>
<linearGradient id="g-vidro" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity=".55"/><stop offset=".5" stop-color="#ffffff" stop-opacity=".12"/><stop offset="1" stop-color="#ffffff" stop-opacity=".45"/></linearGradient>
<filter id="f-sombra" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#08172b" flood-opacity=".28"/></filter>
</defs>`;
const sombra = (cx = 200, cy = 360, rx = 130) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="16" fill="#08172b" opacity=".16"/>`;
const svg = corpo => `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">${defs}${corpo}</svg>`;
const moeda = (x, y, r = 34) => `<g filter="url(#f-sombra)"><circle cx="${x}" cy="${y}" r="${r}" fill="url(#g-ouro)"/><circle cx="${x}" cy="${y}" r="${r * .72}" fill="none" stroke="#f3e5bf" stroke-width="3" opacity=".8"/><text x="${x}" y="${y + r * .3}" font-family="Space Grotesk,Arial" font-weight="700" font-size="${r * .85}" fill="#8a6a2b" text-anchor="middle">R$</text></g>`;
const pilha = (x, base, n, w = 96) => Array.from({length: n}, (_, i) => `<g><rect x="${x - w / 2}" y="${base - 18 - i * 16}" width="${w}" height="20" rx="10" fill="url(#g-ouro2)"/><rect x="${x - w / 2}" y="${base - 18 - i * 16}" width="${w}" height="6" rx="3" fill="#ecdcb2" opacity=".8"/></g>`).join('');

export const ILUSTRACOES = {
  cartao: svg(`${sombra(200, 345, 140)}
<g transform="rotate(-12 200 200)" filter="url(#f-sombra)"><rect x="70" y="120" width="250" height="160" rx="22" fill="url(#g-ouro)"/><rect x="70" y="160" width="250" height="28" fill="#08172b" opacity=".18"/></g>
<g transform="rotate(6 200 210)" filter="url(#f-sombra)"><rect x="80" y="150" width="250" height="160" rx="22" fill="url(#g-navy)"/>
<rect x="108" y="190" width="46" height="36" rx="7" fill="url(#g-ouro)"/><path d="M108 202h46M108 214h46M124 190v36M138 190v36" stroke="#9c7f45" stroke-width="1.5"/>
<text x="108" y="268" font-family="Space Grotesk,Arial" font-size="18" letter-spacing="2" fill="#dcc28c">•••• •••• •••• 4821</text>
<circle cx="282" cy="200" r="16" fill="#c7aa70" opacity=".9"/><circle cx="302" cy="200" r="16" fill="#dcc28c" opacity=".7"/></g>`),

  calendario: svg(`${sombra()}
<g filter="url(#f-sombra)"><rect x="80" y="90" width="240" height="240" rx="26" fill="url(#g-creme)"/><path d="M80 116a26 26 0 0 1 26-26h188a26 26 0 0 1 26 26v38H80z" fill="url(#g-navy)"/>
<rect x="125" y="68" width="18" height="48" rx="9" fill="url(#g-ouro2)"/><rect x="257" y="68" width="18" height="48" rx="9" fill="url(#g-ouro2)"/>
<text x="200" y="137" font-family="Space Grotesk,Arial" font-weight="700" font-size="24" fill="#dcc28c" text-anchor="middle" letter-spacing="3">JANEIRO</text>
${[0, 1, 2, 3].map(r => [0, 1, 2, 3, 4].map(c => `<rect x="${104 + c * 40}" y="${172 + r * 38}" width="30" height="26" rx="6" fill="${r === 1 && c === 2 ? '#c7aa70' : '#08172b'}" opacity="${r === 1 && c === 2 ? 1 : .1}"/>`).join('')).join('')}
<circle cx="295" cy="300" r="40" fill="url(#g-ouro)"/><path d="M277 300l12 12 22-24" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`),

  carro: svg(`${sombra(200, 330, 150)}
<g filter="url(#f-sombra)"><path d="M70 270v-40c0-14 8-24 22-28l40-12 34-46c8-10 18-14 30-14h80c12 0 22 6 28 16l26 44 20 6c14 4 22 14 22 28v46z" fill="url(#g-navy)"/>
<path d="M150 192l28-38c4-6 10-8 16-8h40v46zM246 146h30c6 0 12 4 15 9l22 37h-67z" fill="#dcc28c" opacity=".85"/>
<circle cx="130" cy="276" r="36" fill="#08172b"/><circle cx="130" cy="276" r="16" fill="url(#g-ouro)"/><circle cx="290" cy="276" r="36" fill="#08172b"/><circle cx="290" cy="276" r="16" fill="url(#g-ouro)"/>
<rect x="320" y="222" width="18" height="10" rx="4" fill="#dcc28c"/></g>
<g filter="url(#f-sombra)"><rect x="248" y="60" width="110" height="64" rx="12" fill="url(#g-ouro)"/><text x="303" y="102" font-family="Space Grotesk,Arial" font-weight="700" font-size="28" fill="#08172b" text-anchor="middle">IPVA</text></g>`),

  casa: svg(`${sombra()}
<g filter="url(#f-sombra)"><path d="M90 200L200 105l110 95v130H90z" fill="url(#g-creme)"/><path d="M70 210L200 95l130 115" stroke="url(#g-navy)" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<rect x="170" y="250" width="60" height="80" rx="8" fill="url(#g-navy)"/><circle cx="218" cy="292" r="5" fill="#dcc28c"/>
<rect x="112" y="225" width="42" height="40" rx="6" fill="#08172b" opacity=".85"/><rect x="246" y="225" width="42" height="40" rx="6" fill="#08172b" opacity=".85"/>
<path d="M133 225v40M112 245h42M267 225v40M246 245h42" stroke="#dcc28c" stroke-width="3"/></g>
<g filter="url(#f-sombra)"><rect x="250" y="70" width="110" height="64" rx="12" fill="url(#g-ouro)"/><text x="305" y="112" font-family="Space Grotesk,Arial" font-weight="700" font-size="28" fill="#08172b" text-anchor="middle">IPTU</text></g>`),

  mochila: svg(`${sombra()}
<g filter="url(#f-sombra)"><path d="M160 110c0-28 18-44 40-44s40 16 40 44" stroke="url(#g-navy)" stroke-width="16" fill="none"/>
<rect x="110" y="110" width="180" height="225" rx="46" fill="url(#g-navy)"/><rect x="138" y="205" width="124" height="96" rx="20" fill="#1d3354"/><rect x="138" y="205" width="124" height="22" rx="11" fill="url(#g-ouro2)"/>
<rect x="190" y="235" width="20" height="30" rx="6" fill="#dcc28c"/></g>
<g filter="url(#f-sombra)" transform="rotate(-18 320 160)"><rect x="300" y="80" width="26" height="150" rx="6" fill="url(#g-ouro)"/><path d="M300 230l13 30 13-30z" fill="#f3efe6"/><path d="M309 252l4 8 4-8z" fill="#08172b"/></g>`),

  moedas: svg(`${sombra(200, 345, 150)}
${pilha(130, 340, 5)}${pilha(225, 340, 8)}${pilha(310, 340, 3, 80)}
${moeda(150, 150, 44)}${moeda(265, 120, 36)}`),

  cofrinho: svg(`${sombra(200, 350, 120)}
<g filter="url(#f-sombra)"><rect x="128" y="108" width="144" height="26" rx="10" fill="url(#g-navy)"/>
<path d="M120 150c0-10 8-16 18-16h124c10 0 18 6 18 16v170c0 14-10 24-24 24H144c-14 0-24-10-24-24z" fill="#e9eef5" opacity=".92"/>
${pilha(200, 330, 6, 120)}<circle cx="170" cy="222" r="20" fill="url(#g-ouro)"/><circle cx="226" cy="236" r="18" fill="url(#g-ouro)"/>
<path d="M120 150c0-10 8-16 18-16h124c10 0 18 6 18 16v170c0 14-10 24-24 24H144c-14 0-24-10-24-24z" fill="url(#g-vidro)" stroke="#c9d3e0" stroke-width="3"/></g>
<path d="M200 108c0-30 10-52 36-66-2 30-14 48-36 66zM200 108c-4-26-18-42-44-46 6 26 20 40 44 46z" fill="#4c8f6a"/>`),

  carteira: svg(`${sombra(200, 345, 140)}
<g filter="url(#f-sombra)"><rect x="96" y="96" width="170" height="92" rx="10" fill="#e7dcc2" transform="rotate(-10 180 140)"/><rect x="118" y="86" width="170" height="92" rx="10" fill="#f3efe6" transform="rotate(6 200 130)"/>
<rect x="70" y="150" width="260" height="180" rx="30" fill="url(#g-navy)"/><rect x="230" y="200" width="110" height="76" rx="22" fill="url(#g-ouro)"/><circle cx="262" cy="238" r="12" fill="#08172b"/></g>`),

  prancheta: svg(`${sombra()}
<g filter="url(#f-sombra)"><rect x="100" y="80" width="200" height="260" rx="22" fill="url(#g-navy)"/><rect x="118" y="104" width="164" height="220" rx="12" fill="url(#g-creme)"/>
<rect x="160" y="64" width="80" height="40" rx="12" fill="url(#g-ouro)"/>
${[0, 1, 2, 3].map(i => `<rect x="136" y="${136 + i * 44}" width="22" height="22" rx="6" fill="${i < 3 ? '#c7aa70' : 'none'}" stroke="#c7aa70" stroke-width="3"/>${i < 3 ? `<path d="M141 ${147 + i * 44}l5 5 8-9" stroke="#fff" stroke-width="3" fill="none"/>` : ''}<rect x="170" y="${141 + i * 44}" width="${90 - i * 12}" height="12" rx="6" fill="#08172b" opacity=".18"/>`).join('')}</g>`),

  celular: svg(`${sombra(200, 360, 110)}
<g filter="url(#f-sombra)"><rect x="118" y="40" width="164" height="310" rx="30" fill="url(#g-navy)"/><rect x="130" y="60" width="140" height="270" rx="18" fill="#f6f4ef"/>
<rect x="142" y="74" width="70" height="10" rx="5" fill="#08172b" opacity=".7"/><rect x="142" y="94" width="116" height="56" rx="10" fill="#08172b"/><rect x="152" y="106" width="44" height="8" rx="4" fill="#dcc28c"/><rect x="152" y="122" width="70" height="14" rx="5" fill="#fff"/>
<circle cx="182" cy="196" r="30" fill="none" stroke="#08172b" stroke-width="14"/><path d="M182 166a30 30 0 0 1 28 40" fill="none" stroke="#c7aa70" stroke-width="14"/>
<rect x="224" y="176" width="34" height="8" rx="4" fill="#08172b" opacity=".25"/><rect x="224" y="192" width="26" height="8" rx="4" fill="#c7aa70"/>
${[0, 1, 2, 3, 4].map(i => `<rect x="${146 + i * 23}" y="${300 - [30, 46, 38, 60, 52][i]}" width="14" height="${[30, 46, 38, 60, 52][i]}" rx="4" fill="${i === 3 ? '#c7aa70' : '#08172b'}" opacity="${i === 3 ? 1 : .3}"/>`).join('')}</g>`),

  grafico: svg(`${sombra(200, 345, 150)}
<g filter="url(#f-sombra)">${[0, 1, 2, 3, 4].map(i => `<rect x="${70 + i * 56}" y="${330 - [70, 110, 95, 160, 210][i]}" width="40" height="${[70, 110, 95, 160, 210][i]}" rx="8" fill="${i === 4 ? 'url(#g-ouro)' : 'url(#g-navy)'}"/>`).join('')}</g>
<path d="M90 240l56-40 56 14 56-66 56-46" stroke="#c7aa70" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="314" cy="102" r="12" fill="#c7aa70"/>`),

  cadeado: svg(`${sombra()}
<g filter="url(#f-sombra)"><path d="M140 170v-40a60 60 0 0 1 120 0v40" stroke="url(#g-ouro)" stroke-width="26" fill="none" stroke-linecap="round"/>
<rect x="100" y="160" width="200" height="175" rx="34" fill="url(#g-navy)"/><circle cx="200" cy="235" r="22" fill="url(#g-ouro)"/><rect x="191" y="245" width="18" height="44" rx="9" fill="url(#g-ouro)"/></g>`),

  escudo: svg(`${sombra()}
<g filter="url(#f-sombra)"><path d="M200 60l120 44v90c0 76-52 130-120 150-68-20-120-74-120-150v-90z" fill="url(#g-navy)"/><path d="M200 88l94 34v72c0 60-40 104-94 122z" fill="#1d3354"/>
<path d="M150 200l34 34 66-72" stroke="url(#g-ouro)" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`),

  convite: svg(`${sombra(200, 345, 140)}
<g filter="url(#f-sombra)"><rect x="70" y="140" width="260" height="190" rx="22" fill="url(#g-navy)"/>
<rect x="105" y="70" width="190" height="180" rx="14" fill="url(#g-creme)"/><text x="200" y="125" font-family="Libre Baskerville,Georgia" font-style="italic" font-size="30" fill="#8a6a2b" text-anchor="middle">Convite</text>
<rect x="140" y="148" width="120" height="10" rx="5" fill="#08172b" opacity=".18"/><rect x="155" y="170" width="90" height="10" rx="5" fill="#08172b" opacity=".18"/>
<path d="M70 162l130 96 130-96v146a22 22 0 0 1-22 22H92a22 22 0 0 1-22-22z" fill="url(#g-navy)"/><path d="M70 330l100-90M330 330l-100-90" stroke="#08172b" stroke-width="3" opacity=".5"/>
<circle cx="200" cy="262" r="30" fill="url(#g-ouro)"/><path d="M188 262l9 9 16-18" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/></g>`),

  alvo: svg(`${sombra()}
<g filter="url(#f-sombra)"><circle cx="190" cy="210" r="130" fill="url(#g-navy)"/><circle cx="190" cy="210" r="96" fill="url(#g-creme)"/><circle cx="190" cy="210" r="62" fill="url(#g-navy)"/><circle cx="190" cy="210" r="28" fill="url(#g-ouro)"/></g>
<path d="M196 204l120-120" stroke="#08172b" stroke-width="9" stroke-linecap="round"/><path d="M300 70l34-6-6 34-24 4z" fill="url(#g-ouro)"/>`),

  recibo: svg(`${sombra()}
<g filter="url(#f-sombra)"><path d="M115 60h170v280l-21-14-21 14-22-14-21 14-22-14-21 14-21-14-21 14z" fill="url(#g-creme)"/>
<rect x="140" y="90" width="80" height="12" rx="6" fill="#08172b" opacity=".7"/>
${[0, 1, 2, 3, 4].map(i => `<rect x="140" y="${126 + i * 30}" width="70" height="9" rx="4" fill="#08172b" opacity=".2"/><rect x="${232 - (i % 2) * 10}" y="${126 + i * 30}" width="${28 + (i % 2) * 10}" height="9" rx="4" fill="#08172b" opacity=".35"/>`).join('')}
<rect x="140" y="282" width="120" height="3" fill="#c7aa70"/><rect x="140" y="294" width="50" height="12" rx="6" fill="#08172b"/><rect x="214" y="294" width="46" height="12" rx="6" fill="#c7aa70"/></g>`),

  lupa: svg(`${sombra()}
<g filter="url(#f-sombra)"><circle cx="175" cy="180" r="95" fill="#e9eef5" opacity=".6" stroke="url(#g-navy)" stroke-width="22"/><circle cx="175" cy="180" r="95" fill="url(#g-vidro)"/>
${[0, 1, 2].map(i => `<rect x="${135 + i * 30}" y="${215 - [40, 70, 55][i]}" width="20" height="${[40, 70, 55][i]}" rx="5" fill="${i === 1 ? '#c7aa70' : '#08172b'}" opacity="${i === 1 ? 1 : .45}"/>`).join('')}
<path d="M245 250l70 70" stroke="url(#g-ouro)" stroke-width="30" stroke-linecap="round"/></g>`),

  balanca: svg(`${sombra()}
<g filter="url(#f-sombra)"><rect x="190" y="90" width="20" height="230" rx="8" fill="url(#g-navy)"/><rect x="140" y="320" width="120" height="22" rx="11" fill="url(#g-navy)"/>
<path d="M90 120h220" stroke="url(#g-ouro)" stroke-width="12" stroke-linecap="round"/><circle cx="200" cy="114" r="18" fill="url(#g-ouro)"/>
<path d="M100 126l-40 100M100 126l40 100M300 126l-40 100M300 126l40 100" stroke="#a88b52" stroke-width="3"/>
<path d="M50 226h100a50 30 0 0 1-100 0zM250 226h100a50 30 0 0 1-100 0z" fill="url(#g-ouro)"/></g>
<text x="100" y="292" font-family="Space Grotesk,Arial" font-weight="700" font-size="20" fill="#a88b52" text-anchor="middle">PREVISTO</text><text x="300" y="292" font-family="Space Grotesk,Arial" font-weight="700" font-size="20" fill="#a88b52" text-anchor="middle">REAL</text>`),

  presente: svg(`${sombra()}
<g filter="url(#f-sombra)"><rect x="95" y="170" width="210" height="165" rx="16" fill="url(#g-navy)"/><rect x="80" y="130" width="240" height="56" rx="14" fill="#1d3354"/>
<rect x="186" y="130" width="28" height="205" fill="url(#g-ouro2)"/><path d="M200 130c-30-50-80-40-70-10 6 16 40 14 70 10zM200 130c30-50 80-40 70-10-6 16-40 14-70 10z" fill="url(#g-ouro)"/></g>
<g filter="url(#f-sombra)"><circle cx="315" cy="105" r="46" fill="url(#g-ouro)"/><text x="315" y="120" font-family="Space Grotesk,Arial" font-weight="700" font-size="40" fill="#08172b" text-anchor="middle">13º</text></g>`),

  relogio: svg(`${sombra()}
<g filter="url(#f-sombra)"><circle cx="200" cy="200" r="135" fill="url(#g-navy)"/><circle cx="200" cy="200" r="108" fill="url(#g-creme)"/>
${Array.from({length: 12}, (_, i) => `<rect x="196" y="100" width="8" height="${i % 3 ? 12 : 22}" rx="4" fill="#08172b" opacity="${i % 3 ? .3 : .8}" transform="rotate(${i * 30} 200 200)"/>`).join('')}
<path d="M200 200V130M200 200l50 30" stroke="#08172b" stroke-width="10" stroke-linecap="round"/><circle cx="200" cy="200" r="12" fill="url(#g-ouro)"/></g>`),

  calculadora: svg(`${sombra()}
<g filter="url(#f-sombra)"><rect x="110" y="60" width="180" height="280" rx="28" fill="url(#g-navy)"/><rect x="132" y="84" width="136" height="64" rx="12" fill="#f6f4ef"/>
<text x="256" y="128" font-family="Space Grotesk,Arial" font-weight="700" font-size="30" fill="#08172b" text-anchor="end">3.500</text>
${[0, 1, 2, 3].map(r => [0, 1, 2].map(c => `<rect x="${134 + c * 46}" y="${168 + r * 40}" width="36" height="30" rx="8" fill="${c === 2 && r > 1 ? '#c7aa70' : '#1d3354'}"/>`).join('')).join('')}</g>`),

  lampada: svg(`${sombra(200, 355, 90)}
<g filter="url(#f-sombra)"><circle cx="200" cy="170" r="105" fill="#c7aa70" opacity=".22"/><path d="M200 70a80 80 0 0 0-48 144c10 8 16 20 16 32v14h64v-14c0-12 6-24 16-32a80 80 0 0 0-48-144z" fill="url(#g-ouro)"/>
<path d="M180 200l20-30 20 30M200 170v90" stroke="#fff" stroke-width="5" fill="none" opacity=".85"/><rect x="166" y="262" width="68" height="20" rx="8" fill="url(#g-navy)"/><rect x="172" y="288" width="56" height="20" rx="8" fill="url(#g-navy)"/><rect x="184" y="314" width="32" height="14" rx="7" fill="#1d3354"/></g>`),

  ano: svg(`${sombra(200, 345, 150)}
<g filter="url(#f-sombra)"><rect x="70" y="120" width="260" height="190" rx="26" fill="url(#g-navy)"/>
<text x="200" y="250" font-family="Space Grotesk,Arial" font-weight="700" font-size="88" fill="url(#g-ouro)" text-anchor="middle">2027</text></g>
${[[90, 90], [320, 80], [340, 300], [70, 300], [200, 70]].map(([x, y], i) => `<path d="M${x} ${y - 14}l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#c7aa70" opacity="${.5 + i * .1}"/>`).join('')}`),

  pergunta: svg(`${sombra()}
<g filter="url(#f-sombra)"><path d="M80 90h240a26 26 0 0 1 26 26v130a26 26 0 0 1-26 26H190l-60 50v-50H80a26 26 0 0 1-26-26V116a26 26 0 0 1 26-26z" fill="url(#g-navy)"/>
<text x="200" y="232" font-family="Libre Baskerville,Georgia" font-weight="700" font-size="140" fill="url(#g-ouro)" text-anchor="middle">?</text></g>`),
};

const L = d => d; // ícones de traço (24x24)
export const ICONES = {
  carteira: L('<path d="M3 7a2 2 0 0 1 2-2h12v4"/><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M16 13.5h.01"/>'),
  cartao: L('<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>'),
  calendario: L('<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>'),
  alvo: L('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'),
  grafico: L('<path d="M3 20h18M6 20V11M11 20V6M16 20v-6M20 20V9"/>'),
  cadeado: L('<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'),
  lista: L('<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/>'),
  lupa: L('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'),
  moeda: L('<circle cx="12" cy="12" r="9"/><path d="M14.5 9a2.5 2 0 0 0-2.5-1.5c-1.5 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1 2-2.5 2A2.5 2 0 0 1 9.5 15M12 6v1.5M12 16.5V18"/>'),
  casa: L('<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),
  carro: L('<path d="M5 17h14v-5l-2-5H7l-2 5z"/><circle cx="7.5" cy="17" r="1.5"/><circle cx="16.5" cy="17" r="1.5"/><path d="M5 12h14"/>'),
  escola: L('<path d="M22 9L12 4 2 9l10 5 10-5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>'),
  relogio: L('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  lampada: L('<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>'),
  convite: L('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),
  check: L('<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>'),
  olho: L('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  salvar: L('<path d="M6 3h12v18l-6-4-6 4z"/>'),
  seta: L('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  pessoa: L('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>'),
  presente: L('<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M3 12h18M12 8v13M12 8c-2-4-6-4-6-1s4 1 6 1zM12 8c2-4 6-4 6-1s-4 1-6 1z"/>'),
  balanca: L('<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>'),
  calculadora: L('<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h8"/>'),
  pergunta: L('<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>'),
  inicio: L('<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),
  meses: L('<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>'),
  patrimonio: L('<path d="M3 20h18M5 20V10M10 20V6M15 20v-8M20 20V4"/>'),
  dicas: L('<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>'),
  privacidade: L('<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'),
  perguntas: L('<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>'),
  enquete: L('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
};
