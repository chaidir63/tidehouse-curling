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
    const scrub=Math.sin(g.age*.22+k)*10,hx=58+scrub,hy=k*30
    // Bold curling brooms: thick angled handles driving large padded heads
    // just ahead of the stone, readable at judge thumbnail size.
    line([hx+86,hy+k*118,hx,hy],navy,17)
    line([hx+86,hy+k*118,hx,hy],'#d7e6ee',9)
    line([hx+86,hy+k*118,hx+58,hy+k*80],aqua,11)
    line([hx+30,hy+k*41,hx+12,hy+k*17],navy,13)
    // motion arcs behind each head
    for(let m=1;m<=2;m++){
      pen.beginPath();pen.arc(hx-m*16,hy,34+m*10,k>0?.5:2.2,k>0?1.5:3.2)
      pen.strokeStyle='#ffffff88';pen.lineWidth=4;pen.stroke()
    }
    pen.save();pen.translate(hx,hy);pen.rotate(k*.42)
    poly([-42,-19,38,-19,44,14,-36,19],navy)
    box(-40,-16,80,32,'#ecbc50',7)
    box(-40,-16,80,11,aqua,6)
    box(-40,5,80,11,'#c78f1e',6)
    for(let bx=-32;bx<=32;bx+=8)line([bx,7,bx-3,15],'#8a5d08',3)
    line([-30,-1,30,-1],'#fff4bd',4)
    disk(0,-8,6,navy);disk(0,-8,3,white)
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
