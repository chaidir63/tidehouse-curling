import {pen,line,box,navy,aqua,white,poly,disk,fade} from './ink.js'
import {traceDelivery} from './shot-calls.js'
export function guide(g){
  const path=traceDelivery(g),end=path.at(-1),xy=path.flatMap(s=>[s.x,s.y])
  line(xy,'#ffffffbb',9);pen.setLineDash([13,9]);line(xy,'#0d4769',4);pen.setLineDash([])
  disk(end.x,end.y,22,'#ffffff55','#073554',3)
  disk(end.x,end.y,6,null,'#073554',2)
  for(let a=0;a<4;a++){
    const x=Math.cos(a*Math.PI/2),y=Math.sin(a*Math.PI/2)
    line([end.x+x*14,end.y+y*14,end.x+x*30,end.y+y*30],navy,3)
  }
}
export function brushTrail(g){
  const p=g.trail
  if(p.length<2)return
  // A tapered, translucent ice polish follows only the swept samples.
  line(p.flatMap(s=>[s.x,s.y]),'#ffffff65',3)
  for(let i=1;i<p.length;i++){
    const s=p[i],prev=p[i-1]
    if(!s.sweep)continue
    const angle=Math.atan2(s.y-prev.y,s.x-prev.x),nx=-Math.sin(angle),ny=Math.cos(angle)
    const w=3+23*Math.pow(i/p.length,.8),old=3+23*Math.pow((i-1)/p.length,.8)
    poly([prev.x+nx*old,prev.y+ny*old,s.x+nx*w,s.y+ny*w,
      s.x-nx*w,s.y-ny*w,prev.x-nx*old,prev.y-ny*old],'#b7fffa55')
    line([prev.x+nx*old,prev.y+ny*old,s.x+nx*w,s.y+ny*w],'#efffffaa',1.5)
    line([prev.x-nx*old,prev.y-ny*old,s.x-nx*w,s.y-ny*w],'#43c9d977',1)
  }
  if(!g.sweep)return
  const s=g.active,angle=Math.atan2(s.vy,s.vx)
  disk(s.x,s.y,30,null,'#ffffff',4);disk(s.x,s.y,35,null,'#43c9d9',2)
  pen.save();pen.translate(s.x,s.y);pen.rotate(angle)
  for(const k of [-1,1]){
    const scrub=Math.sin(g.age*.22+k)*9,hx=54+scrub,hy=k*24
    // Two long handles converge from opposite sides onto broad curling pads.
    line([hx+68,hy+k*120,hx,hy],navy,9)
    line([hx+68,hy+k*120,hx,hy],'#87aabd',5)
    line([hx+48,hy+k*87,hx+38,hy+k*68],aqua,7)
    pen.save();pen.translate(hx,hy);pen.rotate(k*.5)
    poly([-28,-12,25,-12,29,9,-24,12],navy)
    box(-26,-9,52,18,'#ecbc50',5)
    box(-24,-9,48,6,aqua,3)
    line([-18,6,18,6],'#fff4bd',3)
    disk(0,-2,4,navy)
    pen.restore()
  }
  pen.restore()
}
export function chips(g){
  for(const b of g.bursts){
    const t=(g.time-b.time)/.38
    pen.save();pen.globalAlpha=1-t
    disk(b.x,b.y,15+t*49,null,white,5)
    for(let j=0;j<(b.power>250?20:9);j++){
      pen.save();pen.translate(b.x,b.y);pen.rotate(j*2.4)
      const r=(30+j%5*15)*Math.sqrt(t)
      poly([r-19,0,r,4,r+5,-3],j%3?white:'#4fefff');pen.restore()
    }
    pen.restore()
  }
}
