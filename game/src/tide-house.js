import {pen,line,disk,box,label,poly,white,aqua,navy,fade} from './ink.js'
import {button,driftTotal,houseRadius} from './scoring-ends.js'
export function rings(end,used=0){
  const {x,y}=button(end,used)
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
  const fin=button(end,16).y
  if(used<16){
    pen.setLineDash([7,6]);disk(x,fin,26,'#ffffff44',navy,3);pen.setLineDash([])
    disk(x,fin,4,navy)
    const d=Math.sign(fin-y)||1
    const tip=fin+d*15,base=y-d*15
    line([x+122,base,x+122,tip-d*17],navy,16)
    line([x+122,base,x+122,tip-d*17],aqua,8)
    poly([x+99,tip-d*26,x+145,tip-d*26,x+122,tip],navy)
    poly([x+108,tip-d*22,x+136,tip-d*22,x+122,tip-d*6],aqua)
  }
}
export function tideTrack(end,used=0){
  const {x,y}=button(end,used),fin=button(end,16).y
  box(934,153,30,405,navy,14)
  for(let i=210;i<=502;i+=10)line([940,i,i%50?944:948,i],'#6e94ae',2)
  line([949,209,949,501],'#31556d',4)
  line([949,y,949,fin],aqua,8)
  disk(949,fin,6,null,aqua,3)
  const d=Math.sign(fin-y)||1
  label('FINAL',949,fin+d*25,13,aqua,'center',46)
  poly([909,y,931,y-9,931,y+9],navy);disk(949,y,10,white,aqua,3)
  if(used<16)label('NOW',949,y-d*25,13,white,'center',46)
  label('TIDE',949,532,12,white,'center',30)
}
