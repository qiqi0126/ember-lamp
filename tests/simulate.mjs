import {createGame,advance} from '../src/game.js'
const games=Number(process.argv[2]||12), log=!!process.argv[3]
let errors=0,total=0,confined=0,unfinished=0
const distribution=[0,0,0,0,0]
for(let i=1;i<=games;i++){
  const seed=Number(process.argv[3]||i),g=createGame({id:seed%5,seed,auto:true,rating:(i*60)%520})
  const timers=g.actors.map(()=>0), stops=g.actors.map(()=>0)
  let lines=0
  for(let tick=0;tick<7850&&!g.over;tick++){
    advance(g,{},.05)
    if(log&&tick%200===0)console.log(Math.floor(g.time),g.actors.map(p=>`${p.id}: ${p.x.toFixed(1)},${p.z.toFixed(1)} ${p.state} ${p.action} ${p.ai.plan?.key||''} -> ${p.ai.plan?.goal?.x.toFixed(1)},${p.ai.plan?.goal?.z.toFixed(1)}`))
    for(const p of g.actors){
      if((p.state==='free'||p.state==='down')&&!p.vault&&!g.map.free(p.x,p.z)){
        if(lines++<2)console.log('COLLISION',seed,p.id,g.time,p.x,p.z)
        errors++
      }
      if(!p.speed&&p.action==='idle'&&p.state==='free'){
        timers[p.id]+=.05;stops[p.id]=Math.max(stops[p.id],timers[p.id])
      }else timers[p.id]=0
    }
  }
  total+=g.escaped;distribution[g.escaped]++
  if(!g.over||g.escaped+g.lost!==4)unfinished++
  if(Math.max(...stops)>6)confined++
  console.log(seed,Math.round(g.time),g.lights,g.escaped,g.lost,g.hunter.hits,g.hunter.binds,Math.round(Math.max(...stops)),g.ending)
}
console.log({errors,total,confined,unfinished,distribution});if(errors||unfinished||confined)process.exitCode=1
