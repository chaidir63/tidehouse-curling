export const start = {x:88,y:356}, radius=22, dt=1/120
const drag=282, curve=.00097
export const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))

// Circular arc through the requested contact point, integrated by distance.
export function deliveryTo(target,spin,extra=0){
  const half=Math.asin(distance(start,target)*curve/2)
  return {spin, angle:Math.atan2(target.y-start.y,target.x-start.x)-spin*half,
    weight:clamp((2*half/curve+extra-280)/7,0,100)}
}
export function launch(team,{weight,spin,angle}){
  const speed=Math.sqrt(2*drag*(280+7*weight))
  return {...start,team,spin,rot:0,vx:speed*Math.cos(angle),vy:speed*Math.sin(angle)}
}
export function glide(s,swept){
  const speed=Math.hypot(s.vx,s.vy)
  if(!speed)return
  const next=Math.max(0,speed-drag*dt*(swept?.88:1))
  const step=(next+speed)*dt/2
  const turn=s.spin*curve*step*(swept?.92:1)
  const mid=Math.atan2(s.vy,s.vx)+turn/2
  s.x+=step*Math.cos(mid); s.y+=step*Math.sin(mid)
  s.vx=next*Math.cos(mid+turn/2); s.vy=next*Math.sin(mid+turn/2)
  s.rot+=step*s.spin*.009
}
export const bounds={left:32,right:885,top:135,bottom:577}
export const onSheet=s=>s.x>bounds.left&&s.x<bounds.right&&s.y>bounds.top&&s.y<bounds.bottom
export function advanceIce(g,impact){
  for(const s of g.stones){
    glide(s,g.sweep&&s===g.active)
    if(s===g.active&&s.x-radius>327)s.hogCrossed=true
  }
  for(let i=0;i<g.stones.length;i++)for(const b of g.stones.slice(i+1)){
    const a=g.stones[i], d=distance(a,b)
    if(d>=2*radius||!d)continue
    const nx=(b.x-a.x)/d, ny=(b.y-a.y)/d, shift=radius-d/2
    a.x-=nx*shift; a.y-=ny*shift; b.x+=nx*shift; b.y+=ny*shift
    const impulse=.955*((a.vx-b.vx)*nx+(a.vy-b.vy)*ny)
    if(impulse<=0)continue
    a.vx-=impulse*nx; a.vy-=impulse*ny; b.vx+=impulse*nx; b.vy+=impulse*ny
    a.spin*=.35; b.spin*=.35
    if(impulse>30)impact((a.x+b.x)/2,(a.y+b.y)/2,impulse)
  }
  g.stones=g.stones.filter(onSheet)
  return g.stones.some(s=>s.vx||s.vy)
}
