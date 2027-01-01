import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {newMatch,deliver,tick,nextEnd} from '../game/src/match.js'
import {button,countingStones,recordEnd} from '../game/src/scoring-ends.js'
import {weightBand,traceDelivery} from '../game/src/shot-calls.js'
import {distance} from '../game/src/stone-physics.js'
import {replay,replaySeeds} from '../game/src/shots.js'

function settle(g,sweep=false){
  while(g.phase==='slide'){g.sweep=sweep;tick(g)}
}
const shots=JSON.parse(readFileSync(new URL('../shots.json',import.meta.url)))
assert.deepEqual(shots.map(s=>new URLSearchParams(s.query).get('shot')),Object.keys(replaySeeds))
for(const {query} of shots){
  const params=new URLSearchParams(query),name=params.get('shot'),seed=+params.get('seed')
  assert.equal(seed,replaySeeds[name])
  const g=newMatch(seed)
  assert.ok(replay(g,name))
  if(name==='cover'){
    assert.deepEqual([g.end,g.used,g.age,g.sweep],[7,15,120,true])
    assert.deepEqual(countingStones(g).map(s=>s.id),[8])
    assert.deepEqual(countingStones(g,16).map(s=>s.id),[8])
    assert.ok(g.trail.every(p=>p.sweep))
  }else if(name==='draw'){
    assert.equal(weightBand(g.plan).status,'ON WEIGHT')
    const {path,contact}=traceDelivery(g)
    // Dense late-end draw: a guard may sit on the line; guide must show it.
    assert.ok(contact===undefined||g.stones.includes(contact))
    deliver(g);settle(g)
    assert.ok(distance(g.active,button(g.end,g.used))<145)
  }else if(name==='takeout'){
    const gold=g.plan.target
    assert.deepEqual(g.score,[6,7]);assert.equal(gold.team,1)
    assert.ok(g.bursts.length>=1&&gold.vx>0&&distance(gold,g.active)>80)
    settle(g)
    assert.ok(!g.stones.includes(gold)&&g.stones.includes(g.active))
    assert.equal(countingStones(g,16)[0].team,1)
  }else{
    assert.deepEqual([g.phase,g.end,g.hammer,...g.score],['final',8,0,8,7])
  }
}
const g=newMatch(154)
for(const [delta,status] of [[-5,'SHORT'],[-4,'ON WEIGHT'],[4,'ON WEIGHT'],[5,'HEAVY']]){
  g.plan.weight=g.plan.ideal+delta
  assert.equal(weightBand(g.plan).status,status)
}
g.plan.weight=100
const heavy=traceDelivery(g)
assert.ok(heavy.out);assert.equal(heavy.path.at(-1).x,885)
g.plan.weight=g.plan.ideal
const end=traceDelivery(g).path.at(-1)
const near={x:end.x+55,y:end.y,team:1}
g.stones=[near];assert.equal(traceDelivery(g).contact,undefined)
const blocker={...end,team:0}
g.stones.push(blocker);assert.equal(traceDelivery(g).contact,blocker)
const dry=newMatch(154),wet=newMatch(154)
deliver(dry);deliver(wet);settle(dry);settle(wet,true)
assert.ok(wet.active.x>dry.active.x)

// Exercise the actual canvas handlers and scoreboard with a recording context.
const labels=[]
const pen=new Proxy({createLinearGradient:()=>pen,fillText:(...args)=>labels.push([args[0],...pen.pos]),translate:(...pos)=>pen.pos=pos},
  {get:(obj,key)=>obj[key]??(()=>{})})
const canvas={getContext:()=>pen,style:{},setPointerCapture(){},getBoundingClientRect:()=>({left:0,top:0,width:1280,height:720})}
globalThis.document={querySelector:()=>canvas}
globalThis.window={}
globalThis.AudioContext=class {}
const {controls}=await import('../game/src/input-aim.js')
const {hud}=await import('../game/src/hud-scoreboard.js')
const m=newMatch(3);m.muted=true;controls(m)
function pointer(type,x,y){canvas['onpointer'+type]({pointerId:1,pointerType:'mouse',clientX:x,clientY:y})}
const preset=m.plan
pointer('move',735,356);pointer('move',305,580);assert.equal(m.plan,preset)
pointer('down',266,680);pointer('up',266,680)
const weight=m.plan.weight
pointer('down',735,356);pointer('move',720,330);pointer('up',720,330);pointer('move',305,580)
assert.equal(m.plan.weight,weight);assert.deepEqual(m.plan.target,{x:720,y:330})
assert.equal(m.phase,'aim');pointer('down',730,660);pointer('up',730,660);assert.equal(m.phase,'slide')
const tie=newMatch(3)
for(let i=1;i<=10;i++){
  tie.used=16
  if(i===10)tie.stones=[{...button(i,16),team:0}]
  recordEnd(tie);if(i<10)nextEnd(tie)
}
hud(tie)
assert.deepEqual(labels.filter(([,x])=>x===417).map(([t])=>t),['X2',1,0])
console.log('PASS replays, weight, bounds, contact, sweep, mouse and tenth-end scoreboard')
