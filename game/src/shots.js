import {deliver,nextEnd,tick} from './match.js'
import {callShot} from './shot-calls.js'
import {button} from './scoring-ends.js'
export const replaySeeds={cover:3,draw:2,takeout:169,score:13}
// Replay recorded decisions through the normal fixed steps, including rival turns.
export function replay(g,name){
  if(!Object.hasOwn(replaySeeds,name))return false
  const setupEnd={draw:3,takeout:6,score:8}[name]
  const offsets=[[-72,-68],[57,81],[79,-54],[-102,48],[-5,-125],[37,17],[-70,16],[0,0]]
  for(let n=0;n<200000;n++){
    if(g.phase==='final')return true
    if(g.phase==='end')nextEnd(g)
    if(g.phase==='aim'){
      if(name==='cover'){
        g.plan=callShot(g,Math.floor(g.used/2)%4)
        g.plan.weight=Math.min(100,g.plan.weight+9)
        if(g.used===4){
          const c=button(g.end,16)
          g.plan=callShot(g,0,0,{x:c.x,y:c.y-24})
          g.plan.weight=g.plan.ideal-10
        }
      }else if(g.end===setupEnd){
        const c=button(g.end,g.used)
        if(name==='draw'&&g.used>=4){
          g.spin=g.playerSpin=1
          g.plan=callShot(g,0,0,{x:c.x,y:c.y-88})
          g.plan.weight=g.plan.ideal
          g.plan.manual=true
          g.plan.point=g.plan.target
          return true
        }
        if(name==='takeout'&&g.used>=6){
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
        const [dx,dy]=offsets[Math.floor(g.used/2)]
        g.spin=dy<0?-1:1;g.plan=callShot(g,0,0,{x:c.x+dx,y:c.y+dy})
      }else if(g.end%2===0)g.plan=callShot(g,2)
      deliver(g)
    }
    if(name==='cover'&&!g.team&&g.phase==='slide'){
      g.sweep=true
      if(g.used===5&&g.age===88)return true
    }
    tick(g)
  }
  throw Error('Replay failed to settle')
}
