let ctx
export function enableAudio(){
  ctx??=new AudioContext()
  if(ctx.state==='suspended')ctx.resume()
}
export function cue(g,type){
  if(!ctx||g.muted)return
  const notes={hit:[960,315],sweep:[142,166],slide:[230,375],score:[440,554,659,880],click:[540]}[type]
  notes.forEach((f,i)=>{
    const o=ctx.createOscillator(),v=ctx.createGain(), t=ctx.currentTime+i*(type==='score'?.105:.014)
    o.type=type==='hit'?'triangle':'sine';o.frequency.value=f
    v.gain.setValueAtTime((type==='sweep'?.016:.095)*(g.volume??.6),t)
    v.gain.exponentialRampToValueAtTime(.0001,t+(type==='score'?.46:.14))
    o.connect(v).connect(ctx.destination);o.start(t);o.stop(t+.5)
  })
}
