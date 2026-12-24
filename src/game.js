import {clamp,dist,makeMap,boxDistance,randomStream} from './map.js'
import {roles,items,thresholds} from './data.js'
import {think} from './ai.js'

export const finished=p=>p.state==='escaped'||p.state==='lost'
export const mobile=p=>p.state==='free'&&p.hidden<0
export const angle=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z)
export const closest=(list,p,measure=dist)=>{
  let score=Infinity,best=null
  for(const o of list){const d=measure(o,p);if(d<score){score=d;best=o}}
  return best
}
export const ROUND=390
export function createGame({id=0,seed=Date.now()>>>0,perk=0,item=roles[id].item??0,power=0,charm=0,rating=0,auto=false}={}){
  const rng=randomStream(seed),map=makeMap(seed)
  const spawns=[[-14,22.65],[23,22],[24,-19],[-24,-17],[3,9]]
  const actors=spawns.map(([x,z],i)=>({id:i,name:roles[i].name,x:x*map.sign,z,yaw:0,speed:0,action:'idle',phase:0,
    bot:auto||id!==i,state:'free',hp:2,hidden:-1,bound:-1,binds:0,life:0,wiggle:0,recover:0,carry:-1,saves:0,hits:0,work:0,
    perk:id===i?perk:i%3,item:id===i?item:roles[i].item,uses:items[id===i?item:roles[i].item]?.uses||0,
    power:id===i?power:seed%2,charm:id===i?charm:seed%3,stamina:1,winded:false,guard:0,boost:0,slow:0,stun:0,flash:0,mark:0,
    cooldown:0,cast:0,cdQ:0,cdR:0,dash:0,vault:null,vaultCD:0,attack:0,hitTime:0,task:null,ai:{next:0,pathAt:0,route:[],target:null},
    noise:0,sprint:false,trail:0,motion:0,locked:0,armed:false,stat:0
  }))
  const g={time:0,seed,rng,map,actors,people:actors.slice(0,4),hunter:actors[4],me:actors[id],rating,difficulty:clamp(rating/480,0,1),
    lamps:map.of('lamp'),gates:map.of('gate'),hatch:map.of('hatch')[0],shrines:map.of('shrine'),lockers:map.of('locker'),
    lights:0,escaped:0,lost:0,over:false,events:[],tide:0,warning:false,storm:0,tracks:[],ending:'',surge:0}
  for(const p of actors){const target=p.id===4?{x:-10*map.sign,z:8}:closest(g.lamps,p);p.yaw=angle(p,target)}
  return g
}
export function event(g,type,text='',p=null,personal=false){
  if(personal&&p!==g.me)return
  g.events.push({time:g.time,type,text,x:p?.x,z:p?.z,id:p?.id})
  if(g.events.length>48)g.events.shift()
}
function snap(p,o){p.x=o.x;p.z=o.z}
function clearTask(p){p.task=null}
function release(g,p){
  if(p.bound!==-1)g.map.objects[p.bound].occupant=-1
  if(p.hidden!==-1)g.map.objects[p.hidden].occupant=-1
  if(g.hunter.carry===p.id)g.hunter.carry=-1
  p.bound=-1;p.hidden=-1;p.task=null;p.vault=null;p.life=0
}
function endPerson(g,p,safe){
  if(finished(p))return
  release(g,p);p.state=safe?'escaped':'lost'
  if(safe)g.escaped++;else g.lost++
  event(g,safe?'escape':'lost',p.name+(safe?' 已撤离':' 沉入雾海'),p)
}
function restore(g,p){
  const saved=p.state==='bound'
  release(g,p);p.state='free';p.hp=1;p.recover=0;p.guard=saved?(p.perk===2?9:5.5):2.5;p.boost=1.25;p.wiggle=0
  p.ai.next=0
}
function bind(g,p,o){
  const h=g.hunter
  h.carry=-1;h.binds++;p.binds++;p.state='bound';p.bound=o.id;p.life=0;o.occupant=p.id
  p.x=o.x;p.z=o.z+1.1;p.yaw=0
  if(p.binds>=3){endPerson(g,p,false);return}
  event(g,'bind',`${p.name} 被缚魂 · 第 ${p.binds} 阶`,p)
}
function pick(g,p){
  release(g,p);g.hunter.carry=p.id;p.state='carried';p.wiggle=0;p.hp=0;p.recover=0
  event(g,'pick',`${p.name} 被扛起`,p)
}
function strike(g,h){
  const victim=closest(g.people.filter(p=>{
    if(!mobile(p)||p.guard>0||dist(p,h)>2.68)return false
    return (dist(p,h)<.86||Math.cos(angle(h,p)-h.yaw)>.33)&&g.map.trace(h,p,.02)===1
  }),h)
  if(!victim)return
  const p=victim
  h.hits++;h.cooldown=h.perk===2?1.56:1.9;p.hp--;p.hitTime=.45;p.task=null;p.mark=1.8
  if(!p.hp){
    if(p.vault) snap(p,p.vault.t<p.vault.duration/2?p.vault.from:p.vault.to)
    p.state='down';p.life=0;p.vault=null;p.recover=0;p.boost=0;event(g,'down',p.name+' 倒地了',p)
  }
  else{p.boost=p.id===3?3.7:2.2;p.guard=1.2;event(g,'hit',p.name+' 受伤了',p)}
  p.ai.next=0
}
function useItem(g,p){
  if(p.uses<=0){event(g,'warn','道具已经耗尽',p,true);return}
  if(p.item===0){
    const o=closest(g.lamps.filter(o=>!o.done&&g.lights<5),p)
    if(!o||!near(g,p,o,1.6)){event(g,'warn','靠近未点亮的灯机再使用',p,true);return}
    const added=Math.min(.24,1-o.progress);o.progress+=added;p.work+=added;light(g,o,p)
  }else if(p.item===1){if(p.hp===2){event(g,'warn','当前无需治疗',p,true);return}p.hp=2}
  else if(p.item===2){p.stamina=1;p.winded=false;p.boost=4}
  else{
    if(dist(p,g.hunter)>7){event(g,'warn','猎手不在 7 米内',p,true);return}
    stunHunter(g,2);g.hunter.flash=2
  }
  p.uses--;event(g,'item',`${p.name} 使用了${items[p.item].name}`,p)
}
function stunHunter(g,t){
  const h=g.hunter
  h.stun=t;h.dash=0;h.attack=0;h.task=null
  if(h.carry>=0)restore(g,g.actors[h.carry])
}
function light(g,o,p){
  if(o.done||g.lights>=5||o.progress<1)return
  o.done=true;o.progress=1;g.lights++
  event(g,'lit',`引航灯已亮 · ${g.lights} / 5`,o)
  // A lit beacon sends out a friendly wave instead of a global buff.
  for(const person of g.people)if(dist(person,o)<9){person.stamina=1;person.winded=false;person.boost=Math.max(person.boost,1.7)}
  if(g.lights===5){g.gates.forEach(v=>v.active=true);g.storm=g.time+100;event(g,'gate','航路明亮，去升起闸门！',p)}
}
function near(g,p,o,reach){return boxDistance(p,o)<=reach&&g.map.trace(p,o,.01,o)===1}
function across(g,p,o){
  const a=o.axis==='x'?'z':'x',b=a==='z'?'x':'z'
  const dest={[a]:o[a]+(o[a]>p[a]?1.12:-1.12),[b]:clamp(p[b],o[b]-1.12,o[b]+1.12)}
  if(Math.abs(p[b]-o[b])>1.72||!g.map.free(dest.x,dest.z)||g.map.trace(p,dest,.3,o)!==1)return null
  return dest
}
export function actions(g,p){
  if(finished(p)||p.stun>0||p.vault||p.attack>0||p.state==='bound')return []
  if(p.state==='down')return p.armed?[]:[{key:'recover',o:p}]
  if(p.state==='carried')return [{key:'struggle',o:p}]
  if(p.hidden>=0)return [{key:'leave',o:g.map.objects[p.hidden]}]
  const h=p.id===4,carrying=p.carry!==-1,found=[]
  const add=(key,o,priority=2,other={})=>found.push({key,o,priority,...other})
  for(const q of g.people){
    if(q===p||finished(q)||q.hidden>=0||carrying||dist(p,q)>2.3||g.map.trace(p,q,.02)!==1)continue
    if(h){if(q.state==='down')add('pickup',q,0)}
    else if(q.state==='bound')add('rescue',q,0)
    else if(q.state==='down')add('raise',q,0)
    else if(q.hp===1&&q.state==='free')add('heal',q,3)
  }
  for(const o of g.map.objects){
    if(dist(p,o)>5.6||!near(g,p,o,1.58))continue
    const k=o.kind
    if(carrying){if(k==='shrine'&&o.occupant<0)add('shrine',o,0);continue}
    if(k==='window'||(k==='pallet'&&!o.broken)){
      if(k==='pallet'&&!o.used){if(!h)add('pallet',o,1);continue}
      if(h&&k==='pallet'){add('break',o,1);continue}
      const dest=across(g,p,o)
      if(dest&&p.vaultCD<=0)add('vault',o,1,{dest})
    }else if(k==='locker'){
      if(h)add('search',o,4);else if(o.occupant<0)add('locker',o,4)
    }else if(k==='lamp'&&!o.done&&g.lights<5){
      if(!h)add('lamp',o)
      else if(o.progress>.01&&!o.sealed)add('seal',o)
    }else if(!h){
      if(k==='chest'&&!o.used)add('chest',o,4)
      if(k==='gate'&&o.active)add(o.done?'exit':'gate',o,0)
      if(k==='hatch'&&o.active)add('hatch',o,0)
    }
  }
  return found.sort((a,b)=>a.priority-b.priority||dist(p,a.o)-dist(p,b.o))
}
export function actionProgress(p){
  if(!p.task)return 0
  const {key,o,progress}=p.task
  if(key==='lamp'||key==='gate')return o.progress
  if(key==='recover')return p.recover
  if(key==='struggle')return p.wiggle
  return progress
}
function doAction(g,p,a,dt){
  const {key,o}=a
  if(!p.task||p.task.key!==key||p.task.o!==o)p.task={key,o,progress:0}
  const task=p.task
  if(o!==p)p.yaw=angle(p,o)
  if(key==='struggle'){p.wiggle+=dt/15;return}
  if(key==='recover'){p.recover+=dt/thresholds.recover;if(p.recover>=1){restore(g,p);p.armed=true;event(g,'save',p.name+' 自救成功',p)}return}
  if(key==='lamp'){
    const other=g.people.some(q=>q!==p&&q.task?.o===o&&q.task.key==='lamp')
    const delta=Math.min(1-o.progress,dt/thresholds.lamp*(p.id===0?1.22:1)*(other?(p.perk===0?1.17:.9):1))
    o.sealed=0;o.progress+=delta;p.work+=delta;light(g,o,p);return
  }
  if(key==='gate'){
    o.progress+=dt/thresholds.gate*(p.id===3?1.3:1)
    if(o.progress>=1){o.progress=1;o.done=true;event(g,'gate','闸门已开 · 靠近并撤离',p)}
    return
  }
  const bonus=(p.id===2&&['raise','heal','rescue'].includes(key))?1.5:(p.id===4&&p.perk===0&&(key==='seal'||key==='break'))?1.35:1
  task.progress+=dt*bonus/(thresholds[key]||dt)
  if(task.progress<.999999)return
  p.task=null;p.locked=.18
  switch(key){
    case 'exit':case 'hatch':endPerson(g,p,true);break
    case 'heal':o.hp=2;p.saves++;event(g,'save',o.name+' 已痊愈',o);break
    case 'raise':case 'rescue':restore(g,o);p.saves++;event(g,'save',`${p.name} 救起了${o.name}`,o);break
    case 'vault':{
      const duration=p.id===4?1.08:p.id===1?.4:.53
      p.vault={t:0,duration,from:{x:p.x,z:p.z},to:a.dest};p.vaultCD=duration+.5
      p.yaw=angle(p,a.dest);p.noise=2.8;event(g,'vault','',p);break
    }
    case 'pallet':{
      o.used=true
      for(const q of g.actors){
        if((!mobile(q)&&q.state!=='down')||boxDistance(q,o)>.67)continue
        const dim=o.axis==='x'?'z':'x',dir=q[dim]>=o[dim]?1:-1
        const n={x:q.x,z:q.z}
        for(const side of [dir,-dir]){
          n[dim]=o[dim]+side*.79
          if(g.map.free(n.x,n.z)&&g.map.trace(q,n,.25,o)===1){snap(q,n);break}
        }
        if(!g.map.free(q.x,q.z)){
          const node=g.map.nav.path(q,{x:0,z:0}).find(n=>g.map.free(n.x,n.z))
          if(node&&dist(q,node)<2.8)snap(q,node)
        }
        if(q===g.hunter){stunHunter(g,2.4);event(g,'stun','魇灯人被木障震慑',q)}
      }
      g.map.nav.refresh();event(g,'wood','',o);break
    }
    case 'break':o.broken=true;g.map.nav.refresh();event(g,'wood','',o);break
    case 'seal':o.progress=Math.max(0,o.progress-(p.charm===2?.29:.2));o.sealed=10;event(g,'seal','灯机正被侵蚀',o);break
    case 'locker':p.hidden=o.id;o.occupant=p.id;p.mark=0;p.locked=.4;event(g,'wood','你已藏好',p,true);break
    case 'leave':p.hidden=-1;o.occupant=-1;p.locked=.4;event(g,'wood','',p);break
    case 'search':if(o.occupant>=0)pick(g,g.actors[o.occupant]);else event(g,'wood','柜子是空的',p,true);break
    case 'chest':o.used=true;p.item=Math.floor(g.rng()*4);p.uses=items[p.item].uses;event(g,'item',`拾得${items[p.item].name}`,p,true);break
    case 'pickup':pick(g,o);break
    case 'shrine':bind(g,g.actors[p.carry],o);break
  }
}
function hunterSkills(g,p,c){
  const cd=p.charm===1?.8:1
  if(c.q&&p.cdQ<=0&&p.carry<0){
    if(p.power===0){p.dash=1.1;p.cdQ=12*cd;event(g,'pulse','逐影',p,true)}
    else{for(const q of g.people)if(mobile(q)&&dist(p,q)<13)q.slow=4;p.cdQ=20*cd;event(g,'pulse','暗流将至 · 逆潮',p)}
    p.cast=.45
  }
  if(c.r&&p.cdR<=0){
    for(const q of g.people)if(mobile(q)&&dist(p,q)<(p.hits>=2?32:22))q.mark=p.charm===0?8:5
    p.cdR=23*cd;p.cast=.56;event(g,'pulse','猎手释放了回响',p)
  }
  if(c.attack&&p.attack<=0&&p.cooldown<=0&&p.carry<0){p.attack=.55;p.cooldown=1.1;p.task=null;p.yaw=c.yaw??p.yaw;event(g,'swing','',p)}
}
const timers=['stun','cast','cooldown','cdR','cdQ','dash','flash','boost','slow','guard','mark','vaultCD','hitTime','locked','noise','trail']
function updateActor(g,p,c,dt){
  for(const key of timers)p[key]=Math.max(0,p[key]-dt)
  p.speed=0;p.sprint=false
  if(finished(p))return
  if(p.state==='bound'){
    p.life+=dt
    if(p.life>=34){if(p.binds===1){p.binds=2;p.life=0;event(g,'bind',p.name+' 进入缚魂二阶',p)}else endPerson(g,p,false)}
    return
  }
  if(p.state==='carried'){
    const h=g.hunter;snap(p,h);p.yaw=h.yaw;p.wiggle+=dt/34
    if(c.e)p.wiggle+=dt/16
    if(p.wiggle>=1){restore(g,p);h.stun=2.4;event(g,'save',p.name+' 挣脱了束缚',p)}
    return
  }
  if(p.stun>0)return
  if(p.vault){
    const v=p.vault,t=Math.min(1,(v.t+=dt)/v.duration)
    p.x=v.from.x*(1-t)+v.to.x*t;p.z=v.from.z*(1-t)+v.to.z*t
    if(t===1)p.vault=null
    return
  }
  if(p.state==='down'){
    p.life+=dt
    if(p.life>=55){endPerson(g,p,false);return}
  }
  const hunter=p.id===4
  if(hunter)hunterSkills(g,p,c)
  else if(mobile(p)&&c.f)useItem(g,p)
  if(p.attack>0){
    const old=p.attack;p.attack=Math.max(0,p.attack-dt)
    if(old>.32&&p.attack<=.32)strike(g,p)
  }
  const doing=c.e||c.space
  if(!doing)p.hold=false
  if(doing&&p.locked<=0&&!p.hold&&!(hunter&&p.cooldown>.25)){
    const list=actions(g,p)
    const a=c.choose?list.find(a=>a.key===c.choose&&(c.target===undefined||a.o===c.target)):
      c.space?list.find(a=>['vault','pallet','break'].includes(a.key))||list[0]:list.find(a=>p.task?.key===a.key&&p.task.o===a.o)||list[0]
    if(a){
      doAction(g,p,a,dt)
      if(['locker','leave','vault','pallet','search'].includes(a.key)&&!p.bot&&!p.task)p.hold=true
      p.stamina=Math.min(1,p.stamina+dt*.085);return
    }
  }
  clearTask(p)
  if(p.hidden>=0)return
  const dx=c.x||0,dz=c.z||0,d=Math.hypot(dx,dz)
  if(p.winded&&p.stamina>=.35)p.winded=false
  const sprint=c.run&&d>.1&&!p.winded&&!hunter&&p.state!=='down'&&!c.crouch
  const cost=sprint?-(p.id===1?.056:.09):(p.perk===1?.145:.10)
  p.stamina=clamp(p.stamina+dt*cost,0,1)
  if(!p.stamina)p.winded=true
  p.sprint=!!sprint;p.crouch=!!c.crouch&&!hunter
  if(d<.01&&p.dash<=0)return
  let v=hunter?(p.carry!==-1?(p.perk===1?4.35:3.75):5.36):p.state==='down'?.84:p.crouch?1.65:sprint?5.12:3.45
  if(hunter){if(p.bot)v*=.955+g.difficulty*.075;if(p.cooldown>.46)v*=.63;if(p.dash>0)v=p.hits>=4?10.4:8.5}
  else if(p.state!=='down'){if(p.boost>0)v*=1.4;if(p.slow>0)v*=.65;if(p.bot&&g.me===g.hunter)v*=.95+.07*g.difficulty}
  const dir=d>.01?Math.atan2(dx,dz):c.yaw??p.yaw
  if(p.attack<=0)p.yaw=dir
  const ox=p.x,oz=p.z
  g.map.move(p,Math.sin(dir)*v*dt,Math.cos(dir)*v*dt)
  p.speed=Math.hypot(ox-p.x,oz-p.z)/dt;p.motion+=p.speed*dt
  if(sprint&&p.trail<=0&&p.speed>2){p.trail=.3;p.noise=.8;g.tracks.push({x:p.x,z:p.z,t:g.time})}
}
function animate(p){
  p.phase=0
  if(p.state==='carried'||p.state==='down'||p.state==='bound')p.action=p.state
  else if(p.stun>0)p.action='stun'
  else if(p.vault){p.action='vault';p.phase=p.vault.t/p.vault.duration}
  else if(p.attack>0){p.action='attack';p.phase=1-p.attack/.55}
  else if(p.hitTime>0){p.action='hit';p.phase=1-p.hitTime/.45}
  else if(p.cast>0){p.action='cast';p.phase=Math.max(0,1-p.cast/.56)}
  else if(p.task){p.action=({lamp:'repair',break:'break',heal:'heal',raise:'heal',rescue:'rescue',seal:'cast'})[p.task.key]||'use';p.phase=actionProgress(p)}
  else if(p.carry!==-1)p.action='carry'
  else if(p.crouch)p.action='crouch'
  else p.action=p.speed>3.75?'run':p.speed>.15?'walk':'idle'
}
export function advance(g,input={},dt=1/30){
  if(g.over)return
  g.time+=dt
  g.tide=g.time%56
  if(g.tide>=49&&!g.warning){g.warning=true;event(g,'tide','涨潮将至 · 靠近亮灯或潜行')}
  if(g.tide<49&&g.warning){
    g.warning=false;g.surge=2
    for(const p of g.people)if(mobile(p)&&!p.crouch&&!g.lamps.some(o=>o.done&&dist(o,p)<9))p.mark=5
    event(g,'pulse','潮汐回响 · 未避潮者显形')
  }
  g.surge=Math.max(0,g.surge-dt)
  for(const o of g.lamps)if(o.sealed>0){o.sealed=Math.max(0,o.sealed-dt);o.progress=Math.max(0,o.progress-dt*.009)}
  for(const p of g.actors){
    if(!finished(p))updateActor(g,p,p.bot?think(g,p):p===g.me?input:{},dt)
    animate(p)
  }
  const left=4-g.lost-g.escaped
  if(left===1&&!g.hatch.active){g.hatch.active=true;event(g,'gate','最后一人 · 潮井已开启')}
  if(g.time>=Math.min(ROUND,g.storm||ROUND)){
    g.ending='潮水淹没了雾港'
    for(const p of g.people)if(!finished(p))endPerson(g,p,false)
  }
  while(g.tracks.length&&g.time-g.tracks[0].t>3.8)g.tracks.shift()
  if(g.escaped+g.lost===4){g.over=true;event(g,'over','航程结束')}
}
