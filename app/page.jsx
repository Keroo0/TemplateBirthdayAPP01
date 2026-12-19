"use client";

import teks from "../teks";
import {useEffect, useRef, useState} from "react";
import {Symbols, Stationery, Music, Petals, Balloons} from "./Stationery";
import {piano} from "./music";
import LayerCake from "./LayerCake";
import Cover from "./Cover";
import {StickerFilter, PageStickers} from "./Stickers";
import Booth from "./Booth";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Cake({onBlow, next}) {
  const [out, setOut] = useState(false);
  const [ready,setReady] = useState(false);
  useEffect(()=>{
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const check = ()=>{ if(motion.matches) setReady(true); };
    check();
    motion.addEventListener("change",check);
    return ()=>motion.removeEventListener("change",check);
  },[]);
  useEffect(()=>{
    if (!ready || out) return;
    const tap = e=>{
      if(!e.target.closest("#music, #blow, nextjs-portal")) blow();
    };
    document.addEventListener("click",tap);
    return ()=>document.removeEventListener("click",tap);
  },[ready,out,onBlow]);
  function blow() {
    if (out || !ready) return;
    setOut(true);
    onBlow();
    setTimeout(next, reduced() ? 1800 : 2600);
  }
  return (<section id="wish" className="page" aria-labelledby="hello">
      <h1 className={out ? "birthday" : ""} id="hello" aria-live="polite" tabIndex="-1">{out ? teks.kue.selamat : teks.kue.sapaan}
        <svg className="rays" viewBox="0 0 50 50" aria-hidden="true"><path d="M33 21L21 3M24 32L3 23M22 44L9 46"/></svg>
        <svg className="love" viewBox="-2 -2 39 39" aria-hidden="true"><use href="#heart"/></svg>
      </h1>
      {out ? <p>{teks.kue.setelah}</p> : <p>{teks.kue.pesan}</p>}
      <button id="blow" className={out ? "out" : ""} onClick={blow} disabled={out || !ready} aria-label={teks.kue.label}>
        <span className="cake-wrap" aria-hidden="true">
          <LayerCake onReady={()=>setReady(true)}/>
          {ready && <i className="flame"/>}
          <svg className="smoke" viewBox="0 0 50 100"><path d="M25 99C60 55 -8 61 23 39S33 11 24 3"/></svg>
          <svg className="sparkles" viewBox="0 0 500 320">
            <use href="#spark" x="65" y="59"/><use href="#spark" x="402" y="120"/>
            <use href="#spark" transform="translate(370 27) scale(.72)"/>
            <use href="#spark" transform="translate(41 200) scale(.66)"/>
            <path d="M109 44l-8 -12M122 38l2 -16M389 200l10 -4M391 211l15 3"/>
            <g fill="#83a7cb" stroke="none"><circle cx="47" cy="131" r="4"/><circle cx="160" cy="73" r="3"/><circle cx="409" cy="63" r="4"/><circle cx="80" cy="247" r="3"/></g>
          </svg>
        </span>
        <span className="hint" style={{visibility:ready && !out ? "visible" : "hidden"}}>{teks.kue.petunjuk}
          <svg className="arrow" viewBox="0 0 82 72" aria-hidden="true"><path d="M4 63Q81 62 53 5M43 23L52 4L72 17"/></svg>
        </span>
        <span className="tap-note" style={{visibility:ready && !out ? "visible" : "hidden"}}>{teks.kue.ketuk}</span>
      </button>
      {out && <Petals/>}
    </section>);
}

function Memories({next}) {
  return <section id="memories" className="page">
    <h2>{teks.album.judul}</h2>
    <div className="album">
      {teks.album.caption.map((text,i)=>
        <figure key={text}>
          <div className={"portrait pose"+i} role="img" aria-label={teks.album.foto + (i+1)}/>
          <figcaption>{text}</figcaption>
        </figure>
      )}
    </div>
    <p>{teks.album.pesan}</p>
    <button className="next" onClick={next}>{teks.album.tombol}</button>
  </section>;
}

const gifts = [
  ["chocolate",teks.hadiah.chocolate,teks.hadiah.chocolatePesan],
  ["bandage",teks.hadiah.bandage,teks.hadiah.bandagePesan],
  ["bouquet",teks.hadiah.bouquet,teks.hadiah.bouquetPesan]
];

function Gifts({next}){
  const [opened,setOpened] = useState([]);
  const [item,setItem] = useState(gifts[0]);
  const modal = useRef();
  return <section id="gifts" className="page">
    <h2>{teks.hadiah.judul}</h2>
    <p>{teks.hadiah.pesan}</p>
    <div className="presents">
      {gifts.map(gift => {
        const [art,name] = gift;
        const seen = opened.includes(art);
        return <button key={art} className={seen ? "opened" : ""}
          aria-label={name + (seen ? teks.hadiah.sudah : "")}
          onClick={()=>{
            if (!seen) setOpened([...opened,art]);
            setItem(gift);
            modal.current.showModal();
          }}><span className={"art "+art}/>{name}</button>;
      })}
    </div>
    <p id="count" role="status">{opened.length}/3 {teks.hadiah.progres}</p>
    {opened.length === 3 && <div className="last">
      <p>{teks.hadiah.akhir}</p>
      <button className="next" onClick={next}>{teks.hadiah.lanjut}</button>
    </div>}
    <dialog ref={modal} aria-labelledby="gift-name">
      <span className={"art "+item[0]}/>
      <h2 id="gift-name">{item[1]}</h2>
      <p>{item[2]}</p>
      <form method="dialog"><button className="next">{teks.hadiah.tutup}</button></form>
    </dialog>
  </section>;
}

function Letter({next,quiet}){
  const [opening,setOpening] = useState(false);
  const [read,setRead] = useState(false);
  function open(){
    setOpening(true);
    quiet();
    setTimeout(()=>{
      setRead(true);
      window.scrollTo(0,0);
    },reduced() ? 0 : 1400);
  }
  if (!read) return (<section id="mail" className="page" lang="en">
      <h2 tabIndex="-1">{teks.amplop.judul}</h2>
      <button id="open" className={opening ? "opening" : ""} disabled={opening} onClick={open} aria-label={teks.amplop.label} lang="id">
        <span className="envelope" aria-hidden="true">
          <span className="insert">{teks.surat.sapaan}</span>
          <span className="pocket"></span><span className="flap"></span>
          <span className="seal">✿</span>
          <span className="address">{teks.amplop.tujuan} <small>{teks.amplop.catatan}</small></span>
        </span>
        <span className="hint" lang="en">{teks.amplop.petunjuk}</span>
      </button>
    </section>);
  return <section id="letter" className="page">
    <article>
      <h2>{teks.surat.sapaan}</h2>
      {teks.surat.isi.map((paragraf,i)=>
          <p key={i}>{paragraf.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).map((bagian,j)=>{
            if (bagian.startsWith("**")) return <strong key={j}>{bagian.slice(2,-2)}</strong>;
            if (bagian.startsWith("*")) return <em key={j}>{bagian.slice(1,-1)}</em>;
            return bagian;
          })}</p>
      )}
      <footer className="letter-end">
        <p className="sign"><em>{teks.surat.penutup}</em></p>
        <img src="/assets/jarjit-pantun.webp" width="250" height="432" alt="Jarjit"/>
      </footer>
    </article>
    <button className="next" onClick={next}>{teks.surat.lanjut}</button>
  </section>;
}

function Invitation({next,skip}){
  return <section id="invite" className="page">
    <h2>{teks.ajakan.judul}</h2>
    <svg className="camera" viewBox="0 0 260 188" aria-hidden="true">
      <g stroke="#5b769a" strokeWidth="3">
        <rect x="44" y="25" width="36" height="25" rx="7" fill="#e6b97a"/>
        <path d="M83 46L99 14H159L177 46" fill="#adcbe0"/>
        <rect x="18" y="39" width="224" height="135" rx="23" fill="#c8deeb"/>
        <path fill="#fff5df" d="M18 79H242V143H18Z"/>
        <circle cx="130" cy="105" r="56" fill="#f9edce"/>
        <circle cx="130" cy="105" r="44" fill="#759ac3"/>
        <circle cx="130" cy="105" r="30" fill="#3f5779"/>
        <circle cx="211" cy="61" r="9" fill="#ffcd76"/>
      </g>
      <use href="#heart" x="113" y="90" fill="#fcc3be"/>
      <use href="#spark" x="221" y="2" fill="#e7af4b"/>
      <use href="#spark" x="3" y="110" fill="#e7af4b"/>
    </svg>
    <p>{teks.ajakan.pesan}</p>
    <p className="note">{teks.ajakan.info}</p>
    <button className="next" onClick={next}>{teks.ajakan.buka}</button>
    <button className="skip" onClick={skip}>{teks.ajakan.lewati}</button>
  </section>;
}

function Ending({selfie,replay}){
  return <section id="ending" className="page">
    <Petals/>
    <h2>{teks.penutup.judul}</h2>
    {selfie ? <img className="keepsake" src={selfie} alt={teks.penutup.selfie}/> :
      <figure><div className="portrait pose0" role="img" aria-label={teks.penutup.foto}/><figcaption>{teks.penutup.caption}</figcaption></figure>}
    <p>{teks.penutup.pesan}</p>
    <p className="sign">{teks.penutup.salam}</p>
    <button id="replay" onClick={replay}>{teks.penutup.ulang}</button>
  </section>;
}

export default function Birthday(){
  const [step,setStep] = useState(0);
  const [sound,setSound] = useState(true);
  const [started,setStarted] = useState(false);
  const [quiet,setQuiet] = useState(false);
  const [selfie,setSelfie] = useState(null);
  const paper = useRef();
  function next(){ setStep(step+1); }
  function finish(url=null){ setSelfie(url); setStep(7); }
  function replay(){
    piano.stop();
    setSelfie(null);
    setQuiet(false);
    setStarted(false);
    setStep(0);
  }
  useEffect(()=>{
    window.scrollTo(0,0);
    paper.current.focus({preventScroll:true});
  },[step]);
  useEffect(()=>()=>piano.stop(),[]);
  useEffect(()=>{ piano.volume(sound,quiet); },[sound,quiet]);
  function play(){
    try { piano.start(); } catch { setSound(false); }
  }
  return <>
    <Symbols/>
    <StickerFilter/>
    <main className="paper" data-step={step} ref={paper} tabIndex={-1}>
      <Stationery/>
      {step > 0 && <PageStickers key={step} step={step}/>}
      <Music on={sound} toggle={()=>{ if(!sound && started) play(); setSound(!sound); }}/>
      {step === 0 && <Cover next={next}/>}
      {step === 1 && <Cake onBlow={()=>{setStarted(true); if(sound) play();}} next={next}/>}
      {step === 2 && <Memories next={next}/>}
      {step === 3 && <Gifts next={next}/>}
      {step === 4 && <Letter next={next} quiet={()=>setQuiet(true)}/>}
      {step === 5 && <Invitation next={next} skip={()=>finish()}/>}
      {step === 6 && <Booth finish={finish}/>}
      {step === 7 && <Ending selfie={selfie} replay={replay}/>}
      <div id="progress" role="img" aria-label={teks.umum.halaman.replace("{nomor}",step+1).replace("{total}",8)}>
        {[0,1,2,3,4,5,6,7].map(i=>i===step ? <svg key={i} viewBox="0 0 35 35"><use href="#heart"/></svg> : <i key={i}/>)}
      </div>
    </main>
    {(step === 0 || step === 7 || (step === 1 && started)) &&
      <Balloons key={step} quick={step === 1}/>}
  </>;
}
