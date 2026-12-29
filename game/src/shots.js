import {deliver,nextEnd,tick} from './match.js'
import {callShot} from './shot-calls.js'
import {button} from './scoring-ends.js'
// Replay recorded decisions through the normal fixed steps, including the rival turns.
export function replay(g,name){
  const stop={cover:[5,10],draw:[3,4],takeout:[6,6],score:[8,16]}[name]
  if(!Array.isArray(stop))return false
  const offsets=[[-72,-68],[57,81],[79,-54],[-102,48],[-5,-125],[37,17],[-70,16],[0,0]]
  for(let n=0;n<100000;n++){
    if(g.phase==='final')return true
    if(g.phase==='end')nextEnd(g)
    if(g.phase==='aim'){
      const ready=g.end===stop[0]&&g.used>=stop[1]
      const [dx,dy]=offsets[Math.floor(g.used/2)],c=button(g.end,g.used)
      if(ready){
        g.spin=name==='cover'?1:-1
        g.plan=callShot(g,name==='takeout'?2:0)
        if(name==='draw'){
          g.spin=1
          g.plan=callShot(g,0,0,{x:c.x,y:c.y-53})
          return true
        }
        if(name==='cover'){
          g.plan=callShot(g,0,0,{x:c.x,y:c.y-120})
          g.plan.weight=g.plan.ideal-10
        }
      }else if(g.end===stop[0]){
        g.spin=dy<0?-1:1;g.plan=callShot(g,0,0,{x:c.x+dx,y:c.y+dy})
      }else if(g.end%2===0)g.plan=callShot(g,2)
      deliver(g)
      if(ready){
        while(g.phase==='slide'){
          if(name==='cover')g.sweep=g.age>14
          tick(g)
          if(name==='cover'&&g.active.x>453)return true
          if(name==='takeout'&&g.bursts.some(b=>g.time-b.time>.065))return true
        }
        return true
      }
    }
    tick(g)
  }
  throw Error('Replay failed to settle')
}
