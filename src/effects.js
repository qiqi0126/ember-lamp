import * as T from 'three'
import {mobile} from './game.js'
// One shared geometry for the low, expanding rings. The attack ribbon follows the
// exact facing and reach used by the simulation; everything here is cosmetic.
export function effects(){
  const group=new T.Group(),ring=new T.RingGeometry(.968,1,80)
  function loop(color){
    const material=new T.MeshBasicMaterial({color,blending:T.AdditiveBlending,transparent:true,side:T.DoubleSide,depthWrite:false})
    const mesh=new T.Mesh(ring,material);mesh.rotation.x=-Math.PI/2;mesh.visible=false;group.add(mesh);return mesh
  }
  const shields=Array.from({length:4},()=>loop(0x67efde)),wave=loop(0xf7b66a),echo=loop(0x6ba7fe)
  const ribbon=new T.BufferGeometry(),steps=32,verts=new Float32Array((steps+1)*6),colors=new Float32Array(verts.length),indices=[]
  for(let i=0;i<=steps;i++){
    const a=i/steps
    colors.set([.87*a,.19*a,.026*a,1.4*a,.83*a,.32*a],6*i)
    if(i<steps){const k=i*2;indices.push(k,k+1,k+3,k,k+3,k+2)}
  }
  ribbon.setIndex(indices);ribbon.setAttribute('position',new T.BufferAttribute(verts,3));ribbon.setAttribute('color',new T.BufferAttribute(colors,3))
  const arc=new T.Mesh(ribbon,new T.MeshBasicMaterial({vertexColors:true,transparent:true,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}));group.add(arc);arc.frustumCulled=false
  const count=86,dots=new T.BufferGeometry(),points=new Float32Array(3*count)
  dots.setAttribute('position',new T.BufferAttribute(points,3))
  const sparks=new T.Points(dots,new T.PointsMaterial({size:.046,color:0xffab46,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
  sparks.frustumCulled=false;group.add(sparks)
  let lastWave=-10
  function update(g,t){
    const h=g.hunter
    for(const q of g.people){
      const shield=shields[q.id];shield.visible=mobile(q)&&q.guard>0
      if(shield.visible){shield.position.set(q.x,.12+.055*Math.sin(4*t),q.z);shield.scale.setScalar(.63+.05*Math.cos(5*t));shield.material.opacity=.58*Math.min(1,q.guard)}
    }
    if(h.cast>.4)lastWave=t
    const u=t-lastWave
    wave.visible=u<1;echo.visible=g.surge>0
    if(wave.visible){wave.position.set(h.x,.16,h.z);wave.scale.setScalar(1+u*13);wave.material.opacity=(1-u)*.61}
    if(echo.visible){echo.position.set(0,.29,0);echo.scale.setScalar((2-g.surge)*23);echo.material.opacity=.32*g.surge}
    arc.visible=sparks.visible=h.attack>0
    if(!arc.visible)return
    const p=1-h.attack/.55,amp=Math.sin(Math.PI*p)**.66,trail=Math.min(1,1.5*p),ang=h.yaw+Math.min(1,p*1.55)*2.86-1.23
    arc.material.opacity=amp*.87;arc.position.set(h.x,0,h.z)
    for(let i=0;i<=steps;i++){
      const a=i/steps,theta=ang-(1-a)*trail*2.54,sin=Math.sin(theta),cos=Math.cos(theta),r=.82+amp*1.83,r2=r-.41*a*amp,y=1.4-(a-.55)*.62
      verts.set([sin*r2,y-.22*a,cos*r2,sin*r,y,cos*r],i*6)
    }
    ribbon.attributes.position.needsUpdate=true
    sparks.position.copy(arc.position);sparks.material.opacity=amp
    for(let i=0;i<count;i++){
      const theta=ang-(i/count)*trail*2.7,r=1.2+amp*(1.0+.52*Math.sin(i*113))
      points.set([Math.sin(theta)*r,1.31+.52*Math.sin(i*94+p*3)+p*.2,Math.cos(theta)*r],i*3)
    }
    dots.attributes.position.needsUpdate=true
  }
  return {group,update}
}
