import {roles,perks,items,powers,charms,rankName,stateName} from './data.js'
import {icon,tiny,button,ornament} from './icons.js'
const back=(text='返回大厅',doKey='home')=>`<button class="back" data-do="${doKey}">${icon('back',28)}${text}</button>`
export const tools=s=>`<div class="tools">${tiny('mute',s.mute?'开启声音':'静音',s.mute?'silent':'audio')}${tiny('fullscreen',document.fullscreenElement?'退出全屏':'全屏',document.fullscreenElement?'small':'full')}</div>`
export function home(store){
  return `<section class="home enterPanel">${tools(store.settings)}
    <div class="mast">
      <div class="logotype"><h1>雾港残灯</h1><span class="stamp">夜<br>航</span></div>
      <div class="subtitle"><i></i><span>Ember Lamp</span><i></i></div>
    </div>
    <nav class="mainmenu" aria-label="主菜单">
      ${button('start','开始游戏','play','main-start')}
      ${[['archive','portrait','角色档案'],['help','book','玩法指南'],['settings','gear','系统设置']].map(([k,s,t])=>`<button data-do="${k}" class="sub">${icon(s,25)}<span>${t}</span><i></i></button>`).join('')}
    </nav>
    <div class="edition">Ver. 1.0.0 <i></i></div>
    <button class="account" data-do="record" aria-label="查看本地战绩">${icon('rank',40)}<span><strong>${rankName(store.rating)}</strong><small>${store.rating} 积分</small></span>${icon('right',16)}</button>
  </section>`
}
function choice(key,title,list,index){
  const s=list[index]
  return `<div class="choice"><div><b>${title}</b><div class="change">${tiny(key+'-','上一个'+title,'left')}<strong>${s.name}</strong>${tiny(key+'+','下一个'+title,'right')}</div></div><p>${s.desc}${s.uses?' × '+s.uses:''}</p></div>`
}
const story=[
  '父亲留下的修灯手册里，最后一页只有一句话：看见第六盏亮灯，千万别回头。沈砚把那页纸缝进了披肩。',
  '昔日的领航员熟悉每一道暗礁。失去航船的那一夜，季舟记下了雾中的四声回音，那是归航的方向。',
  '雾潮过后，诊所里总会多出几封无人投递的信。林苓背起药箱，沿着信上的地址踏入封港区。',
  '一张没有收信人的渡船票，一只停在午夜的怀表。余烁答应过，要在最后一声钟响前把它们交到灯塔。',
  '旧港的守灯人早已失去姓名。每当引航灯被人点亮，海底便会亮起另一盏，替雾潮收回尚未偿清的债。'
]
export function outfit(store,archive){
  const {id,loadouts}=store,l=loadouts[id],r=roles[id],h=id===4
  return `<section class="outfit">${back()}${tools(store.settings)}
    <div class="select-side">
      <div class="folio">${archive?'The Archive':'Choose a Side'}</div><h2>${archive?'角色档案':'选择阵营'}</h2>
      <div class="sides">${[0,1].map((n)=>`<button data-do="side${n}" aria-pressed="${h===!!n}">${icon(n?'hunter':'lantern',22)}${n?'猎手':'求生者'}</button>`).join('')}</div>
      <div class="cast">${roles.map((q,i)=>h===(i===4)?`<button style="--tone:${q.color}" data-do="role${i}" aria-pressed="${i===id}">${icon(['gear','compass','plus','wind','hunter'][i],24)}<span>${q.name}</span><small>${q.job}</small></button>`:'').join('')}</div>
    </div>
    <div class="turnHint">${icon('swap',18)} 拖动旋转角色</div>
    <div class="kit" style="--tone:${r.color}">
      <div class="kit-top"><b>${r.job}</b><em>0${id+1} / 05</em></div>
      <h2>${r.name}</h2>
      <div class="trait"><strong>${icon(h?'hunter':'seal',19)} ${r.gift}</strong><p>${r.desc}</p></div>
      ${archive?`<p class="story">${story[id]}</p>${ornament}`:choice('perk','天赋',perks[+h],l.perk)+(h?choice('power','特质',powers,l.power)+choice('charm','配件',charms,l.charm):choice('item','道具',items,l.item))}
      <div class="ready">${archive?'':`<small>${icon('rank',19)} ${rankName(store.rating)}　·　${store.rating} 分　/　人机补位</small>`}
      ${button(archive?'start':'launch',archive?'选择此角色':'开始对局',archive?'check':'play')}</div>
    </div>
  </section>`
}
export function panel(title,content,cls='',close='close'){
  return `<div role="dialog" aria-modal="true" aria-label="${title}" class="shade"><section class="paper ${cls}"><header><h2>${title}</h2>${tiny(close,'关闭','close')}</header>${content}</section></div>`
}
const manuals=[[
  ['lantern','点亮航路','1 名猎手对抗 4 名求生者，其余席位由本地人机补齐。修复 7 台灯机中的任意 5 台，再升起南、北任一闸门，靠近并按住 E 撤离。'],
  ['tide','躲避雾潮','每 56 秒涨潮一次，最后 7 秒会预警。涨潮时潜行、藏进柜中或留在亮灯 9 米内，否则猎手会看见你的标记 5 秒。点亮灯机还能让附近队友恢复气力。'],
  ['hatch','最后的机会','场上只剩一名求生者时，潮井会打开，无需修完灯机。每局最多 6 分 30 秒，第五盏灯亮后最多再留 100 秒。未撤离者沉没。'],
  ['rank','阵营胜负','至少 3 人逃出为求生者胜，至少 3 人沉没为猎手胜，2 人逃出则打平。结算按阵营结果、救援和缚魂计分，本地积分越高，对方人机越强。']
],[
  ['wind','移动与视角','W A S D 移动，鼠标转向。按住 Shift 奔跑，按住 C 潜行。气力耗尽会暂时无法奔跑，步行可恢复。鼠标未锁定时可拖动画面或用 ← → 转向。'],
  ['box','交互与道具','按住 E 修灯、开门、救援或开启补给箱；短按 E 藏入、离开柜子。F 使用道具。靠近木障或窗户按空格，推倒木障能震慑猎手。'],
  ['heart','受伤与救援','两次命中会倒地。倒地后可爬行，按住 E 可自救一次；被扛时按住 E 挣脱。队友可按住 E 治疗、扶起或解救。获救后有短暂庇护。'],
  ['compass','指路与观战','按住 Tab 查看港区地图。按 Esc 或 P 暂停。个人离场后可观战、按空格切换视角，或加快余下的对局。']
],[
  ['hunter','追踪猎物','W A S D 移动，鼠标转向；左键或 J 向镜头前方释放灯火，近身命中两次使人倒地。奔跑会留下短暂的橙色脚印。'],
  ['seal','扛起与缚魂','靠近倒地者按住 E 扛起，再去红色祭坛按住 E 缚魂。每次缚魂进入下一阶，每阶 34 秒，第三阶沉没。提防队友放倒木障救人。'],
  ['eye','灯威与特质','R 回响可标记附近目标，Q 使用装备的特质。每次命中获得 1 点灯威，2 点时扩大回响，4 点时强化逐影。'],
  ['lantern','破坏与搜查','按住 E 封灯使修复进度倒退，搜柜可直接扛人。空格翻窗，长按空格击碎放倒的木障。按住 Tab 查看地图，Esc 或 P 暂停。']
]]
export function guide(tab){
  return panel('玩法指南',`<div class="tabs">${['对局规则','求生者','猎手'].map((t,i)=>`<button data-do="manual${i}" aria-pressed="${i===tab}">${t}</button>`).join('')}</div><div class="lessons">${manuals[tab].map(([symbol,title,text])=>`<article>${icon(symbol,29)}<div><h3>${title}</h3><p>${text}</p></div></article>`).join('')}</div>`,'guide')
}
export function settings(s){
  const slider=(label,k,min,max,step=1)=>`<label><span>${label}</span><input type="range" data-option="${k}" min="${min}" max="${max}" step="${step}" value="${s[k]}"><output>${s[k]}</output></label>`
  const choose=(label,k,list,b=false)=>`<div class="row"><span>${label}</span><div class="switch">${list.map((x,i)=>`<button data-do="option-${k}-${i}" aria-pressed="${Number(s[k])===i}">${x}</button>`).join('')}</div></div>`
  return panel('系统设置',`<div class="settings">${slider('主音量','volume',0,100)}${slider('音乐与环境','music',0,100)}${slider('镜头灵敏度','sensitivity',.3,2.5,.1)}${choose('画面品质','quality',['流畅','均衡','精致'])}${choose('镜头震动','shake',['关','开'])}${choose('目标指引','markers',['精简','完整'])}<p>设置自动保存在此设备。场景细节将在下一局更新。</p></div>`)
}
export function records(store){
  return panel('本地战绩',`<div class="record">${icon('rank',58)}<h3>${rankName(store.rating)} · ${store.rating} 积分</h3><p>已完成 ${store.plays} 局　胜 ${store.wins}　平 ${store.ties}　负 ${store.plays-store.wins-store.ties}</p></div><div class="history">${store.history.map(r=>`<div><span>${r.role}</span><strong>${r.title}</strong><span>${r.escaped} 人撤离</span><b>${r.delta>0?'+':''}${r.delta} 分</b></div>`).join('')||'<p>完成第一局后，航行记录会保存在这里。</p>'}</div>`)
}
export function pause(){return panel('对局暂停',`<div class="pause-menu">${button('resume','继续游戏')}${button('help','玩法指南','book','line')}${button('settings','系统设置','gear','line')}${button('quit','退出对局','back','line')}</div>`,'compact')}
export function quit(){return panel('退出对局',`<p class="confirm">本局将结束，不会记录战绩或积分。</p><div class="pair">${button('close','返回','back','line')}${button('home','确认退出','check')}</div>`)}
export function result(g,score,store){
  const rows=g.people.map(p=>`<div class="reportRow"><span>${p.name}${p===g.me?' · 你':''}</span><span>${p.work.toFixed(2)} 盏</span><span>${p.saves}</span><strong class="${p.state}">${stateName[p.state]}</strong></div>`).join('')
  return `<section class="results"><div class="folio">${score.win?'Victory':score.loss?'Defeat':'Draw'}</div><h2>${score.title}</h2>
    <p>${g.ending?g.ending+'　·　':''}${g.escaped} 人撤离　/　${g.lost} 人沉没　·　${clock(g.time)}</p>
    <div class="reports"><div class="reportRow legend"><span>求生者</span><span>修复</span><span>救助</span><span>结局</span></div>${rows}
    <div class="reportHunter">${icon('hunter',22)} 魇灯人${g.me.id===4?' · 你':''}<span>命中 ${g.hunter.hits}　 缚魂 ${g.hunter.binds}</span></div></div>
    <div class="rating">${icon('rank',30)} ${rankName(store.rating)}　${store.rating} 积分　<b>${score.delta>=0?'+':''}${score.delta}</b></div>
    <div class="pair">${button('home','返回大厅','back','line')}${button('launch','再战一局')}</div></section>`
}
export function clock(seconds){seconds=Math.max(0,Math.floor(seconds));return `${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`}
