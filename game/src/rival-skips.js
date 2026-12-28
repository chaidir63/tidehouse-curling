import {callShot} from './shot-calls.js'
import {button,countingStones} from './scoring-ends.js'
// Name, preferred opening, hit frequency and delivery dispersion in pixels.
const skips=[['Pip Shoal',0,.19,58],['Finn Bell',1,.28,45],['Kit Reef',2,.78,39],
 ['Sol Haven',3,.35,44],['Ivy North',1,.59,30],['Rook Gale',2,.72,21]]
export const rival=end=>skips[[0,1,2,3,4,2,4,5][end-1]]
export function rivalDelivery(g){
  const [,opening,attack,spread]=rival(g.end)
  const random=()=>{g.seed=(Math.imul(1664525,g.seed)+1013904223)>>>0;return g.seed/4294967296}
  const lead=countingStones(g)[0]?.team
  let i=lead===0&&random()<attack?2:lead===1&&g.used<10?1:0
  if(g.used<4&&opening!==2)i=opening
  if(lead===0&&i===0&&opening===3)i=3
  if(g.used===15&&lead===0)i=2
  g.spin=random()<.5?-1:1
  const c=button(g.end)
  const point=i===1?{x:465+random()*72,y:c.y+(random()-.5)*130}:undefined
  const plan=callShot(g,i,1,point)
  plan.angle+=(random()-.5)*2*spread/650
  plan.weight=Math.min(100,plan.weight+(random()-.5)*spread/4)
  return plan
}
