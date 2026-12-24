import * as THREE from 'three'

const PI = Math.PI, TAU = PI * 2, clamp = THREE.MathUtils.clamp
const iron = 0x343e46, black = 0x242d35, steel = 0x687478, copper = 0xab683e, brass = 0xd5a35b
const oak = 0x75503a, dark = 0x47362f, enamel = 0x225052
const gold = 0xffb337, aqua = 0x4affd3, ruby = 0xde2538
const sides = [-1, 1]

function tint(piece, color) {
  const mesh = piece.batch.mesh
  mesh.setColorAt(piece.id, color)
  mesh.instanceColor.needsUpdate = true
}

function rivets(f, radius, y, count, size = .024) {
  for (let i = 0; i < count; i++) {
    const t = TAU * i / count
    f.cyl('metal', brass, Math.cos(t) * radius, y, Math.sin(t) * radius, size, size)
  }
}

function piston(f, x, y, z, height) {
  f.cyl('metal', copper, x, y, z, .072, height)
  for (const s of sides) {
    f.cyl('metal', brass, x, y + s * (height * .5 - .086), z, .092, .086)
    f.cyl('metal', steel, x, y + s * (height * .5 + .043), z, .046, .183)
  }
}

function machine(f, o) {
  const { animations } = f.port
  // A riveted cast-iron bed, boiler, piston housings and two spoked flywheels.
  f.box('metal', black, 0, .106, 0, 1.36, .212, 1.22)
  f.box('metal', brass, 0, .215, 0, 1.32, .04, 1.18)
  f.box('metal', enamel, 0, .52, 0, 1.2, .596, 1.012)
  f.cyl('metal', copper, 0, .876, 0, .451, .532)
  for (const y of [.798, 1.079]) f.cyl('metal', brass, 0, y, 0, .482, .079)
  rivets(f, .429, 1.129, 16)
  const wheels = []
  for (const s of sides) {
    const a = f.at(0, 0, 0, s > 0 ? 0 : PI)
    for (const b of sides) {
      const x = b * .479
      a.box('metal', black, x, .519, .523, .076, .574, .058)
      a.cyl('metal', brass, x, .662, .566, .031, .052, PI / 2)
      a.cyl('metal', brass, x, .351, .566, .031, .052, PI / 2)
      piston(a, x, 1.027, .352, .64)
      a.cyl('metal', copper, x * .77, 1.475, .352, .048, .236, 0, PI / 2)
      a.piece('ball', 'metal', copper, x, 1.475, .352, .055, .055, .055)
    }
    const wheel = a.pivot(-.187, .622, .607)
    wheels.push(wheel)
    wheel.piece('ring', 'metal', copper, 0, 0, 0, .337, .337, .337)
    wheel.piece('hoop', 'metal', brass, 0, 0, .032, .343, .343, .343)
    for (let k = 0; k < 4; k++) wheel.box('metal', brass, 0, 0, 0, .031, .651, .036, 0, 0, k * PI / 4)
    for (let k = 0; k < 14; k++) {
      const t = k * TAU / 14
      wheel.box('metal', steel, Math.sin(t) * .36, Math.cos(t) * .36, -.024, .048, .06, .046, 0, 0, -t)
    }
    wheel.cyl('metal', black, 0, 0, .024, .088, .094, PI / 2)
    wheel.cyl('metal', brass, 0, 0, .079, .046, .056, PI / 2)
    wheel.cyl('metal', dark, 0, -.271, .06, .029, .154, PI / 2)
    a.cyl('metal', black, .267, .768, .535, .146, .123, PI / 2)
    a.cyl('metal', brass, .267, .768, .607, .132, .032, PI / 2)
    a.sign(12, .267, .768, .627, .237, .237)
    for (let i = 0; i < 3; i++) a.box('metal', black, .282, .352 + i * .069, .522, .251, .037, .059)
    a.cyl('metal', copper, .566, .771, 0, .055, .775)
    a.piece('ring', 'metal', copper, .566, 1.121, 0, .21, .21, .21, 0, PI / 2)
  }
  // A ribbed Fresnel optic protected by brass stays, with a hot centre.
  const glass = [], flutes = []
  for (const [y, radius, h] of [[1.175,.362,.099], [1.258,.425,.071], [1.972,.453,.084], [2.061,.351,.076]]) {
    f.cyl('metal', y === 1.175 || y === 2.061 ? black : brass, .001, y, 0, radius, h)
  }
  for (let k = 0; k < 7; k++) {
    const r = .305 + .026 * Math.cos((k - 3) * .82)
    glass.push(f.cyl('lit', gold, 0, 1.343 + k * .09, 0, r, .092))
    flutes.push(f.cyl('lit', 0xffdf83, 0, 1.359 + k * .09, 0, r + .009, .021))
  }
  for (let k = 0; k < 8; k++) {
    const a = f.at(0, 0, 0, TAU * (k + .5) / 8)
    a.cyl('metal', black, 0, 1.621, .372, .022, .653)
    a.cyl('metal', brass, 0, 1.354, .372, .031, .108)
  }
  f.piece('cone', 'metal', 0x765436, 0, 2.125, 0, .421, .278, .421)
  f.cyl('metal', brass, 0, 2.24, 0, .065, .121)
  f.piece('ball', 'metal', brass, 0, 2.308, 0, .056, .057, .056)
  const bulbs = []
  for (let k = 0; k < 12; k++) {
    const a = f.at(0, 0, 0, TAU * k / 12)
    bulbs.push(a.box('lit', 0x593f22, 0, .974, .454, .129, .052, .028))
  }
  const halo = f.glow(0, 1.632, 0, 3.92, gold, .68, o)
  const light = f.light(0, 1.861, 0, gold, 8, 6.5, o)
  const glow = new THREE.Color(), highlight = new THREE.Color(), dim = new THREE.Color(0x5d4024)
  let angle = 0, prev = -1, pose = NaN
  animations.push((dt, time) => {
    const amount = clamp(o.progress || 0, 0, 1), sealed = o.sealed > 0
    const state = o.done ? 14 : sealed ? 13 : Math.floor(amount * 12)
    if (prev !== state) {
      prev = state
      glow.set(o.done ? aqua : sealed ? 0xff472a : gold)
      highlight.set(o.done ? 0xc4fff0 : sealed ? 0xffac60 : 0xffebac)
      halo.color.copy(glow)
      light.color.copy(glow)
      for (const p of glass) tint(p, glow)
      for (const p of flutes) tint(p, highlight)
      for (let k = 0; k < bulbs.length; k++) tint(bulbs[k], k < state ? glow : dim)
    }
    if (o.done) angle += dt * 1.75
    else angle = amount * 18.85
    if (angle !== pose) {
      for (const wheel of wheels) wheel.pose(0, 0, 0, 0, 0, angle)
      pose = angle
    }
    const flicker = Math.sin(time * 8 + o.x) * .039 + Math.sin(time * 17 - o.z) * .019
    halo.strength = (o.done ? .84 : .57 + amount * .21) + flicker
    light.strength = (o.done ? 11.5 : 7.8 + amount * 2.56) * (1 + flicker)
  })
}

function shrine(f, o, arch) {
  const redIron = 0x663139
  for (const [r, y, h] of [[.657,.048,.096], [.602,.128,.084], [.631,2.128,.106], [.578,2.249,.148]]) {
    f.cyl('metal', y < 1 ? black : redIron, 0, y, 0, r, h)
  }
  rivets(f, .554, .171, 12)
  for (const y of [.176, 2.186]) f.piece('hoop', 'lit', ruby, 0, y, 0, .473, .473, .473, PI / 2)
  for (let k = 0; k < 4; k++) {
    const a = f.at(0, 0, 0, k * PI / 2)
    a.box('metal', black, .431, 1.128, .431, .097, 2.108, .097)
    for (const y of [.273, .543, 1.677, 2.04]) a.cyl('metal', 0x975844, .431, y, .431, .086, .099)
    arch(a, 0, 1.635, .431, .422, .496, .057, .053, 'metal', black, 5)
    for (const s of sides) {
      a.beam('metal', iron, [s*.411,.293,.431], [s*.246,.585,.489], .038)
      a.piece('cone', 'metal', redIron, s * .246, .679, .489, .065, .237, .065)
      a.box('metal', redIron, s * .344, 1.017, .449, .034, 1.756, .034)
    }
    a.piece('cone', 'metal', iron, .431, 2.326, .431, .115, .53, .115)
    a.beam('metal', 0x90523d, [.431,2.28,.431], [0,2.923,0], .072)
    a.box('metal', black, 0, 2.135, .633, .267, .267, .066, 0, 0, PI / 4)
    a.box('lit', ruby, 0, 2.136, .671, .137, .137, .048, 0, 0, PI / 4)
    a.piece('ring', 'metal', brass, 0, 1.961, .618, .084, .094, .084)
    // Staggered iron links and a suspended votive stone.
    for (let k = 0; k < 5; k++) a.piece('link', 'metal', 0x967256, .479, 1.878 - k * .101, .479, .032, .072, .039, 0, k % 2 * PI / 2)
    a.piece('chip', 'lit', 0xcd2a34, .479, 1.33, .479, .039, .095, .039)
  }
  f.piece('cone', 'metal', 0x4a3236, 0, 2.551, 0, .588, .539, .588)
  f.piece('ring', 'metal', 0xa06948, 0, 2.894, 0, .176, .201, .176)
  f.piece('chip', 'lit', 0xff3940, 0, 2.879, 0, .068, .123, .068)
  const spell = f.pivot(0, 1.146, 0)
  for (let i = 0; i < 3; i++) spell.piece('hoop', 'lit', ruby, 0, i * .37 - .37, 0, .504, .504, .504, PI / 2 + .17 * (i - 1), PI * i / 3)
  const halo = f.glow(0, 1.333, .024, 3.07, 0xff2436, .28, o)
  const gem = f.glow(0, 2.875, .013, 1.23, 0xff3444, .56, o)
  const light = f.light(0, 1.56, 0, 0xff2f3a, 2.71, 4.12, o)
  let prev
  f.port.animations.push((dt, time) => {
    const held = o.occupant >= 0
    if (held || held !== prev) spell.pose(0, Math.sin(time * 2) * .128, 0, 0, time, 0, held)
    prev = held
    const beat = .91 + .085 * Math.sin(time * (held ? 6 : 2.6) + o.x)
    halo.strength = beat * (held ? .53 : .24)
    gem.strength = beat * (held ? .89 : .53)
    light.strength = beat * (held ? 6.6 : 2.71)
  })
}

function gate(f, o, arch) {
  const w = o.w / 2, upright = w - .329
  for (const s of sides) {
    const x = upright * s
    f.box('brick', 0x884d3a, x, 2.027, 0, .657, 4.054, .788)
    for (const y of [.172, .55, 3.39, 3.81, 4.05]) f.box('stone', 0x797264, x, y, 0, .761, .186, .917)
    f.piece('roof', 'metal', iron, x, 4.52, 0, .489, .799, .536)
    f.piece('cone', 'metal', brass, x, 4.978, 0, .116, .518, .116)
    for (const side of sides) {
      const a = f.at(x, 0, side * .425, side < 0 ? PI : 0)
      a.box('metal', iron, 0, 1.37, 0, .439, .819, .14)
      a.box('metal', brass, 0, 1.37, .081, .374, .692, .061)
      a.box('metal', black, 0, 1.34, .126, .12, .501, .034)
      a.cyl('metal', copper, 0, 1.281, .214, .043, .262, PI / 2)
      a.piece('ball', 'metal', 0x914136, 0, 1.281, .356, .079, .079, .079)
      a.box('metal', iron, 0, 2.753, .024, .271, .532, .127)
      a.cyl('lit', 0xffc577, 0, 2.771, .191, .116, .348)
      a.piece('cone', 'metal', iron, 0, 3.01, .191, .181, .167, .181)
      a.glow(0, 2.77, .21, 1.84, 0xffb459, .52)
    }
    f.light(x, 2.49, .788, 0xffb563, 4.67, 5)
  }
  f.box('metal', iron, 0, 3.47, 0, o.w - .69, .397, .585)
  arch(f, 0, 3.655, 0, upright, 1.21, .137, .312, 'metal', iron, 9)
  for (let i = -8; i <= 8; i++) {
    const x = i * .251, h = Math.sqrt(1 - Math.abs(x) / upright) * 1.21
    f.box('metal', iron, x, 3.544 + h / 2, 0, .041, h + .13, .041)
  }
  // The portcullis travels in exposed guides, up between the pulley drums.
  const span = o.w - 1.33
  for (const s of sides) {
    const x = s * (span / 2 + .061)
    f.box('metal', black, x, 3.476, -.132, .118, 6.91, .143)
    f.box('metal', steel, x, 5.437, .041, .066, 2.854, .064)
    f.beam('metal', iron, [x,5.793,-.119], [x - s * .913,6.707,-.119], .093)
    f.piece('ring', 'metal', brass, x, 6.668, .08, .263, .263, .263)
    for (let i = 0; i < 4; i++) f.box('metal', brass, x, 6.668, .08, .035, .527, .05, 0, 0, i * PI / 4)
    f.cyl('metal', copper, x, 6.668, .112, .089, .151, PI / 2)
  }
  f.box('metal', iron, 0, 6.72, -.166, o.w - .94, .157, .186)
  f.box('metal', iron, 0, 6.923, -.166, o.w - .75, .074, .205)
  const door = f.pivot(0, 0, 0)
  for (let k = 0; k < 15; k++) {
    const x = span * (k - 7) / 15
    door.box('metal', iron, x, 1.725, 0, .081, 3.45, .095)
    door.box('timber', k % 2 ? dark : oak, x, .489, 0, span / 15 - .011, .944, .097)
    door.piece('cone', 'metal', brass, x, 3.114, 0, .085, .284, .085)
  }
  for (const y of [.117, .92, 1.913, 2.782]) door.box('metal', black, 0, y, 0, span, .135, .179)
  for (const s of sides) {
    door.beam('metal', iron, [0,.867,.061], [s * span / 2,2.749,.061], .092)
    door.cyl('metal', steel, (span / 2 + .034) * s, 1.708, 0, .059, 3.416)
  }
  const markers = []
  for (const s of sides) {
    const a = f.at(0, 0, 0, s < 0 ? PI : 0)
    a.box('metal', brass, 0, 3.667, .259, 2.66, .599, .115)
    a.sign(o.z < 0 ? 5 : 6, 0, 3.667, .331, 2.558, .53)
    for (let n = -2; n <= 2; n++) markers.push(a.box('lit', 0x583a21, n * .497, 3.256, .322, .434, .097, .098))
  }
  const halo = f.glow(0, 3.26, .51, 4.45, aqua, 0, o)
  const color = new THREE.Color(), off = new THREE.Color(0x573629)
  let last = -1, prev = -1
  f.port.animations.push((dt, time) => {
    const amount = o.done ? 1 : clamp(o.progress || 0, 0, 1)
    if (prev !== amount) door.pose(0, amount * 3.42, 0)
    prev = amount
    const step = o.done ? 7 : o.active ? 1 + Math.floor(amount * 5) : 0
    if (last !== step) {
      last = step
      color.set(o.done ? aqua : gold)
      for (let i = 0; i < markers.length; i++) tint(markers[i], i % 5 < step ? color : off)
      halo.color.copy(color)
    }
    halo.strength = o.done ? .64 : o.active ? .314 + .066 * Math.sin(time * 3) : 0
  })
}

function hatch(f, o) {
  f.cyl('metal', black, 0, .021, 0, .849, .042)
  f.cyl('metal', steel, 0, .051, 0, .821, .054)
  const pool = f.cyl('well', 0x0c1b1e, 0, .083, 0, .693, .012)
  rivets(f, .772, .083, 20, .031)
  f.piece('hoop', 'metal', brass, 0, .089, 0, .693, .693, .693, PI / 2)
  const hatch = f.pivot(0, .127, -.684)
  hatch.cyl('metal', 0x374749, 0, 0, .684, .671, .079)
  hatch.piece('hoop', 'metal', copper, 0, -.043, .684, .581, .581, .581, PI / 2)
  for (let i = 0; i < 4; i++) hatch.box('metal', black, 0, -.061, .684, .038, .041, 1.147, 0, PI / 4 * i)
  hatch.cyl('metal', brass, 0, -.084, .684, .118, .035)
  for (const s of sides) f.cyl('metal', copper, s * .228, .1, -.657, .077, .195, 0, PI / 2)
  for (let i = -3; i <= 3; i++) {
    const x = i * .163
    hatch.box('metal', black, x, .047, .684, .065, .031, 2 * Math.sqrt(.607 ** 2 - x ** 2))
  }
  hatch.piece('ring', 'metal', brass, 0, .095, 1.025, .137, .137, .137, PI / 2)
  const halo = f.glow(0, .317, 0, 3.54, aqua, 0, o)
  const light = f.light(0, .782, 0, aqua, 0, 3.63, o)
  const color = new THREE.Color()
  let prev
  f.port.animations.push((dt, time) => {
    const open = !!o.active
    if (prev !== open) {
      hatch.pose(0, 0, 0, open ? -1.69 : 0)
      tint(pool, color.set(open ? 0x35c9a3 : 0x0c1b1e))
      prev = open
    }
    halo.strength = open ? .52 + .086 * Math.sin(time * 2.5) : 0
    light.strength = open ? 6 : 0
  })
}

function chest(f, o) {
  f.box('timber', 0x3c2d27, 0, .244, 0, 1.138, .461, .735)
  f.box('metal', black, 0, .473, 0, 1.112, .02, .708)
  const top = f.pivot(0, .495, -.374)
  for (const s of sides) {
    f.box('metal', brass, 0, .452, s * .382, 1.18, .065, .038)
    f.box('metal', brass, 0, .063, s * .38, 1.192, .073, .039)
    f.box('metal', copper, .452 * s, .247, 0, .09, .477, .795)
    f.piece('ring', 'metal', brass, .578 * s, .242, 0, .097, .088, .112, 0, PI / 2)
    top.box('metal', brass, .452 * s, .088, .374, .091, .213, .792)
    top.box('metal', brass, 0, .088, .374 + s * .376, 1.152, .134, .039)
  }
  top.box('timber', oak, 0, .079, .374, 1.153, .185, .746)
  top.box('metal', brass, 0, .069, .748, .19, .232, .074)
  top.box('metal', black, 0, .023, .792, .068, .079, .017)
  top.at(0, .182, .374, 0, -PI / 2).sign(15, 0, 0, 0, .435, .435)
  const latch = f.box('lit', gold, 0, .358, .401, .161, .109, .044)
  const halo = f.glow(0, .394, .423, 1.042, gold, .34, o)
  let prev
  f.port.animations.push(() => {
    const open = !!o.used
    if (open === prev) return
    prev = open
    top.pose(0, 0, 0, open ? -1.803 : 0)
    tint(latch, new THREE.Color(open ? 0x544235 : gold))
    halo.strength = open ? 0 : .34
  })
}

function locker(f) {
  const green = 0x35585a
  f.box('timber', 0x364844, 0, 1.108, 0, 1.246, 2.216, 1.016)
  for (const y of [.137, 2.163]) f.box('timber', dark, 0, y, 0, 1.315, .184, 1.123)
  f.box('metal', 0x526364, 0, 2.285, 0, 1.338, .086, 1.131)
  for (const s of sides) {
    const x = s * .299
    f.box('timber', green, x, 1.134, .509, .568, 1.888, .073)
    for (const b of sides) f.box('timber', 0x597571, x + b * .249, 1.155, .552, .054, 1.803, .048)
    for (const y of [.309, 1.519, 1.97]) f.box('timber', 0x496563, x, y, .564, .541, .097, .036)
    f.box('metal', black, x, 1.746, .556, .392, .335, .03)
    for (let n = 0; n < 5; n++) f.box('metal', green, x, 1.609 + n * .066, .582, .414, .045, .051, .48)
    f.box('metal', brass, s * .135, 1.051, .58, .103, .273, .037)
    f.cyl('metal', brass, s * .135, 1.092, .638, .027, .187)
    for (const y of [.524, 1.423, 1.872]) f.box('metal', iron, s * .581, y, .566, .139, .087, .054)
    for (const z of [-.436, .436]) f.box('timber', dark, s * .622, 1.116, z, .045, 1.987, .092)
  }
  f.sign(15, 0, 2.161, .567, .19, .19)
}

function windowWall(f, o, arch) {
  const w = Math.max(o.w, o.d)
  f.box('brick', 0x894e3d, 0, .43, 0, w - .04, .86, .377)
  f.box('stone', 0x8f887b, 0, .882, 0, w, .138, .468)
  f.box('timber', 0xa27a54, 0, .971, 0, w, .081, .48)
  for (const s of sides) {
    const x = s * (w / 2 - .166)
    f.box('timber', dark, x, 1.338, 0, .248, 2.675, .442)
    for (const y of [.397, 1.127, 2.239]) f.box('metal', iron, x, y, 0, .27, .097, .466)
    f.beam('timber', oak, [x,2.068,0], [x - s * .461,2.633,0], .105, .138)
    f.box('metal', brass, s * .961, .977, 0, .094, .1, .503)
    f.box('lit', 0xc1863b, s * 1.189, .884, 0, .174, .052, .487)
  }
  f.box('timber', dark, 0, 2.693, 0, w, .168, .317)
  arch(f, 0, 2.442, 0, w / 2 - .214, .286, .06, .072, 'metal', brass, 5)
}

function pallet(f, o) {
  const w = Math.max(o.w, o.d), a = f.pivot(0, 0, 0)
  const blue = [0x296987, 0x307ba0, 0x34789a, 0x276689]
  for (let i = 0; i < 4; i++) a.box('timber', blue[i], 0, (i - 1.5) * .244, 0, w - .031, .234, .126)
  for (const s of sides) {
    const face = a.at(0, 0, 0, s < 0 ? PI : 0)
    for (const b of sides) {
      const x = b * (w / 2 - .326)
      face.box('timber', 0x864b33, x, 0, .121, .202, 1.013, .108)
      for (const y of [-.37,.37]) {
        face.box('metal', brass, x, y, .195, .224, .117, .051)
        face.cyl('metal', black, x, y, .222, .034, .027, PI / 2)
      }
      face.box('timber', 0xdba849, b * (w / 2 - .623), 0, .074, .103, .967, .022, 0, 0, -.293)
    }
    face.sign(14, 0, 0, .082, 1.284, .489)
    face.beam('timber', oak, [-1.269,-.408,.124], [1.27,.417,.124], .077, .076)
  }
  let last = -1
  f.port.animations.push(() => {
    const state = o.broken ? 2 : o.used ? 1 : 0
    if (state === last) return
    last = state
    if (state === 0) a.pose(.534 - w / 2, w / 2 + .016, 0, 0, 0, PI / 2 - .051)
    else a.pose(0, .517, 0, 0, 0, 0, state !== 2)
  })
}

export function buildDevices(root, objects, arch) {
  const builders = { lamp: machine, shrine, gate, hatch, chest, locker, window: windowWall, pallet }
  for (const o of objects) {
    const yaw = o.axis === 'z' ? -PI / 2 : o.kind === 'gate' && o.z > 0 ? PI : 0
    builders[o.kind]?.(root.at(o.x, 0, o.z, yaw), o, arch)
  }
}
