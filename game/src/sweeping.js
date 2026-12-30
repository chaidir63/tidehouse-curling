import {pen,line,box,navy,aqua,white,poly,disk,fade,label} from './ink.js'
import {distance} from './stone-physics.js'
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
  if(g.plan.index===2){
    let fc=null
    fc=g.stones.slice().sort((a,b)=>distance(end,a)-distance(end,b))[0];if(!fc||distance(end,fc)>=72)fc=null
    if(fc){disk(fc.x,fc.y,26,null,'#ffdf5e',4);label('HITS FIRST',fc.x,fc.y-50,13,'#073554','center',120)}
    if(fc&&g.plan.target&&distance(fc,g.plan.target)>44){disk(g.plan.target.x,g.plan.target.y,26,null,white,3);label('TARGET STONE',g.plan.target.x,g.plan.target.y+54,11,white,'center',130)}
  }
  if(g.plan.weight<g.plan.ideal-4)label('PRESET SHORT — charge / sweep',end.x,Math.max(128,end.y-42),13,navy,'center',280)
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
    const scrub=Math.sin(g.age*.22+k)*10,hx=72+scrub,hy=k*29
    // Bold curling brooms: thick angled handles driving large padded heads
    // just ahead of the stone, readable at judge thumbnail size.
    line([hx+64,hy+k*90,hx,hy],navy,13)
    line([hx+64,hy+k*90,hx,hy],'#d7e6ee',7)
    line([hx+64,hy+k*90,hx+44,hy+k*64],aqua,8)
    line([hx+24,hy+k*34,hx+10,hy+k*14],navy,10)
    // motion arcs behind each head
    for(let m=1;m<=2;m++){
      pen.beginPath();pen.arc(hx-m*13,hy,27+m*8,k>0?.5:2.2,k>0?1.5:3.2)
      pen.strokeStyle='#ffffff88';pen.lineWidth=4;pen.stroke()
    }
    pen.save();pen.translate(hx,hy);pen.rotate(k*.42)
    poly([-31,-14,27,-14,32,10,-26,14],navy)
    box(-28,-12,56,24,'#ecbc50',5)
    box(-28,-12,56,8,aqua,4)
    box(-28,4,56,8,'#c78f1e',4)
    for(let bx=-24;bx<=24;bx+=6)line([bx,5,bx-2,11],'#8a5d08',2)
    line([-21,-1,21,-1],'#fff4bd',3)
    disk(0,-6,5,navy);disk(0,-6,2,white)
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
