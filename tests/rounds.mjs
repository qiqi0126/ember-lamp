// Drive the shipping build. Only the browser's animation clock is accelerated;
// all state changes still run through the regular 60 Hz match loop and keyboard.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {mkdir} from 'node:fs/promises'
const url=process.argv[2]||'http://127.0.0.1:53187/'
const browser=await chromium.launch({channel:'msedge'})
const page=await browser.newPage({viewport:{width:1024,height:640}})
const errors=[]
page.on('pageerror',e=>{errors.push(e.message);console.log('exception',e)})
page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
page.setDefaultTimeout(120000)
await mkdir('qa-output',{recursive:true})
await page.addInitScript(()=>{
  const original=window.requestAnimationFrame.bind(window)
  let stamp=performance.now()
  window.requestAnimationFrame=fn=>original(t=>{
    if(fn.name==='')return fn(t)
    stamp=Math.max(t,stamp+120);fn(stamp)
  })
})
const click=async code=>page.locator(`[data-do="${code}"]`).click()
const state=async name=>page.locator(`body[data-page=${name}]`).waitFor()
const key=k=>page.keyboard.press(k)
try{
  await page.goto(url);await click('settings');await click('option-quality-0');await click('close')
  for(let i=0;i<5;i++){
    await click('start');if(i===4)await click('side1');else await click('role'+i)
    await click('launch');await state('play')
    await page.keyboard.down('w');await page.waitForTimeout(55);await page.keyboard.up('w')
    if(i===4){await key('r');await key('q');await key('j')}
    else{await key('f');await page.keyboard.down('e')}
    let sped=false
    while(await page.getAttribute('body','data-page')==='play'){
      if(!sped&&await page.locator('#spectate').count()&&await page.locator('#spectate').textContent({timeout:700}).catch(()=>'')){
        await key('Space');await key('g');sped=true
      }
      await page.waitForTimeout(275)
    }
    await page.keyboard.up('e');await state('end');await page.screenshot({path:`qa-output/end-${i}.jpg`,quality:85})
    console.log(i,await page.locator('.results p').textContent(),await page.locator('.rating').textContent(),{spectate:sped})
    assert.equal(await page.locator('.reportRow:not(.legend)').count(),4)
    if(i===4){await click('launch');await state('play');await key('p');await click('quit')}
    await click('home');await state('home')
  }
  await page.reload();await click('record');console.log(await page.locator('.record').innerText());assert.equal(await page.locator('.history>div').count(),5)
  assert.deepEqual(errors,[]);console.log('Five slots, rematch and persisted records passed.')
}finally{await browser.close()}
