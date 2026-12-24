import * as T from 'three'
import {smooth, sat, max, min, sin, cos, PI, TAU, mix, sides} from './actor-atelier.js'

// Local Y is up, +Z is the gaze. Right and left are always the actor's sides.
export function rig(id){
  const female=id===0||id===2, shade=id===4
  const shoulder=shade?.222:female?.179:id===1?.206:.192, hip=female?.094:.099
  const scale=[.997,1.017,.978,.971,1.206][id]
  const root=new T.Group(), figure=new T.Group(), bones=[], joints=[]
  root.name=['Lamplighter','Navigator','Physician','Courier','Wickkeeper'][id]
  root.add(figure); figure.scale.setScalar(scale)
  function joint(name,parent,x,y,z){
    const b=new T.Bone(), p=joints[parent]||[0,0,0]
    b.name=name; b.position.set(x-p[0],y-p[1],z-p[2]); b.rotation.order='YXZ'
    ;(bones[parent]||figure).add(b)
    joints.push([x,y,z]); return bones.push(b)-1
  }
  const hips=joint('Pelvis',-1,0,.928,0)
  const spine=joint('Lumbar',hips,0,1.022,0), chest=joint('Thorax',spine,0,1.211,0)
  const neck=joint('Neck',chest,0,1.457,0), head=joint('Head',neck,0,1.534,.016)
  const limbs=sides.map(s=>{
    const suffix=s<0?'.R':'.L', limb=(name,...args)=>joint(name+suffix,...args)
    const thigh=limb('Thigh',hips,s*hip,.928,0), calf=limb('Shin',thigh,s*(hip+.006),.51,.014)
    const boot=limb('Ankle',calf,s*(hip+.014),.104,-.015)
    const clav=limb('Clavicle',chest,s*.055,1.419,0)
    const arm=limb('Upper arm',clav,s*shoulder,1.393,0)
    const elbow=limb('Elbow',arm,s*(shoulder+.046),1.112,-.015)
    const hand=limb('Wrist',elbow,s*(shoulder+.061),.868,.022)
    const fingers=limb('Knuckles',hand,s*(shoulder+.064),.792,.034)
    const skirt=limb('Coat',hips,s*hip,.99,-.057)
    const hem=limb('Coattail',skirt,s*hip,.696,-.125)
    const cape=limb('Mantle',chest,s*.138,1.4,-.107)
    const tip=limb('Mantle tip',cape,s*.158,shade?1.067:1.229,-.167)
    return {s,thigh,calf,boot,clav,arm,elbow,hand,fingers,skirt,hem,cape,tip}
  })
  let lock,end,lantern
  if(id===0||id===2){
    lock=joint('Plait',head,-.074,1.565,-.079)
    end=joint('Ribbon',lock,-.155,1.36,-.158)
  }
  if(shade) lantern=joint('Censer',limbs[1].hand,shoulder+.055,.798,.047)
  return {root,figure,id,scale,female,shade,shoulder,hip,bones,joints,hips,spine,chest,neck,head,limbs,lock,end,lantern}
}

// Euler targets are authored relative to each joint's parent in bind space.
// Only the target buffer changes per frame. Damping happens on quaternions,
// with a shorter time constant for the fast part of a gesture.
export function animator(r,glow,halo){
  const {id,shade,bones,hips,spine,chest,neck,head,limbs,lock,end,lantern}=r
  const angles=new Float32Array(bones.length*3), euler=new T.Euler(0,0,0,'YXZ'), q=new T.Quaternion()
  const lampBasis=new T.Quaternion(), tilt=new T.Quaternion(), lampChain=[]
  if(shade){for(let b=bones[lantern].parent;b.isBone;b=b.parent) lampChain.unshift(b)}
  const rot=(i,x,y=0,z=0)=>{angles[3*i]=x; angles[3*i+1]=y; angles[3*i+2]=z}
  // Evaluate the two sole contact patches in rig space, before parent/world
  // transforms. This also accounts for ankle roll and for pose cross-fades.
  const anklePos=new T.Vector3(), axis=new T.Vector3(), soleRot=new T.Quaternion()
  function footHeight(l){
    const {boot,calf,thigh}=l, pelvis=bones[hips]
    anklePos.copy(bones[boot].position).applyQuaternion(bones[calf].quaternion)
      .add(bones[calf].position).applyQuaternion(bones[thigh].quaternion)
      .add(bones[thigh].position).applyQuaternion(pelvis.quaternion)
    soleRot.copy(pelvis.quaternion).multiply(bones[thigh].quaternion).multiply(bones[calf].quaternion).multiply(bones[boot].quaternion)
    axis.set(0,1,0).applyQuaternion(soleRot.invert())
    const heel=-.104*axis.y-.03*axis.z-Math.hypot(.046*axis.x,.052*axis.z)
    const toe=-.102*axis.y+.11*axis.z-Math.hypot(.047*axis.x,.085*axis.z)
    return anklePos.y+min(heel,toe)
  }
  let fresh=true,stride=id*1.47,locomotion=0,plant=1,bodyY=.928
  return function update(dt,pose={}){
    const {time=0,speed=0,action='idle',phase=0}=pose
    const t=time+id*1.36, p=sat(phase), d=min(.12,max(0,dt))
    const sneak=action==='crouch', rush=action==='run', down=action==='down', carrying=action==='carry'
    const fast=action==='attack'||action==='cast'||action==='break'||action==='vault'||action==='hit'
    const blend=fresh?1:1-Math.exp(-d*(fast?27:15))
    const travel=sat(speed/1.6), jog=sat((speed-2.45)/2.5)
    locomotion+=(travel-locomotion)*(fresh?1:1-Math.exp(-d*13))
    const move=locomotion, run=move*(rush?max(.75,jog):jog)
    const rate=(sneak?6.6:down?5.5:5.1+speed*1.48)/(shade?1.13:1)
    stride=(stride+d*rate*sat(move*2))%TAU
    const step=sin(stride), recoil=cos(stride), bob=cos(stride*2), sway=step*move
    const breath=sin(t*(shade?1.65:2.27)), glance=sin(t*.83)+.28*cos(t*1.78)
    const pulse=sin(p*PI), force=smooth(p/.36)*(1-smooth((p-.58)/.42))
    const flick=smooth((p-.16)/.21)*(1-smooth((p-.5)/.48))
    const stir=sin(t*6.3), tremble=sin(t*10.2)
    angles.fill(0)
    let h=.928-.005+.004*breath+move*(-.043-.033*bob)+run*(.027-.021*bob)
    let x=.008*sin(t*1.2)+.025*recoil*move,z=0,bend=.025+run*.15+move*.037
    const rest=action==='idle'?1-move:0, lean=rest*[-.041,.039,.051,-.048,-.062][id]
    const roll=.026*glance-.033*sway, twist=sway*.178
    if(shade) bend+=.095
    x-=lean*.59
    rot(hips,0,-.108*sway+lean,.017*glance+.035*sway+lean*.38)
    rot(spine,bend,twist*.58-lean*.47,roll-lean)
    rot(chest,.014*breath,twist*.67-lean*1.58,-roll*.4+lean*.52)
    rot(neck,-bend*.49+.014*breath,.047*glance)
    rot(head,-.022+.019*glance+.035*run,.096*glance*(1-.73*move),-.032*cos(.96*t))
    if(sneak){
      h=.658-.027*bob*move; z=-.108
      rot(spine,.57,.11*sway,roll); rot(chest,.17,twist); rot(neck,-.36); rot(head,-.275,.155*glance)
    }else if(action==='repair'||action==='use'||action==='rescue'||action==='heal'){
      const heal=action==='heal', rescue=action==='rescue'
      h=heal?.598:rescue?.845:.881; h+=.015*stir; z=heal?-.095:-.046
      rot(spine,(heal?.76:rescue?.33:.22)+.037*stir,.066*stir,heal?.064:0)
      rot(chest,.08+.038*cos(6*t),.11*stir); rot(neck,.04); rot(head,.16+.062*breath,-.135*stir)
    }else if(down){
      h=.229+.012*recoil*move; z=-.09
      rot(hips,1.54,.09*sway,.073*breath); rot(spine,-.156,.06*step); rot(chest,-.186,.055*breath)
      rot(neck,-.365);rot(head,-.406+.12*breath,.137*glance)
    }else if(action==='carried'){
      h=.103+.034*stir; x=.014*stir; z=-.118
      rot(hips,1.31+.09*stir,.065*stir,.043*tremble); rot(spine,.34);rot(chest,.43+.123*stir)
      rot(neck,.22); rot(head,.26+.1*breath,.24*stir,.15)
    }else if(action==='bound'){
      h=.836+.012*stir;z=.035
      rot(hips,-.114); rot(spine,.182,.12*breath,.05*stir); rot(chest,.085,-.125*breath)
      rot(neck,.214); rot(head,.358+.115*breath,-.13*glance,.165)
    }else if(action==='hit'||action==='stun'){
      const a=action==='hit'?force:1
      h-=.155*a; rot(spine,a*(.63+.059*tremble),-.368*a,-.24*a)
      rot(chest,.148*a,.23*a,.104*a); rot(head,a*(.23+.059*stir),.38*a,.125*a)
    }else if(action==='vault'){
      h-=.084*pulse;rot(hips,.123*pulse,-.448*force,-.26*force)
      rot(spine,.685*pulse,.354*pulse,-.45*force); rot(chest,.14*force); rot(neck,-.39*pulse)
    }else if(action==='attack'||action==='cast'||action==='break'){
      const smash=action==='break'
      h-=.111*force; z=.1*flick; x=.051*force
      rot(hips,0,.229*pulse-.483*flick,-.093*force)
      rot(spine,.08-.23*pulse+(smash?.93:.54)*flick,.44*pulse-.76*flick,.23*force)
      rot(chest,.07,.363*pulse-.621*flick,-.08*flick); rot(neck,-.18*force); rot(head,-.085,.39*flick-.32*pulse)
    }else if(carrying){rot(spine,.21,.08*step,-.117);rot(chest,.078);rot(neck,-.12,.08*glance)}
    for(let i=0;i<2;i++){
      const l=limbs[i], s=l.s, a=s*step, lift=s*recoil, wave=sin(t*2.05+s)
      const spring=max(0,lift), strideAngle=.469*move+.23*run
      const relaxed=rest*(s*lean<0?1:0)
      let thigh=-a*strideAngle-.092*move-(.23*move+.205*run)*spring-.156*relaxed
      let knee=.068+move*(.16+.591*spring)+run*(.078+.633*spring)+.119*relaxed
      let ankle=-.024-.81*(thigh+knee)+(.144*move+.375*run)*spring
      let spread=.029+s*.011*glance, swing=.091+.019*wave+a*(.465*move+.31*run)
      let outward=s*(.048+.021*breath+.045*move), yaw=-s*.04
      let elbow=-.221-.037*wave-.321*move-.566*run+.155*a*move, wrist=-.086
      if(action==='idle'){
        if((id===0||id===3)&&i===0){swing+=.33*rest;elbow-=.796*rest;outward-=.264*rest;yaw=.512*rest}
        if(id===2&&i===1){swing-=.137*rest;elbow-=.56*rest;yaw=-.736*rest}
        if(id===1&&i===1){swing+=.343*rest;elbow-=.491*rest;outward+=.219*rest;yaw=-.453*rest}
        if(id===4&&i===0){swing+=.18*rest;elbow-=.314*rest;outward-=.133*rest}
      }else if(sneak){
        thigh=-.912-.321*a*move-.119*spring; knee=1.633+.319*spring*move;ankle=-thigh-knee
        swing=-.01+.307*a*move;elbow=-.946-.24*a*move;outward=s*.217
      }else if(down){
        thigh=-.146-.495*spring*move;knee=.201+.842*spring*move; ankle=.98;spread=.116+.218*spring
        swing=-1.779-.326*a*move;elbow=-1.011+.256*a*move;outward=.331*s;wrist=.224
      }else if(action==='carried'){
        thigh=-.912+.294*s*stir; knee=.663+.383*s*stir; ankle=.31; spread=.134
        swing=-1.957+.293*s*stir; elbow=-.504+.115*tremble;outward=.14*s
      }else if(action==='bound'){
        thigh=-.508-.207*s;knee=.877+.123*s;ankle=-.32
        swing=.297+.054*tremble;outward=-s*.247;elbow=.165; yaw=s*.31
      }else if(action==='repair'||action==='use'||action==='heal'||action==='rescue'){
        const heal=action==='heal', rescue=action==='rescue'
        thigh=(heal?-.981:-.282)+s*(heal?.24:.18); knee=(heal?1.805:.528)-s*.129; ankle=-thigh-knee
        const work=sin(t*(heal?4.4:6.3)+i*2.42)
        swing=(heal?-1.216:rescue?-1.639:-1.07)-.232*work
        elbow=(rescue?-.594:-.955)+.387*work;outward=s*(.251+.124*work);yaw=-s*.427;wrist=.218*tremble
        rot(l.clav,-.146*work,-.19*s,.067*work*s)
      }else if(action==='vault'){
        thigh=-(i?.77:1.465)*force; knee=force*(i?1.944:1.524); ankle=.233*force
        swing=-(i?1.915:.66)*pulse;outward=s*(i?.334:1.12)*pulse; elbow=-.291-.158*pulse;wrist=-.904*pulse
      }else if(action==='hit'||action==='stun'){
        const w=action==='hit'?force:1
        thigh-=.677*w;knee+=1.12*w;ankle-=.433*w
        swing-=w*(i?.545:.176);elbow-=w*(i?1.073:.53);yaw=-s*.96*w;outward=s*.435*w
      }
      if(action==='attack'||action==='cast'||action==='break'){
        thigh-=(i?.727:.164)*force;knee+=(i?.998:.67)*force;ankle=-(thigh+knee)
        spread+=.102*force
      }
      if(shade&&i===1){
        // The lamp travels with its handle, not with the swinging free arm.
        swing=.014+.16*a*move;outward=.315+.046*wave;elbow=-.796+.153*breath-.155*run; yaw=-.065
        if(carrying){outward+=.227;swing+=.16;elbow+=.17}
        if(action==='attack'||action==='cast'||action==='break'){
          swing+=.125*pulse-(action==='break'?1.02:1.76)*flick;elbow+=.66*flick-.676*pulse
          yaw+=.63*pulse-.645*flick;outward+=.669*pulse-.63*flick;wrist=.594*flick
        }
      }else if(carrying&&i===0){
        swing=-1.19;outward=.314;yaw=.896;elbow=-.694;wrist=-.327
      }else if(action==='attack'||action==='cast'||action==='break'){
        swing-=.79*pulse; outward=s*(.211+1.087*force); elbow-=.416*pulse
      }
      rot(l.thigh,thigh,s*.064,s*spread);rot(l.calf,knee);rot(l.boot,ankle,s*.034)
      rot(l.arm,swing,yaw,outward);rot(l.elbow,elbow,0,-s*.045);rot(l.hand,wrist,-s*.116,-s*.058)
      rot(l.fingers,shade&&i===1?-.18:-.074,0,-s*(shade&&i===1?.96:.264+.204*run))
      const drape=.043+.049*wave+.072*move+.089*run
      // A low posture compresses the long tails into a trailing fold.
      const gather=shade?smooth((.908-h)/.13):0
      rot(l.skirt,max(-.313,thigh*.59)+.052*move+.034*breath+.37*gather,-s*.021,.029*s)
      rot(l.hem,.06+.16*move+.133*sway*s+.093*wave+.41*gather,0,s*.032)
      rot(l.cape,.017+.066*move+.113*run+.016*wave+.043*sway*s,.023*wave,.042*s*move)
      rot(l.tip,drape+.035*cos(stride*2+s)*move,.026*wave,.024*wave)
    }
    if(lock!==undefined){
      rot(lock,.045+.123*move+.038*breath,.058*glance,.039*glance-.123*sway)
      rot(end,.033+.151*move+.114*run+.089*waveEnd(t,stride,move),.08*breath,-.189*sway+.046*breath)
    }
    const pos=bones[hips].position
    bodyY=mix(bodyY,h,blend)
    pos.set(mix(pos.x,x,blend),bodyY,mix(pos.z,z,blend))
    for(let i=0;i<bones.length;i++){
      if(i===lantern)continue
      const j=3*i
      q.setFromEuler(euler.set(angles[j],angles[j+1],angles[j+2]))
      bones[i].quaternion.slerp(q,blend)
    }
    const airborne=down||action==='carried'||action==='vault'||action==='bound'
    plant=mix(plant,airborne?0:1,blend)
    if(plant>.001){
      const contact=-min(footHeight(limbs[0]),footHeight(limbs[1]))
      const flight=.05*run*step*step*Number(rush)
      pos.y+=plant*max(-.17,min(.17,contact+flight-pos.y))
    }
    if(shade){
      lampBasis.identity()
      for(const b of lampChain)lampBasis.multiply(b.quaternion)
      tilt.setFromEuler(euler.set(.056*breath+.244*sway-.398*flick,.226*glance,.061*stir+.33*force))
      bones[lantern].quaternion.copy(lampBasis.invert().multiply(tilt))
      const ember=.97+.085*sin(t*18.6)+.059*sin(t*11.13)+.54*force
      glow.color.setRGB(ember,ember,ember);halo.material.opacity=.41*ember
      halo.scale.setScalar(.672*ember)
    }
    fresh=false
  }
}
function waveEnd(t,stride,move){return sin(t*2.32)+cos(stride*2-.66)*move}
