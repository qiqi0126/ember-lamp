import * as THREE from 'three'
import {atelier, material, fire} from './actor-atelier.js'
import {rig, animator} from './actor-rig.js'
import {dress} from './actor-tailor.js'
import {portrait} from './actor-portraits.js'
import {equip, aura} from './actor-kit.js'

// The menu and the match can show the same character independently. Share
// only immutable mesh data; skeletons, material overrides and poses are local.
const patterns = []
export function makeActor(id) {
  const r=rig(id)
  if(!patterns[id]){
    const a=atelier(), d=dress(a,r)
    portrait(a,r,d)
    equip(a,r,d)
    patterns[id]=a.finish()
  }
  const {geometry,used}=patterns[id]
  const materials=used.map(material)
  const mesh=new THREE.SkinnedMesh(geometry,materials)
  mesh.name=r.root.name+' · skin'
  mesh.castShadow=true; mesh.receiveShadow=true
  // Conservative local bounds also cover crawling and an outstretched arm.
  mesh.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,.75,0),1.93)
  r.figure.add(mesh)
  r.root.updateMatrixWorld(true)
  mesh.bind(new THREE.Skeleton(r.bones),mesh.matrixWorld)
  const update=animator(r,materials[used.indexOf(fire)],r.shade?aura(r):null)
  return {root:r.root,update}
}
