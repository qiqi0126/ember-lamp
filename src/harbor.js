import * as THREE from 'three'
import { portArt, stream } from './harbor-art.js'
import { buildDevices } from './harbor-devices.js'
import { seaAndSky } from './harbor-weather.js'

const PI = Math.PI, TAU = 2 * PI, Y = new THREE.Vector3(0, 1, 0)
const iron = 0x394147, brass = 0xb68347, tar = 0x372d28
const wood = [0x865d43, 0x71533d, 0x967557, 0x88674b, 0x604a3d, 0x76533a]
const stone = [0x76736e, 0x726b62, 0x81817a, 0x616566]
const terra = [0x9a5341, 0x814537, 0x865443, 0x754639, 0x964e39]

// Longitudinal stations define the sheer, pointed bow and rounded bilge. The
// same profile is reused for the deck, ochre rubbing strakes and waterline.
function shipHull() {
  const stations = [[-8.5,1.31,.66],[-7.6,1.97,.47],[-5.2,2.24,.19],[-2.5,2.3,.03],[1,2.32,0],[4.2,2.11,.069],[6,1.81,.23],[7.83,1.14,.46],[9.26,.035,.99]]
  const vertices = [], indices = []
  for (const [x, z, y] of stations) {
    for (const [height, width] of [[0,1],[-.56,1.017],[-1.61,.828],[-2.14,.27],[-2.14,-.27],[-1.61,-.828],[-.56,-1.017],[0,-1]]) {
      vertices.push(x, y + height, z * width)
    }
  }
  for (let i = 0; i < stations.length - 1; i++) {
    for (let j = 0; j < 8; j++) {
      const a = i * 8 + j, b = i * 8 + (j+1)%8
      indices.push(a,b,a+8, b,b+8,a+8)
    }
  }
  const last = (stations.length-1)*8
  for (let j = 1; j < 7; j++) indices.push(0,j+1,j, last,last+j,last+j+1)
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

function primitives(quality) {
  const n = quality === 0 ? 10 : 16
  return {
    block: new THREE.BoxGeometry(),
    pipe: new THREE.CylinderGeometry(1, 1, 1, n),
    rod: new THREE.CylinderGeometry(1, 1, 1, quality === 0 ? 5 : 7),
    rope: new THREE.CylinderGeometry(1, 1, 1, 5, 1, true),
    cone: new THREE.CylinderGeometry(.015, 1, 1, n),
    roof: new THREE.CylinderGeometry(0, 1, 1, 4).rotateY(PI / 4).scale(Math.SQRT2, 1, Math.SQRT2),
    taper: new THREE.CylinderGeometry(.63, 1, 1, n),
    ring: new THREE.TorusGeometry(1, .105, 6, n + 4),
    hoop: new THREE.TorusGeometry(1, .044, 5, n + 6),
    ball: new THREE.SphereGeometry(1, n, 8),
    chip: new THREE.IcosahedronGeometry(1, 0),
    link: new THREE.TorusGeometry(1, .137, 4, 9),
    hull: shipHull(),
    sign: new THREE.PlaneGeometry(),
    // A triangular prism along z, ridge parallel to the long axis of the house.
    gable: new THREE.CylinderGeometry(1, 1, 1, 3).rotateX(-PI / 2).scale(1 / Math.sqrt(3), 2 / 3, 1).translate(0, -1 / 6, 0),
  }
}

// Construction uses local right/up/out coordinates. The finished static pieces
// become one instanced draw per shape + finish; animated parts share those draws.
class Frame {
  constructor(port, basis = new THREE.Matrix4(), joint = null) {
    this.port = port
    this.basis = basis
    this.joint = joint
  }
  at(x, y, z, yaw = 0, pitch = 0, roll = 0) {
    const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(pitch, yaw, roll, 'YXZ'))
    m.setPosition(x, y, z)
    return new Frame(this.port, this.basis.clone().multiply(m), this.joint)
  }
  world(x, y, z) { return new THREE.Vector3(x, y, z).applyMatrix4(this.basis) }
  pivot(x, y, z) {
    const basis = this.at(x, y, z).basis, parts = []
    const f = new Frame(this.port, new THREE.Matrix4(), parts)
    const transform = new THREE.Matrix4(), rotation = new THREE.Euler(0, 0, 0, 'YXZ')
    const tmp = new THREE.Matrix4()
    f.pose = (dx, dy, dz, rx = 0, ry = 0, rz = 0, visible = true) => {
      transform.makeRotationFromEuler(rotation.set(rx, ry, rz)).setPosition(dx, dy, dz)
      if (!visible) transform.makeTranslation(0, -100, 0)
      transform.premultiply(basis)
      for (const p of parts) {
        const mesh = p.batch.mesh
        mesh.setMatrixAt(p.id, tmp.multiplyMatrices(transform, p.matrix))
        mesh.instanceMatrix.needsUpdate = true
      }
    }
    return f
  }
  piece(shape, finish, color, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0, plate) {
    const local = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ'))
    local.scale(new THREE.Vector3(w, h, d)).setPosition(x, y, z).premultiply(this.basis)
    return this.add(shape, finish, color, local, plate)
  }
  add(shape, finish, color, matrix, plate) {
    // Cull heavy, static batches in four sectors. Keep moving parts separate so
    // turning a single wheel never re-uploads the entire quay's ironwork.
    const { batches } = this.port
    const split = (shape === 'block' && ['timber', 'stone', 'metal', 'shore'].includes(finish)) ||
      (['pipe', 'rod', 'ring', 'link'].includes(shape) && finish === 'metal') || (shape === 'chip' && finish === 'stone')
    const sector = (matrix.elements[12] < 0 ? 1 : 0) + (matrix.elements[14] < 0 ? 2 : 0)
    const key = `${finish}:${shape}` + (this.joint ? ':joint' : split ? `:${sector}` : '')
    if (!batches.has(key)) batches.set(key, { shape, finish, entries: [], animated: false })
    const batch = batches.get(key)
    const entry = { matrix, color, plate, batch, id: batch.entries.length }
    batch.entries.push(entry)
    if (this.joint) {
      this.joint.push(entry)
      batch.animated = true
    }
    return entry
  }
  box(f, c, x, y, z, w, h, d, rx, ry, rz) {
    return this.piece('block', f, c, x, y, z, w, h, d, rx, ry, rz)
  }
  cyl(f, c, x, y, z, r, h, rx, rz) {
    return this.piece(r < .081 ? 'rod' : 'pipe', f, c, x, y, z, r, h, r, rx, 0, rz)
  }
  beam(f, c, a, b, width, depth = width, round = false) {
    const v = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2])
    const span = v.length()
    if (span < .0001) return
    const q = new THREE.Quaternion().setFromUnitVectors(Y, v.normalize())
    const m = new THREE.Matrix4().makeRotationFromQuaternion(q)
    m.scale(new THREE.Vector3(width, span, depth))
    m.setPosition((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2)
    return this.add(round ? 'rope' : 'block', f, c, m.premultiply(this.basis))
  }
  sign(id, x, y, z, w, h, color = 0xffffff) {
    return this.piece('sign', 'label', color, x, y, z, w, h, 1, 0, 0, 0, id)
  }
  glow(x, y, z, size, color, strength, object = null) {
    const halo = { position: this.world(x, y, z), size, color: new THREE.Color(color), strength, object }
    this.port.halos.push(halo)
    return halo
  }
  light(x, y, z, color, strength, radius, object = null) {
    const light = { position: this.world(x, y, z), color: new THREE.Color(color), strength, radius, object }
    this.port.lights.push(light)
    return light
  }
}

function bundle(port, shapes, materials) {
  const tint = new THREE.Color()
  for (const [key, batch] of port.batches) {
    const { shape, finish, entries } = batch
    const geo = finish === 'label' ? shapes[shape].clone() : shapes[shape]
    if (finish === 'label') {
      geo.setAttribute('plate', new THREE.InstancedBufferAttribute(Float32Array.from(entries, e => e.plate), 1))
    }
    const mesh = new THREE.InstancedMesh(geo, materials[finish], entries.length)
    mesh.name = `Quay / ${key}`
    batch.mesh = mesh
    if (batch.animated) mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    for (const p of entries) {
      mesh.setMatrixAt(p.id, p.matrix)
      mesh.setColorAt(p.id, tint.set(p.color))
    }
    mesh.receiveShadow = port.quality > 0 && !['shore', 'farLight', 'lit', 'label', 'pane', 'well'].includes(finish)
    mesh.castShadow = mesh.receiveShadow && ['block', 'roof', 'gable', 'pipe', 'taper'].includes(shape)
    // Dynamic joints are spread all around the same small play space, bounds
    // would otherwise depend on the initial pose of the moving parts.
    if (batch.animated) mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 51)
    mesh.matrixAutoUpdate = false
    port.root.add(mesh)
    entries.length = 0
  }
}

function arch(f, x, y, z, half, rise, width, depth, finish, color, sections = 6) {
  // A two-centred lancet; the crown is intentionally a cusp, not a half circle.
  for (const s of [-1, 1]) {
    let prev = [x + half * s, y, z]
    for (let k = 1; k <= sections; k++) {
      const t = k / sections
      const next = [x + s * half * (1 - t * t), y + rise * (t * 1.32 - .32 * t * t), z]
      f.beam(finish, color, prev, next, width, depth)
      prev = next
    }
  }
}

function gaslight(f, x, y, z) {
  const a = f.at(x, y, z)
  a.box('metal', iron, 0, .43, .26, .055, .074, .58)
  a.beam('metal', iron, [0, .15, .01], [0, .43, .42], .044)
  a.cyl('metal', brass, 0, .33, .48, .034, .25)
  a.piece('cone', 'metal', iron, 0, .239, .48, .235, .17, .235)
  a.cyl('metal', brass, 0, -.217, .48, .16, .075)
  a.cyl('lit', 0xffd281, 0, -.009, .48, .14, .36)
  for (let i = 0; i < 4; i++) {
    const t = i * PI / 2 + PI / 4
    a.box('metal', iron, .143 * Math.cos(t), -.005, .48 + .143 * Math.sin(t), .025, .384, .025)
  }
  a.glow(0, 0, .5, 2.35, 0xff9a42, .52)
  a.light(0, -.17, .67, 0xffa35b, 5.1, 5.5)
}

function ruin(f, length, d, h) {
  const { rand, pick } = f.port
  const bayCount = Math.max(2, Math.round(length / 3)), bay = length / bayCount
  const paint = pick(terra)
  const cap = h - .47
  f.box('brick', paint, 0, cap / 2, 0, length - .06, cap, d - .16)
  f.box('stone', pick(stone), 0, .16, 0, length - .02, .32, d - .07)
  for (let j = 0; j <= bayCount; j++) {
    const x = -.5 * (length - .46) + (length - .46) * j / bayCount
    f.box('brick', pick(terra), x, (h - .08) / 2, 0, .431, h - .08, d)
    for (const y of [.24, h - .32, h - .09]) {
      f.box('stone', pick(stone), x, y, 0, .49, .151, d + .048)
    }
    for (const s of [-1, 1]) {
      f.box('metal', iron, x, 1.68, s * (d / 2 + .01), .225, .222, .031, 0, 0, PI / 4)
      f.box('metal', brass, x, 1.68, s * (d / 2 + .031), .059, .059, .04)
    }
  }
  const count = Math.round(length / .355), dx = (length - .13) / count
  // Broken bond courses expose individual bricks only along the crumbling top.
  for (let j = 0; j < count; j++) {
    const x = -length / 2 + .065 + (j + .5) * dx
    const missing = Math.sin(j * .74 + bay) + rand() > .9
    const rows = missing ? 1 : 2
    for (let r = 0; r < rows; r++) {
      f.box('stone', pick(terra), x, cap + .083 + .17 * r, 0, dx - .009, .163, d - .14 + rand() * .04, (rand() - .5) * .05, (rand() - .5) * .074)
    }
    if (!missing && rand() < .86) f.box('stone', pick(stone), x, cap + .39, 0, dx - .006, .1, d - .048)
  }
  for (const s of [-1, 1]) {
    const a = f.at(0, 0, s * (d / 2 - .077), s < 0 ? PI : 0)
    for (let j = 0; j < bayCount; j++) {
      const x = -length / 2 + bay * (j + .5)
      arch(a, x, 1.58, 0, (bay - .54) / 2, .74, .088, .063, 'stone', 0x79493c)
      for (let n = 0; n < 8; n++) {
        const u = x + (rand() - .5) * (bay - .97), y = .39 + rand() * 1.97
        a.box('stone', pick(terra), u, y, .009, .08 + rand() * .18, .034, .034, 0, 0, rand() * .3)
      }
    }
  }
}

function hoarding(f, w, d, h) {
  const { rand, pick } = f.port, n = Math.ceil(w / .205)
  for (let i = 0; i < n; i++) {
    const height = h - rand() * .15 - (rand() > .89 ? rand() * .35 : 0)
    const x = w * ((i + .5) / n - .5)
    f.box('timber', pick(wood), x, height / 2, (rand() - .5) * .023, w / n - .009, height, .135, 0, 0, (rand() - .5) * .013)
  }
  const bays = Math.ceil(w / 2.75)
  for (let j = 0; j <= bays; j++) {
    const x = (j / bays - .5) * (w - .2)
    f.box('timber', tar, x, h / 2, 0, .195, h + .11, d - .056)
    for (const y of [.25, h - .12]) f.box('metal', iron, x, y, 0, .207, .12, d - .03)
  }
  for (const s of [-1, 1]) {
    const a = f.at(0, 0, 0, s < 0 ? PI : 0)
    for (const y of [.44, 1.94]) a.box('timber', pick(wood), 0, y, .124, w - .06, .174, .09)
    for (let i = 0; i < bays; i++) {
      const x = w * (i / bays - .5) + .14, end = x + w / bays - .28
      const left = i % 2 ? 1.89 : .49, right = 2.38 - left
      a.beam('timber', pick(wood), [x, left, .173], [end, right, .173], .16, .085)
      for (const [u, v] of [[x, left], [end, right]]) {
        a.box('metal', iron, u, v, .217, .12, .123, .03)
        a.cyl('metal', 0x9c9480, u, v, .236, .026, .025, PI / 2)
      }
    }
  }
}

function crate(f, w, h, d, mark) {
  const { pick } = f.port, trim = pick(wood), plank = pick(wood)
  f.box('timber', plank, 0, h / 2, 0, w - .13, h - .09, d - .13)
  for (let i = 0; i < 4; i++) {
    const a = f.at(0, 0, 0, PI / 2 * i), width = i % 2 ? d : w
    const z = (i % 2 ? w : d) / 2 - .043
    for (const y of [.072, h - .072]) a.box('timber', trim, 0, y, z, width - .06, .126, .074)
    for (const s of [-1, 1]) {
      const x = (width / 2 - .097) * s
      a.box('timber', trim, x, h / 2, z, .127, h - .22, .077)
      for (const y of [.117, h - .117]) a.box('metal', iron, x, y, z + .043, .157, .103, .026)
    }
    if (mark && i % 2 === 0) {
      a.sign(13, 0, h * .52, z - .019, width * .55, Math.min(.36, .5 * h), 0xad9a72)
    } else {
      a.beam('timber', trim, [-width / 2 + .158, .135, z], [width / 2 - .158, h - .135, z], .114, .063)
    }
  }
  for (const x of [-.36, .36]) f.box('metal', iron, x * w, h - .037, 0, .056, .069, d - .06)
}

function cargo(f, w, d, h) {
  const { rand } = f.port, nx = Math.round(w / 1.34), nz = Math.round(d / 1.4)
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
    const two = (i + j) % 2 === 0
    const height = h - (two ? 0 : rand() * .35)
    const x = w * ((i + .5) / nx - .5), z = d * ((j + .5) / nz - .5)
    const a = f.at(x, 0, z, (rand() - .5) * .04)
    if (two) {
      crate(a, w / nx - .02, .52 * height, d / nz - .02, rand() > .55)
      crate(a.at(0, .52 * height, 0, (rand() - .5) * .1), w / nx - .084, .48 * height, d / nz - .084, rand() > .35)
    } else crate(a, w / nx - .035, height, d / nz - .035, false)
  }
}

function sash(a, x, y, height, lit) {
  const frame = a.at(x, y, .034), sill = 0x82817b
  frame.box('metal', 0x16232b, 0, 0, 0, .98, height + .11, .086)
  frame.box('pane', lit ? 0xf0ad61 : 0x203f54, 0, 0, .048, .814, height - .086, .02)
  for (const s of [-1, 1]) {
    frame.box('stone', sill, s * .477, 0, .078, .092, height + .1, .12)
    frame.box('stone', sill, 0, s * (height / 2 + .036), .082, 1.19, .11, .19)
  }
  for (let n = -1; n <= 1; n++) frame.box('timber', tar, .22 * n, 0, .079, .037, height, .057)
  for (const s of [-1, 1]) frame.box('timber', tar, 0, s * height / 6, .08, .884, .044, .051)
  arch(frame, 0, height / 2 + .025, .055, .505, .38, .101, .126, 'stone', 0x875646, 4)
  frame.box('stone', sill, 0, height / 2 + .386, .086, .16, .204, .169, 0, 0, PI / 4)
  if (lit) frame.glow(0, 0, .175, 2.6, 0xffa553, .16)
}

function house(f, w, d, h, index) {
  const { pick, rand } = f.port, base = pick(terra)
  const rise = Math.min(2.96, d * .42), pitch = Math.atan2(rise, d / 2)
  f.box('brick', base, 0, h / 2, 0, w, h, d)
  f.box('stone', 0x626569, 0, .275, 0, w + .088, .55, d + .088)
  const floor = Math.min(3.05, h * .52)
  for (const y of [.51, floor, h - .1]) f.box('stone', 0x968979, 0, y, 0, w + .16, .12, d + .166)
  f.piece('gable', 'stone', 0x5d4035, 0, h + rise * .5, 0, d, rise, w, 0, PI / 2)
  const slope = Math.hypot(rise, d / 2)
  for (const s of [-1, 1]) {
    const roof = f.at(0, h + rise / 2, d * .25 * s, s < 0 ? PI : 0, pitch)
    roof.box('slate', 0x435563, 0, 0, 0, w + .46, .154, slope + .48)
    for (let k = -2; k <= 2; k++) roof.box('metal', iron, k * w / 4, .08, 0, .059, .056, slope + .42)
    const a = f.at(0, 0, s * d / 2, s < 0 ? PI : 0)
    a.box('timber', tar, 0, h - .13, .187, w + .48, .24, .19)
    for (let i = 0; i <= 10; i++) a.box('timber', tar, w * (i / 10 - .5), h - .34, .12, .09, .27, .19, -.42)
    a.cyl('metal', iron, w / 2 - .32, h / 2, .142, .068, h)
    for (const y of [.43, 2.45, h - .56]) a.cyl('metal', brass, w / 2 - .32, y, .142, .085, .093)
  }
  f.box('metal', iron, 0, h + rise + .068, 0, w + .65, .165, .28)
  const chimney = f.at(w * (.19 + rand() * .16), h, d * .165)
  chimney.box('brick', pick(terra), 0, rise * .56, 0, .82, rise * 1.12, .76)
  chimney.box('stone', 0x797575, 0, rise * 1.12, 0, 1, .25, .92)
  for (const x of [-.2, .2]) {
    chimney.cyl('stone', 0x805340, x, rise * 1.12 + .3, 0, .153, .53)
    chimney.cyl('stone', 0x49413d, x, rise * 1.12 + .53, 0, .178, .108)
  }
  f.port.smoke.push(chimney.world(0, rise * 1.12 + .62, 0))
  for (let side = 0; side < 4; side++) {
    const span = side % 2 ? d : w, depth = side % 2 ? w : d
    const a = f.at(0, 0, 0, side * PI / 2).at(0, 0, depth / 2)
    const door = side % 2 === 0
    for (const s of [-1, 1]) {
      for (let k = 0; k < Math.floor(h / .34); k++) {
        const small = (k + side) % 2 ? .164 : .348
        a.box('stone', pick(stone), s * (span / 2 - small / 2 + .05), k * .34 + .17, .016, small, .327, .105)
      }
      sash(a, s * span * .312, 1.53, 1.44, rand() > .49)
    }
    if (door) {
      a.box('timber', 0x47332c, 0, 1.18, .044, 1.72, 2.36, .11)
      for (let i = 0; i < 10; i++) a.box('timber', pick([0x3a423e, 0x47443b, 0x414940]), (i - 4.5) * .149, 1.12, .122, .143, 2.22, .07)
      for (const s of [-1, 1]) {
        a.box('stone', 0x736a64, s * .861, 1.19, .085, .19, 2.38, .186)
        for (const y of [.32, 1.86]) a.box('metal', iron, s * .6, y, .182, .52, .082, .053)
        a.cyl('metal', brass, s * .119, 1.07, .217, .061, .063, PI / 2)
        a.piece('ring', 'metal', brass, s * .119, 1, .245, .078, .078, .078)
      }
      a.box('timber', tar, 0, 2.535, .144, 2.31, .557, .23)
      a.sign(index % 5, 0, 2.536, .264, 2.2, .488)
      gaslight(a, -1.052, 2.19, .126)
    } else {
      sash(a, 0, 1.53, 1.44, rand() > .6)
      a.piece('ring', 'stone', 0x9c8974, 0, h + rise * .35, .049, .537, .537, .537)
      a.cyl('lit', 0xb57d44, 0, h + rise * .35, .024, .49, .056, PI / 2)
      for (let i = 0; i < 4; i++) a.box('metal', iron, 0, h + rise * .35, .09, .046, .953, .055, 0, 0, i * PI / 4)
      for (const s of [-1, 1]) {
        a.beam('timber', tar, [0, h + rise, .216], [s * (span / 2 + .24), h - .214, .216], .175, .145)
        a.box('timber', tar, s * .918, h + rise * .26, .092, .117, rise * .56, .13)
      }
    }
    const upper = h - floor - .93
    for (let i = -1; i <= 1; i++) sash(a, i * span * .302, (h + floor) / 2 - .09, Math.min(1.88, upper), rand() > .49)
  }
}

function land(root, map, art) {
  const { rand, pick, quality } = root.port
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(64.36, 64.36), art.materials.causeway)
  plane.rotation.x = -PI / 2
  plane.receiveShadow = quality > 0
  plane.name = 'Wet setts & pier'
  root.port.root.add(plane)
  root.box('stone', iron, 0, -1.07, 0, 57, 2, 57)
  for (let k = 0; k < 4; k++) {
    const side = root.at(0, 0, 0, k * PI / 2)
    // Stone kerb, rub rails, pilings, coping bolts and cast iron mooring posts.
    for (let i = 0; i < 56; i++) side.box('stone', pick(stone), i - 27.5, -.059, 27.815, .987, .156, .278)
    for (const z of [28.36, 31.95]) side.box('timber', tar, 0, -.274, z, 64.35, .486, .385)
    for (let i = 0; i < 32; i++) {
      const x = 2 * i - 31
      side.box('timber', pick(wood), x, -.25, 30.02, .218, .327, 4.34)
      if (k % 2 === 0 && Math.abs(x) < 3) continue
      side.cyl('timber', tar, x, -.72, 32.05, .149, 3.21)
      for (const y of [.29, .77]) side.cyl('metal', iron, x, y, 32.05, .16, .083)
      side.cyl('metal', 0x786650, x, .934, 32.05, .125, .105)
      if (i % 4 === 1) {
        side.cyl('metal', iron, x, 1.182, 32.05, .064, .48)
        side.cyl('metal', brass, x, 1.39, 32.05, .088, .09)
      }
      if (i === 31 || (k % 2 === 0 && x === -3)) continue
      for (const y of [.45, .815]) {
        for (let n = 0; n < 4; n++) {
          const segment = t => [x + t * .5, y - .142 * Math.sin(t * PI / 4), 32.05]
          side.beam('iron', 0x4a4034, segment(n), segment(n + 1), .023, .023, true)
        }
      }
      if (i % 8 === 4) {
        const post = side.at(x, 0, 32.24, PI)
        post.cyl('metal', iron, 0, 1.52, 0, .074, 3.02)
        post.cyl('metal', iron, 0, .42, 0, .165, .83)
        for (const y of [.82, 2.31, 3.03]) post.cyl('metal', brass, 0, y, 0, .119, .117)
        gaslight(post, 0, 2.58, 0)
      }
    }
    if (k % 2 === 0) {
      for (let i = 0; i < 38; i++) {
        side.box('timber', pick(wood), 0, -.155, 32.31 + .244 * i, 5.71, .248, .233)
        if (i % 6 === 0) for (const s of [-1, 1]) side.cyl('timber', tar, s * 2.81, -.5, 32.31 + .244 * i, .162, 2.51)
      }
    }
  }
  const blades = [], normals = [], colors = []
  const dark = new THREE.Color(0x363b29), leaf = new THREE.Color()
  function tuft(x, z, size) {
    for (let k = 0; k < 7 + quality * 3; k++) {
      const t = rand() * TAU, h = size * (.38 + .62 * rand()), bend = .14 + .92 * rand()
      const dx = Math.cos(t), dz = Math.sin(t), w = .01 + rand() * .021
      const u = x + dx * rand() * .136, v = z + dz * rand() * .136
      blades.push(u - dz*w, .006, v + dx*w, u + dz*w, .006, v - dx*w, u + dx*h*bend, h, v + dz*h*bend)
      for (let i = 0; i < 3; i++) normals.push(-dx*.56, .828, -dz*.56)
      leaf.set(pick([0x899063, 0x786b42, 0x748755, 0xa18f66]))
      colors.push(dark.r, dark.g, dark.b, dark.r, dark.g, dark.b, leaf.r, leaf.g, leaf.b)
    }
  }
  // Windrows of fallen leaves against the footings, and small streams of ivy
  // over broken brick. Their own stream keeps the architecture seed invariant.
  const wind = stream(269215), patina = new THREE.Color()
  function leafPatch(p, dx, dy, dz, nx, ny, nz, tint) {
    const x = p.x, y = p.y, z = p.z
    const a = nx + dx, b = ny + dy, c = nz + dz
    blades.push(x-dx,y-dy,z-dz, x+nx,y+ny,z+nz, x+a,y+b,z+c,
                x-dx,y-dy,z-dz, x+a,y+b,z+c, x-nx,y-ny,z-nz)
    patina.set(tint)
    for (let i = 0; i < 6; i++) {
      const lift = i === 2 || i === 4 ? 1.2 : .66
      colors.push(patina.r * lift, patina.g * lift, patina.b * lift)
      normals.push(.13, .95, .274)
    }
  }
  function ivy(a, w, d, h) {
    const side = a.at(0, 0, 0, wind() > .5 ? PI : 0)
    const start = (wind() - .5) * (w - 1.45)
    for (let j = 0; j < 7; j++) {
      const origin = start + (j - 3) * .164
      const count = Math.floor(5 + wind() * 15)
      let prev = [origin, h - .34, d / 2 + .036]
      for (let k = 0; k < count; k++) {
        const x = origin + Math.sin(k * .493 + j) * .089, y = h - .339 - k * .064, z = d/2 + .039 + wind() * .025
        const r = .023 + wind() * .037
        if (k % 3 === 2) {
          const next = [x, y, z]
          side.beam('iron', 0x4e4730, prev, next, .013)
          prev = next
        }
        const p = side.world(x,y,z)
        const dx = side.world(x+r,y,z).sub(p)
        leafPatch(p,dx.x, .01,dx.z, (wind()-.5)*.05, -r * 1.6, (wind()-.5)*.059, wind() > .44 ? 0x50603c : 0x714f33)
      }
    }
  }
  let index = 0
  for (const b of map.walls) {
    const w = Math.max(b.w, b.d), d = Math.min(b.w, b.d)
    const a = root.at(b.x, 0, b.z, b.w < b.d ? -PI / 2 : 0)
    if (b.kind === 'house') house(a, w, d, b.h, index++)
    else if (b.kind === 'brick') ruin(a, w, d, b.h)
    else if (b.kind === 'wood') hoarding(a, w, d, b.h)
    else cargo(a, w, d, b.h)
    if (b.kind === 'brick' || b.kind === 'wood') {
      const face = a.at(0, 0, 0, rand() > .5 ? PI : 0)
      if (rand() > .43) {
        const x = w * (rand() - .5) * .47
        face.box('timber', tar, x, 1.61, d / 2 + .042, 1.35, .5, .092)
        face.sign(7 + Math.floor(rand() * 5), x, 1.61, d / 2 + .092, 1.28, .457)
      }
      if (rand() > .64) gaslight(face, w / 2 - .28, 2.09, d / 2 + .028)
    }
    if (quality && b.kind === 'brick') ivy(a, w, d, b.h)
    const patches = quality === 0 ? w : w * 2
    for (let j = 0; j < patches; j++) {
      const p = a.world((rand() - .5) * w, 0, (rand() > .5 ? 1 : -1) * (d / 2 + rand() ** 2 * .92 + .033))
      if (rand() > .27) tuft(p.x, p.z, .12 + rand() * .39)
      for (let k = 0; k < quality * 4; k++) {
        const r = wind() * .055 + .023, t = wind() * TAU
        const q = new THREE.Vector3(p.x + wind() * 1.03 - .515, .01 + wind() * .017, p.z + wind() * 1.03 - .515)
        const u = r * Math.cos(t), v = r * Math.sin(t)
        leafPatch(q, u, .005, v, -v * .54, .007, u * .54, wind() > .36 ? 0x95623a : 0x614936)
      }
      for (let k = 0; k < 3; k++) {
        const size = .031 + rand() ** 3 * .117
        root.piece('chip', 'stone', pick(rand() > .67 ? terra : stone), p.x + rand() * .52 - .26, .009, p.z + rand() * .42 - .21, size, size * .38, size * .7, .1, rand() * PI, .1)
      }
    }
  }
  if (blades.length) {
    const grass = new THREE.BufferGeometry()
    for (const [name, values] of [['position', blades], ['normal', normals], ['color', colors]]) grass.setAttribute(name, new THREE.Float32BufferAttribute(values, 3))
    const bank = new THREE.Mesh(grass, art.materials.green)
    bank.name = 'Sedge'
    bank.receiveShadow = quality > 0
    root.port.root.add(bank)
  }
}

function precinct(f) {
  const { rand, pick, quality } = f.port
  const dark = 0x142534, cold = 0x1a303c
  // Two independent belts of wharves, bell towers and lantern roofs. Wide gaps
  // to the east let the open water and the shipping lane show through.
  for (let j = 0; j < 2; j++) {
    const count = j ? 68 : 45
    for (let i = 0; i < count; i++) {
      const t = (i + rand() * .56) / count * TAU
      if (Math.abs(t - 1.64) < .44 || (j === 0 && (rand() > .73 || Math.abs(t - 3) < .22))) continue
      const a = f.at(0, 0, 0, t).at(0, 0, (j ? 86 : 64) + rand() * 11, PI)
      const tint = pick([dark, cold, 0x232d37, 0x293b42])
      const w = 5 + rand() * 7, d = 5 + rand() * 6
      const h = 4 + rand() * (j ? 17 : 9), steeple = rand() > .72
      a.box('shore', tint, 0, h / 2 - 1.5, 0, w, h + 3, d)
      a.piece('roof', 'shore', dark, 0, h + 1.66, 0, w * .558, 3.62, d * .562)
      for (let n = -2; n <= 2; n++) {
        const x = n * w * .17
        a.box('shore', dark, x, h * .48, d / 2, .31, h * 1.13, .416)
        for (let level = 2; level < h - 1; level += 2.5) {
          if (rand() > .62) a.box('farLight', pick([0xdb8947, 0xffba62, 0xcb8642]), x - w * .072, level, d / 2 + .025, .48, .96, .058)
        }
      }
      if (steeple) {
        const tower = a.at(w * (rand() - .5) * .81, h, d * .15)
        const spire = 5.8 + rand() * 9
        tower.box('shore', tint, 0, 1.57, 0, 3.48, 8.72, 3.48)
        tower.box('shore', dark, 0, 5.7, 0, 3.81, .37, 3.81)
        for (const x of [-1.48, 1.48]) {
          for (const z of [-1.48, 1.48]) tower.piece('roof', 'shore', dark, x, 6.75, z, .456, 4.2, .456)
          tower.box('farLight', 0xe7ad68, x * .29, 3.78, 1.766, .275, 1.48, .05)
        }
        tower.piece('roof', 'shore', dark, 0, 5.83 + spire / 2, 0, 1.841, spire, 1.841)
        tower.box('shore', dark, 0, 6.38 + spire, 0, .114, 2.12, .114)
        tower.box('shore', dark, 0, 6.85 + spire, 0, 1.17, .136, .136)
      } else {
        a.box('shore', dark, w * .32, h + 1.66, 0, .838, 5.0, .882)
      }
    }
  }
  // Brigantines at anchor, standing and running rigging, furled sails.
  for (const [x, z, yaw] of [[-47,-26,.8], [40,-36,.49], [49,4,-1.16], [-18,46,.27], [30,48,-.34], [-51,24,.9], [-30,-49,-.38]]) {
    const ship = f.at(x, -.47, z, yaw)
    ship.piece('hull', 'shore', 0x17242a, 0, .501, 0, 1, 1, 1)
    ship.piece('hull', 'shore', 0x835232, 0, .543, 0, 1.004, .964, 1.008)
    ship.piece('hull', 'shore', 0x253540, 0, .404, 0, 1.006, 1.05, 1.014)
    ship.box('shore', 0x3b3531, -5.82, 1.479, 0, 3.13, 1.78, 3.46)
    ship.box('shore', 0x795432, -5.82, 2.34, 0, 3.35, .127, 3.79)
    ship.box('shore', dark, -5.82, 2.51, 0, 3.44, .171, 3.88)
    ship.box('shore', dark, .02, .786, 0, 5.66, .45, 2.54)
    ship.beam('shore', dark, [6.9,.92,0],[12.91,2.69,0], .107)
    ship.beam('shore', dark, [8.5,-.46,0],[12.91,2.69,0], .029)
    for (const s of [-1, 1]) {
      const outline = i => {
        const t = i / 15
        return [-7.63 + 16.86*t, .53 + .47*(1-t)**5 + 1.016*t**6, s * (2.32 - .35*(1-t)**5 - 2.28*t**4)]
      }
      for (let i = 0; i < 15; i++) {
        const a = outline(i), b = outline(i + 1)
        const lift = ([x,y,z], dy) => [x, y + dy, z]
        ship.beam('shore', dark, a, lift(a, .58), .065)
        ship.beam('shore', 0x775438, lift(a, .58), lift(b, .58), .078)
        ship.beam('shore', 0x8a674b, a, b, .093)
      }
      for (let i = 0; i < 4; i++) {
        ship.box('farLight', 0xf9aa5e, -6.91 + i * .73, 1.69, s * 1.741, .39, .522, .042)
        ship.box('shore', dark, -6.91 + i * .73, 1.69, s * 1.783, .044, .536, .048)
      }
      for (let i = -3; i <= 3; i++) {
        const x = i * 1.735, z = s * (2.38 - .046 * Math.max(i,0) ** 2 + .028 * Math.min(i,0))
        ship.cyl('shore', 0x795232, x, -.119, z, .214, .244, PI / 2)
        ship.cyl('farLight', 0xefad6b, x, -.119, z + s*.129, .141, .047, PI / 2)
      }
      ship.beam('shore', dark, [-7.16,2.57,s*1.61], [-7.16,3.18,s*1.61], .074)
      ship.box('farLight', 0xffbe6b, -7.16, 3.26, s*1.61, .174, .318, .176)
      ship.glow(-7.16, 3.26, s*1.61, 3.51, 0xffb768, .44)
    }
    for (const m of [-1, 0, 1]) {
      const mast = ship.at(m * 5.15, 0, 0)
      const high = 10.7 + rand() * 4 + (m === 0 ? 4.91 : 0)
      mast.cyl('shore', dark, 0, high / 2, 0, .105, high)
      mast.cyl('shore', dark, 0, high * .67, 0, .57, .41)
      mast.box('shore', 0x612d23, .76, high - .64, 0, 1.56, .618, .046, .16, 0, -.11)
      for (let j = 0; j < 3; j++) {
        const width = 7.3 - 1.22 * j, y = high * (.432 + j * .2)
        mast.box('shore', dark, 0, y, 0, .135, .129, width)
        for (const s of [-1, 1]) {
          mast.beam('shore', cold, [0, y + 1.76, 0], [0, y, s * width / 2], .025)
          mast.beam('shore', 0x525152, [0, y - .49, 0], [0, y - .076, s * width / 2], .132, .16)
        }
      }
      for (const s of [-1, 1]) for (let j = -quality; j <= quality; j++) {
        mast.beam('shore', dark, [0, high * .77, 0], [.55 * j, .315, s * 1.94], .022)
      }
      if (m !== 0) mast.beam('shore', dark, [0, high * .92, 0], [m * (m > 0 ? 6.7 : 3), .78, 0], .032)
    }
  }
  // An iron lattice derrick on a detached pier, counterbalanced over the bay.
  for (const [x, z, yaw] of [[-39,-7,1.9], [38,23,-.57], [-26,39,2.6]]) {
    const a = f.at(x, 0, z, yaw)
    a.box('shore', dark, 0, -.832, 0, 7, 1.94, 6)
    for (const s of [-1,1]) {
      for (const b of [-1,1]) a.beam('shore', cold, [s * 2,0,b * 2], [s * .87,7,b * .87], .32)
      a.beam('shore', dark, [-2,0,s * 2], [.87,7,s * .87], .16)
      a.beam('shore', dark, [2,0,s * 2], [-.87,7,s * .87], .16)
      for (const y of [0, .98]) a.beam('shore', dark, [-3,6.5+y,s*.48], [7,11.5+y,s*.48], .2)
      for (let i = 0; i < 10; i++) a.beam('shore', dark, [i-3,6.5+i*.5,s*.48], [i-2,8+i*.5,s*.48], .072)
      a.beam('shore', dark, [-3,7.5,s*.48], [0,13.62,0], .056)
      a.beam('shore', dark, [0,13.62,0], [7,12.47,s*.48], .056)
    }
    a.box('shore', cold, 0, 6.46, 0, 3.25, 1.57, 3.47)
    a.box('shore', dark, 0, 10, 0, .29, 7.5, .27)
    a.box('shore', dark, 7, 8.72, 0, .044, 7.4, .044)
    a.box('shore', dark, 7, 5.53, 0, .37, .72, .37)
    a.box('farLight', 0xfac367, 0, 13.87, 0, .22, .23, .22)
  }
}

function lighthouse(f) {
  const a = f.at(8, 0, -49), white = 0xb1b3a7, roof = 0x354650
  for (let i = 0; i < 22; i++) {
    const t = i * 2.4, r = i ** .56 * 1.2
    a.piece('chip', 'stone', 0x354654, Math.cos(t) * r, -1.05, Math.sin(t) * r, 3.16, 1.19 + i % 3 * .44, 2.6, .34, t, .16)
  }
  a.cyl('stone', roof, 0, .83, 0, 4.3, 2.57)
  a.piece('taper', 'stone', white, 0, 9.61, 0, 3.33, 15.82, 3.33)
  for (const y of [2.66, 8.48, 14.21]) {
    a.cyl('stone', 0x824439, 0, y, 0, 3.386 - (y - 1.7) * .077, 1.68)
    a.cyl('stone', roof, 0, y - .827, 0, 3.49 - (y - 1.7) * .077, .162)
  }
  for (let i = 0; i < 8; i++) {
    const y = i * 1.799 + 3.37, side = a.at(0, y, 0, Math.sin(i * 1.61) * 1.38)
    side.box('metal', iron, 0, 0, 3.46 - y * .077, .624, 1.012, .252)
    side.box('lit', 0xffb863, 0, .005, 3.61 - y * .077, .38, .73, .087)
  }
  for (const [y, r, height] of [[17.1,2.53,.5], [17.44,2.81,.341], [17.8,3.11,.448], [18.2,1.85,.83], [21.45,2.37,.44]]) {
    a.cyl('metal', roof, 0, y, 0, r, height)
  }
  a.cyl('lit', 0xffedbb, 0, 19.88, 0, 1.46, 2.74)
  for (let i = 0; i < 16; i++) {
    const rail = a.at(0, 0, 0, i * PI / 8)
    rail.cyl('metal', roof, 0, 18.58, 3, .051, 1.24)
    if (i % 2 === 0) rail.cyl('metal', roof, 0, 19.92, 1.62, .095, 2.91)
    for (const y of [18.56, 19.07]) rail.box('metal', roof, .574, y, 2.884, 1.23, .074, .079, 0, PI / 16)
  }
  a.piece('cone', 'metal', 0x60382e, 0, 22.61, 0, 2.63, 2.12, 2.63)
  a.cyl('metal', iron, 0, 24.23, 0, .109, 2.11)
  a.piece('ball', 'metal', brass, 0, 23.63, 0, .31, .31, .31)
  a.glow(0, 19.87, .1, 18, 0xffda95, 1.09)
  return a.world(0, 19.87, 0)
}

function illumination(port, shared) {
  const { root, quality, lights } = port
  const ambient = new THREE.HemisphereLight(0xc1def6, 0x5f7796, 1.22)
  const moon = new THREE.DirectionalLight(0xc2dfff, 1.71)
  moon.position.set(-25, 43, -44)
  moon.castShadow = quality > 0
  if (moon.castShadow) {
    Object.assign(moon.shadow.camera, { left: -45, right: 45, top: 42, bottom: -42, near: .5, far: 132 })
    moon.shadow.camera.updateProjectionMatrix()
    moon.shadow.mapSize.setScalar(quality === 2 ? 2048 : 1024)
    moon.shadow.normalBias = quality === 2 ? .037 : .067
    moon.shadow.bias = -.00023
    moon.shadow.intensity = .72
  }
  const rim = new THREE.DirectionalLight(0x91c6e4, .625)
  rim.position.set(36, 14, 21)
  root.add(ambient, moon, moon.target, rim)
  const slots = Array.from({ length: [1, 2, 3][quality] }, () => {
    const bulb = new THREE.PointLight(0xffc27b, 0, 6, 1.8)
    root.add(bulb)
    return bulb
  })
  const nearest = lights.slice()
  return {
    update(camera) {
      // A constant light count avoids shader rebuilds when a beacon is lit.
      for (const p of nearest) p.rank = p.position.distanceToSquared(camera.position) / Math.max(.01, p.strength)
      nearest.sort((a, b) => a.rank - b.rank)
      for (let i = 0; i < shared.uHue.value.length; i++) {
        const p = nearest[i], tint = shared.uHue.value[i]
        if (!p) { tint.setScalar(0); continue }
        shared.uShimmer.value[i].copy(p.position)
        tint.set(p.color.r, p.color.g, p.color.b).multiplyScalar(p.strength * .13)
        if (i < slots.length) {
          const bulb = slots[i]
          bulb.position.copy(p.position)
          bulb.color.copy(p.color)
          bulb.distance = p.radius
          bulb.intensity = p.strength * (1 - THREE.MathUtils.smoothstep(p.rank, 15, 56))
        }
      }
    },
    dispose() { moon.shadow.dispose() },
  }
}

/** Build an original night port synchronously. Object records stay owned by the game. */
export function createHarbor(scene, map, quality = 1) {
  quality = THREE.MathUtils.clamp(quality | 0, 0, 2)
  const root = new THREE.Group(), previous = { fog: scene.fog, background: scene.background }
  root.name = 'Fogbound harbor'
  scene.add(root)
  const background = new THREE.Color(0x365f75), fog = new THREE.FogExp2(0x386074, .0228)
  scene.background = background
  scene.fog = fog
  const rand = stream(197699)
  const port = {
    root, quality, rand, pick: a => a[Math.floor(rand() * a.length)],
    batches: new Map(), lights: [], halos: [], smoke: [], animations: [],
  }
  const f = new Frame(port), art = portArt(quality), shapes = primitives(quality)
  land(f, map, art)
  precinct(f)
  const beacon = lighthouse(f)
  buildDevices(f, map.objects, arch)
  bundle(port, shapes, art.materials)
  art.bake(map, port.lights)
  const lights = illumination(port, art.shared)
  const sky = seaAndSky(port, art.shared, beacon)
  let disposed = false
  function update(dt, time, camera) {
    if (disposed) return
    art.shared.uClock.value = time
    for (const action of port.animations) action(dt, time)
    lights.update(camera)
    sky.update(time, camera)
  }
  update(0, 0, { position: new THREE.Vector3(0, 2, 0) })
  return {
    update,
    dispose() {
      if (disposed) return
      disposed = true
      scene.remove(root)
      if (scene.fog === fog) scene.fog = previous.fog
      if (scene.background === background) scene.background = previous.background
      const geometries = new Set(Object.values(shapes))
      root.traverse(node => {
        if (node.isInstancedMesh) node.dispose()
        if (node.geometry) geometries.add(node.geometry)
      })
      for (const g of geometries) g.dispose()
      sky.dispose()
      lights.dispose()
      art.dispose()
      port.animations.length = 0
      port.batches.clear()
    },
  }
}
