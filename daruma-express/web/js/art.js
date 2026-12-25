// Zeichnungen: Daruma, Symbole, Stempel, Landschaften. Alles als SVG im Code.
(() => {
const I = {
map:'<path d="M5 19V6m0 0 5-2 5 2 5-2v13l-5 2-5-2-5 2"/><path d="M10 4v13m5-11v13"/>',
gym:'<path d="M12 3 4 7v5c0 5 3.4 7.8 8 9 4.6-1.2 8-4 8-9V7z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
book:'<path d="M12 6.5C10 5 7 4.500 4 5v13c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V5c-3-.5-6 0-8 1.500z"/><path d="M12 6.500v13"/>',
stamp:'<path d="M9 13c1-2-1-4-1-6a4 4 0 0 1 8 0c0 2-2 4-1 6h3a2 2 0 0 1 2 2v2H4v-2a2 2 0 0 1 2-2z"/><path d="M5 21h14"/>',
shop:'<path d="M4 9h16l-1.200-5H5.200z"/><path d="M5 9v11h14V9M9.500 20v-6h5v6"/>',
sound:'<path d="M4 9.500v5h3.500L12 18V6L7.500 9.500z"/><path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',
slow:'<path d="M4 16c0-5 3-8 7-8s6 3 6 6v2zM17 13c0-2 1-3 2.500-3S21 12 20 13.500 17 16 17 16M7 16v2m7-2v2"/>',
mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21"/>',
x:'<path d="m6 6 12 12M18 6 6 18"/>', check:'<path d="m5 12.500 4.500 4.500L19 7.500"/>', lock:'<rect x="5.500" y="10.500" width="13" height="9.500" rx="2"/><path d="M8.500 10.500V8a3.500 3.500 0 0 1 7 0v2.500"/>',
pen:'<path d="m4 20 1-4.500L16 4.500l3.500 3.500L8.500 19zM14 6.500l3.500 3.500"/>', eye:'<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/>',
redo:'<path d="M19.500 12a7.500 7.500 0 1 1-2.200-5.300L20 9.500M20 4v5.500h-5.500"/>', gear:'<circle cx="12" cy="12" r="3.200"/><path d="M12 2.800v3M12 18.200v3M2.800 12h3M18.200 12h3M5.500 5.500l2.100 2.100M16.400 16.400l2.100 2.100M18.500 5.500l-2.100 2.100M7.600 16.400l-2.100 2.100"/>',
game:'<rect x="3" y="7" width="18" height="11" rx="5"/><path d="M8 10.500v4M6 12.500h4M15 11.500h.01M17.500 13.500h.01"/>', chat:'<path d="M4 5h16v11H11l-4.500 4v-4H4z"/>', list:'<path d="M8.500 6.500H20M8.500 12H20M8.500 17.500H20M4 6.500h.01M4 12h.01M4 17.500h.01"/>',
back:'<path d="M14.500 5.500 8 12l6.500 6.500"/>', next:'<path d="m9.500 5.500 6.500 6.500-6.500 6.500"/>', star:'<path d="m12 3.500 2.600 5.400 5.900.8-4.300 4.100 1 5.900-5.200-2.800-5.200 2.800 1-5.900L3.500 9.700l5.900-.8z"/>',
bolt:'<path d="M13 3 5 13.500h6L10 21l8.500-11h-6z"/>', heart:'<path d="M12 20S4 15 4 9.200A4.200 4.200 0 0 1 12 7.500 4.200 4.200 0 0 1 20 9.200C20 15 12 20 12 20z"/>', coin:'<circle cx="12" cy="12" r="8.500"/><rect x="9.200" y="9.200" width="5.600" height="5.600"/>',
amulet:'<path d="M7 9h10v11H7zM9 9l3-4 3 4M12 5V3M10 13h4M10 16h4"/>', search:'<circle cx="10.500" cy="10.500" r="6"/><path d="m15 15 5 5"/>', cal:'<rect x="4" y="5.500" width="16" height="14.500" rx="2"/><path d="M4 10h16M8.500 3.500v4M15.500 3.500v4"/>',
undo:'<path d="M8.500 5 4 9.500 8.500 14M4.500 9.500H14a5.500 5.500 0 0 1 0 11h-3"/>', trash:'<path d="M5 7h14M9.500 7V4.500h5V7M7 7l1 13h8l1-13"/>', train:'<rect x="5" y="3.500" width="14" height="14" rx="3"/><path d="M5 11h14M8.500 14.300h.01M15.500 14.300h.01M8 17.500 6 21M16 17.500l2 3.500"/>', phone:'<rect x="6.500" y="3" width="11" height="18" rx="2.500"/><path d="M10.500 18h3"/>',
};
DX.icon = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${(I[n] || '').replace(/(\d)\.(\d)00/g, '$1.$2')}</svg>`;

const COL = {red:['#d9283b','#a5152a'], gold:['#f2b41f','#c5860a'], white:['#f7f4ee','#cfc8bb'], green:['#2f9e5b','#1c7341'], blue:['#2f64d0','#1b429a'], black:['#33343f','#17181f']};
DX.colors = COL;
// Der Daruma. eyes: 0 leer, 1 linkes Auge, 2 beide. mood: calm, happy, sad, worry, sleep, fallen
DX.daruma = (o = {}) => {
  const S = DX.st?.S, c = COL[o.color || S?.color || 'red'], hat = o.hat ?? S?.hat ?? '', eyes = o.eyes ?? 2, m = o.mood || 'calm';
  const lt = c === COL.white, brow = '#1b1f3b', trim = c === COL.gold ? '#a5152a' : lt ? '#d9283b' : '#f6c445';
  const eye = (x, on) => m === 'sleep' ? `<path d="M${x-11} 78q11 9 22 0" fill="none" stroke="${brow}" stroke-width="4.500" stroke-linecap="round"/>`
    : m === 'happy' && on ? `<circle cx="${x}" cy="77" r="14.500" fill="#fff" stroke="${brow}" stroke-width="2.500"/><path d="M${x-8} 80q8-10 16 0" fill="none" stroke="${brow}" stroke-width="5" stroke-linecap="round"/>`
    : `<circle cx="${x}" cy="77" r="14.500" fill="#fff" stroke="${brow}" stroke-width="2.500"/>${on ? `<g class="pupil"><circle cx="${x}" cy="78" r="7.500" fill="${brow}"/><circle cx="${x+2.500}" cy="75" r="2.300" fill="#fff"/></g>` : ''}`;
  const mouth = {happy:'<path d="M69 106q11 13 22 0z" fill="#7d1322" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/>', sad:'<path d="M71 112q9-9 18 0" fill="none" stroke="#1b1f3b" stroke-width="4" stroke-linecap="round"/>', fallen:'<path d="M71 112q9-9 18 0" fill="none" stroke="#1b1f3b" stroke-width="4" stroke-linecap="round"/>', worry:'<path d="M69 109q5-5 9 0t9 0" fill="none" stroke="#1b1f3b" stroke-width="4" stroke-linecap="round"/>'}[m] || '<path d="M72 108q8 5 16 0" fill="none" stroke="#1b1f3b" stroke-width="4" stroke-linecap="round"/>';
  const brows = m === 'sad' || m === 'worry' || m === 'fallen' ? `<path d="M40 60q12-15 27-9M120 60q-12-15-27-9" fill="none" stroke="${brow}" stroke-width="7" stroke-linecap="round"/>` : `<path d="M38 52q14-13 32 3M122 52q-14-13-32 3" fill="none" stroke="${brow}" stroke-width="8" stroke-linecap="round"/>`;
  const H = {'h:band':`<path d="M22 42q58-26 116 0l-3 13q-55-24-110 0z" fill="#fff" stroke="#d8d8e0"/><circle cx="80" cy="36" r="6.500" fill="#d9283b"/><path d="M136 44l18-9-4 13 6 8-20-3z" fill="#fff" stroke="#d8d8e0"/>`, 'h:straw':`<path d="M8 42Q80 6 152 42Q80 56 8 42z" fill="#e0b465"/><path d="M44 32Q80-22 116 32Q80 42 44 32z" fill="#eec77e"/><path d="M44 32Q80 42 116 32l1-7Q80 34 43 25z" fill="#a5152a"/>`, 'h:cap':`<path d="M30 34Q34 2 80 2t50 32q-50-14-100 0z" fill="#22305f"/><path d="M28 34q52-16 104 0l-2 10q-50-14-100 0z" fill="#f6c445"/><path d="M34 44q46-16 92 0-20 10-46 10T34 44z" fill="#111733"/><circle cx="80" cy="16" r="6" fill="#f6c445"/>`, 'h:cat':`<path d="M26 44 24 4l36 20zM134 44l2-40-36 20z" fill="${c[1]}"/><path d="M32 34 31 15l17 10zM128 34l1-19-17 10z" fill="#f7a8b4"/>`, 'h:crown':`<path d="M44 30 40-4l22 16L80-10l18 22 22-16-4 34q-36-12-72 0z" fill="#f6c445" stroke="#c5860a" stroke-width="2"/><circle cx="80" cy="14" r="5" fill="#d9283b"/>`}[hat] || '';
  return `<svg class="daruma ${m} ${o.cls || ''}" viewBox="-4 -14 168 176" role="img" aria-label="Daruma"><ellipse class="shade" cx="80" cy="154" rx="56" ry="6" fill="#000" opacity=".13"/><g class="body">
  <path d="M80 14C122 14 150 44 150 90c0 40-22 64-70 64S10 130 10 90C10 44 38 14 80 14z" fill="${c[0]}"/><path d="M150 90c0 40-22 64-70 64S10 130 10 90c0-3 0-6 .4-9 3 36 26 57 69.600 57s66.600-21 69.600-57c.4 3 .4 6 .4 9z" fill="${c[1]}"/>
  <path d="M80 36c28-9 54 8 54 40 0 28-20 46-54 46S26 104 26 76c0-32 26-49 54-40z" fill="#fde3c8"/>
  ${brows}${eye(57, eyes > 0)}${eye(103, eyes > 1)}
  ${m === 'happy' ? '<ellipse cx="42" cy="97" rx="8" ry="5" fill="#f59a92" opacity=".8"/><ellipse cx="118" cy="97" rx="8" ry="5" fill="#f59a92" opacity=".8"/>' : ''}<path d="M76 94q4 4 8 0" fill="none" stroke="#c9906a" stroke-width="3" stroke-linecap="round"/>${mouth}
  <path d="M30 128q12 14 26 17M130 128q-12 14-26 17" fill="none" stroke="${trim}" stroke-width="4.500" stroke-linecap="round"/><path d="M80 128v18M71 134h18M73 142h14" stroke="${trim}" stroke-width="4" stroke-linecap="round" fill="none"/>
  ${H}</g></svg>`.replace(/(\.\d)00/g, '$1');
};
// Stempelmotive, einfarbig (currentColor)
const M = {
torii:'<path d="M14 24q36 8 72 0l2 9q-38 7-76 0zM22 44h56v7H22zM27 36h8v48h-8zM65 36h8v48h-8zM46 34h8v11h-8z"/>',
leaf:'<path d="M50 14c24 14 30 40 0 66-30-26-24-52 0-66z"/><path d="M50 30v58" stroke="#fff" stroke-width="4"/>',
train:'<path d="M18 26q0-8 10-8h44q10 0 10 8v40q0 8-8 8H26q-8 0-8-8zM30 78l-8 10h10l6-10zM70 78l8 10H68l-6-10z"/><path d="M25 28h22v18H25zM53 28h22v18H53z" fill="#fff"/><circle cx="30" cy="60" r="4" fill="#fff"/><circle cx="70" cy="60" r="4" fill="#fff"/>',
plane:'<path d="M46 12q4-6 8 0l3 26 31 18v8L57 55l-2 20 10 8v5l-15-4-15 4v-5l10-8-2-20-31 9v-8l31-18z"/>',
sun:'<circle cx="50" cy="50" r="19"/><path d="M47 10h6v14h-6zM47 76h6v14h-6zM10 47h14v6H10zM76 47h14v6H76zM20 24l4-4 10 10-4 4zM66 70l4-4 10 10-4 4zM76 20l4 4-10 10-4-4zM30 66l4 4-10 10-4-4z"/>',
fish:'<path d="M12 50q20-28 48-20 10 4 16 12l14-12v40L76 58q-6 8-16 12-28 8-48-20z"/><circle cx="30" cy="46" r="4" fill="#fff"/>',
castle:'<path d="M50 10 30 26h40zM36 26h28v10H36zM22 46l12-12h32l12 12zM30 46h40v12H30zM14 70l14-14h44l14 14zM22 70h56v18H22z"/><path d="M45 74h10v14H45z" fill="#fff"/>',
wave:'<path d="M8 74q6-46 44-50 26-1 32 20-10-10-22-6-14 5-10 20 4 14 22 14 10 0 18-6v18H8z"/><circle cx="82" cy="26" r="6"/>',
bridge:'<path d="M8 62q42-44 84 0v10Q50 34 8 72zM20 46h5v30h-5zM47 28h6v30h-6zM75 46h5v30h-5zM8 80h84v5H8z"/>',
tower:'<path d="M48 8h4v12l6 20 8 28 10 20H62l-6-14H44l-6 14H24l10-20 8-28 6-20z"/><path d="M41 44h18v5H41z" fill="#fff"/>',
snow:'<path d="M47 8h6v84h-6zM12 32l3-5 73 42-3 5zM85 27l3 5-73 42-3-5z"/><path d="m50 24-12-10 4-4 8 7 8-7 4 4zM50 76l12 10-4 4-8-7-8 7-4-4z"/>',
windmill:'<path d="M40 48h20l8 42H32zM50 40 20 14l10-5 22 28zM50 40l26-30 5 10-28 22zM50 40l30 26-10 5-22-28zM50 40 24 70l-5-10 28-22z"/>',
dog:'<path d="M28 34 26 12l20 12h8l20-12-2 22q8 12 4 26-6 24-26 24T24 60q-4-14 4-26z"/><circle cx="38" cy="46" r="4" fill="#fff"/><circle cx="62" cy="46" r="4" fill="#fff"/><path d="M44 60h12l-6 8z" fill="#fff"/>',
panda:'<circle cx="26" cy="26" r="13"/><circle cx="74" cy="26" r="13"/><circle cx="50" cy="52" r="34" fill="none" stroke="currentColor" stroke-width="5"/><ellipse cx="36" cy="48" rx="8" ry="11"/><ellipse cx="64" cy="48" rx="8" ry="11"/><path d="M43 62h14l-7 8z"/>',
game:'<path d="M26 30h48q18 0 18 24t-12 24q-8 0-14-12H34Q28 78 20 78 8 78 8 54t18-24z"/><path d="M28 42h6v7h7v6h-7v7h-6v-7h-7v-6h7z" fill="#fff"/><circle cx="66" cy="46" r="4" fill="#fff"/><circle cx="75" cy="55" r="4" fill="#fff"/>',
lantern:'<path d="M38 10h24v8H38zM30 18h40q14 30 0 58H30q-14-28 0-58zM38 76h24v7H38zM47 83h6v9h-6z"/><path d="M24 34h52M21 47h58M24 60h52" stroke="#fff" stroke-width="3"/>',
owl:'<path d="M22 14q28 12 56 0 8 74-28 76-36-2-28-76z"/><circle cx="38" cy="38" r="10" fill="#fff"/><circle cx="62" cy="38" r="10" fill="#fff"/><circle cx="38" cy="38" r="4"/><circle cx="62" cy="38" r="4"/><path d="M46 48h8l-4 8z" fill="#fff"/>',
ship:'<path d="M12 60h76l-12 24H24zM30 42h40v14H30zM40 28h22v11H40zM46 14h9v11h-9z"/><path d="M36 46h6v6h-6zM47 46h6v6h-6zM58 46h6v6h-6z" fill="#fff"/>',
buddha:'<circle cx="50" cy="28" r="14"/><path d="M42 12q8-8 16 0zM34 44h32q12 6 14 28 12 2 12 14H8q0-12 12-14 2-22 14-28z"/><path d="M36 70h28" stroke="#fff" stroke-width="4"/>',
fuji:'<path d="M6 82 38 28q12-6 24 0l32 54z"/><path d="M38 28q12-6 24 0l8 14-7-3-6 7-7-8-7 8-6-7-7 3z" fill="#fff"/><circle cx="80" cy="22" r="8"/>',
onsen:'<path d="M16 54q34 16 68 0 6 32-34 32T16 54z"/><path d="M34 46q-8-9 0-17t0-17M50 48q-8-9 0-17t0-19M66 46q-8-9 0-17t0-17" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>',
pagoda:'<path d="M48 4h4v12h-4zM50 14 26 30h48zM36 30h28v8H36zM50 34 20 52h60zM32 52h36v8H32zM50 56 14 74h72zM28 74h44v14H28z"/>',
bowl:'<path d="M12 48h76q-2 26-24 34v6H36v-6Q14 74 12 48z"/><path d="M58 44 78 8M68 44 90 14" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M24 40q8-10 16 0 8-10 16 0" fill="none" stroke="currentColor" stroke-width="5"/>',
deer:'<path d="M34 40Q18 34 20 10l8 14 2-12 8 24h24l8-24 2 12 8-14q2 24-14 30l-4 26q-4 18-12 18t-12-18z"/><circle cx="43" cy="52" r="3.500" fill="#fff"/><circle cx="57" cy="52" r="3.500" fill="#fff"/>',
peach:'<path d="M50 86C16 76 10 44 26 30q12-10 24 4 12-14 24-4c16 14 10 46-24 56z"/><path d="M50 34q-8 20 0 44" stroke="#fff" stroke-width="4" fill="none"/><path d="M50 30q4-18 22-18-4 16-22 18z"/>',
crane:'<path d="M8 40 40 50 28 12l26 34 38-20-24 34-4 26-14-18-14 6 4-16z"/>',
apple:'<path d="M50 32q24-14 34 8 4 26-20 46-7 4-14 0-7 4-14 0-24-20-20-46 10-22 34-8zM48 30q-2-14 10-20 2 12-6 20z"/>',
star:'<path d="m50 8 12 30 32 2-25 20 9 32-28-18-28 18 9-32L6 40l32-2z"/>',
penguin:'<path d="M50 8c22 0 26 24 26 46 0 24-10 34-26 34S24 78 24 54C24 32 28 8 50 8z"/><path d="M50 34c14-10 18 8 16 24-2 16-8 22-16 22s-14-6-16-22c-2-16 2-34 16-24z" fill="#fff"/><circle cx="42" cy="26" r="3" fill="#fff"/><circle cx="58" cy="26" r="3" fill="#fff"/><path d="M45 32h10l-5 7zM32 86h14v6H32zM54 86h14v6H54z"/>',
bear:'<circle cx="26" cy="24" r="12"/><circle cx="74" cy="24" r="12"/><path d="M50 14c26 0 36 18 36 38S74 88 50 88 14 72 14 52s10-38 36-38z"/><circle cx="37" cy="44" r="4" fill="#fff"/><circle cx="63" cy="44" r="4" fill="#fff"/><ellipse cx="50" cy="62" rx="13" ry="10" fill="#fff"/><path d="M45 58h10l-5 6z"/>',
palm:'<path d="M48 40q8 24 2 50h-9q8-26 1-48z"/><path d="M46 38Q24 14 8 38q18-6 38 2zM46 38Q34 8 60 8 50 20 48 38zM46 38q28-26 46 2-22-8-44 2zM46 40q26 0 30 28-12-20-30-26zM44 40Q18 44 20 68q8-18 26-26z"/>',
volcano:'<path d="M8 86 36 44h28l28 42z"/><path d="M44 38q-14-4-8-14 2-12 14-10 14-4 16 8 10 10-6 16z"/><path d="m44 44 4 18 4-8 4 14 2-24z" fill="#fff"/>',
tree:'<path d="M50 6 26 36h10L18 60h14L12 80h32v12h12V80h32L68 60h14L64 36h10z"/>',
lion:'<circle cx="50" cy="50" r="38"/><circle cx="50" cy="52" r="25" fill="#fff"/><circle cx="40" cy="46" r="4"/><circle cx="60" cy="46" r="4"/><path d="M43 55h14l-7 7zM38 64h24q-2 10-12 10T38 64z"/>',
};
DX.motif = n => `<g fill="currentColor">${M[n] || M.sun}</g>`;
DX.stampSvg = (u, got) => {
  const info = DX.stationInfo[u.id], name = DX.plain(u.st), rot = got ? (u.i * 47 % 17) - 8 : 0, col = DX.lines.find(l => l.id === u.line).color, shape = u.i % 3;
  const ring = shape === 0 ? '<circle cx="80" cy="80" r="74"/><circle cx="80" cy="80" r="67" stroke-width="2"/>' : shape === 1 ? '<path d="M80 5q10 0 16 5 8 5 18 5 8 1 13 9 4 8 12 13 8 5 8 14-1 10 3 18 4 9 0 18-5 8-4 18 1 9-7 15-8 4-12 13-4 8-14 10-9 0-17 6-8 6-16 6t-16-6q-8-6-17-6-10-2-14-10-4-9-12-13-8-6-7-15 1-10-4-18-4-9 0-18 4-8 3-18 0-9 8-14 8-5 12-13 5-8 13-9 10 0 18-5 6-5 16-5z"/>' : '<rect x="8" y="8" width="144" height="144" rx="26"/><rect x="15" y="15" width="130" height="130" rx="20" stroke-width="2"/>';
  return `<svg class="stamp ${got ? 'got' : 'empty'}" viewBox="0 0 160 160" style="color:${col};--rot:${rot}deg" role="img" aria-label="Stempel ${u.ro}"><g fill="none" stroke="currentColor" stroke-width="5" ${got ? '' : 'stroke-dasharray="7 8" opacity=".35"'}>${ring}</g>${got ? `<g transform="translate(43 20) scale(.74)">${DX.motif(info.m)}</g><text x="80" y="119" text-anchor="middle" font-size="${name.length > 6 ? 13 : name.length > 4 ? 17 : 24}" font-weight="800" fill="currentColor">${name}</text><text x="80" y="136" text-anchor="middle" font-size="11" font-weight="800" fill="currentColor">${got}</text>` : `<text x="80" y="92" text-anchor="middle" font-size="${name.length > 6 ? 14 : name.length > 4 ? 19 : 30}" font-weight="800" fill="currentColor" opacity=".4">${name}</text>`}</svg>`.replace(/(\.\d)00/g, '$1');
};
// Reiseplakat je Strecke
DX.poster = line => {
  const P = {
    hi:['#f7b7a3','#e8604c','#fff1d6',`<path d="M0 190 Q90 150 190 178 T420 168 T640 184V260H0z" fill="#c23a45"/><g transform="translate(420 40) scale(1.7)" color="#8d1e2f">${DX.motif('torii')}</g>`],
    ka:['#a9dcf5','#2f8fcf','#ffffff',`<path d="M0 200 120 110l70 60 90-100 110 110 70-50 180 90v60H0z" fill="#e9f6fd"/><path d="M0 214q160-30 320-6t320-8v60H0z" fill="#0a5f9c"/>`],
    ya:['#c9ecc8','#59b368','#ffe07a',`<path d="M0 260V170h40v-40h46v50h30v-80h54v90h40v-50h60v60h34V84h22V60h8v24h22v96h40v-50h64v60h30v-36h60v26h90v80z" fill="#1f6f36"/>`],
    to:['#ffd9a8','#ef8a2c','#fff3df',`<path d="M120 210 290 62q30-16 60 0l180 148z" fill="#3b4b7a"/><path d="M290 62q30-16 60 0l44 37-24-6-22 16-28-18-26 18-22-14-26 8z" fill="#fff"/><path d="M0 206q160-24 320-4t320-6v64H0z" fill="#a8480a"/>`],
    sa:['#ffd2d9','#3f6bd6','#fff',`<path d="M0 206q160-24 320-4t320-6v64H0z" fill="#173c94"/><g transform="translate(400 24) scale(1.8)" color="#17306f">${DX.motif('castle')}</g>`],
    no:['#d9c9f2','#7c55b8','#fff',`<path d="M0 190q100-60 220-24t200-20 220 40v74H0z" fill="#fff"/><g transform="translate(440 50) scale(1.1)" color="#3d2468">${DX.motif('tree')}</g><g transform="translate(520 80) scale(.8)" color="#3d2468">${DX.motif('tree')}</g>`],
    ky:['#bdeee4','#1aa193','#ffdf6b',`<path d="M0 206q160-24 320-4t320-6v64H0z" fill="#00655c"/><g transform="translate(410 34) scale(1.7)" color="#064740">${DX.motif('volcano')}</g>`],
    sh:['#f6cfe0','#c14a86','#fff4dc',`<path d="M0 206q160-24 320-4t320-6v64H0z" fill="#7c1f50"/><g transform="translate(400 30) scale(1.7)" color="#5c1239">${DX.motif('onsen')}</g>`]}[line];
  return `<svg class="scene" viewBox="0 0 640 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="640" height="260" fill="${P[0]}"/><circle cx="330" cy="112" r="66" fill="${P[2]}"/>${P[3]}<g class="railtrain"><rect y="233" width="3000" height="5" x="-1000" fill="#1b1f3b"/><g class="tr">${[0,1,2].map(i => `<g transform="translate(${i * 92} 0)"><rect x="4" y="200" width="86" height="30" rx="${i === 2 ? 12 : 5}" fill="#fff"/><rect x="4" y="219" width="86" height="6" fill="${P[1]}"/>${[14,34,54].map(x => `<rect x="${x}" y="205" width="14" height="10" rx="2" fill="#1b1f3b"/>`).join('')}<circle cx="22" cy="232" r="4.500" fill="#1b1f3b"/><circle cx="70" cy="232" r="4.500" fill="#1b1f3b"/></g>`).join('')}</g></g></svg>`.replace(/(\.\d)00/g, '$1');
};
})();
