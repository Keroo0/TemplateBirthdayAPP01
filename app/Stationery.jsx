import teks from "../teks";
export function Symbols(){
  return (<svg className="symbols" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <path id="heart" d="M17 32C13 26 -4 13 3 5Q11 -2 17 13C21 -5 38 0 32 13Q29 20 17 32Z"/>
      <path id="spark" d="M15 1 Q17 19 28 20 Q17 21 15 40 Q13 22 1 20 Q13 18 15 1"/>
      <g id="butterfly">
        <path fill="#9bc2eb" d="M43 55C7 55 2 27 4 23C11 15 37 32 44 48C44 26 67 3 76 7C86 15 81 41 57 50C81 44 77 67 64 71Q54 74 48 57Q49 78 34 77C21 76 20 60 43 55Z"/>
        <path fill="none" d="M48 52Q62 42 77 11M45 53Q33 40 9 25M50 55L65 62M43 57L33 69M44 48Q38 28 32 27M45 47Q42 25 48 21"/>
        <path strokeWidth="4" d="M45 47L49 61"/>
        <path stroke="ivory" strokeWidth="4" d="M14 33l1 1M21 41l2 1M73 23l-1 2M69 32l-2 2"/>
      </g>
    </defs>
  </svg>);
}

export function Stationery(){
  return (<div className="stationery" aria-hidden="true">
      <div className="sheet"></div>
      <div className="stitch"></div>
      <i className="tape"></i>
      <i className="art flowers top"></i><i className="art flowers bottom"></i>
      <svg className="flight" viewBox="0 0 240 185">
        <path className="trail" d="M239 155C174 155 109 122 145 99C179 78 194 189 58 81"/>
        <use href="#butterfly" transform="translate(4 10) rotate(-17 45 50)"/>
      </svg>
      <svg className="plane" viewBox="0 0 260 202">
        <path className="trail" d="M1 136C65 190 142 115 98 97C64 83 63 145 145 116Q174 105 180 78"/>
        <g strokeLinejoin="round" transform="rotate(-7 190 50)">
          <path fill="#c7def4" d="M130 33L245 9L181 89L178 58Z"/>
          <path fill="#91b2d7" d="M245 9L178 58L181 89L193 65Z"/>
          <path fill="#acd0ed" d="M245 9L188 61L223 85Z"/>
          <path fill="#fff9e6" d="M181 89L188 61L199 69Z"/>
          <path fill="#e0ebf8" d="M130 33L245 9L178 58Z"/>
        </g>
      </svg>
    </div>);
}

export function Music({on, toggle}){
  const label = on ? teks.umum.musikOff : teks.umum.musikOn;
  return <button id="music" onClick={toggle} title={label} aria-label={label} aria-pressed={on}>
    <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M12 24V8L26 5V21M12 12L26 9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/>
        <ellipse cx="8.4" cy="24" rx="5.2" ry="3.9" transform="rotate(-20 8 24)"/>
        <ellipse cx="22.5" cy="21" rx="5.2" ry="3.9" transform="rotate(-20 22 21)"/>
        <path className="slash" d="M4 4L29 29" stroke="currentColor" strokeWidth="3"/>
      </svg>
  </button>;
}

export function Balloons({quick=false}){
  return <div className={quick ? "balloons quick" : "balloons"} aria-hidden="true">
    {["#ef729e","#f7b86a","#ee98bb","#cb8ed4","#f4b971","#ee638d"].map((color,i)=>
      <div key={i} style={{color, "--delay":i, "--size":[1,.85,.72,1,.9,.77][i]}}>
        <svg viewBox="0 0 100 235" fill="none" strokeLinecap="round">
          <path d="M50 117C72 155 21 175 48 209Q56 220 50 233" stroke="#95556c" strokeWidth="1.8"/>
          <path d="M50 101L42 120Q50 124 58 120Z" fill="currentColor" stroke="#fff9f1" strokeWidth="3"/>
          <path d="M50 110C24 110 5 72 5 47C5 -11 95 -11 95 47C95 72 76 110 50 110Z" fill="currentColor" stroke="#fff9f1" strokeWidth="5"/>
          <path d="M84 43Q89 77 57 99Q77 76 84 43" fill="#8d345c" opacity=".2"/>
          <path d="M21 45Q22 26 39 20M22 58L23 61" stroke="#fff" opacity=".8" strokeWidth="7"/>
          <use href="#heart" x="34" y="49" fill="#fff5e9" opacity=".85"/>
        </svg>
      </div>
    )}
  </div>;
}

export function Petals(){
  return <div className="petals" aria-hidden="true">{Array.from({length:48},(_,i)=>
    <i key={i} style={{left:(i*43%100)+"%", "--drift":(i*7%32-16)+"vw", animationDelay:(i%9)/10+"s", animationDuration:2+(i%5)*.36+"s"}}/>
  )}</div>;
}
