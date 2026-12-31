import {start,distance,deliveryTo,launch,glide,onSheet,radius,bounds,clamp} from './stone-physics.js'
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
export function weightBand({ideal,weight}){
  const low=Math.max(0,ideal-4),high=Math.min(100,ideal+4)
  return {low,high,status:weight<low?'SHORT':weight>high?'HEAVY':'ON WEIGHT'}
}
export function traceDelivery(g){
  const s=launch(g.team,g.plan),path=[start]
  do{
    glide(s,false)
    path.push({x:s.x,y:s.y})
    const contact=g.stones.find(b=>distance(s,b)<2*radius)
    if(contact)return {path,contact}
    if(!onSheet(s)){
      path[path.length-1]={x:clamp(s.x,bounds.left,bounds.right),y:clamp(s.y,bounds.top,bounds.bottom)}
      return {path,out:true}
    }
  }while(s.vx||s.vy)
  return {path}
}
