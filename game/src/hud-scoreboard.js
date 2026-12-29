import {pen,box,label,line,poly,disk,fade,navy,white,muted,aqua,gold,red} from './ink.js'
import {rival} from './rival-skips.js'
import {calls} from './shot-calls.js'
import {beacon} from './headland.js'
import {countingStones,driftTotal} from './scoring-ends.js'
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
  poly([360,10,565,10,546,89,341,89],'#184061');label(g.end>8?'EXTRA '+(g.end-8):'END '+g.end+'/8',452,49,40,white,'center',177,true)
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
  label(rival(g.end)[4],1003,273,18,aqua,'left',250)
  const drift=driftTotal(g.end)
  label('DRIFT '+(drift>0?'▼':drift<0?'▲':'•')+' '+(Math.abs(drift)/16).toFixed(1)+'/STONE',1256,291,15,aqua,'right',150)
  box(1001,110,106,33,'#244866',6);box(1114,110,145,33,'#244866',6)
  label('F  '+g.speed+'×',1054,127,20,white,'center',94)
  label('RIVAL '+((g.rivalFast||g.fastForward)?Math.max(4,g.speed):g.speed)+'×',1186,127,18,white,'center',133)
  const inactive=['end','final'].includes(g.phase)
  pen.save();if(inactive)pen.globalAlpha=.28
  label('SHOT CALL',1004,301,18,muted)
  calls.forEach((name,i)=>{
    const y=323+65*i,on=i===g.plan.index,c=on?navy:white
    box(1001,y,258,56,on?aqua:'#173550',9)
    callIcon(i,1034,y+28,on?navy:aqua)
    label(name.toUpperCase(),1066,y+28,30,c,'left',147,true)
    label(i+1,1233,y+28,21,on?navy:muted,'center')
  })
  if(!inactive){label('CURL',1002,607,23,muted)
  for(let i=0;i<2;i++){
    const x=1080+94*i,on=i===+(g.spin===1)
    box(x,579,84,55,on?aqua:'#173550',9)
    label(i?'↻':'↺',x+25,604,35,on?navy:white,'center')
    label(i?'E':'Q',x+59,606,21,on?navy:white,'center')
  }}
  const count=countingStones(g),t=count[0]?.team
  label(inactive?'END CLOSED':'IN HOUSE',1003,675,19,muted)
  if(!inactive)label(count.length?(t?'RIVAL':'YOU')+' +'+count.length:'BLANK',1256,675,26,t===1?gold:t===0?'#ff7079':white,'right',136,true)
  pen.restore()
}
function weightAndAction(g){
  box(0,610,980,110,navy)
  const inactive=['end','final'].includes(g.phase)
  pen.save();if(inactive)pen.globalAlpha=.25
  const {ideal,weight}=g.plan
  if(!inactive){label('WEIGHT',26,643,24,white);label(Math.round(weight)+'%',471,643,30,aqua,'right')
  const x=28+weight*4.4
  box(28,672,440,18,'#294963',4);box(28,672,weight*4.4,18,'#3694bb',4)
  box(28+Math.min(92,Math.max(0,ideal-4))*4.4,672,35,18,aqua,2)
  for(let i=1;i<40;i++)box(28+i*11,672,2,18,navy)
  box(x-2,668,4,28,white);poly([x-8,659,x+8,659,x,670],white)}
  pen.restore()
  let resultTeam=g.team
  let big='YOUR THROW',small='Preset is short • Add weight or sweep to carry'
  if(g.team){big='RIVAL THROW';small=rival(g.end)[0]+'  /  '+calls[g.plan.index]}
  else if(g.charging){big='SET WEIGHT';small=Math.abs(weight-ideal)<4?'ON WEIGHT • Release to deliver':'Release to throw • Mint marks target weight'}
  else if(g.phase==='slide'){big=g.sweep?'SWEEPING':'SWEEP';small=g.sweep?'Full hold extends • Release to hold line':'Sweep to carry, release to hold line'}
  if(g.end>=8&&g.used===0)small='ROOK GALE • LAST-END CLOSER'
  if(g.phase==='rest'){big=g.stones.includes(g.active)?'AT REST':'OUT OF PLAY';small=g.notice||'Stone '+g.used+' / 16'}
  if(['end','final'].includes(g.phase)){
    const {team,points}=g.history.at(-1),diff=g.score[0]-g.score[1]
    big=g.phase==='end'?(points?(team?'RIVAL':'YOU')+' +'+points:'BLANK END'):diff===0?'MATCH TIED':diff>0?'YOU WIN':'RIVAL WINS'
    resultTeam=g.phase==='end'?team:diff>0?0:1
    if(g.extraPending)big='EXTRA END'
    small=(g.phase==='end'?(g.extraPending?'PLAY EXTRA END':'NEXT END'):'REMATCH')+'  •  ENTER ↵'
  }
  box(500,624,462,82,resultTeam===1?'#382f24':resultTeam===0?'#451e30':'#18374a',11)
  label(big,731,651,34,resultTeam===1?gold:resultTeam===0?'#ff8490':white,'center',437,true)
  label(small,731,686,18,white,'center',429)
  if(inactive){pen.strokeStyle=white;pen.lineWidth=2;pen.strokeRect(505,629,452,72)}
  else label(g.used<4?'FGZ • GUARDS PROTECTED THROUGH STONE 4':'FGZ OPEN • GUARDS MAY BE REMOVED',28,708,13,muted,'left',440)
}
export function hud(g){
  header(g);tactics(g);weightAndAction(g)
  if(g.phase==='end'||g.phase==='final'){
    if(g.phase==='final'){
      const won=g.score[0]>g.score[1],c=won?'#ff8490':gold
      box(27,361,470,186,navy,14)
      label(won?'YOU WIN':'RIVAL WINS',262,397,35,c,'center',430,true)
      label(g.score[0]+' – '+g.score[1],262,462,78,c,'center',430)
      label('FINAL • '+g.end+' ENDS',262,516,21,white,'center',430)
    }
    box(27,172,425,167,navy,12)
    const first=0
    for(let j=0;j<3;j++){
      const y=205+j*49,c=[muted,'#ff737d',gold][j]
      label(['END','YOU','RIVAL'][j],46,y,20,c)
      for(let i=0;i<9;i++){
        const e=g.history[i]
        label(!j?(i===8?'X':i+1):e?(e.team===j-1?e.points:0):'–',137+35*i,y,22,c,'center')
      }
    }
  }
  if(g.paused){
    box(0,99,1280,621,'#061629da');box(267,142,746,525,navy,20)
    label('PAUSED',640,195,47,aqua,'center',500,true)
    ;['Red throws for you. Closest to the button scores.','Count each stone inside the rings closer than any rival.',
    'Hammer throws last. Eight ends; tied? Play an extra end.',
    'Button drifts during the end: follow the DRIFT arrow and rail.', 'First 4 stones: opposing free guards cannot be removed.',
    '1–4  Shot call    •    Q / E  Curl    •    ↑ / ↓  Aim',
    '← / →  Weight   •   Tap Space to throw or hold to charge',
    'Sweep to carry, release to hold line. F: 1× / 2× / 4×.'].forEach((s,i)=>label(s,640,257+i*40,22,white,'center',694))
    box(327,561,294,68,aqua,9);box(655,561,294,68,'#244866',9)
    label('P   RESUME',474,595,26,navy,'center');label('R   RESTART',802,595,26,white,'center')
  }
}
