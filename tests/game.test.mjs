import {test} from 'node:test'
import assert from 'node:assert/strict'
import {advance,createGame,actions,ROUND} from '../src/game.js'
import {items,scoreMatch} from '../src/data.js'
import {boxDistance} from '../src/map.js'
function fixture(id=0){const g=createGame({seed:1,id});for(const p of g.actors)p.bot=false;return g}
function tick(g,seconds,c={}){for(let t=0;t<Math.ceil(seconds*30);t++)advance(g,c,1/30)}
function place(p,o,d=1.38){Object.assign(p,{x:o.x,z:o.z+d})}
const interact=(g,key,s,target,who=g.me)=>{const old=g.me;g.me=who;tick(g,s,{e:true,choose:key,target});g.me=old;tick(g,.04)}
test('every spawn and interactable has a traversable approach across all layout variants',()=>{
  for(let seed=0;seed<16;seed++){
    const {map,actors}=createGame({seed})
    for(const p of actors)assert.ok(map.free(p.x,p.z))
    for(const o of map.objects){const path=map.nav.path({x:1,z:0},o);assert.ok(path.length&&boxDistance(path.at(-1),o)<1.59,`${seed} ${o.kind} ${o.x},${o.z}`)}
  }
})
test('five beacons, no extra repair, gate and extraction',()=>{
  const g=fixture(),p=g.me
  for(const o of g.lamps.slice(0,5)){place(p,o);interact(g,'lamp',22,o);assert.ok(o.done)}
  assert.equal(g.lights,5);assert.ok(g.gates.every(g=>g.active))
  place(p,g.lamps[6]);assert.ok(!actions(g,p).some(a=>a.key==='lamp'))
  place(p,g.gates[0],-1.4);interact(g,'gate',9.2);interact(g,'exit',.5)
  assert.equal(p.state,'escaped');assert.equal(g.escaped,1)
})
test('last person can escape through the well; rank points settle',()=>{
  const g=fixture();for(const p of g.people.slice(1)){p.state='down';p.life=54.99}
  tick(g,.1);assert.ok(g.hatch.active);place(g.me,g.hatch);interact(g,'hatch',.8)
  assert.ok(g.over);assert.equal(g.escaped,1);assert.equal(scoreMatch(g,0).delta,0)
})
test('lantern strike checks direction, recovery, carry, bind, stage and rescue',()=>{
  const g=fixture(4),p=g.people[0],h=g.hunter;place(p,h,1.5)
  tick(g,.55,{attack:true,yaw:Math.PI});assert.equal(p.hp,2);tick(g,1)
  tick(g,.5,{attack:true,yaw:0});assert.equal(p.hp,1);tick(g,2)
  tick(g,.6,{attack:true,yaw:0});assert.equal(p.state,'down');tick(g,1.9)
  interact(g,'pickup',1);assert.equal(h.carry,0);place(h,g.shrines[0]);interact(g,'shrine',1)
  assert.equal(p.state,'bound');tick(g,34);assert.equal(p.binds,2)
  place(g.people[1],p);interact(g,'rescue',2.6,undefined,g.people[1]);assert.equal(p.state,'free');assert.ok(p.guard>0);assert.equal(g.shrines[0].occupant,-1)
  p.state='down';place(h,p);interact(g,'pickup',1);place(h,g.shrines[0]);interact(g,'shrine',1);assert.equal(p.state,'lost')
})
test('one recovery, supply, hide, search and active struggle',()=>{
  const g=fixture(2),p=g.me;p.state='down';p.hp=0;interact(g,'recover',17.2);assert.equal(p.hp,1);assert.ok(p.armed)
  p.item=1;p.uses=1;tick(g,.02,{f:true});assert.equal(p.hp,2)
  place(p,g.map.of('chest')[0]);interact(g,'chest',1.8);assert.equal(p.uses,items[p.item].uses)
  place(p,g.lockers[0]);interact(g,'locker',.2);assert.notEqual(p.hidden,-1)
  place(g.hunter,g.lockers[0],1.8);interact(g,'search',.9,undefined,g.hunter);assert.equal(p.state,'carried');assert.equal(g.lockers[0].occupant,-1)
  tick(g,11.5,{e:true});assert.equal(p.state,'free');assert.equal(g.hunter.carry,-1)
})
test('vault, drop and break; no crossing solid walls',()=>{
  const g=fixture(),p=g.me,o=g.map.of('window')[1];place(p,o);interact(g,'vault',.75);assert.ok(p.z<o.z)
  const b=g.map.of('pallet')[0];place(p,b);place(g.hunter,b,-.5);interact(g,'pallet',.2);assert.ok(b.used);assert.ok(g.hunter.stun>0)
  assert.ok(!g.map.free(b.x,b.z));tick(g,3);interact(g,'break',1.5,undefined,g.hunter);assert.ok(b.broken);assert.ok(g.map.free(b.x,b.z))
  const w=g.map.walls[0];place(p,w,5);tick(g,2,{z:-1});assert.ok(p.z>w.z+w.d/2)
})
test('tide marks exposed players, shelter and stealth prevent it, round ends',()=>{
  const g=fixture();g.time=55.9;g.lamps[0].done=true;place(g.people[2],g.lamps[0]);tick(g,.3,{crouch:true});assert.ok(g.people[1].mark>0);assert.equal(g.me.mark,0);assert.equal(g.people[2].mark,0)
  g.time=ROUND-.05;tick(g,.1);assert.ok(g.over);assert.equal(g.lost,4)
})
test('pallet push clears either side of the cargo yard, including a fallen teammate',()=>{
  for(const seed of [197,223,224]){
    const g=createGame({id:seed%5,seed,rating:(seed*60)%520,auto:true})
    while(!g.over){advance(g,{},.05);for(const p of g.actors)if(['free','down'].includes(p.state)&&!p.vault)assert.ok(g.map.free(p.x,p.z),`${seed}: ${g.time}, ${p.id}`)}
  }
  const g=fixture(),b=g.map.of('pallet')[6];place(g.me,b,0);place(g.hunter,b,.3);place(g.people[1],b,-.5);g.people[1].state='down'
  interact(g,'pallet',.1)
  assert.ok(b.used);for(const p of g.actors)assert.ok(g.map.free(p.x,p.z))
})
test('AI completes both sides from all five slots',()=>{
  for(let id=0;id<5;id++){
    const g=createGame({id,seed:id+1,auto:true})
    while(!g.over&&g.time<ROUND+1)advance(g,{},1/20)
    assert.ok(g.over);assert.equal(g.escaped+g.lost,4);assert.ok(g.hunter.hits>0&&g.lights>0)
  }
})
