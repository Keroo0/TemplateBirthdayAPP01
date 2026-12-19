export function StickerFilter(){
  return (<svg width="0" height="0" style={{position:"absolute"}}><defs>
          <filter id="cutout" x="-45%" y="-45%" width="190%" height="190%">
            <feMorphology operator="dilate" radius="5" in="SourceAlpha" result="outline"/>
            <feColorMatrix in="outline" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0"/>
            <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs></svg>);
}

const designs = {
  crown: <svg className="crown" viewBox="0 0 110 86">
          <g stroke="#b66c35" strokeWidth="2.5" fill="#ffd26c" strokeLinejoin="round">
            <path d="M9 23L36 42L54 9L74 41L101 21L90 74Q56 69 20 76Z"/>
            <path d="M19 64Q55 58 92 64" fill="none"/>
            <circle cx="9" cy="21" r="6"/><circle cx="54" cy="9" r="6"/><circle cx="101" cy="20" r="6"/>
            <path fill="#f07996" d="M54 33L63 44L54 56L45 44Z"/>
            <path stroke="#fff4c7" strokeLinecap="round" d="M18 38L22 54M49 25L43 36"/>
          </g>
        </svg>,
  ribbon: <svg className="ribbon" viewBox="0 0 120 110">
          <g stroke="#af4067" strokeWidth="2.3" fill="#f69db6" strokeLinejoin="round">
            <path d="M49 39Q43 70 16 86L35 87L39 104Q63 68 59 39Q64 86 94 100L92 82L108 76Q81 67 70 35Z"/>
            <path d="M56 34Q18 -4 10 15Q-5 74 56 43L65 45Q121 59 109 14Q102 -4 63 34Z"/>
            <path fill="#db688c" d="M53 41Q8 30 10 47Q11 63 53 41M66 41Q106 26 110 37Q117 54 66 41"/>
            <rect x="49" y="27" width="23" height="23" rx="7" fill="#ffc0d1"/>
            <path fill="none" stroke="#ffe0e9" strokeWidth="4" strokeLinecap="round" d="M17 30Q16 11 32 23M78 30Q101 11 102 26M72 57L86 78"/>
          </g>
        </svg>,
  cherries: <svg className="cherries" viewBox="0 0 110 105">
          <path d="M24 74Q48 55 60 10Q83 33 82 66" stroke="#527554" strokeWidth="6" fill="none"/>
          <path fill="#94b379" stroke="#527554" strokeWidth="2" d="M60 12Q29 -1 8 35Q41 40 60 12M60 13Q78 0 104 24Q91 35 60 13"/>
          {[27,80].map(x=><g key={x} transform={`translate(${x} ${x===27?78:69})`}>
            <circle r="23" fill="#db4667" stroke="#a12c51" strokeWidth="3"/>
            <path stroke="#ffbfca" strokeWidth="6" strokeLinecap="round" d="M-14 -4Q-12 -11 -6 -13"/>
          </g>)}
        </svg>,
  pinkheart: <svg className="pinkheart" viewBox="0 0 40 40"><use href="#heart" x="3" y="4" fill="#eb7594" stroke="#b34868" strokeWidth="1.5"/></svg>,
};

export function CoverStickers(){
  return <div aria-hidden="true" className="stickers">{Object.keys(designs).map(key=>
    <span key={key}>{designs[key]}</span>
  )}</div>;
}

function Kitten({step}){
  const closed = [1,4,7].includes(step);
  return <svg viewBox="0 0 130 128" className="kitten">
    <g stroke="#744437" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
      <path fill="#fff5df" d="M19 53Q13 9 24 11Q32 10 49 30Q64 26 81 30Q101 8 109 12Q116 17 111 53C138 117 -6 118 19 53Z"/>
      <path fill="#f5b075" stroke="none" d="M20 53Q15 10 25 13Q33 14 48 31Q45 51 20 53M82 31Q104 7 108 15Q115 20 110 52Q87 51 82 31"/>
      <path fill="#ff96a7" stroke="none" d="M25 42L24 22L38 34ZM94 34L106 22L105 42Z"/>
      <path d="M57 31l1 6m8-7v9m8-8l-1 6" stroke="#eba166" strokeWidth="5"/>
      <g fill="#fca1a2" stroke="none"><ellipse cx="34" cy="74" rx="10" ry="6"/><ellipse cx="96" cy="74" rx="10" ry="6"/></g>
      <path fill="none" d="M21 69L7 66M22 76L9 80M109 69L123 65M108 76L121 80"/>
      <path fill="#774031" d="M62 69L68 69L65 72Z"/>
      <path fill="none" d="M65 72Q59 82 54 74M65 72Q71 82 76 74"/>
      {closed ? <path fill="none" d="M35 63Q42 52 49 63M81 63Q88 52 95 63"/> :
        [42,88].map(x=><g key={x}>
          <ellipse cx={x} cy="60" rx="6" ry="8" fill="#58322f"/>
          <circle cx={x-2} cy="57" r="2.8" stroke="none" fill="white"/>
        </g>)}
      {step===4 ? <g>
        <rect x="31" y="84" width="68" height="36" rx="4" fill="#ffe4c4"/>
        <path d="M32 86L65 107L98 86" stroke="#cc9078" fill="none"/>
        <use href="#heart" fill="#ed7290" transform="translate(56 96) scale(.52)"/>
      </g> : step===3 ? <g>
        <rect x="38" y="87" width="54" height="33" rx="3" fill="#e990b3"/>
        <path d="M65 88Q41 71 45 87H85Q89 71 65 88V120" stroke="#ffd176" strokeWidth="7" fill="none"/>
      </g> : <use href="#heart" fill="#f3789c" transform="translate(43 84) scale(1.3 1.17)"/>}
      {[34,96].map(x=><g key={x} transform={`translate(${x} 99)`}>
        <ellipse rx="15" ry="12" fill="#fff5df"/>
        <path d="M-5 6V11M3 6V11" strokeWidth="2"/>
      </g>)}
      {step===1 || step===7 ? <g transform="rotate(9 75 31)">
        <path fill="#fa92ac" d="M54 32L71 2L87 32Q71 37 54 32Z"/>
        <path stroke="#fff6db" d="M61 24L77 17M70 30L81 25"/>
        <circle cx="71" cy="5" r="6" fill="#ffda79"/>
      </g> : <use href="#spark" transform="translate(107 1) scale(.68)" fill="#ffce65"/>}
    </g>
  </svg>;
}

const accents = [null,"cherries","ribbon","pinkheart","ribbon","crown","pinkheart","crown"];

export function PageStickers({step}){
  return <div className="stickers page-stickers" aria-hidden="true">
    <Kitten step={step}/>
    {designs[accents[step]]}
  </div>;
}
