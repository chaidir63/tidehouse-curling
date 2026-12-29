import assert from 'node:assert/strict'
import {newMatch,deliver,tick,nextEnd} from '../game/src/match.js'
import {deliveryTo,advanceIce} from '../game/src/stone-physics.js'
import {button,freeGuards,settleDelivery,recordEnd} from '../game/src/scoring-ends.js'
import {rival} from '../game/src/rival-skips.js'

// Real delivery and collisions must restore a removed protected guard and discard the shooter.
function hitGuard(used){
  const g=newMatch(154)
  g.used=used;g.team=0;g.phase='aim'
  g.stones=[{id:1,x:500,y:356,vx:0,vy:0,spin:0,rot:0,team:1,hogCrossed:true}]
  g.plan=deliveryTo(g.stones[0],1,700)
  const expected=structuredClone(g.stones)
  deliver(g)
  let n=0;while(g.phase==='slide'&&n++<3000)tick(g)
  assert.equal(g.phase,'rest')
  return {g,expected}
}
const early=hitGuard(1)
assert.deepEqual(early.g.stones,early.expected)
assert.match(early.g.notice,/FREE GUARD RESTORED/)
const legal=hitGuard(4)
assert.ok(!legal.g.stones.some(s=>s.id===1),'stone 5 can remove the guard')
const g=newMatch(154)
g.stones=[{id:1,x:735,y:356,team:1},{id:2,x:500,y:356,team:1},{id:3,x:500,y:356,team:0}]
assert.deepEqual(freeGuards(g).map(s=>s.id),[2],'house and own stones are not protected')
g.used=4;assert.deepEqual(freeGuards(g),[])
g.protectedIds=[];g.beforeDelivery=[]
const bumped={id:1,x:310,team:1},shooter={id:2,x:320,team:0,hogCrossed:true}
g.stones=[bumped,shooter];g.active=shooter;settleDelivery(g)
assert.equal(g.stones.length,2,'previously crossed stones stay when knocked behind hog')
shooter.hogCrossed=false;settleDelivery(g)
assert.deepEqual(g.stones,[bumped],'only failed delivery is hog-removed')
g.stones=[{x:884.99,y:356,vx:0,vy:0},{x:885,y:356,vx:0,vy:0}]
advanceIce(g,()=>{});assert.equal(g.stones.length,1)
const tie=newMatch(154);tie.end=8;tie.stones=[];tie.score=[3,3];tie.hammer=1
recordEnd(tie);assert.equal(tie.phase,'end');assert.equal(tie.extraPending,true)
nextEnd(tie);assert.equal(tie.end,9);assert.equal(tie.hammer,1,'blank retains hammer')
assert.deepEqual(button(9),button(1));assert.equal(rival(9)[0],'Rook Gale')
tie.stones=[{...button(9),team:0}];recordEnd(tie);assert.equal(tie.phase,'final');assert.deepEqual(tie.score,[4,3])
const equalized=newMatch(154);equalized.end=8;equalized.score=[2,3];equalized.stones=[{...button(8),team:0}]
recordEnd(equalized);nextEnd(equalized);assert.equal(equalized.hammer,1,'non-scorer has extra-end hammer')
const now=Date.now
try{
  Date.now=()=>12345;assert.equal(newMatch().initialSeed,12345)
  Date.now=()=>54321;assert.equal(newMatch().initialSeed,54321)
  globalThis.location={search:'?seed=154'};assert.equal(newMatch().initialSeed,154)
  assert.equal(newMatch(42).initialSeed,42)
}finally{Date.now=now;delete globalThis.location}
console.log('PASS: live FGZ collision/restoration, fifth-stone removal, guard eligibility, hog semantics, rail bound, extra ends, hammer and seed overrides')
