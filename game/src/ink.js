export const canvas=document.querySelector('canvas'), pen=canvas.getContext('2d')
export const navy='#081c33',white='#f5fcff',aqua='#56f3dc',gold='#ffca30',red='#ff4856',muted='#a4c6d9'
export function box(x,y,w,h,c,r=0){
  pen.fillStyle=c;pen.beginPath();pen.roundRect(x,y,w,h,r);pen.fill()
}
export function disk(x,y,r,c,stroke,width=1){
  pen.beginPath();pen.arc(x,y,r,0,Math.PI*2)
  if(c){pen.fillStyle=c;pen.fill()}
  if(stroke){pen.strokeStyle=stroke;pen.lineWidth=width;pen.stroke()}
}
export function line(points,c,w=1,fill=false){
  pen.beginPath();pen.moveTo(points[0],points[1]);for(let i=2;i<points.length;i+=2)pen.lineTo(points[i],points[i+1])
  if(fill){pen.fillStyle=c;pen.fill()}else{pen.lineWidth=w;pen.strokeStyle=c;pen.stroke()}
}
export const poly=(points,c)=>line(points,c,1,true)
export function label(t,x,y,size,c=white,align='left',width=1000,italic=false){
  pen.save();pen.translate(x,y);if(italic)pen.transform(1,0,-.14,1,0,0)
  pen.font='900 '+size+'px "Noto Sans",sans-serif';pen.textAlign=align;pen.textBaseline='middle';pen.fillStyle=c
  pen.fillText(t,0,-size*.035,width);pen.restore()
}
export function fade(y,h,...colors){
  const f=pen.createLinearGradient(0,y,0,y+h);colors.forEach((c,i)=>f.addColorStop(i/(colors.length-1),c));return f
}
export function seeded(seed){return ()=>((seed=Math.imul(seed,16807)>>>0)/4294967296)}
