// Record legal keyboard and camera commands from a pilot in the same deterministic
// simulation, then play them into the offline HTML. No game state is read or written
// by the browser driver. The test controls the seed and the frame clock only.
import {createGame,advance,finished} from '../src/game.js'
import {think} from '../src/ai.js'
import {randomStream} from '../src/map.js'
import {chromium} from 'playwright'
import {mkdir} from 'node:fs/promises'
import assert from 'node:assert/strict'
const steps=7
function record(id,seed){
  const g=createGame({id,seed}),p=g.me,commands=[]
  let yaw=p.yaw
  const pilotRandom=randomStream(seed^0x734e),pilotState=p.ai
  p.ai={next:0,pathAt:0,route:[],target:null}
  while(!g.over){
    const normalAI=p.ai,normalRandom=g.rng
    p.ai=pilotState;g.rng=pilotRandom
    const a=finished(p)?{}:think(g,p)
    p.ai=normalAI;g.rng=normalRandom
    const walk=Math.hypot(a.x||0,a.z||0)>.01
    let dir=walk?Math.atan2(a.x,a.z):a.yaw??yaw
    if(a.attack)dir=a.yaw??dir
    const delta=Math.atan2(Math.sin(dir-yaw),Math.cos(dir-yaw))
    const dx=Math.round(-delta/.00265);yaw-=dx*.00265
    const keys=[]
    if(walk)keys.push('KeyW');if(a.run)keys.push('ShiftLeft');if(a.crouch)keys.push('KeyC');if(a.e)keys.push('KeyE');if(a.attack)keys.push('KeyJ')
    const taps=[]
    for(const k of ['f','q','r'])if(a[k])taps.push('Key'+k.toUpperCase())
    commands.push([dx,keys,taps])
    for(let j=0;j<steps&&!g.over;j++)advance(g,{x:walk?Math.sin(yaw):0,z:walk?Math.cos(yaw):0,run:a.run,crouch:a.crouch,e:a.e,attack:a.attack,yaw,q:!j&&a.q,r:!j&&a.r,f:!j&&a.f},1/60)
  }
  return {seed,id,commands,escaped:g.escaped,win:id===4?g.lost>2:g.escaped>=3&&p.state==='escaped',duration:g.time}
}
const pilots=[]
for(let id=0;id<5;id++){
  for(let s=1;s<90;s++){
    const rec=record(id,s)
    if(rec.win){pilots.push(rec);console.log(id,rec.seed,rec.duration,rec.escaped);break}
  }
}
assert.equal(pilots.length,5)
if(process.argv.includes('--record-only'))process.exit(0)
await mkdir('qa-output',{recursive:true})
const b=await chromium.launch({channel:'msedge'})
try{
  for(const data of pilots){
    const page=await b.newPage({viewport:{width:1024,height:640}})
    const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.context().setOffline(true)
    await page.addInitScript(({seed,commands,steps})=>{
      const orig=requestAnimationFrame.bind(window),real=performance.now.bind(performance)
      let stamp=200,frameIndex=0,held=[],playing=false
      Date.now=()=>seed
      performance.now=()=>stamp
      const key=(code,down)=>dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code,bubbles:true,cancelable:true}))
      window.requestAnimationFrame=fn=>orig(()=>{
        if(fn.name==='')return fn(stamp)
        const play=document.body?.dataset.page==='play'
        if(play){
          if(!document.pointerLockElement&&!playing){orig(()=>window.requestAnimationFrame(fn));return}
          playing=true
          const [dx,next,taps]=commands[frameIndex++]||[0,[],[]]
          dispatchEvent(new MouseEvent('mousemove',{movementX:dx,movementY:0,bubbles:true}))
          for(const code of held)if(!next.includes(code))key(code,false)
          for(const code of next)if(!held.includes(code))key(code,true)
          for(const code of taps){key(code,true);key(code,false)}
          held=next;stamp+=steps*1000/60+.000001
        }else if(!playing)stamp=real()
        fn(stamp)
      })
    },{...data,steps})
    const click=code=>page.locator(`[data-do="${code}"]`).click()
    await page.goto(new URL('../雾港残灯.html',import.meta.url).href)
    await click('start');if(data.id===4)await click('side1');else await click('role'+data.id)
    await click('launch');await page.locator('.results').waitFor({timeout:110000})
    const title=await page.locator('.results h2').innerText(),rating=await page.locator('.rating').innerText(),status=await page.locator('.results p').innerText()
    console.log('Replay',data.id,title,rating,status,errors)
    await page.screenshot({path:`qa-output/victory-${data.id}.jpg`,quality:90})
    assert.deepEqual(errors,[]);assert.equal(title,'胜利');assert.match(rating,/\+[1-9]/);assert.ok(status.startsWith(data.escaped+' 人'))
    await page.close()
  }
}finally{await b.close()}
