import * as THREE from 'three'

const noise = /* glsl */ `
  uniform float uClock;
  uniform sampler2D uGrain;
  float value(vec2 p) {
    vec2 f = fract(p);
    return texture2D(uGrain, (floor(p) + f * f * (3. - 2. * f) + .5) / 256.).r;
  }
  float billow(vec2 p) {
    mat2 m = mat2(1.64,1.24,-1.24,1.64);
    float a = value(p) * .515;
    p = m * p; a += value(p) * .261;
    p = m * p; a += value(p) * .135;
    p = m * p; a += value(p) * .064;
    p = m * p; a += value(p) * .031;
    return a;
  }
`
const moon = /* glsl */ `const vec3 moonDir = normalize(vec3(-.38, .335, -1.));`

const skyVertex = /* glsl */ `
  varying vec3 vRay;
  void main() {
    vRay = position;
    gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.);
    gl_Position.z = gl_Position.w;
  }
`

const skyFragment = /* glsl */ `
  ${noise}
  ${moon}
  varying vec3 vRay;
  void main() {
    vec3 ray = normalize(vRay);
    float height = max(0., ray.y);
    float horizon = exp(-height * 6.2);
    float dist = length(ray - moonDir);
    vec3 haze = vec3(.052, .125, .172);
    vec3 sky = mix(vec3(.007,.018,.047), vec3(.040,.108,.173), exp(-height * 2.6));
    vec3 air = vec3(.47,.798,1.) * (.123 * exp(-2.9*dist) + .30 * exp(-10.6*dist) + .56 * exp(-30.*dist));
    vec2 p = ray.xz / (height + .128) * 2.74 + vec2(uClock * .008, uClock * .003);
    float veil = billow(p * .68 + vec2(42.,-11.));
    float cloud = billow(p + veil * .97);
    float dust = value(p * 38.);
    float cover = smoothstep(.347, .636, cloud + (veil - .5) * .24 + (dust - .5)*.04);
    // Moonlight catches thin edges of the moving, layered stratus.
    float rim = exp(-abs(cloud - .456) * 21.) * (.16 + veil * .84);
    vec3 storm = mix(vec3(.037,.086,.122),vec3(.006,.015,.03),smoothstep(.32,.743,cloud));
    storm *= .46 + .78 * veil;
    sky = mix(sky + air,storm + air * (.135 + rim*.54),cover);
    sky += vec3(.036,.067,.085) * rim * (.44 + exp(-dist * 3.) * 2.);
    float disk = 1. - smoothstep(.049, .0505, dist);
    vec2 crater = vec2(dot(ray, normalize(cross(moonDir,vec3(0.,1.,0.)))), ray.y - moonDir.y) * 66.;
    float maria = billow(crater + 13.53);
    vec3 pearl = vec3(.83,.966,1.) * (.806 + .36 * maria + .121 * smoothstep(.47,.52,maria));
    sky = mix(sky,pearl * (1.-.36*cover), disk);
    sky += vec3(.15,.31,.44) * exp(-abs(dist-.05)*121.) * (1.-.84*cover);
    sky = mix(sky,haze,horizon * .93);
    gl_FragColor = vec4(sky, 1.);
    #include <colorspace_fragment>
  }
`

const seaVertex = /* glsl */ `
  uniform float uClock;
  varying vec3 vWater;
  void main() {
    vWater = (modelMatrix * vec4(position, 1.)).xyz;
    vWater.y += sin(vWater.x*.92 + vWater.z*.47 + uClock * 1.36)*.055
                + sin(vWater.z*1.34 - vWater.x*.38 - uClock * 1.64)*.087;
    gl_Position = projectionMatrix * viewMatrix * vec4(vWater,1.);
  }
`

const seaFragment = /* glsl */ `
  ${noise}
  ${moon}
  varying vec3 vWater;
  uniform vec3 uBeacon;
  void main() {
    vec2 p = vWater.xz * vec2(1.1,2.92);
    vec2 a = p + vec2(uClock * .48,uClock * -.58), b = p * .501 + vec2(-uClock * .25,uClock * .58);
    vec2 swell = vec2(billow(b),billow(a)) - .5;
    float ripple = value(a * 3.7 + b * .1) - .5;
    vec3 N = normalize(vec3(swell.x * .49 + ripple*.044,1.,swell.y * .79 + ripple*.087));
    vec3 V = cameraPosition - vWater;
    float distanceToEye = length(V);
    vec3 R = reflect(-normalize(V),N);
    float fresnel = pow(1. - clamp(dot(N,normalize(V)),0.,1.),4.);
    vec3 c = mix(vec3(.004,.024,.034),vec3(.034,.092,.122),fresnel);
    c += vec3(.33,.537,.671) * pow(max(0.,dot(R,moonDir)),173.);
    c += vec3(.56,.322,.131) * pow(max(0.,dot(R,normalize(uBeacon-vWater))),95.);
    float spray = smoothstep(.74,.94,swell.y+swell.x*.75+.46+ripple*.16);
    c += vec3(.068,.141,.19)*spray;
    c = mix(c,vec3(.047,.118,.16),1.-exp(-.000244*distanceToEye*distanceToEye));
    gl_FragColor = vec4(c,1.);
    #include <colorspace_fragment>
  }
`

const beamVertex = /* glsl */ `
  varying float vLength;
  varying vec3 vNormal;
  varying vec3 vEye;
  void main() {
    vec4 v = modelViewMatrix * vec4(position, 1.);
    vLength = 1. - uv.y;
    vNormal = normalMatrix * normal;
    vEye = -v.xyz;
    gl_Position = projectionMatrix * v;
  }
`
const beamFragment = /* glsl */ `
  varying float vLength;
  varying vec3 vNormal;
  varying vec3 vEye;
  void main() {
    float edge = max(0., dot(normalize(vEye),normalize(vNormal)));
    float power = pow(edge, .75) * pow(max(0., 1.-vLength), 1.69);
    gl_FragColor = vec4(.99,.876,.658,power*.257);
    #include <colorspace_fragment>
  }
`

// Camera-facing cards are expanded in the vertex shader. Width and height are
// in metres; glows are depth-tested against scenery, not a screen-space filter.
const cardVertex = /* glsl */ `
  uniform float uClock;
  attribute vec3 center;
  attribute vec4 hue;
  attribute vec2 span;
  varying vec2 vUV;
  varying vec4 vHue;
  varying float vAge;
  void main() {
    vec3 p = center;
    vUV = uv;
    vHue = hue;
    vAge = .5;
    vec2 quad = position.xy * span;
    #ifdef SMOKE
      vAge = fract(hue.w + uClock*.081);
      p += vec3(vAge * vAge * 5., vAge * 6., .33 * sin(vAge*6.));
      quad *= .48 + 1.73 * vAge;
      vHue.a = .174 * sin(vAge * 3.14159);
    #endif
    #ifdef BANK
      p.x += sin(uClock * .043 + center.z) * 3.04;
    #endif
    vec4 view = viewMatrix * vec4(p,1.);
    float depth = -view.z;
    #ifdef LIGHT
      float offset = clamp(span.x * .142,.16,2.4);
      view.xyz -= normalize(view.xyz) * offset;
      vHue.a *= smoothstep(.057,.84,depth) * exp(-.000355 * depth * depth);
    #else
      vHue.a *= smoothstep(2.1,9.7,depth);
    #endif
    #ifdef BANK
      float worldY = p.y + viewMatrix[1].x * quad.x + viewMatrix[1].y * quad.y;
      vHue.a *= smoothstep(-1.38, .14, worldY);
    #endif
    view.xy += quad;
    gl_Position = projectionMatrix * view;
  }
`
const cardFragment = /* glsl */ `
  ${noise}
  varying vec2 vUV;
  varying vec4 vHue;
  varying float vAge;
  void main() {
    vec2 p = (vUV - .5) * 2.;
    float d = length(p);
    float alpha;
    #ifdef LIGHT
      float star = exp(-abs(p.y)*45.) * exp(-abs(p.x)*4.6) * .337;
      alpha = max(0.,exp(-d*4.72) - .009) * .94 + exp(-d*15.) * .52 + star;
    #else
      float mist = billow(p * vec2(3.5,1.56) - vec2(uClock*.066, vAge*2.9));
      alpha = (1. - smoothstep(.0,1.,d)) * (.18 + mist*1.51);
    #endif
    gl_FragColor = vec4(vHue.rgb, vHue.a * alpha);
    #include <colorspace_fragment>
  }
`

function cards(root, shared, records, type) {
  const geom = new THREE.InstancedBufferGeometry(), unit = new THREE.PlaneGeometry()
  geom.index = unit.index
  geom.setAttribute('position', unit.getAttribute('position'))
  geom.setAttribute('uv', unit.getAttribute('uv'))
  geom.instanceCount = records.length
  const xyz = new THREE.InstancedBufferAttribute(new Float32Array(3 * records.length), 3)
  const span = new THREE.InstancedBufferAttribute(new Float32Array(2 * records.length), 2)
  const hue = new THREE.InstancedBufferAttribute(new Float32Array(4 * records.length), 4)
  records.forEach((r, i) => {
    xyz.setXYZ(i, r.position.x, r.position.y, r.position.z)
    span.setXY(i, r.size, r.height || r.size)
    hue.setXYZW(i, r.color.r, r.color.g, r.color.b, r.strength)
  })
  geom.setAttribute('center', xyz)
  geom.setAttribute('span', span)
  geom.setAttribute('hue', hue)
  const mat = new THREE.ShaderMaterial({
    defines: { [type]: 1 }, uniforms: shared, transparent: true, depthWrite: false,
    blending: type === 'LIGHT' ? THREE.AdditiveBlending : THREE.NormalBlending,
    vertexShader: cardVertex, fragmentShader: cardFragment,
  })
  const mesh = new THREE.Mesh(geom, mat)
  mesh.name = `Haze / ${type}`
  mesh.frustumCulled = false
  mesh.renderOrder = type === 'LIGHT' ? 4 : 1
  root.add(mesh)
  return { mat, hue }
}

const rainVertex = /* glsl */ `
  uniform float uClock;
  attribute float end;
  varying float vOpacity;
  void main() {
    // Recycling in world rather than view space prevents rain following a turn.
    float speed = 8.2 + fract(position.x * 5.462) * 6.;
    vec3 p = position + vec3(uClock*1.71, -uClock*speed, uClock*.578);
    p = mod(p - cameraPosition + vec3(12.,5.5,12.),vec3(24.,15.,24.)) - vec3(12.,5.5,12.);
    float d = length(p);
    p += cameraPosition;
    p += vec3(.021, -speed * .013, .0078) * end;
    vOpacity = (1.-smoothstep(7.,12.,d)) * smoothstep(.49,2.34,d) * (1. - end*.88) * smoothstep(.0,.25,p.y);
    gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
  }
`
const rainFragment = /* glsl */ `
  varying float vOpacity;
  void main() {
    gl_FragColor = vec4(.409,.654,.78,.37 * vOpacity);
    #include <colorspace_fragment>
  }
`

function rain(port, shared) {
  const { root, rand, quality } = port
  const count = [420, 920, 1480][quality]
  const data = new Float32Array(count * 6), end = new Float32Array(count * 2)
  for (let k = 0; k < count; k++) {
    const x = rand() * 24, y = rand() * 15, z = rand() * 24
    data.set([x,y,z,x,y,z], k * 6)
    end[k * 2 + 1] = 1
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(data, 3))
  geometry.setAttribute('end', new THREE.BufferAttribute(end, 1))
  const mat = new THREE.ShaderMaterial({
    uniforms: shared, transparent: true, depthWrite: false, vertexShader: rainVertex, fragmentShader: rainFragment,
  })
  const drops = new THREE.LineSegments(geometry, mat)
  drops.name = 'Drizzle'
  drops.frustumCulled = false
  drops.renderOrder = 5
  root.add(drops)
  return mat
}

export function seaAndSky(port, shared, beacon) {
  const { root, quality, rand, smoke, halos } = port
  const materials = []
  function add(name, geo, params) {
    const mat = new THREE.ShaderMaterial({ uniforms: shared, ...params })
    const mesh = new THREE.Mesh(geo, mat)
    materials.push(mat)
    mesh.name = name
    root.add(mesh)
    return mesh
  }
  shared.uBeacon = { value: beacon }
  const sky = add('Moon & stratus', new THREE.SphereGeometry(1, 32, 20), {
    vertexShader: skyVertex, fragmentShader: skyFragment, side: THREE.BackSide, depthWrite: false,
  })
  sky.frustumCulled = false
  sky.renderOrder = 12
  const grid = [52, 80, 120][quality]
  const water = add('Tidal basin', new THREE.PlaneGeometry(270, 270, grid, grid), {
    vertexShader: seaVertex, fragmentShader: seaFragment,
  })
  water.rotation.x = -Math.PI / 2
  water.position.y = -1.47
  const cone = new THREE.CylinderGeometry(.86, 8.53, 78, 32, 1, true).translate(0, -39, 0)
  const sweep = add('Revolving beacon', cone, {
    vertexShader: beamVertex, fragmentShader: beamFragment,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  })
  sweep.position.copy(beacon)
  sweep.renderOrder = 2
  const glows = cards(root, shared, halos, 'LIGHT')
  const puffs = []
  for (const position of smoke) for (let i = 0; i < 5; ++i) {
    puffs.push({ position, color: new THREE.Color(0x20313a), size: 2.34, strength: rand() })
  }
  const haze = []
  for (let i = 0; i < 42; i++) {
    const t = i * 2.4, far = i < 25, radius = far ? 40 + rand() * 17 : rand() * 32
    const position = new THREE.Vector3(Math.cos(t) * radius, far ? 1.5 + rand() * 2.8 : .38 + rand() * .66, Math.sin(t) * radius)
    haze.push({ position, color: new THREE.Color(0x7ca3b2), size: far ? 38 : 9 + rand() * 8, height: far ? 13 : 2.15, strength: far ? .39 : .142 })
  }
  if (quality && puffs.length) materials.push(cards(root, shared, puffs, 'SMOKE').mat)
  materials.push(glows.mat, cards(root, shared, haze, 'BANK').mat, rain(port, shared))
  const down = new THREE.Vector3(0,-1,0), aim = new THREE.Vector3()
  return {
    update(time) {
      const azimuth = time * .248 - .59
      aim.set(Math.sin(azimuth), -.101, Math.cos(azimuth)).normalize()
      sweep.quaternion.setFromUnitVectors(down, aim)
      for (let i = 0; i < halos.length; i++) {
        const r = halos[i]
        if (r.object) glows.hue.setXYZW(i, r.color.r, r.color.g, r.color.b, r.strength)
      }
      glows.hue.needsUpdate = true
    },
    dispose() { for (const material of materials) material.dispose() },
  }
}
