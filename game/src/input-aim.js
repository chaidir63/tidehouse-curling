import {canvas} from './ink.js'
import {enableAudio,cue} from './audio.js'
import {newMatch,deliver,nextEnd} from './match.js'
import {callShot} from './shot-calls.js'
import {clamp} from './stone-physics.js'
export function controls(g){
  let held=null,aimPointer=null
  function clear(){aimPointer=null;held=null;g.charging=false;g.sweep=false;g.fastForward=false}
  function reset(){clear();Object.assign(g,newMatch(),{muted:g.muted,speed:g.speed,rivalFast:g.rivalFast,volume:g.volume,active:null});g.started=true}
  function pause(){clear();g.paused=!g.paused}
  function action(key){
    if(['end','final'].includes(g.phase))return
    if(g.team)return
    if(g.phase==='slide'){g.sweep=true;held='sweep-'+key}
    if(g.phase==='aim'&&!held)held=key
  }
  function release(key){
    if(held==='sweep-'+key)return clear()
    if(key!==held)return
    clear();if(g.phase==='aim')deliver(g)
  }
  function select(i,spin){
    if(!g.started||g.phase!=='aim'||held)return
    if(spin){
      g.spin=g.playerSpin=spin
      retarget(g.plan.point)
    }else g.plan=callShot(g,i)
    cue(g,'click')
  }
  function aim(x,y){
    if(!g.started||g.phase!=='aim'||held||g.paused||x<150||x>922||y<110||y>600)return
    const target=g.plan.index===1?{x:clamp(x,356,555),y}:{x,y}
    retarget(target)
  }
  function retarget(target){
    const {weight,manual}=g.plan
    g.plan=callShot(g,g.plan.index,0,target)
    g.plan.point=target
    if(manual)Object.assign(g.plan,{weight,manual})
  }
  function point(e){const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*1280/r.width,(e.clientY-r.top)*720/r.height]}
  canvas.onpointermove=e=>{
    const [x,y]=point(e)
    canvas.style.cursor=x<980&&y>100&&y<610&&!g.paused?'crosshair':'pointer'
    if(aimPointer===e.pointerId)aim(x,y)
  }
  canvas.onpointerdown=e=>{
    enableAudio();canvas.setPointerCapture(e.pointerId)
    const [x,y]=point(e)
    if(!g.started){if(x>=490&&x<=790&&y>=470&&y<=545){g.started=true;g.plan=callShot(g,0);enableAudio();return}return}
    if(y<99&&x>1190)return pause()
    if(g.paused){if(y>=561&&y<=629){if(x>327&&x<621)pause();if(x>655&&x<949)reset()}return}
    if(y<99){if(x>1110)g.muted=!g.muted;return}
    if(['end','final'].includes(g.phase)){
      if(x>=500&&x<=962&&y>=624&&y<=706){
        clear();if(g.phase==='end')nextEnd(g);else reset()
      }
      return
    }
    if(x>=1001&&y>=110&&y<=144){
      if(x<1110)g.speed=x<1036?1:x<1072?2:4
      else g.rivalFast=!g.rivalFast
      return
    }
    if(x>980){
      if(y>=323&&y<579)select(Math.floor((y-323)/65))
      if(y>=579&&y<634&&x>=1080)select(g.plan.index,x<1170?-1:1)
      return
    }
    if(g.phase==='aim'&&held)return
    if(g.phase==='aim'&&y>610&&x<490){g.plan.manual=true;g.plan.weight=clamp((x-28)/4.4,0,100);return}
    if(g.phase==='aim'&&y<=610){aimPointer=e.pointerId;aim(x,y);return}
    if(g.phase==='aim'&&(x<500||x>962||y<624||y>706))return
    action('mouse')
  }
  canvas.onpointerup=e=>{if(e.pointerId===aimPointer)aimPointer=null;else release('mouse')};canvas.onpointercancel=clear
  window.onblur=clear
  window.onkeydown=e=>{
    const k=e.key.toLowerCase();if(e.ctrlKey||e.metaKey)return
    if(!g.started){if(k==='enter'||k===' '){e.preventDefault();g.started=true;g.plan=callShot(g,0);return}if(k!=='m')return}
    enableAudio();if(e.repeat&&!k.startsWith('arrow'))return
    if(k==='p'||k==='escape')return pause()
    if(k==='r'&&g.paused)return reset()
    if(k==='m')g.muted=!g.muted
    if(k==='='||k==='+'){g.volume=Math.min(1,(g.volume??.6)+.2);g.muted=false;cue(g,'click');return}
    if(k==='-'){g.volume=Math.max(0,(g.volume??.6)-.2);if(!g.volume)g.muted=true;cue(g,'click');return}
    if(g.paused)return
    if(k==='f'){g.speed=g.speed===4?1:g.speed*2;return}
    if(['end','final'].includes(g.phase)){
      if(k==='enter'){e.preventDefault();clear();if(g.phase==='end')nextEnd(g);else reset()}
      return
    }
    if(k==='enter'&&g.team){e.preventDefault();g.fastForward=true;return}
    if(k===' '||k==='enter'){e.preventDefault();action(k);return}
    if(g.phase!=='aim'||held)return
    if(/^[1234]$/.test(k))select(+k-1)
    if(k==='q'||k==='e')select(g.plan.index,k==='q'?-1:1)
    if(k==='arrowup'||k==='arrowdown')g.plan.angle=clamp(g.plan.angle+(k==='arrowup'?-.009:.009),-.95,.95)
    if(k==='arrowleft'||k==='arrowright'){g.plan.manual=true;g.plan.weight=clamp(g.plan.weight+(k==='arrowleft'?-1:1),0,100)}
  }
  window.onkeyup=e=>{if(e.key==='Enter')g.fastForward=false;release(e.key.toLowerCase())}
  let elapsed=0
  return dt=>{
    if(held?.startsWith('sweep-')&&g.phase!=='slide')clear()
    if(!held||g.phase!=='aim'){elapsed=0;return}
    elapsed+=dt
    if(elapsed>.23&&!g.charging){g.charging=true;g.charge=g.plan.weight}
  }
}
