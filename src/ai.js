import {dist,boxDistance,clamp} from './map.js'
import {mobile,finished,closest,angle,actions} from './game.js'

const point=o=>({x:o.x,z:o.z})
const randomGoal=g=>({x:g.rng()*56-28,z:g.rng()*56-28})
function steer(g,p,goal,run=false){
  const a=p.ai
  if(!goal)return {}
  let dst=goal
  const close=goal.w&&boxDistance(p,goal)<1.42&&g.map.trace(p,goal,.02,goal)===1
  if(!close&&g.map.trace(p,goal,.35,goal.w?goal:null)<1){
    if(g.time>a.pathAt||!a.pathGoal||dist(a.pathGoal,goal)>1.6||!a.route.length){
      a.route=g.map.nav.path(p,goal);a.pathAt=g.time+.95;a.pathGoal=point(goal)
    }
    while(a.route.length>1&&(dist(p,a.route[0])<.28||g.map.trace(p,a.route[1],.36)===1))a.route.shift()
    dst=a.route[0]||goal
  }else{a.pathAt=0}
  return {x:dst.x-p.x,z:dst.z-p.z,run,yaw:angle(p,dst)}
}
function flee(g,p,h){
  const a=p.ai
  if(!a.to||g.time>a.turn||dist(p,a.to)<1.6){
    let best=-Infinity
    const dir=angle(h,p)
    for(let i=0;i<18;i++){
      const t=dir+i*2.4,d=6+g.rng()*6
      const q={x:clamp(p.x+Math.sin(t)*d,-29,29),z:clamp(p.z+Math.cos(t)*d,-29,29)}
      if(!g.map.free(q.x,q.z,.65))continue
      const s=dist(q,h)+(g.map.trace(h,q,.1)<1?3:0)+(g.map.trace(p,q,.38)===1?5:0)-(Math.max(Math.abs(q.x),Math.abs(q.z))>27?4:0)+g.rng()*2.5
      if(s>best){best=s;a.to=q}
    }
    a.turn=g.time+1.55
  }
  return a.to||randomGoal(g)
}
function runner(g,p){
  const h=g.hunter,a=p.ai,d=dist(p,h)
  const alarm=h.carry<0&&!h.stun&&(d<7.9||d<12.8&&g.map.trace(p,h,0,null,true)===1)
  if(alarm)a.fear=g.time+1.35
  if(g.hatch.active&&(!alarm||dist(g.hatch,p)<d+1))return {goal:g.hatch,key:'hatch',run:true}
  if(g.lights===5){
    const gate=closest(g.gates,p,o=>dist(p,o)-(o.done?14:0)-(o.progress*6)+(dist(h,o)<7?12:0))
    if(!alarm||dist(gate,p)<4||gate.done&&dist(gate,p)<10)return {goal:gate,key:gate.done?'exit':'gate',run:true}
  }
  if(a.fear>g.time){return {goal:flee(g,p,h),run:true,flee:true}}
  const finishing=q=>q.task?.key==='lamp'&&q.task.o.progress>(g.lights===4?.62:.86)
  const rescue=closest(g.people.filter(o=>o.state==='bound'||o.state==='down'),p)
  if(rescue){
    const urgent=rescue.binds===2&&rescue.state==='bound'&&rescue.life>21
    const help=closest(g.people.filter(q=>mobile(q)&&(!q.bot?q.task?.o===rescue:
      !(q.ai.fear>g.time)&&(urgent||!finishing(q)))),rescue)
    if(help===p)return {goal:rescue,key:rescue.state==='bound'?'rescue':'raise',run:true}
  }
  if(finishing(p)&&!p.task.o.done)return {goal:p.task.o,key:'lamp'}
  const hurt=g.people.find(q=>q!==p&&mobile(q)&&q.hp===1&&dist(q,p)<2.15&&q.speed<.15&&!(q.ai.fear>g.time))
  if(hurt)return {goal:hurt,key:'heal'}
  const goal=closest(g.lamps.filter(o=>!o.done),p,o=>dist(p,o)-o.progress*13+(dist(o,h)<9?13:0)+g.people.filter(q=>q!==p&&q.ai.plan?.goal===o).length*8)
  return {goal,key:'lamp',run:p.stamina>.65&&goal&&dist(p,goal)>9}
}
function stalk(g,p){
  const a=p.ai
  if(p.carry>=0)return {goal:closest(g.shrines.filter(o=>o.occupant<0),p),key:'shrine'}
  const prey=closest(g.people.filter(q=>q.state==='down'&&dist(q,p)<12),p)
  if(prey)return {goal:prey,key:'pickup'}
  const visible=g.people.filter(q=>{
    if(!mobile(q)||q.guard>2.2)return false
    const d=dist(p,q)
    return q.mark>0||q.noise>0&&d<11||d<2.2||d<(q.crouch?8:22+g.difficulty*6)&&g.map.trace(p,q,0,null,true)===1
  })
  if(visible.length){
    const target=closest(visible,p,q=>dist(p,q)-(q.hp===1?3:0)-(q===a.last?3:0))
    if(a.last!==target){a.chase=g.time;a.last=target}
    a.memory=point(target);a.saw=g.time
    return {goal:target,hunt:true}
  }
  if(a.last?.hidden>=0&&g.time-a.saw<3)return {goal:g.map.objects[a.last.hidden],key:'search'}
  if(a.memory&&g.time-a.saw<3.5&&dist(a.memory,p)>1.5)return {goal:a.memory}
  if(g.lights===5&&a.patrol?.kind==='lamp')a.patrol=null
  if(a.patrol&&dist(p,a.patrol)<2.35){
    if(a.patrol.kind==='lamp'&&!a.patrol.done&&a.patrol.progress>.13&&!a.patrol.sealed)return {goal:a.patrol,key:'seal'}
    a.patrol=null
  }
  if(!a.patrol||g.time>a.until||a.patrol.done){
    const options=g.lights===5?g.gates:g.lamps.filter(o=>!o.done)
    a.patrol=closest(options,p,o=>g.rng()*20+dist(p,o)*.3+(dist(p,o)<4?40:0)-(o.progress>0?7:0))||randomGoal(g)
    a.until=g.time+11
  }
  return {goal:a.patrol}
}
export function think(g,p){
  if(finished(p)||p.state==='bound'||p.vault||p.stun)return {}
  if(p.state==='carried'||p.state==='down')return {e:true}
  const a=p.ai,h=p.id===4,t=g.time
  if(t>=a.next||!a.plan||h&&((p.carry>=0)!==(a.plan.key==='shrine'))){
    a.next=t+.23+g.rng()*.19
    a.plan=h?stalk(g,p):runner(g,p)
  }
  const {goal,key,hunt,flee,run}=a.plan
  if(!goal)return {}
  const d=dist(goal,p)
  const available=d<5||hunt||flee?actions(g,p):[]
  const act=available.find(c=>key&&c.key===key&&c.o===goal)
  if(act){
    const f=!h&&key==='lamp'&&p.item===0&&p.uses>0&&goal.progress<.7&&p.locked===0&&t-(a.itemTime??0)>1.8
    if(f)a.itemTime=t
    return {e:true,choose:key,target:goal,f}
  }
  const c=steer(g,p,goal,run)
  if(h){
    if(hunt){
      c.attack=d<2.12&&g.map.trace(p,goal,.02)===1
      if(c.attack)c.yaw=angle(p,goal)
      if(!p.cdQ&&d>4&&d<11&&g.map.trace(p,goal,.4)===1&&t>9)c.q=true
    }
    if(!hunt&&t>12&&p.carry<0&&!p.cdR)c.r=true
  }else{
    if((p.item===1&&p.hp===1&&p.hitTime<=0)||(p.item===2&&flee&&dist(p,g.hunter)<5&&p.boost<=0)||(p.item===3&&dist(p,g.hunter)<3.5&&!g.hunter.stun))c.f=true
    if(!a.itemTime)a.itemTime=t
    if(flee&&dist(p,g.hunter)<3.5&&available.some(o=>o.key==='pallet'))return {e:true,choose:'pallet'}
    if(!flee&&g.tide>54&&!run)c.crouch=true
  }
  if((hunt||flee)&&!p.vaultCD){
    const barrier=available.find(v=>(v.key==='vault'&&dist(v.dest,goal)<d-1.1)||(v.key==='break'&&g.map.trace(p,goal,.1)<1))
    if(barrier)return {e:true,choose:barrier.key,target:barrier.o}
  }
  return c
}
