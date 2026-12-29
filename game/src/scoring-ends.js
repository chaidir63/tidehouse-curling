import {distance} from './stone-physics.js'
const tides=[0,-56,42,0,74,-70,-24,68]
const startY=end=>356+tides[(end-1)%8]
// In-end drift: the button creeps toward next end's tide during the end,
// capped at 40px total (2.5px per delivery) so it is visible and plannable
// without swinging balance. Scoring uses the drifted position.
export const driftTotal=end=>Math.max(-40,Math.min(40,startY(end+1)-startY(end)))
export const button=(end,used=0)=>({x:735,y:startY(end)+driftTotal(end)*Math.min(16,Math.max(0,used))/16})
export const houseRadius=145
export function countingStones(g, used=g.used, deliveryCount){
  const d=s=>distance(s,button(g.end,deliveryCount??used))
  const near=g.stones.filter(s=>d(s)<=houseRadius+22).sort((a,b)=>d(a)-d(b))
  const other=near.find(s=>s.team!==near[0].team)
  return near.filter(s=>!other||d(s)<d(other)-.001)
}
export function recordEnd(g){
  const count=countingStones(g), team=count[0]?.team
  if(count.length)g.score[team]+=count.length
  g.history.push({team,points:count.length,hammer:g.hammer})
  g.extraPending=g.end>=8&&g.score[0]===g.score[1]
  g.phase=g.end>=8&&!g.extraPending?'final':'end'
}

// Protect opposing guards outside the house, between hog and tee, for deliveries 1–4.
export function freeGuards(g){
  if(g.used>=4)return []
  const c=button(g.end,g.used)
  return g.stones.filter(s=>s.team!==g.team&&s.x>327&&s.x<c.x&&distance(s,c)>houseRadius+22)
}
export function settleDelivery(g){
  const violated=g.protectedIds.some(id=>!g.stones.some(s=>s.id===id))
  if(violated){
    g.stones=g.beforeDelivery.map(s=>({...s}))
    g.notice='FREE GUARD RESTORED • SHOOTER REMOVED'
  }else{
    // Only this delivery is hog-tested; stones already in play can be knocked back.
    g.stones=g.stones.filter(s=>s!==g.active||s.hogCrossed)
    g.notice=g.stones.includes(g.active)?'':'HOG LINE / OUT OF PLAY'
  }
}
