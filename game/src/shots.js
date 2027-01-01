import {deliver,nextEnd,tick} from './match.js'
import {callShot} from './shot-calls.js'
import {button} from './scoring-ends.js'
export const replaySeeds={cover:69,draw:81,takeout:9,score:13}
// Replay recorded decisions through the normal fixed steps, including rival turns.
export function replay(g,name){
  if(!Object.hasOwn(replaySeeds,name))return false
  const setupEnd={cover:7,draw:6,takeout:7,score:8}[name]
  const offsets=[[-72,-68],[57,81],[79,-54],[-102,48],[-5,-125],[37,17],[-70,16],[0,0],[-45,95],[95,30],[-120,-10],[20,-95]]
  for(let n=0;n<200000;n++){
    if(g.phase==='final')return true
    if(g.phase==='end')nextEnd(g)
    if(g.phase==='aim'){
      if(g.end<=setupEnd){
        const c=button(g.end,g.used)
        if(name==='draw'&&g.end===setupEnd&&g.used>=12){
          g.spin=g.playerSpin=1
          g.plan=callShot(g,0,0,{x:c.x,y:c.y-88})
          g.plan.weight=g.plan.ideal
          g.plan.manual=true
          g.plan.point=g.plan.target
          return true
        }
        if(name==='takeout'&&g.end===setupEnd&&g.used>=10){
          g.spin=g.playerSpin=1
          g.plan=callShot(g,2)
          g.plan.weight=100
          deliver(g)
          while(g.phase==='slide'){
            tick(g)
            if(g.bursts.some(b=>g.time-b.time>=.125))break
          }
          return true
        }
        if(name==='cover'&&g.end===setupEnd&&g.used>=13){
          g.spin=g.playerSpin=1
          g.plan=callShot(g,0,0,{x:c.x,y:c.y})
          g.plan.weight=g.plan.ideal-6
          deliver(g)
          while(g.phase==='slide'){g.sweep=true;tick(g);if(g.active&&g.active.x>540)break}
          return true
        }
        const [dx,dy]=offsets[g.used%offsets.length]
        g.spin=dy<0?-1:1;g.plan=callShot(g,0,0,{x:c.x+dx,y:c.y+dy});g.plan.weight=g.plan.ideal
      }else if(g.end%2===0)g.plan=callShot(g,2)
      deliver(g)
    }
    tick(g)
  }
  throw Error('Replay failed to settle')
}
