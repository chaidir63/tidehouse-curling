import {pen,box,disk,fade,white,navy,red,gold,line} from './ink.js'
export function granite(s){
  pen.save();pen.translate(s.x,s.y)
  pen.shadowColor='#07183188';pen.shadowBlur=7;pen.shadowOffsetY=6
  disk(0,1,22,navy);pen.shadowColor='transparent'
  disk(0,-1,21,fade(-23,44,'#f6ffff','#8a9daa','#556576','#182538','#687083'))
  disk(0,-3,18,'#1b2537','#f4fcff',1)
  const color=s.team?gold:red
  disk(0,-4,16,s.team?'#ad5001':'#a00426')
  disk(0,-6,15,fade(-21,30,s.team?'#fff779':'#ffa491',color,s.team?'#ff9e03':'#ed002a'))
  pen.translate(0,-5);pen.rotate(s.rot-.55)
  box(-12,-3,24,9,'#1b0f1a99',4);box(-13,-5,26,8,s.team?'#b65708':'#ab0924',4)
  box(-13,-6,26,6,color,4);box(-11,-6,21,2,'#ffffffcf',2)
  if(s.team)line([-3,7,0,10,4,6],navy,2);else disk(0,8,2.4,white)
  pen.restore()
}
