import {distance} from './stone-physics.js'
const tides=[0,-56,42,0,74,-70,-24,68]
export const button=end=>({x:735,y:356+tides[end-1]})
export const houseRadius=145
export function countingStones(g){
  const d=s=>distance(s,button(g.end))
  const near=g.stones.filter(s=>d(s)<=houseRadius+22).sort((a,b)=>d(a)-d(b))
  const other=near.find(s=>s.team!==near[0].team)
  return near.filter(s=>!other||d(s)<d(other)-.001)
}
export function recordEnd(g){
  const count=countingStones(g), team=count[0]?.team
  if(count.length)g.score[team]+=count.length
  g.history.push({team,points:count.length,hammer:g.hammer})
  g.phase=g.end===8?'final':'end'
}
