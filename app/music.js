// Soft piano arrangement in F major. Times are in quarter notes.
export const piano = (() => {
  const melody = [
    [60,.75],[60,.25],[62,1],[60,1],[65,1],[64,2],
    [60,.75],[60,.25],[62,1],[60,1],[67,1],[65,2],
    [60,.75],[60,.25],[72,1],[69,1],[65,1],[64,1],[62,1],
    [70,.75],[70,.25],[69,1],[65,1],[67,1],[65,3.5]
  ];
  const bass = [
    [41,48,57],[48,52,55],[43,50,58],[41,48,57],
    [45,52,60],[46,53,58],[48,55,58],[41,48,57]
  ];
  const beat = .78;
  let context, master, timer;

  function key(note, start, duration, strength) {
    const hz = 440 * 2 ** ((note-69)/12);
    // Higher harmonics fade sooner than the fundamental.
    for (const [multiple,level,decay] of [[1,1,1],[2.002,.35,.65],[3.007,.12,.36],[4.016,.05,.23]]) {
      const string = context.createOscillator();
      const volume = context.createGain();
      const end = start + (duration*beat + 1.7)*decay;
      string.frequency.value = hz*multiple;
      volume.gain.setValueAtTime(0,start);
      volume.gain.linearRampToValueAtTime(strength*level,start+.012);
      volume.gain.exponentialRampToValueAtTime(strength*level*.38,start+.18*decay);
      volume.gain.exponentialRampToValueAtTime(.00001,end);
      string.connect(volume).connect(master);
      string.start(start);
      string.stop(end+.02);
    }
  }

  function play() {
    const start = context.currentTime + .04;
    let time = start;
    melody.forEach(([note,duration]) => {
      key(note,time,duration,duration<1 ? .17 : .23);
      time += beat*duration;
    });
    bass.forEach((chord,bar) => chord.forEach((note,i) => {
      key(note,start + (1+bar*3+i*.72)*beat,2.5-i*.4,i === 0 ? .11 : .07);
    }));
    timer = setTimeout(play,(time-start+3)*1000);
  }
  function start(){
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    if (!context) {
      context = new Audio();
      master = context.createGain();
      master.gain.value = .48;
      master.connect(context.destination);
      play();
    }
    if(context.state === "suspended") context.resume().catch(() => {});
  }
  function volume(on,quiet){
    if(!context) return;
    master.gain.setTargetAtTime(on ? (quiet ? .23 : .48) : 0,context.currentTime,on ? .3 : .025);
  }
  function stop(){
    clearTimeout(timer);
    if(context) context.close();
    context = null;
  }
  return {start,volume,stop};
})();
