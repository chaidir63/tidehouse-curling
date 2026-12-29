import {pen,box,line,poly,fade,disk,label,seeded,navy,white} from './ink.js'
import {rings,tideTrack} from './tide-house.js'
const cache=document.createElement('canvas')
cache.width=980;cache.height=610
let savedEnd
export function iceSheet(end,used=0){
  if(savedEnd===end){pen.drawImage(cache,0,99,980,510,0,99,980,510);rings(end,used);tideTrack(end,used);return}
  savedEnd=end
  box(0,99,980,510,fade(99,510,'#3686a6','#abdef0','#e6fcff','#f5ffff','#e3f7ff','#b5e4f5','#5289ac'))
  box(0,106,980,499,fade(106,499,'#3a669655','#ffffff11','#a3daed11','#3c719040'))
  box(320,109,7,494,'#d03952');box(314,109,2,494,'#db4961')
  box(891,110,3,494,'#376e94aa')
  pen.save();pen.translate(169,356);pen.globalAlpha=.19
  for(let i=0;i<16;i++){
    const r=i%2?61:i%4?85:114
    poly([0,-r,-11,-11,0,0],'#156e94');poly([0,-r,11,-11,0,0],'#70c2d6')
    pen.rotate(Math.PI/8)
  }
  for(let r of [71,76,95])disk(0,0,r,null,'#277ba2',2)
  pen.restore()
  const rand=seeded(296)
  for(let i=0;i<3400;i++){
    const x=rand()*985,y=110+rand()*490
    line([x,y,x+rand()*120-60,y+rand()*36-18],i%4?'#ffffff42':'#2c6a9220',rand()*1.2)
  }
  for(let i=0;i<32500;i++)box(rand()*980,110+rand()*490,rand()*2,1,rand()<.5?'#0d639518':'#ffffff5c')
  for(const y of [99,600]){
    box(0,y,980,10,'#103957');box(0,y+3,980,3,'#4b94af')
    for(let x=0;x<980;x+=52)disk(x,y+5,3,navy)
    for(let x=10;x<920;x+=10)box(x,y===99?109:600-(x%50?5:10),1.5,x%50?5:10,'#194a7699')
  }
  for(let x of [324,735,892])for(let y of [109,600]){
    poly([x-12,y,x+12,y,x,y+(y===109?12:-12)],x===324?'#b22840':navy)
  }
  label('HOG LINE',264,137,15,'#265777','center',79)
  cache.getContext('2d').clearRect(0,0,980,610)
  cache.getContext('2d').drawImage(pen.canvas,0,0)
  rings(end,used);tideTrack(end,used)
}
