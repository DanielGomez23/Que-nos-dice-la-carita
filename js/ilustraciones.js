"use strict";
/* =========================================================
   ILUSTRACIONES SVG ORIGINALES
   ========================================================= */
const INK='#2B2350', MOUTH='#8A2442', TONGUE='#FF7A9A', TEAR='#5EC4FF', CHEEK='#FF8FB1';

const LOOKS = {
  sofia:    {skin:'#FFD9B8', hair:'#6B3E1F', style:'pigtails', shirt:'#FF5F9E'},
  tomas:    {skin:'#F2C291', hair:'#2E2A28', style:'short',    shirt:'#2E9BFF'},
  lucas:    {skin:'#C68A5A', hair:'#1F1A17', brow:'#1F1A17', style:'spiky', shirt:'#22B573'},
  valentina:{skin:'#FFE3CC', hair:'#E8A93A', brow:'#A8742A', style:'long', shirt:'#FFB020'},
  mateo:    {skin:'#8D5A3B', hair:'#1B1311', brow:'#1B1311', style:'pigtails', shirt:'#FF8A3D'},  // Zamara
  pablo:    {skin:'#E9B48A', hair:'#8A4B24', brow:'#5A2E14', style:'short', shirt:'#7B5CFF'},
  andres:   {skin:'#A86F45', hair:'#231815', brow:'#231815', style:'spiky', shirt:'#F25C5C'},
  camila:   {skin:'#F6CDA8', hair:'#3B2416', style:'bun',  shirt:'#22B5A5'},
  emilia:   {skin:'#7A4A2E', hair:'#140E0B', brow:'#140E0B', style:'curly', shirt:'#FF5F9E'},
  samuel:   {skin:'#FFDCC0', hair:'#C0662E', brow:'#8A4520', style:'short', shirt:'#2E9BFF'},
  kid1:     {skin:'#E0A878', hair:'#2B1D14', style:'short', shirt:'#FFB020'},
  kid2:     {skin:'#FFE0C4', hair:'#5A3A22', style:'pigtails', shirt:'#22B573'},
  extra1:   {skin:'#C99068', hair:'#3A2A20', style:'long', shirt:'#FF9230'}
};

function sw(d,w,col){ return `<path d="${d}" fill="none" stroke="${col||INK}" stroke-width="${w||6}" stroke-linecap="round" stroke-linejoin="round"/>`; }
function starPts(cx,cy,r){ let p=[]; for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, rr=i%2?r*.45:r; p.push((cx+rr*Math.cos(a)).toFixed(1)+','+(cy+rr*Math.sin(a)).toFixed(1)); } return p.join(' '); }

function hairBack(L){
  if(L.style==='long') return `<path d="M34 96 Q22 188 58 198 L142 198 Q178 188 166 96Z" fill="${L.hair}"/>`;
  if(L.style==='pigtails') return `<circle cx="24" cy="122" r="21" fill="${L.hair}"/><circle cx="176" cy="122" r="21" fill="${L.hair}"/><circle cx="38" cy="106" r="7" fill="#FFD23F"/><circle cx="162" cy="106" r="7" fill="#FFD23F"/>`;
  if(L.style==='bun') return `<circle cx="100" cy="26" r="22" fill="${L.hair}"/><rect x="84" y="40" width="32" height="8" rx="4" fill="#FF5F9E"/>`;
  return '';
}
function hairFront(L){
  const h=L.hair;
  switch(L.style){
    case 'spiky': return `<path d="M33 94 L38 52 L56 60 L60 30 L80 46 L96 20 L110 44 L132 26 L138 52 L158 44 L160 64 L167 94 Q150 66 100 62 Q50 66 33 94Z" fill="${h}"/>`;
    case 'curly': {
      const c=[[42,74,17],[52,52,20],[74,38,22],[100,32,23],[126,38,22],[148,52,20],[158,74,17],[36,94,12],[164,94,12],[86,54,14],[114,54,14]];
      return c.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${h}"/>`).join('');
    }
    case 'long': case 'pigtails':
      return `<path d="M32 104 Q26 26 100 26 Q174 26 168 104 Q164 70 140 58 Q122 72 96 66 Q66 62 48 76 Q36 88 32 104Z" fill="${h}"/>`;
    case 'bun':
      return `<path d="M33 98 Q30 32 100 30 Q170 32 167 98 Q160 66 132 58 Q100 50 68 58 Q40 66 33 98Z" fill="${h}"/>`;
    default:
      return `<path d="M33 96 Q30 30 100 28 Q170 30 167 96 Q160 66 136 58 Q118 70 96 60 Q72 72 52 62 Q38 74 33 96Z" fill="${h}"/>`;
  }
}

const RINGS = { brows:[100,76,52,16], eyes:[100,99,48,22], mouth:[100,138,38,24], sweat:[154,64,15,19] };

/* Carita ilustrada original. Espacio de coordenadas 200 x 220 */
function face(emo, L, hints){
  const brow = L.brow || '#3A2A20';
  const cheeks=(op,col)=>`<ellipse cx="56" cy="122" rx="12" ry="8" fill="${col||CHEEK}" opacity="${op}"/><ellipse cx="144" cy="122" rx="12" ry="8" fill="${col||CHEEK}" opacity="${op}"/>`;
  const whiteEyes=(pr)=>`<g class="blink"><circle cx="74" cy="99" r="15" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="126" cy="99" r="15" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="74" cy="100" r="${pr}" fill="${INK}"/><circle cx="126" cy="100" r="${pr}" fill="${INK}"/>${pr>5?`<circle cx="77" cy="96" r="2.6" fill="#fff"/><circle cx="129" cy="96" r="2.6" fill="#fff"/>`:''}</g>`;
  let f='', over='', extra='';
  switch(emo){
    case 'feliz':
      f = sw('M56 72 Q72 60 88 70',5,brow)+sw('M112 70 Q128 60 144 72',5,brow)
        + sw('M60 102 Q74 84 88 102',6)+sw('M112 102 Q126 84 140 102',6)
        + cheeks(.65)
        + `<path d="M66 122 Q100 170 134 122 Q100 132 66 122Z" fill="${MOUTH}"/>`
        + `<path d="M70 124 Q100 133 130 124 L127 131 Q100 139 73 131Z" fill="#fff"/>`
        + `<path d="M82 138 Q100 152 118 138 Q100 132 82 138Z" fill="${TONGUE}"/>`;
      break;
    case 'triste':
      f = sw('M56 84 L86 70',5,brow)+sw('M114 70 L144 84',5,brow)
        + `<g class="blink"><circle cx="74" cy="102" r="9" fill="${INK}"/><circle cx="126" cy="102" r="9" fill="${INK}"/></g><circle cx="77" cy="99" r="3" fill="#fff"/><circle cx="129" cy="99" r="3" fill="#fff"/>`
        + sw('M62 92 Q74 88 86 94',3)+sw('M114 94 Q126 88 138 92',3)
        + `<path d="M66 108 Q63 118 66 124" stroke="${TEAR}" stroke-width="4" fill="none" opacity=".8" stroke-linecap="round"/>`
        + `<path d="M134 108 Q137 118 134 124" stroke="${TEAR}" stroke-width="4" fill="none" opacity=".8" stroke-linecap="round"/>`
        + `<path class="tear" d="M66 112 C59 125 59 131 66 134 C73 131 73 125 66 112Z" fill="${TEAR}" stroke="#2E9BFF" stroke-width="1.5"/>`
        + `<path class="tear t2" d="M134 112 C127 125 127 131 134 134 C141 131 141 125 134 112Z" fill="${TEAR}" stroke="#2E9BFF" stroke-width="1.5"/>`
        + `<path d="M72 148 Q100 118 128 148 Q100 138 72 148Z" fill="${MOUTH}"/>`;
      break;
    case 'enojado':
      over = `<circle cx="100" cy="100" r="68" fill="#FF3B3B" opacity=".16"/>`;
      f = sw('M54 70 L90 88',9,brow)+sw('M110 88 L146 70',9,brow)
        + `<ellipse cx="76" cy="103" rx="9" ry="7" fill="${INK}"/><ellipse cx="124" cy="103" rx="9" ry="7" fill="${INK}"/>`
        + cheeks(.7,'#FF4F4F')
        + `<rect x="72" y="130" width="56" height="18" rx="7" fill="#fff" stroke="${INK}" stroke-width="4"/>`
        + sw('M74 139 L126 139',3)+sw('M86 132 L86 146',2.5)+sw('M100 132 L100 146',2.5)+sw('M114 132 L114 146',2.5);
      extra = `<g class="steam"><circle cx="22" cy="46" r="9" fill="#F1F1F7" stroke="#B8B8CC" stroke-width="2"/><circle cx="14" cy="32" r="7" fill="#F1F1F7" stroke="#B8B8CC" stroke-width="2"/></g>`
            + `<g class="steam s2"><circle cx="178" cy="46" r="9" fill="#F1F1F7" stroke="#B8B8CC" stroke-width="2"/><circle cx="186" cy="32" r="7" fill="#F1F1F7" stroke="#B8B8CC" stroke-width="2"/></g>`
            + `<path d="M150 40 l8 -8 M156 46 l10 -2 M146 34 l2 -10" stroke="#F25C5C" stroke-width="4" stroke-linecap="round"/>`;
      break;
    case 'sorpresa':
      f = sw('M54 66 Q72 50 90 62',5,brow)+sw('M110 62 Q128 50 146 66',5,brow)
        + whiteEyes(8) + cheeks(.35)
        + `<ellipse cx="100" cy="141" rx="13" ry="17" fill="${MOUTH}"/><ellipse cx="100" cy="149" rx="7" ry="5" fill="${TONGUE}"/>`;
      extra = `<text x="166" y="44" font-size="40" font-weight="800" fill="#FFB000" stroke="#fff" stroke-width="2" font-family="Arial, sans-serif">!</text>`;
      break;
    case 'miedo':
      over = `<circle cx="100" cy="100" r="68" fill="#6A8CFF" opacity=".16"/>`;
      f = sw('M56 78 Q68 62 88 66',5,brow)+sw('M112 66 Q132 62 144 78',5,brow)
        + whiteEyes(3.5)
        + `<path d="M70 132 Q100 124 130 132 Q132 152 100 154 Q68 152 70 132Z" fill="#fff" stroke="${INK}" stroke-width="4"/>`
        + sw('M72 142 Q100 137 128 142',3)+sw('M86 129 L86 152',2.5)+sw('M100 128 L100 154',2.5)+sw('M114 129 L114 152',2.5);
      extra = `<path d="M154 50 C147 63 147 70 154 73 C161 70 161 63 154 50Z" fill="${TEAR}" stroke="#2E9BFF" stroke-width="1.5"/>`
            + sw('M16 86 Q8 100 16 114',3,'#6A7BD8')+sw('M6 80 Q-4 100 6 120',3,'#6A7BD8')
            + sw('M184 86 Q192 100 184 114',3,'#6A7BD8')+sw('M194 80 Q204 100 194 120',3,'#6A7BD8');
      break;
    case 'sorpresaFeliz':
      f = sw('M54 66 Q72 50 90 62',5,brow)+sw('M110 62 Q128 50 146 66',5,brow)
        + whiteEyes(7) + cheeks(.65)
        + `<path d="M68 124 Q100 174 132 124 Q100 130 68 124Z" fill="${MOUTH}"/><path d="M84 142 Q100 156 116 142 Q100 136 84 142Z" fill="${TONGUE}"/>`;
      extra = `<polygon points="${starPts(172,40,11)}" fill="#FFD23F" class="twinkle"/><polygon points="${starPts(26,46,8)}" fill="#FFD23F" class="twinkle"/>`;
      break;
  }
  const rings = (hints||[]).map(k=>{const r=RINGS[k]; return `<ellipse class="hint-ring" cx="${r[0]}" cy="${r[1]}" rx="${r[2]}" ry="${r[3]}"/>`;}).join('');
  return `<g class="${emo==='miedo'?'tremble':''}">
    <path d="M28 222 Q28 170 100 166 Q172 170 172 222 Z" fill="${L.shirt}"/>
    ${hairBack(L)}
    <rect x="86" y="148" width="28" height="26" rx="10" fill="${L.skin}"/>
    <circle cx="32" cy="104" r="12" fill="${L.skin}"/><circle cx="168" cy="104" r="12" fill="${L.skin}"/>
    <circle cx="100" cy="100" r="68" fill="${L.skin}"/>
    ${over}
    ${hairFront(L)}
    <ellipse cx="100" cy="116" rx="6" ry="4" fill="#000" opacity=".13"/>
    ${f}${extra}${rings}
  </g>`;
}
function faceSVG(emo, look, cls, label, hints){
  return `<svg viewBox="-10 0 220 225" class="${cls||''}" ${label?`role="img" aria-label="${label}"`:'aria-hidden="true"'}>${face(emo, LOOKS[look], hints)}</svg>`;
}

/* Mimo: mascota original. Espacio 0..160 x 0..170 */
function mimoSVG(mood){
  const P='#7B5CFF', D='#5636D1', B='#C9BBFF';
  const openEyes = `<g class="blink"><ellipse cx="60" cy="86" rx="14" ry="16" fill="#fff"/><ellipse cx="100" cy="86" rx="14" ry="16" fill="#fff"/><circle cx="62" cy="89" r="8" fill="${INK}"/><circle cx="102" cy="89" r="8" fill="${INK}"/><circle cx="65" cy="85" r="3" fill="#fff"/><circle cx="105" cy="85" r="3" fill="#fff"/></g>`;
  const happyEyes = sw('M47 90 Q60 74 73 90',6)+sw('M87 90 Q100 74 113 90',6);
  const armL = `<path d="M26 104 Q10 116 14 134" stroke="${P}" stroke-width="13" fill="none" stroke-linecap="round"/>`;
  const armR = `<path d="M134 104 Q150 116 146 134" stroke="${P}" stroke-width="13" fill="none" stroke-linecap="round"/>`;
  let eyes=openEyes, mouth, arms=armL+armR, extra='';
  switch(mood){
    case 'cheer':
      eyes = happyEyes;
      mouth = `<path d="M60 104 Q80 136 100 104 Q80 110 60 104Z" fill="#3B1F5E"/><path d="M70 117 Q80 127 90 117 Q80 113 70 117Z" fill="#FF7A9A"/>`;
      arms = `<path d="M30 92 Q14 72 12 48" stroke="${P}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M130 92 Q146 72 148 48" stroke="${P}" stroke-width="13" fill="none" stroke-linecap="round"/>`;
      extra = `<polygon class="twinkle" points="${starPts(8,32,10)}" fill="#FFD23F"/><polygon class="twinkle" points="${starPts(154,30,10)}" fill="#FFD23F"/><polygon class="twinkle" points="${starPts(140,8,6)}" fill="#FF5F9E"/>`;
      break;
    case 'encourage':
      mouth = sw('M66 108 Q80 120 94 108',5);
      arms = armL + `<path d="M134 104 Q150 98 152 82" stroke="${P}" stroke-width="13" fill="none" stroke-linecap="round"/><rect x="148" y="60" width="9" height="18" rx="4.5" fill="${P}"/>`;
      extra = sw('M48 64 Q58 58 70 62',4,D)+sw('M90 62 Q102 58 112 64',4,D);
      break;
    case 'talk':
      mouth = `<ellipse class="talk-mouth" cx="80" cy="112" rx="10" ry="8" fill="#3B1F5E"/>`;
      arms = armL + `<path class="wave" d="M134 100 Q150 90 152 70" stroke="${P}" stroke-width="13" fill="none" stroke-linecap="round"/>`;
      break;
    default: // feliz con lupa de explorador
      mouth = `<path d="M64 106 Q80 126 96 106 Q80 111 64 106Z" fill="#3B1F5E"/>`;
      arms = armL + `<path d="M134 102 Q148 98 150 88" stroke="${P}" stroke-width="13" fill="none" stroke-linecap="round"/>`;
      extra = `<line x1="150" y1="86" x2="156" y2="74" stroke="#8A5A2B" stroke-width="6" stroke-linecap="round"/><circle cx="160" cy="62" r="13" fill="rgba(190,232,255,.85)" stroke="#FFB000" stroke-width="5"/><path d="M154 56 Q158 52 163 54" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  }
  return `<svg viewBox="-8 -4 180 178" class="mimo-svg" role="img" aria-label="Mimo, la mascota del juego">
    <ellipse cx="80" cy="166" rx="46" ry="5" fill="rgba(43,35,80,.14)"/>
    <path d="M80 46 Q76 26 88 16" stroke="${D}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <polygon points="${starPts(90,12,11)}" fill="#FFD23F" stroke="#F2A900" stroke-width="2"/>
    <ellipse cx="58" cy="158" rx="17" ry="9" fill="${D}"/><ellipse cx="102" cy="158" rx="17" ry="9" fill="${D}"/>
    ${arms}
    <ellipse cx="80" cy="100" rx="58" ry="56" fill="${P}"/>
    <ellipse cx="58" cy="66" rx="18" ry="9" fill="#fff" opacity=".25" transform="rotate(-28 58 66)"/>
    <ellipse cx="80" cy="132" rx="34" ry="20" fill="${B}"/>
    <path d="M44 150 Q80 162 116 150 Q118 142 112 140 Q80 150 48 140 Q42 142 44 150Z" fill="#FFD23F"/>
    ${eyes}
    <ellipse cx="42" cy="106" rx="9" ry="6" fill="${CHEEK}" opacity=".8"/><ellipse cx="118" cy="106" rx="9" ry="6" fill="${CHEEK}" opacity=".8"/>
    ${mouth}${extra}
  </svg>`;
}

/* Escenas del nivel 2. Espacio 320 x 240 */
function scene(c){
  const L = LOOKS[c.look];
  const F = (emo,look,x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${face(emo,look)}</g>`;
  switch(c.scene){
    case 'toy': return `
      <rect width="320" height="240" fill="#FFF1D6"/>
      ${[30,90,150,210,270].map(x=>`<circle cx="${x}" cy="20" r="5" fill="#FFD9A0"/><circle cx="${x+30}" cy="50" r="5" fill="#FFD9A0"/>`).join('')}
      <rect y="182" width="320" height="58" fill="#F4C48A"/>
      <ellipse cx="236" cy="66" rx="66" ry="46" fill="#fff" stroke="#D9D2FF" stroke-width="3"/>
      <circle cx="168" cy="122" r="9" fill="#fff" stroke="#D9D2FF" stroke-width="3"/><circle cx="158" cy="140" r="5" fill="#fff" stroke="#D9D2FF" stroke-width="3"/>
      <circle cx="210" cy="52" r="8" fill="#C68642"/><circle cx="238" cy="52" r="8" fill="#C68642"/>
      <circle cx="224" cy="66" r="18" fill="#C68642"/><ellipse cx="224" cy="72" rx="8" ry="6" fill="#F1C590"/>
      <circle cx="218" cy="62" r="2.5" fill="${INK}"/><circle cx="230" cy="62" r="2.5" fill="${INK}"/><circle cx="224" cy="70" r="2.5" fill="${INK}"/>
      <ellipse cx="224" cy="96" rx="14" ry="10" fill="#C68642"/>
      <text x="262" y="88" font-size="46" font-weight="800" fill="#FF5F9E" font-family="Arial, sans-serif">?</text>
      <rect x="214" y="164" width="86" height="58" rx="8" fill="#2E9BFF"/><rect x="214" y="186" width="86" height="8" fill="#FFD23F"/>
      <rect x="206" y="148" width="98" height="16" rx="6" fill="#1673CC" transform="rotate(-14 206 160)"/>
      ${F(c.emo,L,6,44,.8)}`;
    case 'drawing': return `
      <rect width="320" height="240" fill="#E3F7EC"/>
      <rect x="22" y="14" width="70" height="40" rx="6" fill="#fff" stroke="#BDE7CF" stroke-width="4"/>
      <rect y="190" width="320" height="50" fill="#C98E5E"/><rect y="190" width="320" height="8" fill="#B07444"/>
      ${F('triste',LOOKS.extra1,238,8,.36)}
      <text x="214" y="104" font-size="13" font-weight="700" fill="${INK}" font-family="Arial, sans-serif">¡Fue sin querer!</text>
      ${F(c.emo,L,0,42,.78)}
      <g transform="rotate(-10 208 160)">
        <path d="M172 122 L226 122 L218 136 L228 150 L216 164 L226 178 L172 178Z" fill="#fff" stroke="#C9C3E8" stroke-width="2"/>
        <circle cx="192" cy="142" r="10" fill="#FFD23F"/><path d="M180 176 L196 158 L212 176Z" fill="#22B573"/>
      </g>
      <g transform="rotate(12 268 160)">
        <path d="M240 122 L298 122 L298 178 L240 178 L250 164 L238 150 L248 136Z" fill="#fff" stroke="#C9C3E8" stroke-width="2"/>
        <rect x="260" y="150" width="24" height="22" fill="#2E9BFF"/><path d="M256 150 L272 134 L288 150Z" fill="#FF9230"/>
      </g>
      <rect x="178" y="200" width="40" height="8" rx="4" fill="#FF5F9E"/><rect x="226" y="204" width="40" height="8" rx="4" fill="#7B5CFF"/>`;
    case 'bench': return `
      <rect width="320" height="240" fill="#CDEFFF"/>
      <circle cx="292" cy="30" r="18" fill="#FFD23F"/>
      <rect y="150" width="320" height="90" fill="#9BDB75"/>
      ${F('feliz',LOOKS.kid1,192,92,.34)}${F('feliz',LOOKS.kid2,258,98,.34)}
      <circle cx="248" cy="150" r="10" fill="#F25C5C"/><path d="M238 150 Q248 144 258 150" stroke="#fff" stroke-width="3" fill="none"/>
      ${sw('M232 136 Q226 128 230 120',3,'#5B5480')}${sw('M266 134 Q272 126 268 118',3,'#5B5480')}
      <rect x="12" y="148" width="156" height="12" rx="5" fill="#B5743B"/>
      ${F(c.emo,L,30,62,.6)}
      <rect x="12" y="178" width="156" height="13" rx="5" fill="#C98544"/>
      <rect x="22" y="188" width="10" height="34" rx="3" fill="#8A5A2B"/><rect x="148" y="188" width="10" height="34" rx="3" fill="#8A5A2B"/>`;
    case 'gift': {
      const flags=[0,1,2,3,4,5,6,7,8].map(i=>{const x=8+i*36, cols=['#FF5F9E','#FFD23F','#2E9BFF','#22B573','#7B5CFF']; return `<polygon points="${x},${12+Math.sin(i/8*Math.PI)*14} ${x+24},${12+Math.sin((i+.66)/8*Math.PI)*14} ${x+12},${36+Math.sin((i+.33)/8*Math.PI)*14}" fill="${cols[i%5]}"/>`;}).join('');
      return `
      <rect width="320" height="240" fill="#FFEAF4"/>
      <path d="M0 10 Q160 40 320 10" stroke="#B47CFF" stroke-width="3" fill="none"/>${flags}
      <rect y="198" width="320" height="42" fill="#F7C6DD"/>
      ${F(c.emo,L,2,44,.8)}
      <rect x="206" y="150" width="92" height="64" rx="6" fill="#7B5CFF"/><rect x="245" y="150" width="14" height="64" fill="#FFD23F"/>
      <g transform="rotate(-20 250 128)"><rect x="200" y="120" width="102" height="20" rx="6" fill="#9A80FF"/><rect x="245" y="120" width="14" height="20" fill="#FFD23F"/>
      <ellipse cx="238" cy="112" rx="14" ry="9" fill="#FFD23F"/><ellipse cx="266" cy="112" rx="14" ry="9" fill="#FFD23F"/></g>
      <polygon class="twinkle" points="${starPts(222,82,10)}" fill="#FFD23F"/><polygon class="twinkle" points="${starPts(292,96,8)}" fill="#FF5F9E"/><polygon class="twinkle" points="${starPts(270,64,7)}" fill="#2E9BFF"/>`;
    }
    case 'class': return `
      <rect width="320" height="240" fill="#FFF4DC"/>
      <rect x="44" y="10" width="232" height="96" rx="8" fill="#8B5A2B"/><rect x="52" y="18" width="216" height="80" rx="4" fill="#2F5D50"/>
      <text x="160" y="52" text-anchor="middle" font-size="22" font-weight="700" fill="#fff" opacity=".92" font-family="Arial, sans-serif">Mi exposición</text>
      ${sw('M80 72 L130 72',3,'#cfe8df')}${sw('M150 80 L240 80',3,'#cfe8df')}
      <rect y="200" width="320" height="40" fill="#E7C08F"/>
      ${F(c.emo,L,90,62,.7)}
      <path d="M-6 240 Q-6 206 34 204 Q74 206 74 240Z" fill="#22B573"/><circle cx="34" cy="196" r="26" fill="#3A2A20"/>
      <path d="M246 240 Q246 206 286 204 Q326 206 326 240Z" fill="#FF9230"/><circle cx="286" cy="196" r="26" fill="#E8A93A"/>`;
  }
  return '';
}

function medalSVG(){
  return `<svg viewBox="0 0 120 150" class="mimo-svg"><path d="M36 0 L58 60 L42 66 L20 6Z" fill="#2E9BFF"/><path d="M84 0 L62 60 L78 66 L100 6Z" fill="#FF5F9E"/>
  <circle cx="60" cy="98" r="44" fill="#FFC531" stroke="#E09A00" stroke-width="6"/><circle cx="60" cy="98" r="32" fill="#FFE07A"/>
  <polygon points="${starPts(60,98,24)}" fill="#FF9230"/></svg>`;
}

