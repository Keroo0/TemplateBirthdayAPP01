import teks from "../teks";
import { useEffect, useRef, useState } from "react";

const frames = [
  [teks.kamera.bingkai2, "#ffe5ea", "#cd7892", "♡"],
  [teks.kamera.bingkai1, "#e6f2ff", "#779ed2", "✿"],
  [teks.kamera.bingkai3, "#fff2ca", "#de9e44", "♛"]
];
const W = 900, H = 1125;
const clamp = (value,min,max) => Math.max(min,Math.min(value,max));

// Use the same drawing surface for the live view, capture and saved image.
function paint(canvas, video, frame, hat) {
  const ctx = canvas.getContext("2d");
  const [,paper,accent,mark] = frames[frame];
  ctx.fillStyle = paper;
  ctx.fillRect(0,0,W,H);
  const {videoWidth:w,videoHeight:h} = video;
  const scale = Math.max(828/w,920/h);
  ctx.save();
  ctx.translate(W,0);
  ctx.scale(-1,1);
  ctx.drawImage(video,(w-828/scale)/2,(h-920/scale)/2,828/scale,920/scale,36,36,828,920);
  ctx.restore();

  ctx.save();
  ctx.translate(hat.x,hat.y);
  ctx.rotate(-.18);
  ctx.beginPath();
  ctx.moveTo(0,-129);
  ctx.lineTo(108,95);
  ctx.quadraticCurveTo(0,137,-108,95);
  ctx.closePath();
  ctx.fillStyle = accent;
  ctx.fill();
  ctx.strokeStyle = "white";
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.clip();
  for(let y=-70;y<=100;y+=51){
    for(let x=-110;x<=110;x+=53){
      ctx.beginPath();
      ctx.arc(x+(y%2===0 ? 0:25),y,10,0,Math.PI*2);
      ctx.fillStyle = paper;
      ctx.fill();
    }
  }
  ctx.restore();
  ctx.beginPath();
  ctx.arc(hat.x-23,hat.y-122,27,0,Math.PI*2);
  ctx.fillStyle="#ffcf6c";
  ctx.fill();
  ctx.strokeStyle="white";
  ctx.lineWidth=6;
  ctx.stroke();

  ctx.textAlign="center";
  ctx.fillStyle=accent;
  ctx.font="84px Georgia, serif";
  for (const [x,y] of [[50,78],[850,78],[50,975],[850,975]]) ctx.fillText(mark,x,y);
  ctx.font="600 85px Caveat, cursive";
  ctx.fillStyle="#513b32";
  ctx.fillText(teks.kamera.caption,450,1065,760);
}

export default function Booth({finish}){
  const video = useRef();
  const canvas = useRef();
  const hat = useRef({x:450,y:160});
  const frame = useRef(0);
  const [style,setStyle] = useState(0);
  const [attempt,retry] = useState(0);
  const [status,setStatus] = useState("loading");
  const [count,setCount] = useState(0);
  const [result,setResult] = useState(null);
  const [message,setMessage] = useState("");
  const [delivery,setDelivery] = useState("idle");

  // This component only mounts after the invitation's camera button is pressed.
  useEffect(()=>{
    if(result) return;
    const player = video.current;
    let cancelled = false, stream, raf;
    const stop = ()=>{
      cancelled = true;
      cancelAnimationFrame(raf);
      stream?.getTracks().forEach(track=>track.stop());
      player.srcObject = null;
    };
    function failed(){
      if(cancelled) return;
      stop();
      setStatus("error");
      setCount(0);
    }
    async function start(){
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video:{facingMode:"user", width:{ideal:1280}, height:{ideal:960}}, audio:false
        });
        if(cancelled) { stop(); return; }
        stream.getVideoTracks()[0].onended = failed;
        player.srcObject = stream;
        await player.play();
        if(cancelled) return;
        setStatus("ready");
        let last=0;
        function draw(time){
          if(cancelled || !canvas.current) return;
          if(time-last>33 && player.readyState>=2) {
            paint(canvas.current,player,frame.current,hat.current);
            last=time;
          }
          raf=requestAnimationFrame(draw);
        }
        draw(performance.now());
      } catch { failed(); }
    }
    const task = setTimeout(start,0);
    window.addEventListener("pagehide",failed);
    return ()=>{
      clearTimeout(task);
      window.removeEventListener("pagehide",failed);
      stop();
    };
  },[attempt,result]);

  useEffect(()=>{
    if(!count) return;
    const timer = setTimeout(()=>{
      if(count>1) setCount(count-1);
      else {
        setCount(0);
        if (!canvas.current || !video.current?.srcObject?.active) return;
        const photo = canvas.current.toDataURL("image/jpeg",.94);
        setResult(photo);
        setStatus("review");
        savePhoto(photo);
      }
    },1000);
    return ()=>clearTimeout(timer);
  },[count]);

  function move(x,y){
    if(!count && status==="ready") hat.current = {x:clamp(x,125,775),y:clamp(y,151,815)};
  }
  function drag(e){
    const r = e.currentTarget.getBoundingClientRect();
    move((e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height);
  }
  function arrows(e){
    const d = {ArrowUp:[0,-14],ArrowDown:[0,14],ArrowLeft:[-14,0],ArrowRight:[14,0]}[e.key];
    if(d) {e.preventDefault();move(hat.current.x+d[0],hat.current.y+d[1]);}
  }
  function again(){
    setResult(null);
    setDelivery("idle");
    setMessage("");
    setStatus("loading");
    retry(a=>a+1);
  }
  function file(photo){
    const bytes = Uint8Array.from(atob(photo.split(",")[1]), x=>x.charCodeAt(0));
    return new File([bytes],"birthday-pia.jpg",{type:"image/jpeg"});
  }
  async function share(){
    const files = [file(result)];
    try {
      if(!navigator.canShare?.({files})) throw new Error();
      await navigator.share({files,title:teks.kamera.caption});
    }catch(error){
      if(error.name !== "AbortError") setMessage(teks.kamera.bagikanGagal);
    }
  }
  async function savePhoto(photo){
    setDelivery("sending");
    setMessage("");
    try {
      const response = await fetch("/api/selfies",{
        method:"POST",headers:{"X-Photo-Consent":"save-for-creator"},body:file(photo),
        signal:AbortSignal.timeout(15000)
      });
      if(!response.ok) throw new Error();
      setDelivery("sent");
    } catch {
      setDelivery("failed");
    }
  }
  const pending = delivery === "sending";
  return <section id="booth" className="page">
    <h2>{result ? teks.kamera.hasil : teks.kamera.judul}</h2>
    <video ref={video} playsInline muted className="source" aria-hidden="true"/>
    {status==="error" ? <div>
      <p>{teks.kamera.error}</p>
      <button className="next" onClick={again}>{teks.kamera.coba}</button>
    </div> : !result ? <>
      {status==="loading" && <p role="status">{teks.kamera.izin}</p>}
      <div className="viewfinder" hidden={status!=="ready"}>
        <canvas ref={canvas} width={W} height={H} tabIndex={0}
          aria-label={teks.kamera.label}
          onKeyDown={arrows}
          onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e);}}
          onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId)) drag(e);}}/>
        {count>0 && <strong role="status">{count}</strong>}
      </div>
      {status==="ready" && <>
        <p className="note">{teks.kamera.petunjuk}</p>
        <div className="choices">{frames.map(([label],index)=>
          <button key={label} disabled={!!count} aria-pressed={index===style}
            onClick={()=>{frame.current=index;setStyle(index);}}>{label}</button>
        )}</div>
        <p className="note" id="save-notice">{teks.kamera.info}</p>
        {count ? <button className="next" onClick={()=>setCount(0)}>{teks.kamera.batal}</button> :
          <button className="next" aria-describedby="save-notice" onClick={()=>setCount(3)}>{teks.kamera.ambil}</button>}
      </>}
    </> : <>
      <img className="keepsake" alt={teks.kamera.foto} src={result}/>
      <div className="choices">
        <button onClick={again} disabled={pending}>{teks.kamera.ulang}</button>
        <a download="birthday-pia.jpg" href={result}>{teks.kamera.unduh}</a>
        <button onClick={share}>{teks.kamera.bagikan}</button>
      </div>
      <p role="status" className="note">
        {pending && teks.kamera.proses}
        {delivery==="sent" && teks.kamera.sukses}
        {delivery==="failed" && teks.kamera.gagal}
      </p>
      {delivery==="failed" && <button className="skip" onClick={()=>savePhoto(result)}>{teks.kamera.simpan}</button>}
      {message && <p className="note" role="status">{message}</p>}
      <button disabled={pending} className="next" onClick={()=>finish(result)}>{teks.kamera.lanjut}</button>
    </>}
    {!result && <button className="skip" onClick={()=>finish()}>{teks.kamera.lewati}</button>}
  </section>;
}
