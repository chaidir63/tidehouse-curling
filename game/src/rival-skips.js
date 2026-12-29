import {callShot} from './shot-calls.js'
import {button,countingStones} from './scoring-ends.js'
// Name, preferred opening, hit frequency and delivery dispersion in pixels.
const skips=[['Pip Shoal',0,.19,58,'Finds open ice'],['Finn Bell',1,.28,45,'Builds a guard wall'],['Kit Reef',2,.78,39,'Hits first'],
 ['Sol Haven',3,.35,44,'Freezes to cover'],['Ivy North',1,.59,30,'Guards, then strikes'],['Rook Gale',2,.72,21,'Last-end closer']]
export const rival=end=>skips[end>8?5:[0,1,2,3,4,2,4,5][end-1]]
export function random(g){
  g.seed=(Math.imul(1664525,g.seed)+1013904223)>>>0
  return g.seed/4294967296
}
export function rivalDelivery(g){
  const [,opening,attack,spread]=rival(g.end)
  const lead=countingStones(g)[0]?.team
  let i=lead===0&&random(g)<attack?2:lead===1&&g.used<10?1:0
  if(g.used<4&&opening!==2)i=opening
  if(lead===0&&i===0&&opening===3)i=3
  if(g.used===15&&lead===0)i=2
  g.spin=random(g)<.5?-1:1
  const c=button(g.end,g.used)
  const point=i===1?{x:465+random(g)*72,y:c.y+(random(g)-.5)*130}:undefined
  const plan=callShot(g,i,1,point)
  plan.angle+=(random(g)-.5)*2*spread/650
  plan.weight=Math.min(100,plan.weight+(random(g)-.5)*spread/4)
  return plan
}
