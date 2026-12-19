import {CoverStickers} from "./Stickers";
import teks from "../teks";

export default function Cover({next}){
  const intro = teks.pembuka;
  return <section className="page cover">
    <div className="scrap">
      <figure>
        <div className="portrait pose0" role="img" aria-label={intro.foto}/>
        <figcaption>{intro.caption}</figcaption>
      </figure>
      <CoverStickers/>
    </div>
    <div className="greeting">
      <h1>{intro.judul.map((line,i)=><span key={i}>{line} </span>)}</h1>
      <button className="next" onClick={next}>{intro.tombol}</button>
    </div>
  </section>;
}
