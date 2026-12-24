import {roles,items,stateName,powers,labels} from './data.js'
import {ROUND,actions,actionProgress,mobile,finished,closest} from './game.js'
import {clamp,dist} from './map.js'
import {clock} from './menus.js'
import {icon} from './icons.js'
const $=id=>document.getElementById(id)
const key=k=>`<kbd>${k}</kbd>`
function set(id,value){const el=$(id);if(el?._value!==value&&el){el.innerHTML=value;el._value=value}}
const pct=x=>`${clamp(100*x,0,100)}%`
export function buildHud(g){
  return `<div class="vignette"></div><div id="flash"></div><div id="markers"></div><section class="hud">
    <div class="mission"><div id="objective"></div><div id="clock"></div></div>
    <div id="party">${g.people.map(p=>`<div class="member" id="m${p.id}" style="--tone:${roles[p.id].color}"><div>${icon(['gear','compass','plus','wind'][p.id],19)}</div><span>${p.name}${p===g.me?' · 你':''}</span><small id="status${p.id}"></small></div>`).join('')}</div>
    <div class="pauseTop">${key('Esc')} 暂停　 ${key('Tab')} 地图</div>
    <div id="notices"></div><div id="danger"></div><div id="aim"></div>
    <div id="status"></div><div id="prompt"></div><div id="skills"></div><div id="tips"></div>
    <div id="spectate"></div>
    <div id="mapPanel" hidden><div><h2>雾港旧城</h2><small>北闸</small><canvas width="640" height="640" id="atlas"></canvas><small>南闸</small><div class="mapLegend"><i></i> 灯机　 <i></i> 亮灯　 <i></i> 祭坛　 <i></i> 闸门 / 潮井</div></div></div>
  </section>`
}
function targets(g,p){
  const list=[],h=p===g.hunter
  if(h&&p.carry>=0){for(const o of g.shrines)if(o.occupant===-1)list.push([o,'seal','red',2.75])}
  else{
    if(g.lights<5)for(const o of g.lamps)if(!o.done)list.push([o,'lantern','',2.84]);
    if(g.lights===5)for(const o of g.gates)list.push([o,'gate','green',4.25])
    if(g.hatch.active)list.push([g.hatch,'hatch','green',1.3])
  }
  for(const q of g.people){
    if(q===p||finished(q)||q.hidden>=0||q.state==='carried')continue
    if(h){
      if(q.state==='down')list.push([q,'plus','red',1.07])
      else if(q.mark>0&&mobile(q))list.push([q,'eye','red',2.22])
    }else if(['down','bound'].includes(q.state))list.push([q,'plus','red',2.93])
    else if(dist(p,q)<15)list.push([q,'portrait','ally',2.08])
  }
  return list.sort((a,b)=>dist(a[0],p)-dist(b[0],p))
}
export function markers(g,p,world){
  const parent=$('markers')
  if(!parent)return
  const list=targets(g,p)
  let i=0,edge=0
  const placed=[]
  for(const [o,name,c,y] of list){
    const d=dist(o,p)
    if(!world.settings.markers&&d>14&&name==='lantern'&&i>0)continue
    const pos=world.screen(o,y)
    if(pos.edge&&(c==='ally'||edge>=2&&c!=='red'&&c!=='green'))continue
    if(pos.x<22&&pos.y<30)pos.y=31
    if(pos.x>34&&pos.x<66&&pos.y<19)pos.y=19
    if(pos.y>77&&(pos.x>78||pos.x<21))pos.y=76
    if(placed.some(n=>Math.abs(n.x-pos.x)*innerWidth<4650&&Math.abs(n.y-pos.y)*innerHeight<5450))continue
    placed.push(pos)
    if(pos.edge)edge++
    let el=parent.children[i]
    if(!el){el=document.createElement('div');parent.append(el)}
    const type=name+'-'+c+'-'+pos.edge
    if(el.dataset.type!==type){
      el.className=`marker ${c} ${pos.edge?'edge':''}`;el.dataset.type=type;el.innerHTML=`<i>${icon(name,19)}</i><span></span>`
    }
    const label=c==='ally'?o.name:(c==='red'&&o.name?o.name+' ':'')+Math.round(d)+'m'
    if(el.lastChild.textContent!==label)el.lastChild.textContent=label
    el.style.left=pos.x+'%';el.style.top=pos.y+'%';el.style.opacity=pos.edge?.71:d<3?.57:d>36?.73:1
    i++
  }
  while(parent.children.length>i)parent.lastChild.remove()
}
function atlas(g,p){
  const ctx=$('atlas').getContext('2d'),at=o=>[320+o.x*10,320+o.z*10]
  ctx.fillStyle='#0b1b25';ctx.fillRect(0,0,640,640)
  ctx.fillStyle='#233f4c';for(let i=0;i<640;i+=40){ctx.fillRect(i,0,1,640);ctx.fillRect(0,i,640,1)}
  for(const o of g.map.walls){const [x,y]=at(o);ctx.fillStyle=o.kind==='house'?'#526779':'#465a60';ctx.fillRect(x-o.w*5,y-o.d*5,o.w*10,o.d*10)}
  for(const o of g.map.objects){
    const [x,y]=at(o)
    if(o.kind==='window'||o.kind==='pallet'&&!o.broken){ctx.fillStyle=o.kind==='window'?'#a5ccdf':'#5884a8';ctx.fillRect(x-o.w*5,y-o.d*5,o.w*10,o.d*10);continue}
    if(o.kind==='hatch'&&!o.active)continue
    const color=({lamp:o.done?'#73dfc7':'#efbe70',gate:'#f5ecd4',shrine:'#cc735a',hatch:'#fff9ce'})[o.kind]
    if(!color)continue
    ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,o.kind==='shrine'?5:9,0,Math.PI*2);ctx.fill()
  }
  for(const q of g.actors){
    if(finished(q)||p!==q&&(q.id===4||q.hidden>=0||p.id===4&&!q.mark&&q.state==='free'))continue
    const [x,y]=at(q);ctx.fillStyle=p===q?'#fff':q.state==='free'?'#80bfff':'#ff5858'
    ctx.beginPath();ctx.arc(x,y,p===q?9:6,0,Math.PI*2);ctx.fill()
    if(p===q){ctx.save();ctx.translate(x,y);ctx.rotate(-q.yaw);ctx.beginPath();ctx.moveTo(-7,8);ctx.lineTo(0,25);ctx.lineTo(7,8);ctx.fill();ctx.restore()}
  }
}
const skill=(k,name,sym,cd=0)=>`<span>${icon(sym,24)}${key(k)}<b>${cd>0?Math.ceil(cd)+'s':name}</b></span>`
export function refresh(g,p,fast,mapOpen,locked){
  const h=p===g.hunter,threat=dist(g.hunter,p),watch=finished(g.me)
  set('objective',`${icon(g.lights===5?'gate':'lantern',29)} ${g.lights===5?(h?'阻止撤离':'前往闸门'):h?'守住引航灯':'点亮引航灯'} <b>${g.lights} <em>/ 5</em></b>`)
  const time=Math.min(g.storm||ROUND,ROUND)-g.time
  set('clock',`${icon('moon',16)} ${clock(time)}　<span class="${g.warning?'warn':''}">${icon('tide',16)} ${g.warning?'涨潮':'雾潮'} ${Math.ceil(56-g.tide)}s</span>`)
  for(const q of g.people){
    let name=q.state==='free'?(q.hp===1?'受伤':q.task?.key==='lamp'?'修复中':'健康'):stateName[q.state]
    if(q.state==='bound')name=`缚魂 ${q.binds} · ${Math.ceil(34-q.life)}s`
    if(q.state==='down')name+=' '+Math.ceil(55-q.life)+'s'
    const cls='member '+(finished(q)?'out':q.hp<2?'hurt':'')
    if($('m'+q.id).className!==cls)$('m'+q.id).className=cls
    set('status'+q.id,name)
  }
  const a=p.task||actions(g,p)[0]
  let prompt=''
  if(p.stun>0)prompt=`震慑中 · ${p.stun.toFixed(1)}s`
  else if(p.state==='bound')prompt=`等待解救　·　缚魂 ${p.binds} 阶　${Math.ceil(34-p.life)}s`
  else if(p.state==='down'&&p.armed)prompt='自救已用尽　·　等待队友扶起'
  else if(a&&!watch){
    const short=['locker','leave','pallet','vault'].includes(a.key),value=p.state==='carried'?p.wiggle:p.state==='down'?p.recover:p.task?actionProgress(p):['gate','lamp'].includes(a.key)?a.o.progress:0
    prompt=`${short?'':'按住 '}${key(['break','pallet','vault'].includes(a.key)?'空格':'E')} ${labels[a.key]}${short?'':`　${Math.floor(value*100)}%<div class="bar"><i style="width:${pct(value)}"></i></div>`}`
  }
  set('prompt',prompt)
  const statuses=[[p.guard,'庇护'],[p.mark,'显形'],[p.boost,'加速'],[p.slow,'逆潮'],[p.winded,'疲惫'],[p.hidden>=0,'已藏匿'],[p.carry>=0,'前往祭坛']].filter(s=>s[0]).map(s=>s[1]).join(' · ')
  set('status',`<div>${!h?icon('heart',23):icon('hunter',24)} ${p.name}　${!h?(p.state==='free'&&p.hp<2?'受伤':stateName[p.state]):`灯威 ${Math.min(4,p.hits)} / 4`}</div><div class="bar"><i style="width:${pct(h?p.hits/4:p.stamina)}"></i></div><small>${statuses||(!h?'气力':'摄魂灯')}</small>`)
  set('skills',watch?'':h?skill('左键','灯火','lantern',p.cooldown)+skill('Q',powers[p.power].name,'wind',p.cdQ)+skill('R','回响','eye',p.cdR):skill('F',`${items[p.item].name} ×${p.uses}`,'box')+skill('Shift','奔跑','wind'))
  set('danger',p.hidden>=0?'藏匿中':g.warning?'雾潮将至　·　潜行或靠近亮灯':!h&&threat<12&&mobile(p)?'心跳加速　·　猎手接近':'')
  set('aim',h&&p.carry<0?'<i></i>':'')
  set('tips',watch?'':!locked?'拖动鼠标转向　·　单击画面锁定视角':g.time<16?`WASD 移动　${h?'左键 灯火　Q 特质　R 回响':'C 潜行　F 道具'}　E 交互　空格 翻越 / 木障`:'')
  set('spectate',watch?`你${stateName[g.me.state]}　·　观战 ${p.name}　${key('空格')} 切换　${key('G')} ${fast?'恢复常速':'加速结算'}`:'')
  $('mapPanel').hidden=!mapOpen;if(mapOpen)atlas(g,p)
  const danger=!h?clamp(1-threat/10,0,1):0
  $('flash').style.opacity=clamp(Math.max(p.flash/1.6,p.hitTime*1.9,g.surge/5,danger*(.25+.1*Math.cos(g.time*9))),0,1)
  $('flash').className=p.flash?'white':p.hitTime?'blood':g.surge?'blue':'blood'
}
