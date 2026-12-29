import {start,distance,deliveryTo,launch,glide} from './stone-physics.js'
import {button} from './scoring-ends.js'
export const calls=['Draw','Guard','Takeout','Freeze']
export function callShot(g,index,team=0,point){
  const center=button(g.end,g.used)
  const sorted=g.stones.slice().sort((a,b)=>distance(a,center)-distance(b,center))
  const foe=sorted.find(s=>s.team!==team)
  let target=point||[center,{x:504,y:center.y},foe||center,foe||sorted[0]||center][index]
  if(index===3){
    const ratio=42/distance(start,target)
    target={x:target.x+(start.x-target.x)*ratio,y:target.y+(start.y-target.y)*ratio}
  }
  const plan=deliveryTo(target,g.spin,index===2?300:0)
  return {...plan,index,target,ideal:plan.weight,weight:Math.max(0,plan.weight-(team===0?29:0))}
}
export function traceDelivery(g){
  const s=launch(0,g.plan),path=[]
  do{
    path.push({x:s.x,y:s.y})
    glide(s,false)
    if(g.stones.some(b=>distance(s,b)<44))break
  }while(s.vx||s.vy)
  return path
}
