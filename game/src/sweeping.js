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
  const path=p.flatMap(s=>[s.x,s.y])
  line(path,'#1889b254',38);line(path,'#ffffffa8',30)
  for(let i=1;i<p.length;i++){
    const {x,y,sweep}=p[i],prev=p[i-1]
    if(!sweep)continue
    pen.save();pen.translate(x,y);pen.rotate(Math.atan2(y-prev.y,x-prev.x))
    box(-5,-24,8,48,'#01b5c465');box(-5,-20,8,40,'#eaffffa9')
    for(const k of [-1,1]){
      line([-6,23*k,1,23*k],'#018fae',3)
      if(i%3===0)line([-8,18*k,1,26*k],'#fcffff',4)
      if(i%9===0)line([-5,17*k,4,0],'#008c9aba',4)
      if(i%2===0)disk(0,k*(27+10*Math.sin(i*134)),i%5*.8,white)
    }
    pen.restore()
  }
  if(!g.sweep)return
  const s=g.active
  for(let k of [-1,1]){
    pen.save();pen.translate(s.x+43+(k===1?25:0),s.y+k*(24+Math.sin(g.age*.31)*18))
    pen.rotate(k*.45)
    box(-5,k===1?0:-116,10,116,navy,5);box(-3,k===1?0:-115,4,114,'#4d7d9b',2)
    box(-5,k*80,10,17,aqua,2)
    box(-12,-27,24,54,navy,6);box(-10,-24,6,48,'#00b3b9',2)
    box(-4,-23,13,46,aqua,4);box(-1,-13,8,26,navy,3)
    for(let j=-22;j<23;j+=4)box(-13,j,5,2,white)
    pen.restore()
  }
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
