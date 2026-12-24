import * as THREE from 'three'

// Textures are generated once per port. All of the masonry, roofs and timber use
// the same packing: luminance, two height derivatives, exposed surface / joints.
// This also works without a DOM, e.g. when checking the scene from Node.
export function stream(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) | 0
    return (seed >>> 0) / 4294967296
  }
}

const sat = x => Math.max(0, Math.min(1, x))
const fract = x => x - Math.floor(x)
const shuffle = (x, y) => {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263)
  n = Math.imul(n ^ (n >>> 13), 1274126177)
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296
}

function tile(data, w, h, format = THREE.RGBAFormat) {
  const t = new THREE.DataTexture(data, w, h, format)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.magFilter = THREE.LinearFilter
  t.minFilter = THREE.LinearMipmapLinearFilter
  t.generateMipmaps = true
  t.needsUpdate = true
  return t
}

function grainField() {
  const rand = stream(8658739)
  const data = Uint8Array.from({ length: 256 * 256 }, () => 256 * rand())
  const at = (x, y, mask) => data[(x & mask) + ((y & mask) << 8)]
  function sample(x, y, size) {
    const i = Math.floor(x), j = Math.floor(y), m = size - 1
    const u = x - i, v = y - j
    return ((at(i, j, m) * (1 - u) + at(i + 1, j, m) * u) * (1 - v) +
      (at(i, j + 1, m) * (1 - u) + at(i + 1, j + 1, m) * u) * v) / 255
  }
  return { texture: tile(data, 256, 256, THREE.RedFormat), sample }
}

function relief(kind, size, noise, quality) {
  const rand = stream(19351)
  const bytes = new Uint8Array(size * size * 4)
  const height = new Float32Array(size * size)
  const wood = kind === 'timber', slate = kind === 'slate', stone = kind === 'causeway'
  const cols = stone ? 10 : slate ? 8 : 9, rows = stone ? 18 : slate ? 10 : 18
  for (let j = 0, k = 0; j < size; j++) {
    for (let i = 0; i < size; i++, k++) {
      const u = i / size, v = j / size
      const coarse = noise(u * 8, v * 8, 8) - .5
      const medium = noise(u * 32, v * 32, 32) - .5
      const fine = noise(u * 128, v * 128, 128) - .5
      const dust = rand() - .5
      let shade, face
      if (wood) {
        // Irregular annual rings bent around knots, salt deposits and splits.
        const x = u * 3, y = v * 4, row = Math.floor(y), cell = Math.floor(x)
        const dx = (fract(x) - .5) * 4, dy = fract(y) - .5
        const knot = Math.exp(-5 * (dx * dx + dy * dy)) * shuffle(cell, row)
        const vein = v + .017 * coarse + .003 * medium + knot * dy * .22
        const line = noise(u * 7.0 + medium * .1, vein * 256, 256)
        const ripple = Math.sin(vein * 753.982 + medium * 2 + line * 3)
        const split = sat((line - .73) * 8) * sat(.48 + coarse * 2 + fine)
        face = 1 - split
        shade = .48 + coarse * .21 + medium * .13 + fine * .08 + dust * .14 + line * .17 + ripple * .062 - split * .34 - knot * .27
        height[k] = (.65 * line + .17 * ripple + .17 * dust + .3 * coarse - split * .6) * .45
      } else {
        const warp = (coarse * .042 + medium * .025 + fine * .01 + dust * .004) * (stone ? 2 : slate ? .18 : 1)
        const y = v * rows + warp, row = Math.floor(y), r = (row + rows) % rows
        const x = u * cols + .5 * (row & 1) + warp + (stone ? shuffle(12, r) * .48 : 0)
        const col = Math.floor(x), c = (col + cols) % cols
        const seed = shuffle(c, r)
        const a = Math.abs(fract(x) - .5) * (rows / cols), b = fract(y)
        const round = stone ? .14 + seed * .14 : slate ? .21 : .04 + seed * .045
        const qx = a - .5 * rows / cols + round, qy = Math.abs(b - .5) - .5 + round
        const sdf = round - Math.sqrt(Math.max(0, qx) ** 2 + Math.max(0, qy) ** 2) - Math.min(0, Math.max(qx, qy))
        const edge = sdf - (stone ? .019 : slate ? .008 : .038)
        face = sat(edge * (stone ? 16 : 25))
        const bevel = sat(edge * (stone ? 6 : 12))
        const scar = sat((medium * .66 + fine * .41 + dust * .24 - .27) * 6)
        const grit = coarse * .16 + medium * .15 + fine * .14 + dust * .21 - scar * .13
        const pigment = .465 + (seed - .4) * (stone ? .23 : .3) + grit + bevel * .07
        shade = .19 + grit * .5 + face * (pigment - .19 - grit * .5) + (face - bevel) * .18
        if (slate) shade *= .83 + .26 * (1 - b)
        height[k] = bevel * .62 + face * (.22 + seed * .07 + (slate ? (1 - b) * .36 : 0)) + grit * (stone ? .48 : .34)
      }
      bytes[4 * k] = sat(shade) * 255
      bytes[4 * k + 3] = sat(face) * 255
    }
  }
  const slope = (wood ? .56 : .85) * (size / 512)
  for (let j = 0, k = 0; j < size; j++) {
    for (let i = 0; i < size; i++, k++) {
      const du = height[k + (i === 0 ? size - 1 : -1)] - height[k + (i === size - 1 ? 1 - size : 1)]
      const dv = height[(k + height.length - size) % height.length] - height[(k + size) % height.length]
      bytes[4 * k + 1] = sat(.5 + du * slope) * 255
      bytes[4 * k + 2] = sat(.5 + dv * slope) * 255
    }
  }
  const map = tile(bytes, size, size)
  map.anisotropy = [1, 4, 8][quality]
  return map
}

// Ground cache: soft grounding shadows, height for short reflection rays, and
// two baked light channels for permanent (gas and votive) lights. No render pass.
function groundCache(map, lamps, quality) {
  const size = quality === 0 ? 256 : 512, step = 64 / size
  const data = new Uint8Array(size * size * 4)
  for (let k = 0; k < data.length; k += 4) data[k] = 255
  function stamp(x, z, w, d, pad, draw) {
    const u = x + 32, v = z + 32, du = w / 2 + pad, dv = d / 2 + pad
    const x0 = Math.max(0, Math.floor((u - du) / step)), x1 = Math.min(size, (u + du) / step)
    const z0 = Math.max(0, Math.floor((v - dv) / step)), z1 = Math.min(size, (v + dv) / step)
    for (let j = z0; j < z1; j++) {
      for (let i = x0; i < x1; i++) {
        const a = Math.abs((i + .5) * step - u) - w / 2, b = Math.abs((j + .5) * step - v) - d / 2
        const r = Math.sqrt(Math.max(a, 0) ** 2 + Math.max(b, 0) ** 2)
        draw((j * size + i) * 4, r)
      }
    }
  }
  for (const b of [...map.walls, ...map.objects]) {
    if (b.kind === 'pallet' || b.kind === 'hatch') continue
    const h = b.h ?? (b.kind === 'gate' ? 4 : b.kind === 'window' || b.kind === 'chest' ? 1 : 2)
    stamp(b.x, b.z, b.w, b.d, 2.5, (k, r) => {
      data[k] *= 1 - .53 * Math.exp(-5.7 * r) - .28 * Math.exp(-r * 3 / Math.sqrt(h))
      if (r === 0) data[k + 1] = Math.min(255, 28 * h)
    })
  }
  for (const light of lamps) {
    if (light.object?.kind === 'lamp' || light.object?.kind === 'hatch') continue
    const { x, z } = light.position, red = light.object?.kind === 'shrine'
    const radius = red ? 2.3 : 4
    stamp(x, z, 0, 0, radius, (k, r) => {
      const q = k + (red ? 3 : 2)
      data[q] = Math.max(data[q], Math.max(0, 1 - r / radius) ** 2 * 255)
    })
  }
  const t = tile(data, size, size)
  t.wrapT = t.wrapS = THREE.ClampToEdgeWrapping
  return t
}

// A small hand-lettered atlas for enamel signs, crate stencils and the dials.
// Keeping the artwork here avoids asynchronous image/font loads during a round.
function enamel() {
  if (typeof document === 'undefined') return tile(new Uint8Array([160, 140, 100, 255]), 1, 1)
  const canvas = document.createElement('canvas')
  canvas.width = 2048
  canvas.height = 1024
  const c = canvas.getContext('2d')
  const rand = stream(37390)
  const names = ['CUSTOM HOUSE', 'THE SALT MILL', 'OLD CHANDLERY', 'FOUNDRY', 'PILOT  OFFICE', 'NORTH  LOCK', 'SOUTH  LOCK', 'TIDE  WATCH', 'QUAY  IV', 'FOG  BELL', 'PIER  IX', 'Nº  176']
  const gold = '#edcd87'
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  for (let i = 0; i < 16; i++) {
    c.save()
    c.translate((i % 4) * 512 + 256, Math.floor(i / 4) * 256 + 128)
    c.beginPath(); c.rect(-256, -128, 512, 256); c.clip()
    if (i < names.length) {
      c.fillStyle = i === 3 || i === 9 ? '#5a281a' : '#142931'
      c.fillRect(-256, -128, 512, 256)
      c.strokeStyle = c.fillStyle = gold
      for (const n of [11, 20]) {
        c.lineWidth = n === 11 ? 4 : 2
        c.strokeRect(n - 256, n - 128, 512 - n * 2, 256 - n * 2)
      }
      for (const x of [-214, 214]) for (const y of [-86, 86]) {
        c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill()
      }
      c.font = 'bold 60px Georgia, serif'
      c.fillText(names[i], 0, 5, 434)
      c.font = 'bold 22px Georgia, serif'
      c.fillText('M A R I N E   •   1 8 7 6', 0, 73)
      c.fillText('—   ' + (i < 5 ? 'P O R T   A U T H O R I T Y' : 'H A R B O U R   W O R K S') + '   —', 0, -66, 370)
      for (let n = 0; n < 3200; n++) {
        c.fillStyle = rand() > .5 ? '#110b0960' : '#dccca722'
        c.fillRect(rand() * 512 - 256, rand() * 256 - 128, 1 + rand() * 4, .5 + rand() * 2)
      }
    } else if (i === 12) {
      c.scale(2, 1)
      c.beginPath(); c.arc(0, 0, 120, 0, 7); c.fillStyle = '#ebd69e'; c.fill()
      c.fillStyle = '#32231d'
      for (let j = 0; j < 36; j++) {
        c.fillRect(-2, -112, 4, j % 3 === 0 ? 25 : 13)
        c.rotate(Math.PI / 18)
      }
      c.beginPath(); c.arc(0, 0, 13, 0, 7); c.fill()
      c.rotate(.7); c.fillRect(-4, -88, 8, 100)
    } else if (i === 13) {
      c.fillStyle = '#efd9a5'
      c.font = 'bold 102px Georgia, serif'; c.fillText('H • M', 0, -40)
      c.font = 'bold 50px Georgia, serif'; c.fillText('N°  04 — SALT', 0, 55)
      c.strokeStyle = c.fillStyle; c.lineWidth = 10; c.strokeRect(-245, -117, 490, 234)
    } else if (i === 14) {
      c.fillStyle = '#f0cc72'
      for (const x of [-185, -62, 61, 184]) {
        c.beginPath(); c.moveTo(x - 52, 110); c.lineTo(x + 18, 0); c.lineTo(x - 52, -110)
        c.lineTo(x + 5, -110); c.lineTo(x + 75, 0); c.lineTo(x + 5, 110); c.fill()
      }
    } else {
      c.scale(2, 1); c.strokeStyle = c.fillStyle = gold; c.lineWidth = 7
      c.beginPath(); c.arc(0, 0, 92, 0, 7); c.stroke()
      for (let n = 0; n < 8; n++) {
        c.beginPath(); c.moveTo(0, -123); c.lineTo(25, 0); c.lineTo(0, -12); c.fill()
        c.rotate(Math.PI / 4)
      }
    }
    c.restore()
  }
  const t = new THREE.CanvasTexture(canvas)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  return t
}

const frameNormals = /* glsl */ `
  mat3 surfaceFrame(vec3 N, vec3 p, vec2 st) {
    vec3 dx = dFdx(p), dy = dFdy(p);
    vec2 a = dFdx(st), b = dFdy(st);
    vec3 x = cross(dy, N), y = cross(N, dx);
    vec3 T = x * a.x + y * b.x, B = x * a.y + y * b.y;
    float inv = inversesqrt(max(max(dot(T,T), dot(B,B)), 1.e-18));
    return mat3(T * inv, B * inv, N);
  }
`

const pavementColor = /* glsl */ `
  vec2 xz = vPort.xz;
  vec2 border = abs(xz);
  float deck = step(27.85, max(border.x, border.y));
  vec2 st = (border.x > border.y ? xz : xz.yx);
  vec2 weather = texture2D(uGrain, xz * .0034).rr - .5;
  vec2 street = (xz + .051 * weather) / 4.8;
  vec2 plank = st / vec2(3.7, 1.15);
  vec4 rock = texture2D(uRelief, street), board = texture2D(uBoard, plank);
  vec4 relief = mix(rock, board, deck);
  vec2 cell = st * vec2(.375, 3.75);
  cell.x += mod(floor(cell.y), 3.) * .333;
  vec2 ends = min(fract(cell), 1. - fract(cell));
  float seam = min(ends.x * 10., ends.y);
  float seamMask = smoothstep(.005, .045 + fwidth(cell.y) * .5, seam);
  float pin = length((ends - vec2(.032,.22)) * vec2(10.,1.));
  float rivet = (1. - smoothstep(.032, .073, pin)) * (1. - smoothstep(.04,.18, fwidth(cell.y)));
  float boardTint = fract(sin(dot(mod(floor(cell), 37.), vec2(15.71, 2.39))) * 539.39);
  float patches = texture2D(uGrain, xz * .0015).r;
  float mottle = texture2D(uGrain, xz * .006).r;
  float grit = texture2D(uGrain, xz * .072).r;
  float pool = .62 * patches + .25 * mottle + .13 * grit;
  float wet = smoothstep(.53,.70, pool + (1.-rock.a) * .066);
  float mirror = smoothstep(.613,.69,pool + (1.-rock.a) * .035) * (1. - deck);
  vec4 cache = texture2D(uCache, xz / 64. + .5);
  vec3 paving = mix(vec3(.10,.128,.15), vec3(.174,.176,.171), patches);
  vec3 wharf = mix(vec3(.114,.077,.056), vec3(.242,.187,.143), boardTint) * (.31 + .69 * seamMask) - rivet * .077;
  diffuseColor.rgb = mix(paving, wharf, deck) * pow(max(.04,relief.r * 1.8),1.52);
  diffuseColor.rgb *= (.52 + .37*mottle + .27*grit) * (1. - .31*wet) * cache.r;
  // Coal dust, mortar spalls and lichen gather where the paving meets a wall.
  float moss = smoothstep(.46,.73, .28*patches + .19*grit + .26*mottle + .68*(1.-cache.r));
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.045,.056,.023) * (.5 + grit), moss * .64 * (1. - deck));
  vec2 detailUV = mix(street, plank, deck);
  vec2 slope = (relief.gb - .5) * mix(1.12,.88, deck);
  slope.y += (1. - seamMask) * .27 * sign(.5 - fract(cell.y)) * deck;
  slope = mix(slope, vec2(0.), mirror * .94);
  vec2 drizzle = texture2D(uGrain, xz * .023 + vec2(uClock*.003, 0.)).rr - .5;
  slope += drizzle * (.014 + .053 * mirror) * vec2(.48,1.);
  #if PORT_DETAIL > 0
    vec2 rippleCell = xz * 2.37;
    float start = texture2D(uGrain, (floor(rippleCell) + .5) / 256.).r;
    float age = fract(uClock * 1.38 + start * 9.);
    vec2 offset = fract(rippleCell) - .5;
    float ring = length(offset) - age * .46;
    slope += offset * sin(69. * ring) * exp(-26. * abs(ring)) * (1. - age) * .38 * mirror;
  #endif
`

const puddleLight = /* glsl */ `
  vec3 V = normalize(cameraPosition - vPort);
  vec3 R = reflect(-V, inverseTransformDirection(normal, viewMatrix));
  float fresnel = pow(1. - clamp(V.y, 0., 1.), 3.);
  float sky = 1.;
  #if PORT_DETAIL > 0
    // Short screen-independent reflections of walls interrupt the sky in puddles.
    if (wet > .15) {
      for (int i = 1; i <= 5; ++i) {
        float s = .46 * float(i*i);
        float h = texture2D(uCache,(xz + R.xz * s) / 64. + .5).g * 9.;
        sky *= 1. - .77 * smoothstep(.035,.34,h - s * max(.02,R.y));
      }
    }
  #endif
  float glint = pow(max(0., dot(R, normalize(vec3(-.38,.335,-1.)))), 66.);
  vec3 shine = vec3(.057,.134,.188) * (.54 + fresnel * .84) + glint * vec3(.39,.66,.84);
  outgoingLight += shine * (.057 + .44*wet + .49*mirror) * sky * cache.r;
  outgoingLight += (vec3(.236,.085,.02)*cache.b + vec3(.176,.006,.013)*cache.a) * (.4 + relief.r) * cache.r;
  // The nearest lanterns get broken, elongated glints on the wet stones.
  for (int i = 0; i < PORT_GLINTS; ++i) {
    vec3 d = uShimmer[i].xyz - vPort;
    float inv = 1. / (1. + dot(d,d)*.23);
    float fit = pow(max(0.,dot(normalize(d),R)), 52.);
    outgoingLight += uHue[i] * (fit * (.055 + .87*wet) + .013) * inv * cache.r;
  }
`

function litSurface(kind, maps, shared, quality) {
  const street = kind === 'causeway', wood = kind === 'timber', metal = kind === 'metal'
  const textured = !!maps[kind]
  const material = new THREE.MeshPhongMaterial({
    specular: metal ? 0x626269 : street ? 0x303742 : 0x22262b,
    shininess: metal ? 48 : street ? 34 : 17,
    name: `Harbor / ${kind}`,
  })
  material.customProgramCacheKey = () => `quay-${kind}-${quality}`
  material.defines = { PORT_DETAIL: quality, PORT_GLINTS: shared.uHue.value.length }
  material.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, shared, { uRelief: { value: maps[kind] }, uBoard: { value: maps.timber } })
    shader.vertexShader = `varying vec3 vPort; varying vec2 vCell; varying vec4 vEdge;\n` + shader.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      vec4 portPoint = vec4(position, 1.);
      vec3 dims = vec3(1.);
      #ifdef USE_INSTANCING
        portPoint = instanceMatrix * portPoint;
        dims = vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
      #endif
      vPort = (modelMatrix * portPoint).xyz;
      vec2 span = abs(normal.y) > .7 ? dims.xz : (abs(normal.x) > .7 ? dims.zy : dims.xy);
      vEdge = vec4(uv, 1.-uv) * span.xyxy;
      vec2 cell = uv * span;
      ${wood ? 'if (span.y > span.x) cell = cell.yx;' : ''}
      vCell = cell / ${wood ? 'vec2(3.25, .96)' : kind === 'slate' ? 'vec2(2.42,1.85)' : 'vec2(3.18,3.18)'};
      ${wood ? 'vCell += fract(vec2(instanceMatrix[3].x * 3.71 + instanceMatrix[3].z * 1.87, instanceMatrix[3].y * 2.14 + instanceMatrix[3].x * 6.33 + instanceMatrix[3].z * .75));' : ''}
    `)
    shader.fragmentShader = /* glsl */ `
      varying vec3 vPort; varying vec2 vCell; varying vec4 vEdge;
      uniform sampler2D uGrain, uCache, uRelief, uBoard;
      uniform float uClock;
      uniform vec4 uShimmer[PORT_GLINTS];
      uniform vec3 uHue[PORT_GLINTS];
      ${frameNormals}
    ` + shader.fragmentShader.replace('#include <color_fragment>', `
      #include <color_fragment>
      ${street ? pavementColor : /* glsl */ `
        vec2 streak = vec2(vPort.x + vPort.z*.867, vPort.y + (vPort.z-vPort.x)*.39);
        float wear = texture2D(uGrain,streak * vec2(.054,.013)).r;
        float pock = texture2D(uGrain,streak * .205).r;
        float grime = texture2D(uGrain,streak * .004).r;
        float low = 1. - smoothstep(-.05,.82, vPort.y - .34*grime);
        float border = min(min(vEdge.x, vEdge.y), min(vEdge.z, vEdge.w));
        float rim = 1. - smoothstep(0.,.016, border);
        vec2 detailUV = vCell;
        ${textured ? `
          vec4 relief = texture2D(uRelief,detailUV);
          diffuseColor.rgb *= max(.03,relief.r * 1.85);
          ${wood ? '' : 'diffuseColor.rgb = mix(vec3(.033,.033,.032), diffuseColor.rgb, .47+.53*relief.a);'}
          vec2 slope = (relief.gb - .5) * ${wood ? '.91' : '1.34'};
        ` : `vec2 slope = vec2(pock - .5, wear - .5)*.12;`}
        diffuseColor.rgb *= (.64 + wear * .31 + pock * .27 + grime * .16) * (1. - .47*low);
        diffuseColor.rgb += rim * (.002 + pock * .03);
        ${metal ? 'diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.133,.049,.021),smoothstep(.75,.95,wear*.45+pock*.55)*.68);' : ''}
      `}
    `).replace('#include <normal_fragment_maps>', `
      normal = normalize(surfaceFrame(normal, -vViewPosition, detailUV) * vec3(slope,1.));
      ${street ? 'specularStrength *= (.25 + .74*wet) * cache.r;' : 'specularStrength *= .42 + wear * .82;'}
    `).replace('#include <opaque_fragment>', `${street ? puddleLight : ''}\n#include <opaque_fragment>`)
  }
  return material
}

function wellSurface(shared) {
  const m = new THREE.MeshBasicMaterial()
  m.customProgramCacheKey = () => 'tide-well'
  m.onBeforeCompile = shader => {
    shader.uniforms.uClock = shared.uClock
    shader.uniforms.uGrain = shared.uGrain
    shader.vertexShader = 'varying vec2 vWell;\n' + shader.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      vWell = position.xz;
    `)
    shader.fragmentShader = 'uniform sampler2D uGrain; uniform float uClock; varying vec2 vWell;\n' + shader.fragmentShader.replace('#include <opaque_fragment>', `
      float r = length(vWell);
      float a = atan(vWell.y,vWell.x) + r * 4. - uClock * 1.16;
      vec2 p = vec2(cos(a),sin(a))*r;
      float tide = texture2D(uGrain, p*.055 + uClock*.009).r;
      float curl = sin(r*23. + tide*3.7 + uClock*2.4) * .5 + .5;
      float vortex = .022 + smoothstep(.07,.85,r) * (.11 + .42*curl + .51*tide);
      float lip = smoothstep(.84,.94,r);
      outgoingLight *= vortex + .79*lip;
      #include <opaque_fragment>
    `)
  }
  return m
}

function windowGlass(texture) {
  const m = new THREE.MeshBasicMaterial()
  m.customProgramCacheKey = () => 'leaded-panes'
  m.onBeforeCompile = shader => {
    shader.uniforms.uGrain = { value: texture }
    shader.vertexShader = 'varying vec3 vPane;\n' + shader.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      vPane = vec3(uv, instanceMatrix[3].x * 13. + instanceMatrix[3].z * 9.);
    `)
    shader.fragmentShader = 'uniform sampler2D uGrain; varying vec3 vPane;\n' + shader.fragmentShader.replace('#include <opaque_fragment>', `
      vec2 p = vPane.xy;
      float f = vPane.z;
      float dust = texture2D(uGrain,p * vec2(.35,.63) + f).r;
      float gauze = texture2D(uGrain,p * vec2(.051,.009) + f).r;
      float falloff = 1. - smoothstep(.09,.72,length(p - vec2(.48,.39)));
      float curtain = smoothstep(.47,.58, gauze*.3 + abs(p.x - .5));
      outgoingLight *= (.38 + .59 * falloff + .21*dust + .21*gauze) * (1. - .46*curtain);
      outgoingLight *= mix(vec3(1.,.56,.37),vec3(1.,1.08,1.32),falloff);
      #include <opaque_fragment>
    `)
  }
  return m
}

// Keep the silhouettes of the far shore distinct from the play-space fog.
function distant(windows) {
  const mat = new THREE.MeshBasicMaterial({ fog: false })
  mat.customProgramCacheKey = () => `shore-${windows}`
  mat.onBeforeCompile = shader => {
    shader.vertexShader = 'varying vec2 vShore;\n' + shader.vertexShader.replace('#include <project_vertex>', `
      #include <project_vertex>
      vShore = vec2(length(mvPosition.xyz), (modelMatrix * instanceMatrix * vec4(position,1.)).y);
    `)
    shader.fragmentShader = 'varying vec2 vShore;\n' + shader.fragmentShader.replace('#include <opaque_fragment>', `
      float h = vShore.y;
      float air = (1. - exp(-.000155 * vShore.x * vShore.x)) * (1. - smoothstep(1., 19., h)*.31);
      ${windows ? 'air *= .73;' : 'outgoingLight *= .65 + .3*smoothstep(-1.,22.,h);'}
      outgoingLight = mix(outgoingLight,vec3(.047,.118,.16),air);
      #include <opaque_fragment>
    `)
  }
  return mat
}

export function portArt(quality) {
  const { texture, sample } = grainField()
  const maps = { noise: texture, enamel: enamel() }
  for (const type of ['timber', 'brick', 'slate', 'causeway']) {
    const size = type === 'causeway' && quality === 2 ? 1024 : quality === 0 && type === 'slate' ? 256 : 512
    maps[type] = relief(type, size, sample, quality)
  }
  const slots = [2, 4, 6][quality]
  const shared = {
    uClock: { value: 0 }, uGrain: { value: texture }, uCache: { value: null },
    uShimmer: { value: Array.from({ length: slots }, () => new THREE.Vector4()) },
    uHue: { value: Array.from({ length: slots }, () => new THREE.Vector3()) },
  }
  const materials = {
    shore: distant(false), farLight: distant(true), pane: windowGlass(texture),
    lit: new THREE.MeshBasicMaterial(), well: wellSurface(shared),
    label: new THREE.MeshBasicMaterial({ map: maps.enamel, alphaTest: .38 }),
    iron: new THREE.MeshLambertMaterial(),
    green: new THREE.MeshLambertMaterial({ side: THREE.DoubleSide, vertexColors: true }),
  }
  for (const type of ['timber', 'brick', 'slate', 'causeway', 'metal', 'stone']) {
    materials[type] = litSurface(type, maps, shared, quality)
  }
  materials.label.onBeforeCompile = shader => {
    shader.vertexShader = 'attribute float plate;\n' + shader.vertexShader.replace('#include <uv_vertex>', `
      #include <uv_vertex>
      vMapUv = (vec2(mod(plate,4.), 3. - floor(plate/4.)) + .011 + .978*uv) / 4.;
    `)
  }
  return {
    materials, shared,
    bake(map, lights) {
      maps.cache = groundCache(map, lights, quality)
      shared.uCache.value = maps.cache
    },
    dispose() {
      for (const t of Object.values(maps)) t.dispose()
      for (const m of Object.values(materials)) m.dispose()
    },
  }
}
