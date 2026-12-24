import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {mkdir} from 'node:fs/promises'
const url=process.argv[2]==='offline'?new URL('../雾港残灯.html',import.meta.url).href:process.argv[2]||'http://127.0.0.1:53187/'
const browser=await chromium.launch({channel:'msedge',args:['--autoplay-policy=no-user-gesture-required']})
const page=await browser.newPage({viewport:{width:1440,height:900}})
const errors=[]
if(url.startsWith('file:')){
  await page.context().setOffline(true)
  page.on('request',req=>{if(/^https?:/.test(req.url()))errors.push('Unexpected network request: '+req.url())})
}
page.setDefaultTimeout(15000)
page.on('console',m=>{if(m.type()==='error')errors.push(m.text());if(['error','warning'].includes(m.type()))console.log(m.type(),m.text().slice(0,600))})
page.on('pageerror',e=>{errors.push(e.message);console.log(e)})
const click=k=>page.locator(`[data-do="${k}"]`).click()
const expect=name=>page.locator(`body[data-page="${name}"]`).waitFor()
const key=k=>page.keyboard.press(k)
const shot=async n=>{await page.waitForTimeout(500);await page.screenshot({path:`qa-output/${n}.jpg`,quality:92})}
await mkdir('qa-output',{recursive:true})
try{
  await page.goto(url);await expect('home');await page.evaluate(()=>document.fonts.ready);await shot('menu')
  await click('help');await click('manual1');await click('manual2');await shot('guide');await click('close')
  await click('settings');await click('option-shake-0');await shot('settings');await click('close')
  await click('mute');await click('mute');await click('record');await click('close')
  await click('archive');await expect('archive');await shot('archive');await click('home')
  await click('start');await expect('select')
  for(let i=0;i<5;i++){
    if(i===4)await click('side1');else await click('role'+i)
    await click('perk+');await click('perk-');await shot('pick-'+i)
    if(i===4){await click('power+');await click('charm+')}else{await click('item+');await click('item-')}
  }
  await click('side0');await click('launch');await expect('play');await shot('play')
  console.log('initial',await page.locator('.hud').innerText())
  await page.keyboard.down('Tab');await shot('atlas');await page.keyboard.up('Tab')
  await page.keyboard.down('w');await page.waitForTimeout(720);await page.keyboard.up('w');await page.keyboard.down('e');await shot('repair');await page.keyboard.up('e')
  await key('f');await key('p');await shot('paused');await click('help');await click('close');await click('resume');await page.waitForTimeout(220)
  await key('p');await click('quit');await click('home');await expect('home');await click('start');await click('side1');await click('launch');await expect('play')
  await shot('hunter');await key('r');await key('q');await key('j');await page.keyboard.down('w');await page.waitForTimeout(1000);await page.keyboard.up('w');await shot('chase')
  console.log('hunter',await page.locator('.hud').innerText())
  const rate=await page.evaluate(()=>new Promise(resolve=>{let frames=0,first=performance.now(),prev=first,largest=0;function sample(now){frames++;largest=Math.max(largest,now-prev);prev=now;if(now-first<2600)requestAnimationFrame(sample);else resolve({frames,fps:Math.round(1000*frames/(now-first)),largest})}requestAnimationFrame(sample)}))
  console.log('frame sample',rate)
  await key('p');await click('quit');await click('home');await expect('home')
  await page.setViewportSize({width:1024,height:600});await shot('compact-home');await click('start');await shot('compact-pick')
  console.log('errors',errors.length);assert.deepEqual(errors,[])
}finally{await browser.close()}
