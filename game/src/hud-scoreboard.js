import {pen,box,label,line,poly,disk,fade,navy,white,muted,aqua,gold,red} from './ink.js'
import {rival} from './rival-skips.js'
import {calls,weightBand} from './shot-calls.js'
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
    const delivered=Math.floor((g.used+(t===1-g.hammer?1:0))/2)
    let left=8-delivered
    if((g.phase==='slide'||g.phase==='rest')&&g.active?.team===t)left=Math.min(8,left+1)
    label(t?'RIVAL':'YOU',x,35,36,t?gold:'#ff6671','left',112,true)
    if(g.hammer===t&&g.phase!=='final')hammer(x+142,32)
    label(g.score[t],x+211,48,68,white,'center',73)
    for(let j=0;j<8;j++)disk(x+10+j*20,73,7,j<left?c:'#2d485f')
  }
  box(835,17,2,65,'#27445c')
  for(let x of [1152,1229])disk(x,49,27,'#203e59')
  poly([1138,44,1145,44,1154,36,1154,62,1145,54,1138,54],white)
  if(g.muted){line([1159,44,1168,54],white,3);line([1159,54,1168,44],white,3)}
  else for(let r of [11,17]){pen.beginPath();pen.arc(1150,49,r,-.78,.78);pen.strokeStyle=white;pen.lineWidth=2.5;pen.stroke()}
  label(Math.round((g.volume??.6)*100)+'%',1152,88,11,muted,'center',52)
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
  label('F '+g.speed+'× · YOU '+Math.min(2,g.speed)+'×',1054,127,16,white,'center',102)
  label('RIVAL '+((g.rivalFast||g.fastForward)?Math.max(4,g.speed):g.speed)+'×',1186,127,18,white,'center',133)
  const inactive=['end','final'].includes(g.phase)
  pen.save();if(inactive)pen.globalAlpha=.28
  label('SHOT CALL',1004,301,18,muted)
  calls.forEach((name,i)=>{
    const y=323+65*i,on=i===g.plan.index&&!inactive,c=on?navy:white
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
    label(i?'E':'Q',x+59,606,21,on?navy:white,'center');if((i===1)===(driftTotal(g.end)>0))label('drift '+(driftTotal(g.end)>0?'▼':'▲'),x+42,626,10,on?navy:aqua,'center')
  }}
  if(!inactive){
    label('TIDE',1003,661,18,muted)
    label(g.used+' / 16',1256,661,18,white,'right')
    for(let i=0;i<16;i++)box(1003+16*i,681,13,12,i<g.used?aqua:'#31556d',2)
  }
  pen.restore()
}
export function forecast(g){
  if(g.phase==='end'||g.phase==='final')return
  const now=countingStones(g,g.used),fin=countingStones(g,16)
  const fmt=st=>st.length?(st[0].team?'RIVAL':'YOU')+' +'+st.length:'BLANK'
  const drift=driftTotal(g.end)
  // One small chip only: the dense house carries the cover, not a diagram.
  box(22,118,392,46,navy,12)
  label('THIS END '+fmt(now)+'  →  DRIFTED '+fmt(fin),218,142,24,white,'center',380,true)
  if(g.phase==='slide'&&g.sweep&&!g.team){
    box(22,172,392,58,aqua,12)
    label('BUTTON DRIFTS '+(drift>0?'▼':drift<0?'▲':'•')+' SWEEP!',218,202,34,navy,'center',380,true)
  }
}
function weightAndAction(g){
  box(0,610,980,110,navy)
  const inactive=['end','final'].includes(g.phase)
  pen.save();if(inactive)pen.globalAlpha=.25
  const {ideal,weight}=g.plan,{low,high,status}=weightBand(g.plan)
  let wLabel='WEIGHT'
  if(g.phase==='aim')wLabel='YOUR WEIGHT'
  else if(g.phase==='thinking')wLabel='RIVAL WEIGHT'
  else if(g.phase==='slide'||g.phase==='rest')wLabel='THROWN'
  if(!inactive){
    label(wLabel,26,643,24,white)
    if(g.phase!=='thinking')label(Math.round(weight)+'%',471,643,30,aqua,'right')
    const x=28+weight*4.4
    box(28,672,440,18,'#294963',4);box(28,672,weight*4.4,18,'#3694bb',4)
    box(28+low*4.4,672,(high-low)*4.4,18,aqua,2)
    if(g.phase==='aim')label(status,294,643,21,status==='ON WEIGHT'?aqua:gold,'center',141)
    for(let i=1;i<40;i++)box(28+i*11,672,2,18,navy)
    if(g.phase==='aim'||g.phase==='charging'){box(x-2,668,4,28,white);poly([x-8,659,x+8,659,x,670],white)}
  }
  pen.restore()
  let resultTeam=g.team
  let big='YOUR THROW',small='Preset is short • Add weight or sweep to carry'
  if(g.team){big='RIVAL THROW';small=rival(g.end)[0]+'  /  '+calls[g.plan.index]}
  else if(g.phase==='slide'){
    big=g.sweep?'SWEEPING':'SWEEP'
    small=status==='SHORT'?'Sweep to carry, release to hold line':'Extra sweep can carry past the target'
    if(g.bursts.length&&g.plan.index===2){big='CONTACT';small='Takeout • Watch the count'}
  }else if(g.phase==='aim'){
    big=g.charging?'SET WEIGHT':'THROW'
    const hint=status==='SHORT'?'Add weight or sweep':status==='HEAVY'?'Reduce weight':'Sweep may overshoot'
    small=g.charging?'Release in mint band • '+status:'Target '+Math.round(ideal)+'% • '+hint+' • Tap or hold'
  }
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
  else label(g.used<4?'FGZ • GUARDS PROTECTED THROUGH STONE 4':'FGZ OPEN • GUARDS MAY BE REMOVED',28,708,16,aqua,'left',460)
}
export function hud(g){
  header(g);tactics(g);weightAndAction(g)
  if(g.phase==='end'||g.phase==='final'){
    if(g.phase==='final'){
      const won=g.score[0]>g.score[1],c=won?'#ff8490':gold
      box(27,252,470,150,navy,14)
      label(won?'YOU WIN':'RIVAL WINS',262,288,35,c,'center',430,true)
      label(g.score[0]+' – '+g.score[1],262,340,78,c,'center',430)
      label('FINAL • '+g.end+' ENDS',262,390,21,white,'center',430)
    }
    const maxCols=g.history.length>8?9:8
    box(27,118,419,122,navy,12)
    for(let j=0;j<3;j++){
      const y=128+j*36,c=[muted,'#ff737d',gold][j]
      label(['END','YOU','RIVAL'][j],46,y,19,c)
      for(let i=0;i<maxCols;i++){
        const e=i===8?g.history.at(-1):g.history[i]
        label(!j?(i===8?'X'+(g.history.length-8):i+1):e?(e.team===j-1?e.points:0):'–',137+35*i,y,19,c,'center')
      }
    }
    if(maxCols===9)label(g.history.length===9?'X1 = first extra end':'X = latest extra end • earlier extras blank',220,229,13,muted,'center')
  }
  if(g.paused){
    box(0,99,1280,621,'#061629da');box(267,142,746,525,navy,20)
    label('PAUSED',640,195,47,aqua,'center',500,true)
    ;['Red throws for you. Closest to the button scores.','Count each stone inside the rings closer than any rival.',
    'Hammer throws last. Ties after eight go to extra ends.',
    'The ghost marks the closing button for this end.', 'First 4 stones: opposing free guards cannot be removed.',
    '1–4 Call  •  Q / E Curl  •  Drag ice or ↑ / ↓ to aim',
    'Meter or ← / → Weight  •  THROW or Space, hold to charge',
    'Hold again to sweep. F speed (you ≤2×), M mute, −/= volume.'].forEach((s,i)=>label(s,640,248+i*39,25,white,'center',694))
    box(327,561,294,68,aqua,9);box(655,561,294,68,'#244866',9)
    label('P   RESUME',474,595,26,navy,'center');label('R   RESTART',802,595,26,white,'center')
  }
  if(!g.started){
    box(0,0,1280,720,navy)
    disk(640,360,250,'#128ecc');disk(640,360,175,'#f5ffff');disk(640,360,110,'#eb233d');disk(640,360,42,white)
    for(const [x,y,c] of [[560,300,red],[720,320,gold],[640,430,red],[760,430,gold],[520,420,gold]]){disk(x,y,30,c,white,4);disk(x,y,12,navy)}
    box(0,0,1280,720,'#061629b8')
    label('TIDEHOUSE',640,280,56,white,'center',600,true)
    label('Guard the Drifting Button',640,340,24,aqua,'center',900)
    label('8 Ends • 16 Stones • 6 Rival Skips • 4 Shot Calls',640,380,18,muted,'center',900)
    box(490,470,300,75,aqua,10)
    label('▶ PLAY',640,512,32,navy,'center',250,true)
    label('1-4 shot call • Q/E curl • arrows aim/weight',640,572,18,white,'center',900)
    label('Tap Space throw • hold to charge • hold again to sweep',640,600,18,white,'center',900)
    label('Drag ice to aim • Click meter for weight • Click THROW',640,628,18,white,'center',900)
    return
  }
}
