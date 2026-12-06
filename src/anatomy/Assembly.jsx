import React, { memo, useRef } from 'react';

// The face artwork uses the same 340 × 200 work surface on every cartridge.
// Project the top, front and right faces from that surface so their seams meet.
const width = 340;
const depth = 200;
const top = 'matrix(.98 .24 -.61 .49 195 179)';
const front = 'matrix(.98 .24 0 1 73 277)';
const right = 'matrix(.61 -.49 0 1 406.2 358.6)';
const pins = [12, 328].flatMap(x => [12, 188].map(y => [x, y]));
const repeat = (count, draw) => Array.from({ length: count }, (_, i) => draw(i));

function Definitions() {
  return <defs>
    <linearGradient id="da-metal" x2=".85" y2="1" gradientUnits="objectBoundingBox">
      <stop stopColor="#7c7c7c"/><stop offset=".28" stopColor="#424242"/><stop offset=".74" stopColor="#303030"/><stop offset="1" stopColor="#666"/>
    </linearGradient>
    <linearGradient id="da-edge"><stop stopColor="#555"/><stop offset=".36" stopColor="#303030"/><stop offset=".82" stopColor="#454545"/><stop offset="1" stopColor="#666"/></linearGradient>
    <linearGradient id="da-cast" x2=".22" y2="1"><stop stopColor="#080808" stopOpacity=".9"/><stop offset=".65" stopColor="#111" stopOpacity=".34"/><stop offset="1" stopColor="#111" stopOpacity="0"/></linearGradient>
    <linearGradient id="da-polish" x2="1" y2=".25"><stop stopColor="#fff" stopOpacity=".34"/><stop offset=".45" stopColor="#eee" stopOpacity=".04"/><stop offset=".8" stopColor="#fff" stopOpacity=".15"/><stop offset="1" stopColor="#777" stopOpacity="0"/></linearGradient>
    <linearGradient id="da-photo-wash"><stop stopColor="#151110" stopOpacity=".86"/><stop offset=".65" stopColor="#563226" stopOpacity=".2"/><stop offset="1" stopColor="#a85a34" stopOpacity=".27"/></linearGradient>
    <radialGradient id="da-shadow"><stop stopColor="#000" stopOpacity=".76"/><stop offset="1" stopColor="#000" stopOpacity="0"/></radialGradient>
    <symbol id="da-landscape" viewBox="0 0 280 117" preserveAspectRatio="xMidYMid slice">
      <svg width="280" height="117" viewBox="0 460 1440 535" preserveAspectRatio="xMidYMin slice">
        <image href="/projects/montanas.webp" width="1440" height="1000" style={{filter:'grayscale(1)'}}/>
      </svg>
      <rect width="280" height="117" fill="url(#da-photo-wash)"/>
    </symbol>
    <symbol id="da-shield" viewBox="0 0 64 74">
      <path d="M32 3 58 13v21q0 24-26 37Q6 58 6 34V13Z" fill="#353535" stroke="#c1c1c1" strokeWidth="2.4"/>
      <path d="M32 10 52 18v16q0 18-20 30Q12 52 12 34V18Z" fill="#242424" stroke="#777"/>
    </symbol>
  </defs>;
}

function Screen() {
  return <>
    <rect x="19" y="15" width="302" height="170" rx="5" fill="#161616" stroke="#a9a9a9" strokeWidth="1.3"/>
    <rect x="26" y="22" width="288" height="156" rx="2" fill="#272727"/>
    {[34, 41, 48].map(x => <circle key={x} cx={x} cy="29" r="1.7" fill="#aaa"/>)}
    <rect x="109" y="26" width="121" height="5" rx="2.5" fill="#474747"/>
    <use data-part="photo" href="#da-landscape" x="27" y="36" width="286" height="119.5"/>
    <g data-part="headline"><text x="43" y="97" fill="#fff" fontFamily="Georgia,serif" fontSize="43" letterSpacing="-2.5">Altura.</text>
    <path d="M46 106h46m-46 4h33" stroke="#c9c9c9" strokeWidth="1.7"/>
    </g><g data-part="action"><rect x="45" y="121" width="43" height="13" rx="6.5" fill="#eee"/>
    <path d="M52 127.5h19m6 0h5m-2-2 2 2-2 2" fill="none" stroke="#383838" strokeWidth="1.2"/></g>
    <path d="M37 165h34m170 0h16m7 0h16m7 0h16" stroke="#919191" strokeWidth="2"/>
  </>;
}

function Circuit() {
  return <>
    <rect x="23" y="21" width="294" height="158" rx="5" fill="#272827" stroke="#888"/>
    {repeat(7, i => <g key={i} transform={`translate(0 ${i * 8})`}>
      <path d="M44 43h24l20 15h44m61 27h40l22 15h36" fill="none" stroke="#747474" strokeWidth="1.4"/>
      {i % 3 === 0 && <path data-part="trace" d="M44 43h24l20 15h44" pathLength="1" fill="none" stroke="var(--signal)" strokeWidth="2.2" strokeDasharray="1"/>}
      <circle cx="44" cy="43" r="2.1" fill="#bcbcbc"/><circle cx="291" cy="100" r="2.1" fill="#bcbcbc"/>
    </g>)}
    {repeat(11, i => <path key={i} d={`M${137+i*5} 51v15m0 51v15`} stroke="#ababab" strokeWidth="2.7"/>)}
    <rect x="128" y="60" width="73" height="63" rx="4" fill="#151515" stroke="#969696"/>
    <rect x="135" y="66" width="59" height="50" rx="3" fill="url(#da-metal)"/>
    <path d="m154 84-8 7 8 7m15-17-8 21m14-18 8 7-8 7" fill="none" stroke="#eee" strokeWidth="2.6"/>
    <g stroke="#ccc" strokeWidth="1.8" fill="none">
      {['M213 39h12m3 0h16','M219 45h15m3 0h8','M219 51h24','M213 57h8'].map(d => <path key={d} data-part="code" d={d} pathLength="1" strokeDasharray="1"/>)}
    </g>
    {repeat(6, i => <g key={i} transform={`translate(${44+i*24} 148)`}><rect width="17" height="11" fill="#bbb"/><rect x="3" width="11" height="11" fill="#414141"/></g>)}
  </>;
}

function Devices() {
  return <>
    <g data-part="monitor"><rect x="32" y="24" width="179" height="108" rx="5" stroke="#aaa" strokeWidth="2" fill="#181818"/>
    <use href="#da-landscape" x="39" y="29" width="165" height="91" preserveAspectRatio="xMidYMid slice"/>
    <path d="M111 133h22l4 12h-30Z M92 146h59v4H92Z" fill="#a6a6a6"/>
    </g><g data-part="tablet"><rect x="198" y="56" width="83" height="102" rx="5" stroke="#a1a1a1" strokeWidth="2" fill="#202020"/>
    <use href="#da-landscape" x="203" y="62" width="73" height="88" preserveAspectRatio="xMidYMid slice"/>
    </g><g data-part="phone"><rect x="267" y="94" width="37" height="70" rx="5" stroke="#bbb" strokeWidth="1.7" fill="#151515"/>
    <use href="#da-landscape" x="270" y="99" width="31" height="59" preserveAspectRatio="xMidYMid slice"/>
    <path d="M280 100h11m-10 59h9" stroke="#191919" strokeLinecap="round" strokeWidth="2.5"/>
    </g>
  </>;
}

function Search() {
  return <>
    <rect x="29" y="28" width="282" height="144" rx="5" fill="#212121" stroke="#929292"/>
    <rect x="41" y="40" width="256" height="22" rx="10" fill="#383838"/>
    <circle cx="54" cy="50" r="4" fill="none" stroke="#ddd" strokeWidth="1.7"/><path d="m57 53 4 4m8-6h58" stroke="#aaa" strokeWidth="2"/>
    {repeat(3, i => <g data-part="result" key={i} transform={`translate(44 ${76+i*28})`}><circle cx="4" cy="4" r="4" fill="#aaa"/><path d="M15 4h78m-78 7h62" stroke="#919191" strokeWidth="2"/></g>)}
    <path d="M171 78v70h119m-118-20h116m-116-22h116" fill="none" stroke="#4e4e4e"/>
    {[17,25,24,40,51,63].map((h,i) => <rect data-part="bar" key={i} x={179+i*18} y={147-h} width="9" height={h} fill={i === 5 ? 'var(--signal)' : '#777'}/>)}
    <path data-part="trend" d="m179 119 22-11 19 3 24-24 17 1 23-20m-10 0h10v9" pathLength="1" strokeDasharray="1" fill="none" stroke="#eee" strokeWidth="2"/>
  </>;
}

function Servers() {
  return <>
    <rect x="30" y="27" width="187" height="145" rx="4" fill="#222" stroke="#848484"/>
    {repeat(3, i => <g key={i} transform={`translate(38 ${36+i*43})`}>
      <path d="M0 0h171v33H0Z" fill="url(#da-metal)" stroke="#aaa"/>
      {repeat(12, j => <rect key={j} x={12+j*5} y="9" width="2.5" height="14" rx="1" fill="#171717"/>)}
      <rect x="96" y="10" width="37" height="11" rx="2" fill="#222" stroke="#777"/>
      <circle cx="155" cy="16" r="5" fill="#202020"/>
      <circle data-part="led" cx="155" cy="16" r="3" fill="var(--signal)"/>
    </g>)}
    <path d="M219 79h39v26m-39 16h26l13-15" fill="none" stroke="#aaa" strokeWidth="2"/>
    <path data-part="packet" d="M219 121h26l13-15v-27h-39" pathLength="1" fill="none" stroke="var(--signal)" strokeWidth="3" strokeDasharray=".09 .91"/>
    <path d="M244 99c-12 0-17-17-5-22 0-15 23-17 27-4 14-5 25 4 23 14 11 1 10 12 1 12Z" fill="#303030" stroke="#ccc" strokeWidth="2.5"/>
    <circle cx="258" cy="106" r="3" fill="var(--signal)"/>
  </>;
}

function Protection() {
  return <>
    <rect x="30" y="26" width="280" height="148" rx="7" fill="#202020" stroke="#919191"/>
    <rect x="42" y="38" width="97" height="122" rx="4" fill="#292929" stroke="#575757"/>
    <use href="#da-shield" x="57" y="56" width="66" height="78"/>
    <path data-part="check" d="m78 94 9 9 17-20" fill="none" stroke="var(--signal)" strokeWidth="4" pathLength="1" strokeDasharray="1"/>
    <path d="M161 112a57 57 0 0 1 114 0" fill="none" stroke="#444" strokeWidth="9"/>
    <path data-part="dial" d="M161 112a57 57 0 0 1 97-41" fill="none" stroke="#b1b1b1" strokeWidth="9" strokeDasharray="1" pathLength="1"/>
    <path data-part="needle" d="m218 112 33-37" stroke="var(--signal)" strokeWidth="4"/><circle cx="218" cy="112" r="6" fill="#ddd"/>
    <path d="M175 136h88m-74 7h59" stroke="#747474" strokeWidth="3"/>
  </>;
}

const interiors = [Screen, Circuit, Devices, Search, Servers, Protection];

function Cartridge({ index }) {
  const Interior = interiors[index];
  return <>
    <g transform={front}>
      <rect width={width} height="10" fill="url(#da-edge)" stroke="#242424"/>
      <path d="M0 8h340" stroke="#171717"/><path d="M14 4.6h31" stroke="var(--signal)" strokeWidth="2"/>
      {repeat(10, i => <rect key={i} x={270+i*5} y="2.4" width="2" height="3.6" rx=".6" fill="#131313"/>)}
    </g>
    <g transform={right}><rect width={depth} height="10" fill="#303030" stroke="#191919"/><path d="M0 2h200" stroke="#575757"/></g>
    <g transform={top}>
      <rect width={width} height={depth} fill="url(#da-metal)" stroke="var(--rim)" strokeWidth="1.7"/>
      <rect width={width} height={depth} fill="var(--accent)" className="anatomy-light"/>
      <rect x="5" y="5" width="330" height="190" fill="none" stroke="#777" strokeWidth=".7"/>
      <path d="M1 198V1h338" fill="none" stroke="url(#da-polish)" strokeWidth="2.2"/>
      <Interior/>
      {pins.map(([x,y]) => <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}><circle r="3.2" stroke="#9b9b9b" fill="#242424"/><path d="m-1.4 1.4 2.8-2.8" stroke="#aaa" strokeWidth=".9"/></g>)}
      {index > 0 && <rect className="anatomy-cast" width={width} height={depth} fill="url(#da-cast)" opacity=".3" pointerEvents="none"/>}
    </g>
  </>;
}

// Painter's order stays valid through the entire vertical slide.
const artwork = interiors.map((_, index) => <Cartridge key={index} index={index}/>);
export const Assembly = memo(function Assembly({ onSelect }) {
  const touch = useRef(null);
  const handledTap = useRef(false);
  function finishTap(event) {
    const start = touch.current;
    touch.current = null;
    if (!start || start.id !== event.pointerId) return;
    handledTap.current = true;
    if (Math.hypot(start.x - event.clientX, start.y - event.clientY) > 8) return;
    // On thin exposed edges a mobile browser can retarget its synthetic click
    // to a nearby face. Hit-test the unadjusted contact point instead.
    const face = document.elementFromPoint(event.clientX, event.clientY)?.closest('.anatomy-slide');
    if (face && event.currentTarget.contains(face)) onSelect(Number(face.dataset.index));
  }
  return <svg className="anatomy-object" viewBox="-8 -12 616 584" aria-hidden="true"
    onPointerDown={event => {
      handledTap.current = false;
      touch.current = event.isPrimary && event.pointerType === 'touch'
        ? { id: event.pointerId, x: event.clientX, y: event.clientY } : null;
    }}
    onPointerCancel={() => { touch.current = null; }}
    onPointerUp={finishTap}
    onClick={event => {
      if (handledTap.current) { handledTap.current = false; return; }
      const face = event.target.closest('.anatomy-slide');
      if (face) onSelect(Number(face.dataset.index));
    }}>
    <Definitions/>
    <ellipse className="anatomy-shadow" cx="304" cy="395" rx="237" ry="48" fill="url(#da-shadow)"/>
    <g className="anatomy-guides" fill="none" stroke="#aaa" strokeWidth="1" strokeDasharray="2 5">
      <path/><path/><path/>
    </g>
    {[5,4,3,2,1,0].map(index => <g key={index} className="anatomy-slide" data-index={index}
      transform={`translate(0 ${(index-2.5)*11})`}>
      <g className="anatomy-cartridge">{artwork[index]}</g>
    </g>)}
    <g className="anatomy-callout" opacity="0" pointerEvents="none">
      <path fill="none" stroke="#999" strokeWidth=".85" pathLength="1" strokeDasharray="1"/>
      <circle r="2.2" fill="var(--accent)"/>
      <text x="3" fill="#ccc" fontSize="12" fontFamily="ui-monospace, Consolas, monospace"/>
    </g>
  </svg>;
});
