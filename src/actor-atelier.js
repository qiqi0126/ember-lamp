// All patterns are cut in the rig's bind space (metres). A swatch is one
// indexed draw range, including its piping, buttons and other small pieces.
import * as T from 'three'

export const { sin, cos, abs, max, min, sqrt, PI } = Math
export const TAU = PI * 2
export const mix = (a,b,t) => a+(b-a)*t
export const sat = x => min(1,max(0,x))
export function smooth(x){ x=sat(x); return x*x*(3-2*x) }
export const pow = (x,n) => Math.sign(x)*abs(x)**n
export const sides = [-1,1]
export const seam = (a,b,w) => [a,b,sat(w)]
export const arc = (n,fn) => Array.from({length:n+1},(_,i)=>fn(i/n,i))
export const gilt = 0xffcc72, bronze = 0xb77038, edge = 0xffe2a1, ink = 0x211c2b
export const cordovan = 0x5a3029, hide = 0x392629, thread = 0xd69b59, bone = 0xffe7c2
export const wool=0, leather=1, metal=2, skin=3, hair=4, light=5, fire=6

// A tiny, tileable twill. No canvas/DOM dependency, including for headless use.
let cloth
function twill(){
  if(cloth) return cloth
  const n=64, data=new Uint8Array(n*n*4)
  for(let y=0;y<n;y++) for(let x=0;x<n;x++){
    const i=4*(x+n*y), warp=(x+y)%6<3
    const v=226+((warp?x:y)%2?15:-15)+9*sin(3*x+17*y)*cos(16*x+y)
    data[i]=data[i+1]=data[i+2]=v; data[i+3]=255
  }
  cloth=new T.DataTexture(data,n,n)
  cloth.wrapS=cloth.wrapT=T.RepeatWrapping
  cloth.generateMipmaps=true; cloth.minFilter=T.LinearMipmapLinearFilter; cloth.magFilter=T.LinearFilter
  cloth.needsUpdate=true
  return cloth
}
export function material(i){
  const settings={vertexColors:true,side:T.DoubleSide}
  const mat=i>=light?new T.MeshBasicMaterial({...settings,toneMapped:false}):new T.MeshStandardMaterial({
    ...settings, map:i===wool?twill():null, roughness:[.82,.52,.33,.72,.47][i], metalness:i===metal?.56:.02,
  })
  // Gentle reflected light on the traditionally dark fabrics. Keep the mask
  // black, and preserve the warmer value separation of the engraved brass.
  if(i<light){
    mat.emissive.setHex([0x10121b,0x0b080d,0x24170a,0x2e1713,0x0d0910][i])
    mat.color.setScalar(i===metal?1.22:i===wool?1.12:1.04)
  }
  mat.name=['Twill','Hide','Chased metal','Porcelain','Locks','Luminescence','Lamp heart'][i]
  return mat
}

function unit(a){ const d=Math.hypot(...a)||1; return a.map(x=>x/d) }
function cross(a,b){ return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]] }
export function curve(keys,steps=3){
  // Catmull-Rom, also interpolates width/depth for carved locks and folds.
  const last=keys.length-1
  return arc(last*steps,(_,i)=>{
    const k=min(last-1,Math.floor(i/steps)), t=i/steps-k
    const a=keys[max(0,k-1)], b=keys[k], c=keys[k+1], d=keys[min(last,k+2)]
    return b.map((v,j)=>v+.5*t*(c[j]-a[j]+t*(2*a[j]-5*v+4*c[j]-d[j]+t*(3*(v-c[j])+d[j]-a[j]))))
  })
}

// Each point can carry a fourth (baked occlusion/highlight) channel. Bindings
// may be a joint number or a continuous weight field evaluated on the pattern.
export function atelier(){
  const positions=[], colors=[], indices=[], weights=[], uv=[], ranges=[], palette=new Map()
  function surface(mat,color,bind,n,m,point,closed=true,reverse=false){
    const start=positions.length/3, width=closed?n:n+1, dst=ranges[mat]??=[]
    const varying=typeof color==='function', flexible=typeof bind==='function'
    for(let j=0;j<=m;j++) for(let i=0;i<width;i++){
      const u=i/n,v=j/m,p=point(u,v,i,j)
      const [x,y,z,k=1]=p
      const code=varying?color(p,u,v,i,j):color
      let c=palette.get(code)
      if(!c){c=new T.Color(code); palette.set(code,c)}
      positions.push(x,y,z); colors.push(c.r*k,c.g*k,c.b*k)
      uv.push((x+z*.68)*3.7,(y-z*.56)*3.7)
      const b=flexible?bind(p,u,v,i,j):bind
      if(typeof b==='number'){
        indices.push(b,0,0,0); weights.push(1,0,0,0)
      }else{
        indices.push(b[0],b[1],0,0); weights.push(1-b[2],b[2],0,0)
      }
      if(j===m||i===n) continue
      const a=start+j*width+i, b1=a+(i+1===width?1-width:1), c1=a+width, d=b1+width
      if(reverse) dst.push(a,c1,b1,b1,c1,d)
      else dst.push(a,b1,c1,b1,d,c1)
    }
  }
  // Profiles: [height, half-width, half-depth, z, x, superellipse exponent, shade].
  function cut(mat,color,bind,rows,n=20,tailor=null,from=0,to=TAU){
    const point=(a,j)=>{
      const [y,w,d,z=0,x=0,e=1,ao=1]=rows[j]
      const p=[x+w*pow(sin(a),e),y,z+d*pow(cos(a),e),ao]
      return tailor?tailor(p,a,j,j/(rows.length-1)):p
    }
    surface(mat,color,bind,n,rows.length-1,(u,v,i,j)=>point(mix(from,to,u),j),to-from>=TAU-1e-5)
    return point
  }
  function oval(mat,color,bind,pos,r,n=12,m=8,e=1,tip=0){
    const [x,y,z]=pos, [w,h,d]=r
    surface(mat,color,bind,n,m,(u,v)=>{
      const a=u*TAU, t=PI*(v-.5), b=pow(cos(t),e), q=pow(sin(t),e)
      return [x+w*pow(sin(a),e)*b+tip*q,y+h*q,z+d*pow(cos(a),e)*b,.82+.18*v]
    })
  }
  // A transported cross-section, optionally elliptical, kept flat against a
  // guide (for bias tape, hand-stitched braids and the edges of lapels).
  function pipe(mat,color,bind,path,r=.003,n=6,guide=null){
    const m=path.length-1, basis=[]
    let previous
    for(let i=0;i<=m;i++){
      const a=path[max(0,i-1)], b=path[min(i+1,m)]
      const tangent=unit([b[0]-a[0],b[1]-a[1],b[2]-a[2]])
      let normal=cross(tangent,guide||previous||[0,0,1])
      if(Math.hypot(...normal)<.005) normal=cross(tangent,abs(tangent[1])<.92?[0,1,0]:[1,0,0])
      const w=unit(normal),d=cross(w,tangent)
      previous=d; basis.push([w,d])
    }
    surface(mat,color,bind,n,m,(u,v,i,j)=>{
      const [x,y,z,width=r,depth=width]=path[j], [w,d]=basis[j]
      const a=width*sin(u*TAU), b=depth*cos(u*TAU)
      return [x+w[0]*a+d[0]*b,y+w[1]*a+d[1]*b,z+w[2]*a+d[2]*b]
    })
  }
  function ring(mat,color,bind,center,w,h,r,n=24,tilt=0){
    const [x,y,z]=center
    pipe(mat,color,bind,arc(n,t=>[x+w*sin(TAU*t),y+h*cos(TAU*t),z+tilt*cos(TAU*t)]),r,6,[0,0,1])
  }
  function line(mat,color,bind,points,r=.003,n=5,guide=null){
    pipe(mat,color,bind,curve(points),r,n,guide)
  }
  // Raised eight-point port insignia. The facets are intentionally sharp.
  function rose(bind,pos,r,dir=1,color=gilt,points=8){
    const [x,y,z]=pos
    for(let i=0;i<points;i++){
      const a=i*TAU/points, l=r*(i%2?.69:1), w=r*.135
      surface(metal,color,bind,2,1,(u,v)=>{
        const tx=(u-.5)*w*2*(1-v), ty=v*l
        return [x+tx*cos(a)+ty*sin(a), y-tx*sin(a)+ty*cos(a), z+dir*(1-v)*(u===.5?.014:.003),u===1?.55:1]
      },false)
    }
  }
  function finish(){
    const g=new T.BufferGeometry(), index=[], used=[]
    ranges.forEach((group,i)=>{
      g.addGroup(index.length,group.length,used.length); used.push(i)
      for(const j of group)index.push(j)
    })
    g.setIndex(index)
    g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    g.setAttribute('skinIndex',new T.Uint16BufferAttribute(indices,4))
    g.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4))
    g.computeVertexNormals()
    return {geometry:g,used}
  }
  return {surface,cut,oval,pipe,ring,line,rose,finish}
}
