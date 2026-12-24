import './style.css'
import {createGame,advance,finished} from './game.js'
import {roles,items,perks,charms,powers,scoreMatch} from './data.js'
import {home,tools,guide,settings,records,pause,quit,outfit,result} from './menus.js'
import {buildHud,markers,refresh} from './hud.js'
import {weather} from './weather.js'
import {Sound} from './sound.js'
import {icon} from './icons.js'
const $=id=>document.getElementById(id)
const ui=$('ui'),modal=$('modal'),canvas=$('world')
const defaults={id:0,rating:0,plays:0,wins:0,ties:0,history:[],settings:{quality:1,music:54,volume:68,mute:false,markers:true,shake:true,sensitivity:1},loadouts:roles.map(r=>({perk:0,item:r.item||0,power:0,charm:0}))}
let store=defaults
try{const data=JSON.parse(localStorage.getItem('ember.1'));if(data?.loadouts?.length===5)store={...defaults,...data,settings:{...defaults.settings,...data.settings}}}catch{}
const s=store.settings,sound=new Sound(s),drawWeather=weather($('weather'))
let page='',dialog='',world=null,loading=null,session=0,g=null,viewer=null,fast=false,toastTimer,lastHUD=0,lastNotice=0
let controls=new Set(),pressed=new Set(),drag=null,mouse=false,suspend=false,frameTime=0,remainder=0,ignoreUnlock=false
const save=()=>{try{localStorage.setItem('ember.1',JSON.stringify(store))}catch{toast('此浏览器未允许保存本地战绩')}}
function toast(message){clearTimeout(toastTimer);$('toast').textContent=message;$('toast').classList.add('on');toastTimer=setTimeout(()=>$('toast').classList.remove('on'),2800)}
function clear(){controls.clear();pressed.clear();drag=null;mouse=false}
function release(){clear();if(document.pointerLockElement){ignoreUnlock=true;document.exitPointerLock()}}
function lock(){
  if(!canvas.requestPointerLock||document.pointerLockElement)return
  try{const promise=canvas.requestPointerLock();promise?.catch(()=>{})}catch{}
}
function show(name,html){page=name;document.body.dataset.page=name;ui.innerHTML=html;modal.replaceChildren();dialog='';clear()}
function popup(key,tab=0){
  if(key){release();const fn={help:()=>guide(tab),settings:()=>settings(s),record:()=>records(store),pause,quit}[key];modal.innerHTML=fn();dialog=key}
  else{dialog='';modal.replaceChildren();clear()}
}
function close(){if(page==='play'){if(dialog==='pause'){popup('');lock()}else popup('pause')}else popup('')}
function lobby(){
  session++;release();g=null;viewer=null;world?.close();fast=false;show('home',home(store));document.title='雾港残灯 · Ember Lamp'
}
function refreshTools(){const el=document.querySelector('.tools');if(el)el.outerHTML=tools(s)}
async function loadWorld(){
  if(world)return world
  if(!loading)loading=import('./world.js').then(({World})=>world=new World(canvas,s)).catch(e=>{loading=null;throw e})
  return loading
}
function fail(e){console.error(e);release();lobby();toast('三维场景加载失败，请启用浏览器硬件加速并刷新。')}
function waiting(text){show('loading',`<section class="waiting">${icon('lantern',59)}<h2>${text}</h2><i></i></section>`)}
const nextPaint=()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
async function select(archive=false){
  const current=++session
  if(!world){waiting('正在打开航海册');await nextPaint()}
  try{
    const w=await loadWorld();if(session!==current)return
    w.show(store.id);show(archive?'archive':'select',outfit(store,archive));w.portrait(0)
  }catch(e){fail(e)}
}
async function launch(){
  const current=++session
  const match=createGame({id:store.id,rating:store.rating,...store.loadouts[store.id]})
  lock();waiting('驶入雾港');await nextPaint()
  try{
    const w=await loadWorld();if(session!==current)return
    w.open(match);g=match;viewer=g.me;fast=false;lastHUD=0;lastNotice=0;remainder=0;frameTime=performance.now()
    show('play',buildHud(g));refresh(g,viewer,fast,false,!!document.pointerLockElement);sound.bell(196,.12)
    if(document.hidden)popup('pause')
  }catch(e){fail(e)}
}
function settle(){
  const score=scoreMatch(g,store.rating);store.rating+=score.delta;store.plays++;store.wins+=+score.win;store.ties+=+(!score.win&&!score.loss)
  store.history.unshift({role:g.me.name,title:score.title,delta:score.delta,escaped:g.escaped});store.history.length=Math.min(store.history.length,6);save()
  release();show('end',result(g,score,store));world.close();g=null;viewer=null
}
function spectate(){
  const candidates=g.people.filter(p=>!finished(p));if(!candidates.length)return
  viewer=candidates[(candidates.indexOf(viewer)+1)%candidates.length];world.follow(viewer)
}
function changeRole(id){store.id=id;save();select(page==='archive')}
function changeGear(code){
  const n=store.id,kit=store.loadouts[n],key=code.slice(0,-1),size=({perk:perks[+(n===4)],item:items,power:powers,charm:charms})[key].length
  kit[key]=(kit[key]+(code.endsWith('+')?1:-1)+size)%size;save();ui.innerHTML=outfit(store,false)
}
async function command(code){
  sound.unlock();sound.select(['start','launch','resume'].includes(code))
  if(code.startsWith('manual'))return popup('help',Number(code.at(-1)))
  if(code.startsWith('role'))return changeRole(Number(code.at(-1)))
  if(code.startsWith('side'))return changeRole(code==='side1'?4:store.id===4?0:store.id)
  if(/(perk|item|charm|power)[+-]/.test(code))return changeGear(code)
  if(code.startsWith('option-')){
    const [,key,i]=code.split('-');s[key]=key==='quality'?Number(i):Boolean(+i);world?.resize();save();popup('settings');return
  }
  switch(code){
    case 'mute':s.mute=!s.mute;sound.sync();save();refreshTools();break
    case 'fullscreen':try{await(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())}catch{toast('当前窗口不允许全屏，可使用浏览器的 F11。')}break
    case 'home':lobby();break
    case 'help':case 'settings':case 'record':case 'quit':popup(code);break
    case 'close':close();break
    case 'start':select();break
    case 'archive':select(true);break
    case 'launch':launch();break
    case 'resume':popup('');lock();break
  }
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-do]');if(b){b.blur();command(b.dataset.do)}else if(e.target.classList.contains('shade'))close()})
document.addEventListener('input',e=>{const k=e.target.dataset.option;if(!k)return;s[k]=Number(e.target.value);e.target.nextElementSibling.value=s[k];sound.sync();save()})
document.addEventListener('pointerover',e=>{const b=e.target.closest('button');if(b&&(!e.relatedTarget||!b.contains(e.relatedTarget))&&sound.ctx)sound.note(730,.078,.018)})
document.addEventListener('fullscreenchange',refreshTools)
document.addEventListener('pointerlockchange',()=>{
  if(!document.pointerLockElement){if(ignoreUnlock){ignoreUnlock=false;return}if(page==='play'&&!dialog)popup('pause')}
  else if(page!=='play'&&page!=='loading')release()
})
window.addEventListener('resize',()=>world?.resize())
window.addEventListener('blur',()=>{clear();if(page==='play'&&!dialog)popup('pause')})
document.addEventListener('visibilitychange',()=>{
  suspend=document.hidden;clear();if(suspend&&page==='play'&&!dialog)popup('pause')
  if(suspend)sound.ctx?.suspend().catch(()=>{});else if(sound.ctx)sound.ctx.resume().catch(()=>{})
})
document.addEventListener('contextmenu',e=>{if(page==='play')e.preventDefault()})
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();if(page==='play')popup('pause');toast('显卡上下文中断，正在等待浏览器恢复。')})
canvas.addEventListener('webglcontextrestored',()=>toast('画面已恢复。'))
window.addEventListener('pointerdown',e=>{
  if(e.target.closest('button,input')||dialog||!world)return
  if(page==='play'){
    sound.unlock()
    if(!document.pointerLockElement){drag={x:e.clientX,y:e.clientY};lock();return}
    if(e.button===0){mouse=true;pressed.add('Mouse')}
  }else if(['select','archive'].includes(page))drag={x:e.clientX,y:e.clientY}
})
window.addEventListener('pointerup',()=>{drag=null;mouse=false})
window.addEventListener('mousemove',e=>{
  if(dialog||!world)return
  const dx=drag?e.clientX-drag.x:0,dy=drag?e.clientY-drag.y:0
  if(page==='play'){
    if(document.pointerLockElement)world.look(e.movementX,e.movementY)
    else if(drag)world.look(dx*1.6,dy*1.6)
  }else if(drag)world.spin+=dx*.012
  if(drag){drag.x=e.clientX;drag.y=e.clientY}
})
window.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return
  const k=e.code
  if(k==='Escape'&&!e.repeat){
    if(document.pointerLockElement)return
    if(dialog)close();else if(page==='play')popup('pause');else if(['select','archive'].includes(page))lobby();return
  }
  if(dialog)return
  if(page!=='play'){
    if(k==='Enter'&&!e.repeat&&!e.target.closest('button')){e.preventDefault();if(page==='home')command('start');else if(page==='select')command('launch')}
    return
  }
  if(['Tab','Space','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(k))e.preventDefault()
  if(e.repeat)return
  if(k==='KeyP'){popup('pause');return}
  if(finished(g.me)){
    if(k==='Space')spectate()
    if(k==='KeyG')fast=!fast
  }
  controls.add(k);pressed.add(k)
})
window.addEventListener('keyup',e=>controls.delete(e.code))
const held=code=>controls.has(code)||pressed.has(code)
function readInput(dt){
  const x=+held('KeyD')-held('KeyA'),z=+held('KeyW')-held('KeyS')
  world.yaw+=(+held('ArrowLeft')-held('ArrowRight'))*dt*2.75
  world.pitch=Math.max(-.25,Math.min(1.11,world.pitch+(+held('ArrowDown')-held('ArrowUp'))*dt*1.42))
  const yaw=world.yaw,sin=Math.sin(yaw),cos=Math.cos(yaw)
  const data={x:z*sin-x*cos,z:z*cos+x*sin,yaw,run:held('ShiftLeft')||held('ShiftRight'),crouch:held('KeyC'),e:held('KeyE'),space:held('Space'),attack:mouse||pressed.has('Mouse')||held('KeyJ'),q:pressed.has('KeyQ'),r:pressed.has('KeyR'),f:pressed.has('KeyF')}
  pressed.clear();return data
}
function events(){
  for(const e of g.events){
    if(!fast||e.type==='over')sound.event(e,viewer)
    if(['hit','down','stun','wood'].includes(e.type)&&(e.id===viewer.id||viewer===g.hunter))world.shake=.86
    if(!e.text||!$('notices'))continue
    const box=$('notices'),node=document.createElement('div');node.textContent=e.text;node.className=e.type;box.prepend(node)
    if(box.children.length>3)box.lastChild.remove();setTimeout(()=>node.remove(),3650)
    lastNotice=g.time
  }
  g.events.length=0
}
const step=1/60
function frame(now){
  requestAnimationFrame(frame)
  if(suspend)return
  const dt=Math.min(.12,(now-frameTime)/1000);frameTime=now
  if(page!=='play'){
    if(page!=='loading')drawWeather(now*.001)
    if((page==='select'||page==='archive')&&world)world.portrait(dt)
    sound.tick(null,null);return
  }
  if(dialog)return
  remainder+=dt*(fast?6:1)
  while(remainder>=step&&!g.over){advance(g,readInput(step),step);remainder-=step}
  events()
  if(g.over){settle();return}
  if(finished(viewer))spectate()
  world.frame(dt,viewer);markers(g,viewer,world)
  if(now-lastHUD>77){refresh(g,viewer,fast,controls.has('Tab'),!!document.pointerLockElement);lastHUD=now}
  sound.tick(g,viewer)
}
lobby();requestAnimationFrame(frame)
