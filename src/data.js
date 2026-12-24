export const roles=[
  {name:'沈砚',job:'修灯师',gift:'精密齿轮',desc:'引航灯修复速度提高 22%。',color:'#d69774',item:0},
  {name:'季舟',job:'领航员',gift:'顺风',desc:'奔跑的气力消耗减少 38%，翻越更快。',color:'#84b9d3',item:2},
  {name:'林苓',job:'医师',gift:'回春',desc:'救人、治疗与扶起队友的速度提高 50%。',color:'#9bcaba',item:1},
  {name:'余烁',job:'信使',gift:'余晖',desc:'受击后的加速延长 1.5 秒，闸门开启加快 30%。',color:'#e8b565',item:3},
  {name:'魇灯人',job:'猎手',gift:'摄魂灯',desc:'释放灯火击中前方目标。每次命中积累 1 点灯威，2 点扩大回响范围，4 点加快疾行。',color:'#ff9374'}
]
export const items=[
  {name:'发条匣',desc:'靠近未亮的灯机时按 F，直接修复 24%。',uses:2},
  {name:'药瓶',desc:'受伤时按 F，立即恢复健康。',uses:1},
  {name:'风铃',desc:'按 F 获得 4 秒加速，并消除疲惫。',uses:2},
  {name:'暮雾瓶',desc:'猎手在 7 米内时按 F，使其目眩 2 秒。',uses:1}
]
export const perks=[
  [{name:'同灯',desc:'与队友合修时，你的修复速度提高 30%。'},{name:'夜航',desc:'气力恢复加快 45%。'},{name:'不熄',desc:'获救时的庇护延长至 9 秒。'}],
  [{name:'缄默',desc:'击碎木障和封灯的速度提高 35%。'},{name:'鬼步',desc:'扛人时移动速度提高 16%。'},{name:'残照',desc:'灯火命中的恢复时间缩短 18%。'}]
]
export const powers=[
  {name:'逐影',desc:'按 Q 向前疾行 1.1 秒，冷却 12 秒。'},
  {name:'逆潮',desc:'按 Q 令 13 米内的行者减速 4 秒，冷却 20 秒。'}
]
export const charms=[{name:'碎镜',desc:'回响标记额外持续 3 秒。'},{name:'黑蜡',desc:'特质的冷却时间减少 20%。'},{name:'铜锈',desc:'封灯每次额外削减 9% 进度。'}]
export const ranks=['雾岸','微光','引航','守夜','长明','星冕']
export const rankName=rating=>ranks[Math.min(5,Math.floor(rating/100))]
export const stateName={free:'健康',down:'倒地',bound:'缚魂',carried:'被扛',escaped:'已撤离',lost:'已沉没'}
export const labels={lamp:'修复引航灯',shrine:'缚魂',gate:'升起闸门',hatch:'跃入潮井',chest:'搜寻道具',locker:'躲入柜中',exit:'乘船撤离',leave:'离开柜子',search:'搜查柜子',rescue:'解救',heal:'治疗',raise:'扶起',pickup:'扛起',break:'击碎木障',seal:'封灯',vault:'翻越',pallet:'推倒木障',struggle:'挣脱',recover:'自救'}
export const glyph={lamp:'lantern',gate:'gate',hatch:'hatch',shrine:'seal',rescue:'plus',chest:'box',heal:'plus',down:'plus'}
export const thresholds={lamp:26,gate:9,rescue:2.4,raise:3,heal:4,seal:1.65,break:1.3,search:.8,shrine:.85,pickup:.7,chest:1.6,exit:.35,hatch:.65,recover:17}
export function scoreMatch(sim,rating){
  const hunter=sim.me.id===4, count=hunter?4-sim.escaped:sim.escaped
  const win=count>2,loss=count<2
  const base=win?17:loss?-13:0
  const bonus=hunter?Math.min(6,sim.me.binds*2):((sim.me.state==='escaped'?4:0)+Math.min(4,sim.me.saves*2))
  const delta=Math.max(-rating,base+bonus)||0
  return {delta,count,win,loss,title:win?'胜利':loss?'惜败':'平局'}
}
