const INK = '#22190F';
function defs(k){
  return `<defs>
  <pattern id="h1${k}" width="3.6" height="3.6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
    <rect width="3.6" height="3.6" fill="none"/><line x1="0" y1="0" x2="0" y2="3.6" stroke="${INK}" stroke-width=".95"/>
  </pattern>
  <pattern id="h2${k}" width="3.2" height="3.2" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
    <line x1="0" y1="0" x2="0" y2="3.2" stroke="${INK}" stroke-width=".9"/>
  </pattern>
  <pattern id="h3${k}" width="1.9" height="1.9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
    <line x1="0" y1="0" x2="0" y2="1.9" stroke="${INK}" stroke-width="1.05"/>
  </pattern>
  <pattern id="hx${k}" width="4.2" height="4.2" patternUnits="userSpaceOnUse">
    <path d="M0 0H4.2M0 0V4.2" stroke="${INK}" stroke-width=".8"/>
  </pattern>
  <filter id="rg${k}" x="-8%" y="-8%" width="116%" height="116%">
    <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="${k}" result="n"/>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="1.7" xChannelSelector="R" yChannelSelector="G"/>
  </filter>
</defs>`;
}
const S = (k, body, vb='0 0 300 300') =>
  `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke-linecap="round" stroke-linejoin="round">${defs(k)}<g filter="url(#rg${k})">${body}</g></svg>`;

/* 1 — THE SHOPFRONT : a shop facade */
const shopfront = S(1, `
 <path d="M24 252H276" stroke="${INK}" stroke-width="2.6"/>
 <path d="M24 258H276" stroke="${INK}" stroke-width="1"/>
 <rect x="64" y="112" width="172" height="140" fill="url(#h1)" stroke="${INK}" stroke-width="2.4"/>
 <rect x="226" y="112" width="10" height="140" fill="url(#h3)" stroke="${INK}" stroke-width="1.6"/>
 <rect x="52" y="98" width="196" height="16" fill="url(#h3)" stroke="${INK}" stroke-width="2.4"/>
 <rect x="56" y="114" width="188" height="4" fill="${INK}"/>
 <rect x="84" y="126" width="132" height="26" fill="url(#h2)" stroke="${INK}" stroke-width="2"/>
 <path d="M92 134H208M92 141H180" stroke="${INK}" stroke-width="1.6"/>
 <path d="M64 158H236L231 188H69Z" fill="url(#h1)" stroke="${INK}" stroke-width="2.2"/>
 <path d="M69 188q8 9 16 0q8 9 16 0q8 9 16 0q8 9 16 0q8 9 16 0q8 9 16 0q8 9 16 0q8 9 16 0q8 9 16 0" stroke="${INK}" stroke-width="2.2"/>
 <path d="M90 158v30M116 158v30M142 158v30M168 158v30M194 158v30M220 158v30" stroke="${INK}" stroke-width="1.5"/>
 <rect x="80" y="198" width="46" height="54" fill="url(#h2)" stroke="${INK}" stroke-width="2.2"/>
 <rect x="86" y="204" width="34" height="18" fill="${INK}" opacity=".55"/>
 <circle cx="118" cy="228" r="2.6" fill="${INK}"/>
 <rect x="142" y="198" width="76" height="44" fill="url(#hx1)" stroke="${INK}" stroke-width="2.2"/>
 <path d="M180 198v44M142 220h76" stroke="${INK}" stroke-width="2"/>
 <path d="M142 198h76v44h-76z" fill="url(#h1)" opacity=".35"/>
 <path d="M64 252h172" stroke="${INK}" stroke-width="2.4"/>
 <path d="M74 246h152" stroke="${INK}" stroke-width="1.2"/>`);

/* 2 — THE READER : an open book, a lens */
const reader = S(2, `
 <path d="M150 200c-34-13-62-9-96 6v46c34-15 62-19 96-6z" fill="url(#h1)" stroke="${INK}" stroke-width="2.4"/>
 <path d="M150 200c34-13 62-9 96 6v46c-34-15-62-19-96-6z" fill="url(#h1)" stroke="${INK}" stroke-width="2.4"/>
 <path d="M150 200v52" stroke="${INK}" stroke-width="2.6"/>
 <path d="M68 220h66M68 229h66M68 238h48M166 220h66M166 229h66M166 238h48" stroke="${INK}" stroke-width="1.3"/>
 <path d="M54 214h-14M54 226h-18" stroke="${INK}" stroke-width="1.2"/>
 <circle cx="186" cy="132" r="38" fill="url(#hx2)" stroke="${INK}" stroke-width="3"/>
 <circle cx="186" cy="132" r="38" fill="#F7F0DE" opacity=".6"/>
 <circle cx="186" cy="132" r="30" stroke="${INK}" stroke-width="1"/>
 <path d="M163 116q9-9 20-11" stroke="#F7F0DE" stroke-width="5" opacity=".95"/>
 <path d="M212 160l26 27" stroke="${INK}" stroke-width="6.5"/>
 <path d="M212 160l26 27" stroke="#F7F0DE" stroke-width="2" opacity=".55"/>
 <path d="M148 150c-12-4-24-4-34 0M148 150c-4-10 2-18 12-20" stroke="${INK}" stroke-width="1.6"/>
`);

/* 3 — THE TRACKER : a ledger, stamped */
const tracker = S(3, `
 <rect x="68" y="84" width="164" height="156" fill="url(#h1)" stroke="${INK}" stroke-width="2.6"/>
 <rect x="68" y="84" width="18" height="156" fill="url(#h3)" stroke="${INK}" stroke-width="2"/>
 <path d="M86 84v156" stroke="${INK}" stroke-width="1.6"/>
 <rect x="96" y="94" width="126" height="16" fill="${INK}" opacity=".82"/>
 <path d="M96 126h126M96 141h126M96 156h126M96 171h126M96 186h126M96 201h126M96 216h126" stroke="${INK}" stroke-width="1.4"/>
 <path d="M158 122v102" stroke="${INK}" stroke-width="1.6"/>
 <path d="M104 133h30M104 148h22M104 163h34M104 178h26M104 193h30M104 208h18" stroke="${INK}" stroke-width="2.4"/>
 <g transform="rotate(-12 186 200)">
   <ellipse cx="186" cy="200" rx="52" ry="27" stroke="${INK}" stroke-width="2.8"/>
   <ellipse cx="186" cy="200" rx="43" ry="19" stroke="${INK}" stroke-width="1.1"/>
   <path d="M172 202h28M180 194h12M180 210h12" stroke="${INK}" stroke-width="1.6"/>
 </g>
 <path d="M214 240v18l-9-6-9 6v-18" fill="url(#h3)" stroke="${INK}" stroke-width="2"/>`);

/* 4 — THE WATCHER : a light, and its beam */
const watcher = S(4, `
 <path d="M28 254c34-14 66-4 96-12 30-8 58-6 84 4 20 8 44 6 64 8" stroke="${INK}" stroke-width="2.4"/>
 <path d="M40 262c32-10 60-4 88-10 28-6 56-4 80 4 18 6 40 4 58 6" stroke="${INK}" stroke-width="1.2"/>
 <path d="M118 240l10-142h44l10 142z" fill="url(#h1)" stroke="${INK}" stroke-width="2.6"/>
 <path d="M128 98h44l2 22h-48z" fill="url(#h3)"/>
 <path d="M126 140h48l2 20h-52z" fill="url(#h3)"/>
 <path d="M124 182h52l2 20h-56z" fill="url(#h3)"/>
 <rect x="118" y="86" width="64" height="12" fill="url(#h3)" stroke="${INK}" stroke-width="2.4"/>
 <path d="M118 86v-12M182 86v-12" stroke="${INK}" stroke-width="2"/>
 <rect x="132" y="58" width="36" height="28" fill="url(#hx4)" stroke="${INK}" stroke-width="2.4"/>
 <path d="M132 72h36" stroke="${INK}" stroke-width="1.6"/>
 <path d="M126 58l24-16 24 16z" fill="url(#h3)" stroke="${INK}" stroke-width="2.4"/>
 <path d="M150 42v-10" stroke="${INK}" stroke-width="2.4"/>
 <circle cx="150" cy="30" r="3" fill="${INK}"/>
 <path d="M168 64l96-30v22z" fill="url(#h2)" opacity=".9" stroke="${INK}" stroke-width="1.6"/>
 <path d="M168 82l96 22v-22z" fill="url(#h2)" opacity=".9" stroke="${INK}" stroke-width="1.6"/>
 <path d="M132 64l-44-22v16z" fill="url(#h2)" opacity=".55" stroke="${INK}" stroke-width="1.2"/>
 <path d="M132 82l-44 16v-16z" fill="url(#h2)" opacity=".55" stroke="${INK}" stroke-width="1.2"/>`);

/* 5 — THE AGENT : an automaton with tools */
const agent = S(5, `
 <rect x="112" y="244" width="76" height="10" fill="url(#h3)" stroke="${INK}" stroke-width="2.2"/>
 <path d="M128 214l-6 30M172 214l6 30" stroke="${INK}" stroke-width="5"/>
 <rect x="106" y="130" width="88" height="86" rx="3" fill="url(#h1)" stroke="${INK}" stroke-width="2.6"/>
 <rect x="170" y="130" width="24" height="86" fill="url(#h3)" stroke="${INK}" stroke-width="2"/>
 <rect x="120" y="148" width="50" height="30" fill="#F7F0DE" stroke="${INK}" stroke-width="2"/>
 <path d="M126 157h38M126 164h30M126 171h20" stroke="${INK}" stroke-width="1.6"/>
 <circle cx="112" cy="136" r="2.6" fill="${INK}"/><circle cx="188" cy="136" r="2.6" fill="${INK}"/>
 <circle cx="112" cy="210" r="2.6" fill="${INK}"/><circle cx="188" cy="210" r="2.6" fill="${INK}"/>
 <circle cx="150" cy="110" r="17" fill="url(#h2)" stroke="${INK}" stroke-width="2.6"/>
 <circle cx="150" cy="110" r="6" fill="${INK}"/>
 <path d="M150 93v-11" stroke="${INK}" stroke-width="2.4"/><circle cx="150" cy="79" r="3.4" fill="${INK}"/>
 <path d="M106 148l-24 22-4 22" stroke="${INK}" stroke-width="5"/>
 <path d="M78 190l-10 22 10 6 10-22z" fill="url(#h3)" stroke="${INK}" stroke-width="2"/>
 <path d="M68 212q-12 4-10 14t14 8" stroke="${INK}" stroke-width="4"/>
 <path d="M194 148l24 22 4 22" stroke="${INK}" stroke-width="5"/>
 <g transform="translate(222 198)">
   <circle r="13" fill="url(#h1)" stroke="${INK}" stroke-width="2.2"/>
   <circle r="5" fill="#F7F0DE" stroke="${INK}" stroke-width="1.6"/>
   <path d="M0 -19v6M0 19v-6M-19 0h6M19 0h-6M-13 -13l4 4M13 13l-4-4M13 -13l-4 4M-13 13l4-4" stroke="${INK}" stroke-width="3"/>
 </g>
 <path d="M96 232h108" stroke="${INK}" stroke-width="1.2"/>`);


/* 6 — THE SET : five plates standing in an open case */
const set = S(6, `
 <path d="M20 268H280" stroke="${INK}" stroke-width="2.4"/>
 <path d="M46 200 L254 200 L242 262 L58 262 Z" fill="url(#h3)" stroke="${INK}" stroke-width="2.4"/>
 <path d="M52 214H248" stroke="${INK}" stroke-width="1.4"/>
 <path d="M74 262 L86 244 M226 262 L214 244" stroke="${INK}" stroke-width="1.6"/>
 <g>
  <g transform="rotate(-7 92 246)"><rect x="76" y="132" width="34" height="112" fill="url(#h2)" stroke="${INK}" stroke-width="2"/></g>
  <g transform="rotate(-3.5 130 246)"><rect x="114" y="124" width="34" height="120" fill="url(#h1)" stroke="${INK}" stroke-width="2"/></g>
  <g transform="rotate(0 168 246)"><rect x="152" y="118" width="34" height="126" fill="url(#h2)" stroke="${INK}" stroke-width="2"/></g>
  <g transform="rotate(3.5 206 246)"><rect x="190" y="124" width="34" height="120" fill="url(#h1)" stroke="${INK}" stroke-width="2"/></g>
 </g>
 <g>
  <rect x="196" y="104" width="76" height="140" fill="url(#hx1)" stroke="${INK}" stroke-width="2.6"/>
  <rect x="206" y="116" width="56" height="10" fill="url(#h3)" stroke="${INK}" stroke-width="1.6"/>
  <circle cx="216" cy="146" r="4.6" stroke="${INK}" stroke-width="2"/>
  <circle cx="234" cy="146" r="4.6" stroke="${INK}" stroke-width="2"/>
  <circle cx="252" cy="146" r="4.6" stroke="${INK}" stroke-width="2"/>
  <circle cx="225" cy="164" r="4.6" stroke="${INK}" stroke-width="2"/>
  <circle cx="243" cy="164" r="4.6" stroke="${INK}" stroke-width="2"/>
  <path d="M210 186H258M210 196H246M210 206H252M210 216H238" stroke="${INK}" stroke-width="1.6"/>
  <path d="M210 228H258" stroke="${INK}" stroke-width="2.4"/>
 </g>
`);

export const ART = { shopfront, reader, tracker, watcher, agent, set };

/* ---------- embossed / foil seal ---------- */
export function seal({label='FOUR PROOFS', foil=false, k='s'}){
  const gid = 'g'+k;
  const defsS = `<defs>
    <linearGradient id="${gid}" x1="0" y1="0" x2="0.25" y2="1">
      ${foil
        ? `<stop offset="0" stop-color="#6B4A16"/><stop offset=".16" stop-color="#C9A45C"/><stop offset=".32" stop-color="#FFF3CC"/><stop offset=".5" stop-color="#A9812E"/><stop offset=".68" stop-color="#F2E0B0"/><stop offset=".84" stop-color="#8A6626"/><stop offset="1" stop-color="#5E3F12"/>`
        : `<stop offset="0" stop-color="#F3E9D1"/><stop offset=".5" stop-color="#EADFC4"/><stop offset="1" stop-color="#DFD0AE"/>`}
    </linearGradient>
  </defs>`;
  const txt = (y, fill, op) => `<text x="100" y="${y}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" letter-spacing="2.4" fill="${fill}" opacity="${op}">${label}</text>`;
  return `<svg viewBox="0 0 200 74" xmlns="http://www.w3.org/2000/svg">${defsS}
    <ellipse cx="100" cy="37" rx="97" ry="35" fill="url(#${gid})"/>
    <ellipse cx="100" cy="37" rx="97" ry="35" fill="none" stroke="${foil?'rgba(60,40,10,.55)':'rgba(28,20,9,.20)'}" stroke-width="1.2"/>
    <ellipse cx="100" cy="37" rx="97" ry="35" fill="none" stroke="rgba(255,255,255,.65)" stroke-width="1" transform="translate(0,1.4)" opacity="${foil?.5:.9}"/>
    <ellipse cx="100" cy="37" rx="87" ry="26" fill="none" stroke="${foil?'rgba(70,46,12,.45)':'rgba(28,20,9,.24)'}" stroke-width=".9" stroke-dasharray="3 3"/>
    ${foil?'':txt(41,'rgba(255,255,255,.9)',1)}
    ${txt(39.6, foil?'#2A1D08':'rgba(46,34,18,.72)',1)}
  </svg>`;
}
