import {pen,box,label,line,poly,disk,fade,navy,white,muted,aqua,gold,red} from './ink.js'
import {rival} from './rival-skips.js'
import {calls} from './shot-calls.js'
import {beacon} from './headland.js'
import {countingStones} from './scoring-ends.js'
function hammer(x,y){
  pen.save();pen.translate(x,y);pen.scale(1.14,1.14);pen.rotate(.68)
  box(-4,-4,8,29,white,2);box(-16,-14,32,14,white,2);pen.restore()
}
function header(g){
  box(0,0,1280,99,navy)
  for(let j=0;j<3;j++){
    pen.beginPath();pen.moveTo(17,37+j*12);pen.bezierCurveTo(42,4+j*12,44,56+j*12,76,24+j*12)
    pen.bezierCurveTo(55,69+j*12,40,21+j*12,17,49+j*12);pen.fillStyle=j===0?white:aqua;pen.fill()
  }
  label('TIDEHOUSE',83,48,49,white,'left',242,true)
  poly([360,10,565,10,546,89,341,89],'#184061');label('END '+g.end+'/8',452,49,40,white,'center',177,true)
  for(let t=0;t<2;t++){
    const x=585+t*266,c=t?gold:red
    const left=8-Math.floor((g.used+(t===g.hammer?0:1))/2)
    label(t?'RIVAL':'YOU',x,35,36,t?gold:'#ff6671','left',112,true)
    if(g.hammer===t)hammer(x+142,32)
    label(g.score[t],x+211,48,68,white,'center',73)
    for(let j=0;j<8;j++)disk(x+10+j*20,73,7,j<left?c:'#2d485f')
  }
  box(835,17,2,65,'#27445c')
  for(let x of [1152,1229])disk(x,49,27,'#203e59')
  poly([1138,44,1145,44,1154,36,1154,62,1145,54,1138,54],white)
  if(g.muted){line([1159,44,1168,54],white,3);line([1159,54,1168,44],white,3)}
  else for(let r of [11,17]){pen.beginPath();pen.arc(1150,49,r,-.78,.78);pen.strokeStyle=white;pen.lineWidth=2.5;pen.stroke()}
  if(g.paused)poly([1221,36,1221,62,1242,49],white)
  else for(let x of [1219,1232])box(x,38,7,22,white,1)
}
function callIcon(i,x,y,c){
  pen.save();pen.translate(x,y);pen.strokeStyle=c;pen.lineWidth=3
  if(i===0){disk(0,0,15,null,c,3);disk(0,0,7,null,c,3);disk(0,0,2,c)}
  if(i===1){pen.beginPath();pen.moveTo(-13,-11);pen.lineTo(0,-16);pen.lineTo(13,-11);pen.quadraticCurveTo(15,6,0,16);pen.quadraticCurveTo(-15,6,-13,-11);pen.stroke()}
  if(i===2){disk(-8,8,8,null,c,3);line([0,0,14,-14],c,4);line([1,-14,14,-14,14,-1],c,4)}
  if(i===3)for(let j=0;j<6;j++){line([0,0,0,-17],c,2.5);line([-5,-13,0,-8,5,-13],c,2);pen.rotate(Math.PI/3)}
  pen.restore()
}
function tactics(g){
  box(980,99,300,621,navy);beacon()
  label('SKIP',1003,248,19,aqua);label(rival(g.end)[0].toUpperCase(),1066,247,26,white,'left',192,true)
  label('SHOT CALL',1004,297,20,muted)
  calls.forEach((name,i)=>{
    const y=323+65*i,on=i===g.plan.index,c=on?navy:white
    box(1001,y,258,56,on?aqua:'#173550',9)
    callIcon(i,1034,y+28,on?navy:aqua)
    label(name.toUpperCase(),1066,y+28,30,c,'left',147,true)
    label(i+1,1233,y+28,21,on?navy:muted,'center')
  })
  label('CURL',1002,607,23,muted)
  for(let i=0;i<2;i++){
    const x=1080+94*i,on=i===+(g.spin===1)
    box(x,579,84,55,on?aqua:'#173550',9)
    label(i?'↻':'↺',x+25,604,35,on?navy:white,'center')
    label(i?'E':'Q',x+59,606,21,on?navy:white,'center')
  }
  const count=countingStones(g),t=count[0]?.team
  label('IN HOUSE',1003,675,19,muted)
  label(count.length?(t?'RIVAL':'YOU')+' +'+count.length:'BLANK',1256,675,26,t===1?gold:t===0?'#ff7079':white,'right',136,true)
}
function weightAndAction(g){
  box(0,610,980,110,navy)
  const {ideal,weight}=g.plan
  label('WEIGHT',26,643,24,white);label(Math.round(weight)+'%',471,643,30,aqua,'right')
  const x=28+weight*4.4
  box(28,672,440,18,'#294963',4);box(28,672,weight*4.4,18,'#3694bb',4)
  box(28+Math.min(92,Math.max(0,ideal-4))*4.4,672,35,18,aqua,2)
  for(let i=1;i<40;i++)box(28+i*11,672,2,18,navy)
  box(x-2,668,4,28,white);poly([x-8,659,x+8,659,x,670],white)
  let big='YOUR THROW',small='Aim with mouse  •  Tap to throw or hold for weight'
  if(g.team){big='RIVAL THROW';small=rival(g.end)[0]+'  /  '+calls[g.plan.index]}
  else if(g.charging){big='SET WEIGHT';small='Release to throw  •  Mint marks call weight'}
  else if(g.phase==='slide'){big=g.sweep?'SWEEPING':'SWEEP';small='Hold Space or mouse to straighten & extend'}
  if(g.phase==='rest'){big=g.stones.includes(g.active)?'AT REST':'OUT OF PLAY';small='Stone '+g.used+' / 16'}
  if(['end','final'].includes(g.phase)){
    const {team,points}=g.history.at(-1),diff=g.score[0]-g.score[1]
    big=g.phase==='end'?(points?(team?'RIVAL':'YOU')+' +'+points:'BLANK END'):diff===0?'MATCH TIED':diff>0?'YOU WIN':'RIVAL WINS'
    small='Click or press Enter for '+(g.phase==='end'?'next end':'rematch')
  }
  box(500,624,462,82,g.team?'#382f24':'#0b394a',11)
  label(big,731,651,34,g.team?gold:aqua,'center',437,true)
  label(small,731,686,18,white,'center',429)
}
export function hud(g){
  header(g);tactics(g);weightAndAction(g)
  if(g.phase==='end'||g.phase==='final'){
    box(27,172,390,167,navy,12)
    for(let j=0;j<3;j++){
      const y=205+j*49,c=[muted,'#ff737d',gold][j]
      label(['END','YOU','RIVAL'][j],46,y,20,c)
      for(let i=0;i<8;i++){
        const e=g.history[i]
        label(!j?i+1:e?(e.team===j-1?e.points:0):'–',137+35*i,y,22,c,'center')
      }
    }
  }
  if(g.paused){
    box(0,99,1280,621,'#061629da');box(267,142,746,525,navy,20)
    label('PAUSED',640,195,47,aqua,'center',500,true)
    ;['Red throws for you. Closest to the button scores.','Count each stone inside the rings closer than any rival.',
    'The hammer throws last. Score and they take it.', 'The dashed circle marks the next end’s button.',
    '1–4  Shot call    •    Q / E  Curl    •    ↑ / ↓  Aim',
    '← / →  Weight   •   Tap Space to throw or hold to charge',
    'Hold again to sweep. Clear the red hog line.'].forEach((s,i)=>label(s,640,257+i*40,22,white,'center',694))
    box(327,561,294,68,aqua,9);box(655,561,294,68,'#244866',9)
    label('P   RESUME',474,595,26,navy,'center');label('R   RESTART',802,595,26,white,'center')
  }
}
