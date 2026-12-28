import {pen,box,disk,line,poly,fade,navy,white,seeded} from './ink.js'
export function beacon(){
  pen.save();pen.translate(980,99)
  box(0,0,300,181,fade(0,180,'#2389aa','#ffd498','#fe8465','#165079',navy))
  disk(91,71,44,'#ffedb1')
  const random=seeded(17)
  for(let j=0;j<21;j++)box(random()*300,random()*80,random()*100,random()*3,'#ffe6bb77')
  poly([0,76,42,56,60,74,101,84,168,52,220,80,300,46,300,113,0,113],'#777996')
  poly([0,65,44,84,60,82,94,97,127,93,187,71,300,104,300,117,0,118],'#325276')
  box(0,105,300,66,fade(105,66,'#528b9f','#195574',navy))
  for(let j=0;j<85;j++)box(90+random()*90-45,105+random()*35,random()*25,1.4,'#ffd495ae')
  poly([0,86,32,99,74,111,53,118,0,115],navy)
  poly([300,75,265,81,242,96,202,91,172,112,146,115,133,124,300,136],navy)
  for(let x=255;x<305;x+=5){const y=random()*32+33;poly([x-7,98,x,y,x+8,98],navy)}
  poly([190,100,198,31,215,31,223,100],white)
  for(let y of [42,70])poly([196-(y-42)/9,y,217+(y-42)/9,y,219+(y-42)/9,y+13,194-(y-42)/9,y+13],'#ef4940')
  poly([208,31,216,31,225,99,210,99],'#0a294778')
  box(192,28,29,6,navy);box(196,13,21,16,navy);box(199,16,15,10,'#fff2af')
  poly([192,14,206,4,221,14],navy);box(205,1,2,7,navy)
  poly([200,19,40,4,65,40,200,23],'#fff5b67a')
  for(let x of [40,65,140]){const y=x===65?29:42;line([x-8,y-3,x,y,x+6,y-5],navy,2)}
  box(0,112,300,65,fade(112,65,'#081c3300',navy,navy));pen.restore()
}
