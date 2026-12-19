const sprinkles = [
  [72,117,-30],[92,108,40],[117,119,12],[139,105,-30],[168,117,55],
  [190,103,35],[216,118,70],[239,111,-40],[137,122,42],[194,124,-30]
];

export default function LayerCake({onReady}){
  return <svg viewBox="0 0 320 308" className="layer-cake" aria-hidden="true">
    <defs>
      <linearGradient id="sponge">
        <stop stopColor="#bd6145"/><stop offset=".18" stopColor="#ea9362"/>
        <stop offset=".48" stopColor="#ffc88b"/><stop offset=".8" stopColor="#ee9864"/><stop offset="1" stopColor="#bb5c42"/>
      </linearGradient>
      <linearGradient id="berry">
        <stop stopColor="#cc3968"/><stop offset=".5" stopColor="#ff90ac"/><stop offset="1" stopColor="#bf365d"/>
      </linearGradient>
      <linearGradient id="cream">
        <stop stopColor="#edbdad"/><stop offset=".35" stopColor="#fff9dc"/><stop offset=".8" stopColor="#fff3d5"/><stop offset="1" stopColor="#e4ac98"/>
      </linearGradient>
      <pattern id="crumbs" width="31" height="22" patternUnits="userSpaceOnUse">
        <path d="M3 4h3m13 9h2" stroke="#913d2c" strokeWidth="3" strokeLinecap="round"/>
        <circle fill="#fff8b6" cx="12" cy="17" r="2"/>
      </pattern>
      <pattern id="stripe" width="22" height="19" patternUnits="userSpaceOnUse">
        <rect width="22" height="19" fill="#fff9e9"/>
        <path stroke="#f0658f" strokeWidth="9" d="M-4 17L28 1"/>
      </pattern>
      <g id="strawberry">
        <path d="M-19 0C-19 -28 19 -28 19 0Q15 19 0 23Q-15 18 -19 0" fill="#e74664" stroke="#a62b49" strokeWidth="2"/>
        <path d="M-14 -20L-6 -19L-3 -29L4 -19L16 -21L7 -14L15 -10L2 -11L-4 -6L-5 -14L-17 -10Z" fill="#619468"/>
        <path d="M-10 -3v2M0 0v2M8 -6v2M-5 8v2M7 7v2" stroke="#ffe3a9" strokeWidth="3" strokeLinecap="round"/>
      </g>
    </defs>
    <ellipse cx="160" cy="269" rx="151" ry="34" fill="#ca7995"/>
    <ellipse cx="160" cy="262" rx="153" ry="35" fill="#fff6ed" stroke="#e69db6" strokeWidth="5"/>
    <ellipse cx="160" cy="263" rx="134" ry="26" fill="#fad2d9"/>
    {[0,1,2].map(i=><g key={i} transform={`translate(0 ${211-i*52})`}>
      <g className="drop-layer" style={{animationDelay:i*.93+"s"}}>
        <path d="M42 0H278V48C278 79 42 79 42 48Z" fill="url(#sponge)" stroke="#a45340" strokeWidth="2"/>
        <path d="M44 0H276V48C276 77 44 77 44 48Z" fill="url(#crumbs)" opacity=".25"/>
        <ellipse cx="160" cy="0" rx="118" ry="23" fill="#ffc383"/>
      </g>
      <g className="pour" style={{animationDelay:(i*.93+.49)+"s"}}>
        <path d="M39 0Q40 -25 160 -25T281 0V21C281 39 264 38 263 24S241 16 241 34S220 51 220 32S197 22 197 34S181 45 181 34S153 26 153 42S129 58 129 36S104 27 104 35S83 46 83 29S64 13 62 26S39 33 39 20Z" fill={i===1?"url(#cream)":"url(#berry)"} stroke={i===1?"#d08b72":"#bb385d"} strokeWidth="2"/>
        <ellipse cx="160" cy="0" rx="119" ry="23" fill={i===1?"#fffaea":"#ffafc0"}/>
        <path d="M57 -4Q72 -14 117 -15" stroke="#ffefdb" strokeWidth="5" strokeLinecap="round" fill="none"/>
      </g>
    </g>)}
    <g className="drop-layer" style={{animationDelay:"2.67s"}}>
      {sprinkles.map(([x,y,a],i)=><rect key={x} x={x} y={y} rx="2" width="10" height="4" fill={["#fffcee","#fadc61","#cb4478","#94649c"][i%4]} transform={`rotate(${a} ${x} ${y})`}/>)}
      {[75,115,205,245].map((x,i)=><use key={x} href="#strawberry" transform={`translate(${x} ${i===1||i===2?84:93}) rotate(${x<160?-16:16})`}/>)}
      <g fill="#5e302d" transform="translate(0 17)">
        <ellipse cx="131" cy="179" rx="5" ry="7"/><ellipse cx="189" cy="179" rx="5" ry="7"/>
        <path d="M150 181Q160 197 170 181" stroke="#5e302d" strokeLinecap="round" strokeWidth="4" fill="none"/>
        <ellipse cx="116" cy="185" rx="10" ry="5" fill="#f37b83"/><ellipse cx="204" cy="185" rx="10" ry="5" fill="#f37b83"/>
      </g>
    </g>
    <g className="drop-layer" onAnimationEnd={onReady} style={{animationDelay:"3.16s"}}>
      <path d="M160 24V10" stroke="#694138" strokeWidth="4"/>
      <rect x="149" y="20" width="22" height="89" rx="6" fill="url(#stripe)" stroke="#bc3c6c" strokeWidth="2"/>
    </g>
  </svg>;
}
