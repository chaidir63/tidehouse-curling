import {advanceIce,launch,dt} from './stone-physics.js'
import {callShot} from './shot-calls.js'
import {rivalDelivery,random} from './rival-skips.js'
import {recordEnd,freeGuards,settleDelivery,driftTotal} from './scoring-ends.js'
import {cue} from './audio.js'
export function newMatch(seedOverride){
  const param=typeof location==='undefined'?null:new URLSearchParams(location.search).get('seed')
  const seed=seedOverride??(param!==null&&Number.isFinite(Number(param))?Number(param):Date.now())
  const g={score:[0,0],history:[],end:0,seed:seed>>>0,initialSeed:seed>>>0,speed:1,rivalFast:false,fastForward:false,hammer:1,time:0,bursts:[],paused:false,muted:false,volume:.6,started:true}
  nextEnd(g)
  return g
}
export function nextEnd(g){
  const last=g.history.at(-1)
  if(last?.points)g.hammer=1-last.team
  g.end++;g.extraPending=false;g.used=0;g.stones=[];g.playerSpin=g.end%2?1:-1;g.spin=g.playerSpin
  prepare(g)
}
function prepare(g){
  g.team=(1-g.hammer+g.used)%2
  g.phase=g.team?'thinking':'aim'
  g.wait=.76;g.notice='';g.active=null;g.trail=[];g.sweep=false;g.charging=false
  if(!g.team)g.spin=g.playerSpin??(g.end%2?1:-1)
  g.plan=g.team?rivalDelivery(g):callShot(g,0)
}
export function deliver(g){
  if(!['aim','thinking'].includes(g.phase))return
  g.beforeDelivery=g.stones.map(s=>({...s}))
  g.protectedIds=freeGuards(g).map(s=>s.id)
  const plan={...g.plan}
  if(g.team===0){
    // A small release error is shared by every call; the guide is an intended line.
    plan.angle+=(random(g)-.5)*.024
    plan.weight=Math.max(0,Math.min(100,plan.weight+(random(g)-.5)*4))
  }
  g.active={...launch(g.team,plan),id:g.used+1,hogCrossed:false};g.stones.push(g.active)
  g.used++;g.phase='slide';g.charging=false;g.age=0;g.sweep=false
  cue(g,'slide')
}
export function tick(g){
  if(g.paused)return
  g.time+=dt
  g.bursts=g.bursts.filter(b=>g.time-b.time<.38)
  if(g.charging){
    g.charge=(g.charge+dt*52)%200
    g.plan.weight=100-Math.abs(g.charge-100)
  }
  if(g.phase==='thinking'&&(g.wait-=dt)<=0)deliver(g)
  if(g.phase==='rest'&&(g.wait-=dt)<=0){
    if(g.used===16){recordEnd(g);cue(g,'score')}else prepare(g)
  }
  if(g.phase!=='slide')return
  g.age++
  const s=g.active
  if(!g.stones.includes(s)||Math.hypot(s.vx,s.vy)<2)g.sweep=false
  if(g.sweep&&g.age%18===0)cue(g,'sweep')
  if(g.stones.includes(s)&&(s.vx||s.vy))g.trail.push({x:s.x,y:s.y,sweep:g.sweep})
  const moving=advanceIce(g,(x,y,power)=>{
    g.bursts.push({x,y,power,time:g.time});cue(g,'hit')
  })
  if(!moving){
    settleDelivery(g)
    g.phase='rest';g.sweep=false;g.wait=.55
  }
}
