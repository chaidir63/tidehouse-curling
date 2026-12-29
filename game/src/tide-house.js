import {pen,line,disk,box,label,poly,white,aqua,navy,fade} from './ink.js'
import {button,houseRadius} from './scoring-ends.js'
export function rings(end){
  const {x,y}=button(end)
  disk(x,y,houseRadius,fade(y-145,290,'#135699','#128ecc','#064d94'),'#0e497a',3)
  disk(x,y,101,'#f5ffff','#c1e1ec',2)
  disk(x,y,63,fade(y-63,126,'#ff5361','#eb233d','#c71837'))
  disk(x,y,24,white)
  line([x,110,x,605],'#12395c69',1.6)
  line([12,y,932,y],'#12497566',1.6)
  disk(x,y,5,navy)
  for(let j=0;j<60;j++){
    let a=j*Math.PI/30,c=Math.cos(a),s=Math.sin(a),r=j%5?139:133
    line([x+143*c,y+143*s,x+r*c,y+r*s],'#b6f9ff99',j%5?1:3)
  }
}
export function tideTrack(end){
  const {x,y}=button(end),next=button(end+1).y,d=Math.sign(next-y)
  box(923,153,52,405,navy,22)
  label('TIDE',949,181,19,aqua,'center',44)
  for(let i=210;i<=502;i+=10)line([930,i,i%50?935:940,i],'#6e94ae',2)
  line([949,209,949,501],'#31556d',4)
  if(d){
    pen.setLineDash([6,5]);disk(x,next,34,'#ffffff55',navy,3);pen.setLineDash([])
    line([x-188,y,x-188,next],navy,5)
    poly([x-200,next-d*16,x-176,next-d*16,x-188,next+d*3],navy)
    label('NEXT',x-188,next+22*d,15,navy,'center',58)
    line([949,y,949,next],aqua,8)
    poly([935,next-d*13,963,next-d*13,949,next+d*4],aqua)
    disk(949,next+16*d,7,null,aqua,2)
    line([889,next,923,next],'#117490',2)
  }
  poly([909,y,931,y-9,931,y+9],navy);disk(949,y,10,white,aqua,3)
  label(d?'NEXT':'LAST',949,532,16,white,'center',43)
}
