// Port coordinates are metres. Navigation and collision use the same obstacles.
export const dist = (a,b) => Math.hypot(a.x-b.x, a.z-b.z)
export const clamp = (x,lo,hi) => Math.max(lo,Math.min(hi,x))
export function randomStream(seed) {
  let x=seed|0
  return ()=>{x=(Math.imul(x,1664525)+1013904223)|0;return (x>>>0)/4294967296}
}
export const boxDistance = (p,b) => Math.hypot(Math.max(0,Math.abs(p.x-b.x)-b.w/2),Math.max(0,Math.abs(p.z-b.z)-b.d/2))
export const solid = b => b.kind!=='hatch' && (b.kind!=='pallet'||(b.used&&!b.broken))
export function makeMap(seed=1){
  const walls=[], objects=[]
  const sign=seed%2?1:-1
  const wall=(kind,x,z,w,d,h)=>walls.push({kind,x:x*sign,z,w,d,h})
  const object=(kind,x,z,w,d,axis='x')=>{
    objects.push({id:objects.length,kind,x:x*sign,z,w:axis==='x'?w:d,d:axis==='x'?d:w,axis,progress:0,done:false,active:false,used:false,broken:false,occupant:-1})
  }
  // The crane yard, the customs house, the cooperage, the lantern square.
  for(const [x,z,w,d,h] of [[-18,-20,8,6,6.4],[18,20,7,8,5.8],[-19,14,6,7,4.7],[20,-14,6,7,7.1],[3,-9,6,5,5.2]])wall('house',x,z,w,d,h)
  for(const [x,z,w,d,h=2.9] of [[-8,-13,1,9],[10,-20,1,6],[-16,4,8,.8],[6,2,.8,8],[-4,7,6,.8],[-9,18,1,6],[12,10,7,.8],[26,7,.8,8],[-27,-15,.7,8],[-13,26,8,.9],[14.35,-26,7.3,.9],[-3,-23,7,.9]])wall('brick',x,z,w,d,h)
  for(const [x,z,w,d] of [[-24,23,.5,8],[-25,-4,5,.5],[-8,-4,6,.5],[1,20,.6,6],[20,-4,6,.6],[11,-8,.5,6],[-18,-9,5,.6],[18,5,5,.5],[9,26,.5,6]])wall('wood',x,z,w,d,2.45)
  for(const [x,z,w,d,h=1.65] of [[-27,-25,3,3],[-9,-24,3,2],[-21,1,3,2],[-11,11,3,2],[-1,14,3,2],[8,16,3,3],[22,26,3,3],[26,-21,3,2],[5,-17,3,2],[17,-21,3,2],[-2,-3,3,2],[14,1,3,2],[-25,9,3,2],[-5,23,2,2],[-12,-12,3,2],[26,-7,2,3]])wall('cargo',x,z,w,d,h)
  for(const [x,z,a] of [[-8,-6.8,'z'],[-10.3,4,'x'],[1,15.3,'z'],[11,-3.3,'z'],[22.2,5,'x'],[.7,7,'x'],[10,-24.7,'z'],[-24,17.3,'z']])object('window',x,z,3.4,.45,a)
  for(const [x,z,a] of [[-20.5,-4,'x'],[-8,13.3,'z'],[6,7.6,'z'],[18,10,'x'],[6,-13.15,'z'],[-8,-19.1,'z'],[-28.3,9,'z'],[15.3,-4,'x'],[1,24.6,'z'],[-5,4,'x']])object('pallet',x,z,3.2,.48,a)
  const lights=[[-23,-12],[0,-19],[23,-24],[-3,1],[21,1],[-17,22],[12,21]]
  if((seed>>1)&1){lights[0]=[-23,-7];lights[3]=[2,4];lights[4]=[22,10];lights[2]=[13,-16]}
  lights.forEach(([x,z])=>object('lamp',x,z,1.4,1.4))
  for(const [x,z] of [[-13,-16],[12,-13],[-12,1],[10,5],[-11,21],[23,14],[2,26],[-25,3]])object('shrine',x,z,1.2,1.2)
  for(const [x,z] of [[-15,-26],[17,-9],[15,13],[-19,8],[3,-5],[-3,25]])object('locker',x,z,1.3,1.1)
  for(const [x,z] of [[-5,-12],[26,19],[-24,-22],[-14,16],[10,12],[8,-22]])object('chest',x,z,1.2,.8)
  for(const z of [31,-31])object('gate',0,z,5.6,.8)
  const [hx,hz]=[[-21,6],[5,-25],[25,-1],[-7,26]][(seed>>>2)%4]
  object('hatch',hx,hz,1.7,1.7)
  const all=walls.concat(objects)
  const bins=new Map()
  for(const b of all){
    for(let i=Math.floor((b.x-b.w/2-1)/4);i<=Math.floor((b.x+b.w/2+1)/4);i++)for(let j=Math.floor((b.z-b.d/2-1)/4);j<=Math.floor((b.z+b.d/2+1)/4);j++){
      const key=i*100+j
      if(!bins.has(key))bins.set(key,[])
      bins.get(key).push(b)
    }
  }
  const empty=[]
  function free(x,z,r=.36){
    if(Math.abs(x)>31.8-r||Math.abs(z)>31.8-r)return false
    for(const b of bins.get(Math.floor(x/4)*100+Math.floor(z/4))||empty){
      if(!solid(b))continue
      const dx=Math.max(0,Math.abs(x-b.x)-b.w/2), dz=Math.max(0,Math.abs(z-b.z)-b.d/2)
      if(dx*dx+dz*dz<r*r)return false
    }
    return true
  }
  function move(p,dx,dz){
    const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.19))
    for(let i=0;i<n;i++){
      if(free(p.x+dx/n,p.z))p.x+=dx/n
      if(free(p.x,p.z+dz/n))p.z+=dz/n
    }
  }
  // Segment versus expanded rectangle. Also used for the spring arm of the camera.
  function trace(a,p,r=0,ignore=null,eye=false){
    let t=1
    const dx=p.x-a.x,dz=p.z-a.z
    for(const b of all){
      if(!solid(b)||ignore===b|| (eye && (b.kind==='window'||b.kind==='pallet'||b.kind==='chest'||b.kind==='shrine')))continue
      const w=b.w/2+r,d=b.d/2+r,x=b.x-a.x,z=b.z-a.z
      if(Math.abs(x)>Math.abs(dx)+w||Math.abs(z)>Math.abs(dz)+d)continue
      const u=(x-w)/(dx||1e-9),v=(x+w)/(dx||1e-9),s=(z-d)/(dz||1e-9),f=(z+d)/(dz||1e-9)
      const t0=Math.max(0,Math.min(u,v),Math.min(s,f)),t1=Math.min(t,Math.max(u,v),Math.max(s,f))
      if(t0>t1)continue
      if(a.y!==undefined&&p.y!==undefined){
        const height=b.h??({window:1.28,pallet:1.18,chest:.92})[b.kind]
        if(height&&Math.min(a.y+(p.y-a.y)*t0,a.y+(p.y-a.y)*t1)>height+r)continue
      }
      t=t0
    }
    return t
  }
  const nav=new Navigation(free,trace)
  return {walls,objects,all,free,move,trace,nav,sign,of:kind=>objects.filter(o=>o.kind===kind)}
}
const N=80, SIZE=N*N, step=.8
const position=i=>({x:(i%N+.5)*step-32,z:((i/N|0)+.5)*step-32})
const nodes=Array.from({length:SIZE},(_,i)=>position(i))
class Navigation {
  constructor(free,trace){
    this.free=free;this.trace=trace
    this.pass=new Uint8Array(SIZE);this.cost=new Float32Array(SIZE);this.prev=new Int16Array(SIZE);this.seen=new Uint8Array(SIZE)
    this.refresh()
  }
  refresh(){for(let i=0;i<SIZE;i++)this.pass[i]=+this.free(nodes[i].x,nodes[i].z,.47)}
  nearest(p,visible=false){
    const x=clamp(Math.floor((p.x+32)/step),0,N-1),z=clamp(Math.floor((p.z+32)/step),0,N-1)
    let index=-1,best=Infinity
    for(let j=Math.max(0,z-4);j<=Math.min(z+4,N-1);j++)for(let i=Math.max(0,x-4);i<=Math.min(x+4,N-1);i++){
      const k=j*N+i
      if(this.pass[k]){const d=(nodes[k].x-p.x)**2+(nodes[k].z-p.z)**2
        if(d<best&&(!visible||this.trace(p,nodes[k],.31)===1)){best=d;index=k}}
    }
    if(index<0&&visible)return this.nearest(p)
    return index
  }
  path(a,b){
    const start=this.nearest(a,true),end=this.nearest(b)
    if(start<0||end<0)return []
    const {cost,prev,seen,pass}=this
    cost.fill(Infinity);seen.fill(0);cost[start]=0
    const heap=[]
    function push(i,score){
      let k=heap.length
      while(k){const up=(k-1)>>1;if(heap[up].score<=score)break;heap[k]=heap[up];k=up}
      heap[k]={i,score}
    }
    function pop(){
      const value=heap[0].i,last=heap.pop()
      if(heap.length){let k=0
        while(k*2+1<heap.length){let j=k*2+1;if(j+1<heap.length&&heap[j+1].score<heap[j].score)j++
          if(last.score<=heap[j].score)break
          heap[k]=heap[j];k=j}
        heap[k]=last
      }
      return value
    }
    push(start,0)
    while(heap.length){
      const i=pop();if(seen[i])continue
      if(i===end){const out=[];let j=end;while(j!==start){out.push(nodes[j]);j=prev[j]}
        if(out.length&&this.trace(a,out.at(-1),.365)<1)out.push(nodes[start]);return out.reverse()}
      seen[i]=1
      for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++){
        const j=i+x+y*N
        if(!pass[j]||seen[j]||Math.abs(i%N-j%N)>1||(x&&y&&(!pass[i+x]||!pass[i+y*N])))continue
        const g=cost[i]+(x&&y?1.4142:1)
        if(g>=cost[j]-.0001)continue
        prev[j]=i;cost[j]=g
        const dx=Math.abs(end%N-j%N),dz=Math.abs((end/N|0)-(j/N|0))
        push(j,g+Math.max(dx,dz)+.4142*Math.min(dx,dz))
      }
    }
    return []
  }
}
