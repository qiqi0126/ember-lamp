import * as T from 'three'
import {makeActor} from './actors.js'
import {createHarbor} from './harbor.js'
import {finished} from './game.js'
import {effects} from './effects.js'
import {clamp} from './map.js'

const temp=new T.Vector3(),focus=new T.Vector3(),desired=new T.Vector3(),normal=new T.Vector3()
const smooth=(d,k)=>1-Math.exp(-d*k)
export class World {
  constructor(canvas,settings){
    this.settings=settings
    const renderer=this.renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'})
    renderer.shadowMap.type=T.PCFSoftShadowMap
    this.camera=new T.PerspectiveCamera(56,1,.055,230)
    this.actors=Array.from({length:5},(_,i)=>makeActor(i))
    this.time=0;this.spin=0;this.yaw=0;this.pitch=.23;this.arm=4;this.fx=effects();this.loadStage();this.resize()
  }
  resize(){
    const w=innerWidth,h=innerHeight,q=this.settings.quality
    this.renderer.setPixelRatio(Math.min(devicePixelRatio,[.72,1,1.5][q],Math.sqrt([960000,2100000,4100000][q]/(w*h))))
    this.renderer.setSize(w,h,false);this.camera.aspect=w/h;this.camera.updateProjectionMatrix()
    this.renderer.shadowMap.enabled=q>0
  }
  loadStage(){
    const scene=this.stage=new T.Scene()
    const light=(hex,intensity,x,y,z)=>{const l=new T.DirectionalLight(hex,intensity);l.position.set(x,y,z);scene.add(l)}
    scene.add(new T.HemisphereLight(0xd6e6fa,0x927969,1.58))
    light(0xffd5a3,2.7,3,5,4);light(0xa0cfff,3.7,-3,3,-3);light(0xffad5c,2,2,2,-4)
    const c=document.createElement('canvas');c.width=c.height=128
    const ctx=c.getContext('2d'),grad=ctx.createRadialGradient(64,64,0,64,64,64)
    grad.addColorStop(0,'#02060aff');grad.addColorStop(.4,'#050710ab');grad.addColorStop(1,'#070d1600');ctx.fillStyle=grad;ctx.fillRect(0,0,128,128)
    const material=new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false})
    const shadow=new T.Mesh(new T.PlaneGeometry(2.6,1.6),material);shadow.rotation.x=-Math.PI/2;scene.add(shadow)
    this.blobs=this.actors.map(()=>shadow.clone())
    this.trail=new T.InstancedMesh(new T.OctahedronGeometry(.075),new T.MeshBasicMaterial({color:0xff7835,transparent:true,opacity:.73}),70)
    this.trail.frustumCulled=false;this.matrix=new T.Matrix4()
    this.light=new T.PointLight(0xff9648,3.1,4.5);this.face=new T.PointLight(0xc0defe,2.5,5)
  }
  show(id){
    if(this.g)this.close()
    this.preview=id;this.spin=-.34;this.resize()
    for(const [i,actor] of this.actors.entries()){
      actor.root.removeFromParent();actor.root.visible=i===id
      if(i===id){actor.root.position.set(0,0,0);this.stage.add(actor.root)}
    }
  }
  portrait(dt){
    const {camera,stage,preview:id}=this,actor=this.actors[id],h=id===4?2.25:1.84
    this.time+=dt;actor.update(dt,{time:this.time,speed:0,action:'idle',phase:0})
    actor.root.rotation.y=this.spin+Math.sin(this.time*.43)*.068
    const narrow=innerWidth/innerHeight<1.15
    camera.fov=31;camera.position.set(0,h*.57,h*(narrow?3.3:2.58));camera.lookAt(0,h*.49,0)
    camera.setViewOffset(innerWidth,innerHeight,innerWidth*(narrow?.22:.17),-innerHeight*.045,innerWidth,innerHeight)
    this.renderer.render(stage,camera)
  }
  open(g){
    this.close();this.resize();this.g=g;this.scene=new T.Scene();this.camera.clearViewOffset()
    this.port=createHarbor(this.scene,g.map,this.settings.quality)
    for(let i=0;i<5;i++){
      const a=this.actors[i].root;a.rotation.y=g.actors[i].yaw;this.scene.add(a,this.blobs[i]);this.blobs[i].scale.set(.65,.68,1)
    }
    this.scene.add(this.trail,this.light,this.face,this.fx.group);this.follow(g.me);this.frame(0,g.me)
  }
  close(){
    if(this.port){this.port.dispose?.();this.port=null}
    for(const a of this.actors)a.root.removeFromParent()
    this.g=null;this.scene=null
  }
  follow(p){this.viewer=p;this.yaw=p.yaw;this.pitch=.24;this.arm=3.3;this.shake=0;this.camera.fov=60}
  look(mx,my){this.yaw-=mx*.00265*this.settings.sensitivity;this.pitch=clamp(this.pitch+my*.00245*this.settings.sensitivity,-.25,1.11)}
  frame(dt,p){
    const {g,camera,actors}=this
    if(this.viewer!==p)this.follow(p)
    this.time+=dt
    for(let i=0;i<5;i++){
      const q=g.actors[i],a=actors[i].root,b=this.blobs[i]
      a.visible=!finished(q)&&q.hidden===-1;b.visible=a.visible&&q.state!=='carried'
      if(!a.visible)continue
      const carried=q.state==='carried',host=carried?g.hunter:q
      const y=q.vault?Math.sin(q.phase*Math.PI)*1.17:carried?1.65:q.state==='bound'?.15+Math.cos(this.time*3)*.04:0
      a.position.set(host.x,y,host.z)
      if(q.state==='bound'){a.position.z-=.96}
      if(carried){a.position.x+=Math.cos(host.yaw)*.38;a.position.z-=Math.sin(host.yaw)*.38}
      const diff=host.yaw-a.rotation.y
      a.rotation.y+=Math.atan2(Math.sin(diff),Math.cos(diff))*(dt?smooth(dt,carried?33:18):1)
      b.position.copy(a.position);b.position.y=.032
      actors[i].update(dt,{time:this.time+i*.78,speed:q.speed,action:q.action,phase:q.phase})
    }
    const h=g.hunter
    this.light.position.set(h.x+.35,h.action==='attack'?1.76:1.12,h.z+.15)
    this.light.intensity=3+Math.sin(this.time*9)*.21+(h.attack>0?9:0)
    this.trail.count=0
    if(p===h)for(const [i,t] of g.tracks.entries()){
      if(this.trail.count>=70)break
      const a=.6+Math.sin(i*13)*.29
      this.matrix.makeScale(a,a*1.8,a);this.matrix.setPosition(t.x,.09+.07*Math.sin(i+this.time*3),t.z)
      this.trail.setMatrixAt(this.trail.count++,this.matrix)
    }
    this.trail.instanceMatrix.needsUpdate=true
    const big=p===g.hunter||p.state==='carried',low=p.state==='down'||p.crouch
    const y=big?1.76:low?1.14:1.53
    const q=p.state==='carried'?h:p
    focus.set(q.x,y+(q.vault?Math.sin(q.phase*Math.PI)*.48:0),q.z)
    const sin=Math.sin(this.yaw),cos=Math.cos(this.yaw),shoulder=big?.54:.37
    const ideal=(big?4.55:4.06)+(p.sprint?.3:0)
    normal.set(-sin*Math.cos(this.pitch),Math.sin(this.pitch),-cos*Math.cos(this.pitch))
    desired.copy(focus).addScaledVector(normal,ideal);desired.x-=cos*shoulder;desired.z+=sin*shoulder
    const limit=Math.max(.16,g.map.trace(focus,desired,.18)*ideal-.17)
    this.arm=Math.min(limit,this.arm+(ideal-this.arm)*smooth(dt,7))
    camera.position.lerpVectors(focus,desired,this.arm/ideal)
    camera.position.y=Math.max(.44,camera.position.y)
    this.shake=Math.max(0,this.shake-dt*3)
    if(this.settings.shake&&this.shake>0){camera.position.y+=Math.sin(this.time*97)*this.shake*.12;camera.position.x+=Math.cos(this.time*63)*this.shake*.08}
    temp.copy(camera.position).addScaledVector(normal,-5);camera.lookAt(temp)
    camera.fov+=((p.sprint||p.dash>0?65:59)-camera.fov)*smooth(dt,6)
    camera.updateProjectionMatrix();camera.updateMatrixWorld()
    if(this.arm<(big?1.85:1.46))actors[p.id].root.visible=false
    this.face.position.copy(camera.position).lerp(focus,.58)
    this.fx.update(g,this.time)
    this.port.update(dt,this.time,camera)
    this.renderer.render(this.scene,camera)
  }
  screen(o,y=2.6){
    temp.set(o.x,y,o.z).project(this.camera)
    const back=temp.z>1||temp.z<-1
    let x=temp.x,y1=-temp.y
    if(back){x=-x;y1=.85}
    if(back||Math.abs(x)>.93||Math.abs(y1)>.77){
      const k=Math.max(Math.abs(x)/.93,Math.abs(y1)/.77,back?.01:1)
      x/=k;y1/=k
      return {x:(1+x)*50,y:(1+y1)*50,edge:true}
    }
    return {x:(1+x)*50,y:(1+y1)*50,edge:false}
  }
}
