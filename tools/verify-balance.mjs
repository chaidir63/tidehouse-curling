import assert from 'node:assert/strict'
import {newMatch,deliver,tick,nextEnd} from '../game/src/match.js'
import {callShot} from '../game/src/shot-calls.js'

export function simulate(seed,strategy){
  const g=newMatch(seed),calls=[0,0,0,0]
  let steps=0,deliveries=0,swept=0
  while(g.phase!=='final'&&steps++<200000){
    if(g.phase==='end')nextEnd(g)
    if(g.phase==='aim'){
      const i=strategy==='mixed'?Math.floor(g.used/2)%4:0
      if(strategy==='mixed'){
        g.plan=callShot(g,i)
        g.plan.weight=Math.min(100,g.plan.weight+9)
      }
      calls[i]++;deliver(g);deliveries++
    }
    if(strategy==='mixed'&&g.phase==='slide'&&g.team===0){g.sweep=true;swept++}
    tick(g)
  }
  assert.equal(g.phase,'final');assert.ok(g.end>=8)
  return {seed,strategy,score:g.score,ends:g.end,playerDeliveries:deliveries,calls,sweptTicks:swept}
}
for(const seed of [154,1,42,2026,20261229])for(const strategy of ['preset','mixed']){
  const result=simulate(seed,strategy)
  console.log(JSON.stringify(result))
  if(seed===154&&strategy==='preset')assert.ok(result.score[0]<=result.score[1],'benchmark preset must not win')
  if(seed===154&&strategy==='mixed')assert.ok(Math.abs(result.score[0]-result.score[1])<=3,'benchmark full-sweep mixed play must stay competitive')
}
