import {newMatch,tick} from './match.js'
import {pen,navy,box,disk,aqua} from './ink.js'
import {iceSheet} from './sheet-art.js'
import {granite} from './stone-art.js'
import {guide,brushTrail,impactLines,chips} from './sweeping.js'
import {hud,forecast} from './hud-scoreboard.js'
import {controls} from './input-aim.js'
import {dt,launch} from './stone-physics.js'
import {countingStones} from './scoring-ends.js'
import {replay,replaySeeds} from './shots.js'
const params=new URLSearchParams(location.search)
// Saved shot replays have a recorded seed; ordinary new games use the clock.
export const game=newMatch(params.has('shot')&&!params.has('seed')?replaySeeds[params.get('shot')]:undefined)
if(!params.has('shot'))game.started=false
let frozen=replay(game,params.get('shot'))
const input=controls(game)
for(const event of ['pointerdown','keydown'])window.addEventListener(event,()=>{
  if(frozen)game.sweep=false
  frozen=false
},true)
function paint(g){
  box(0,0,1280,720,navy);iceSheet(g.end,g.used);forecast(g)
  pen.save();pen.beginPath();pen.rect(0,110,978,489);pen.clip()
  if(g.phase==='aim'||g.phase==='thinking'){
    guide(g);granite(launch(g.team,g.plan))
  }else brushTrail(g)
  if(g.phase==='end'||g.phase==='final')for(const s of countingStones(g)){
    disk(s.x,s.y,28,null,navy,7);disk(s.x,s.y,28,null,aqua,4)
  }
  if(g.phase==='slide')impactLines(g)
  for(const s of g.stones){pen.save();if(s.y<160||s.y>552||s.x>855)pen.globalAlpha=.38;granite(s);pen.restore()}chips(g);pen.restore();hud(g)
}
let last=performance.now(),remaining=0
function frame(now){
  remaining+=Math.min(.1,(now-last)/1000);last=now
  while(remaining>=dt){
    if(!frozen){
      input(dt)
      // Charge and input use real time; acceleration only advances travel/thinking/rest.
      const rate=game.phase==='aim'?1:game.phase==='slide'&&!game.team?Math.min(2,game.speed):game.team&&(game.rivalFast||game.fastForward)?Math.max(4,game.speed):game.speed
      for(let i=0;i<rate;i++){
        const phase=game.phase;tick(game)
        if(game.phase!==phase)break
      }
    }
    remaining-=dt
  }
  paint(game);schedule()
}
paint(game)
// Some embedded browsers stop delivering animation frames even when visible.
function schedule(){
  const id=requestAnimationFrame(now=>{clearTimeout(timer);frame(now)})
  const timer=setTimeout(()=>{
    cancelAnimationFrame(id)
    frame(performance.now())
  },100)
}
schedule()
