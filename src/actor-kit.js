import * as T from 'three'
import {PI,TAU,cos,sin,arc,max,mix,seam,smooth,curve,gilt,edge,thread,bone,bronze,cordovan,hide,ink,metal,leather,light,fire,wool} from './actor-atelier.js'

export function equip(a,r,d){
  if(r.shade){nightLamp(a,r,d);return}
  const {id}=r
  if(id===0)clockwork(a,r)
  if(id===1)navigator(a,r,d)
  if(id===2||id===3)fieldBag(a,r,d)
}

function belt({pipe},bind,keys,w=.027){
  const path=curve(keys,4)
  for(const s of [0,-1,1]){
    const strip=path.map(([x,y,z],i)=>{
      const [xa,ya]=path[max(0,i-1)],[xb,yb]=path[Math.min(path.length-1,i+1)]
      const t=(s*.78*w)/(Math.hypot(xb-xa,yb-ya)||1)
      return [x+(yb-ya)*t,y+(xa-xb)*t,z+(s?Math.sign(z)*.008:0),s?.002:w,s?.002:.008]
    })
    pipe(leather,s?thread:cordovan,bind,strip,w,s?4:8,[0,0,1])
  }
}
function clasp({oval,pipe},bind,x,y,z,w=.024){
  oval(leather,hide,bind,[x,y,z],[w,.038,.01],10,6,.4)
  const sign=Math.sign(z)
  pipe(metal,gilt,bind,[[-w,.019],[w,.019],[w,-.019],[-w,-.019],[-w,.019]].map(([u,v])=>[x+u,y+v,z+sign*.009]),.0035,6)
  oval(metal,gilt,bind,[x,y-.009,z+sign*.011],[.003,.014,.004],7,4)
}

function clockwork(a,r){
  const {chest:b}=r,{cut,pipe,line,oval,ring,rose}=a
  const x=.029,y=1.198,z=-.256
  for(const s of [-1,1]){
    belt(a,b,[[x+s*.087,1.08,-.169],[s*.14,1.188,-.188],[s*.137,1.334,-.217],[s*.149,1.44,-.126],[s*.133,1.488,-.004],[s*.125,1.427,.095],[s*.129,1.314,.104],[s*.097,1.166,.088]],.016)
    clasp(a,b,s*.128,1.322,.11,.015)
  }
  oval(leather,0x542c31,b,[x,y,z+.031],[.143,.156,.063],20,12,.4)
  oval(metal,0xb36b33,b,[x,y,z-.007],[.135,.147,.058],20,12,.39)
  oval(leather,0x412632,b,[x,y,z-.035],[.123,.137,.033],16,10,.32)
  for(const s of [-1,1]){
    const x1=x+s*.117
    cut(metal,bronze,b,[[y-.141,.018,.02,z-.033,x1],[y-.126,.022,.023,z-.033,x1],[y+.127,.022,.023,z-.033,x1],[y+.141,.015,.017,z-.033,x1]],12)
    for(const j of [-1,1]){
      cut(metal,gilt,b,[[y+j*.105,.024,.025,z-.033,x1],[y+j*.105+.014,.024,.026,z-.033,x1]],12)
      oval(metal,gilt,b,[x+s*.091,y+j*.113,z-.069],[.007,.007,.006],8,5)
    }
  }
  const gear=(cx,cy,cz,r,teeth)=>{
    oval(metal,0x784324,b,[cx,cy,cz],[r,r,.011],24,8)
    for(let i=0;i<teeth;i++){
      const u=TAU*i/teeth
      oval(metal,i%3?gilt:bronze,b,[cx+r*sin(u),cy+r*cos(u),cz-.002],[.01,.01,.01],6,4,.36)
    }
    ring(metal,gilt,b,[cx,cy,cz-.009],r*.87,r*.87,.005,24)
    oval(leather,ink,b,[cx,cy,cz-.01],[r*.77,r*.77,.005],20,6)
  }
  gear(x,y+.014,z-.071,.086,18)
  gear(x-.064,y-.081,z-.077,.034,10)
  rose(b,[x-.064,y-.081,z-.092],.027,-1,gilt,6)
  const lamp=[x,y+.014,z-.088]
  oval(light,0xff9e3e,b,lamp,[.058,.058,.009],18,8)
  oval(light,0xffe08d,b,[x,y+.014,z-.094],[.042,.042,.008],16,7)
  ring(metal,bronze,b,[x,y+.014,z-.096],.045,.046,.004,24)
  rose(b,[x,y+.014,z-.104],.059,-1,0x945127)
  oval(light,0xfff4b6,b,[x,y+.014,z-.12],[.009,.012,.005],9,6)
  for(let j=0;j<3;j++){
    const y0=y-.072-j*.015
    line(metal,gilt,b,[[x+.003,y0,z-.07],[x+.051,y0,z-.071],[x+.084,y0,z-.068]],.0045)
  }
  line(metal,gilt,b,[[x-.065,y+.141,z],[x-.058,y+.174,z],[x,y+.184,z],[x+.058,y+.174,z],[x+.065,y+.141,z]],.009,7)
  const X=x+.16
  cut(metal,0x895034,b,[[1.064,.017,.018,z,X],[1.08,.026,.026,z,X],[1.287,.026,.026,z,X],[1.299,.019,.02,z,X]],12)
  cut(light,0xf78935,b,[[1.128,.027,.027,z,X],[1.25,.027,.027,z,X]],12)
  for(const h of [1.088,1.116,1.201,1.239,1.277])cut(metal,gilt,b,[[h,.029,.03,z,X],[h+.011,.029,.03,z,X]],12)
  line(metal,bronze,b,[[X,1.299,z],[X,1.353,z+.007],[X-.033,1.377,z],[x+.078,1.377,z],[x+.071,1.338,z]],.01,7)
}

function navigator(a,r,d){
  const {chest:b,hips}=r,{pipe,oval,line,ring,rose}=a
  const bind=p=>seam(hips,b,smooth((p[1]-.975)/.281))
  belt(a,bind,[[-.138,1.043,.048],[-.067,1.169,.114],[.017,1.263,.147],[.124,1.389,.122],[.157,1.485,.024],[.149,1.46,-.101],[.088,1.361,-.224],[-.049,1.219,-.257],[-.112,1.094,-.149],[-.154,1.029,-.061]])
  clasp(a,b,.083,1.341,.149)
  // A weathered chart case, a coil of heaving line, and a brass wind rose.
  const path=curve([[-.135,1.062,-.165],[-.069,1.142,-.227],[.048,1.286,-.249],[.142,1.413,-.165]],5)
  pipe(leather,0x764137,bind,path,.049,12)
  for(const j of [0,3,11,14])pipe(metal,j===3||j===11?bronze:gilt,bind,path.slice(j,j+2),.054,12)
  for(let i=0;i<4;i++){
    const p=arc(24,t=>[.109+.055*cos(TAU*t)+.007*i,1.027+.124*sin(TAU*t)+.003*i,-.135-.011*i+.009*sin(2*t*TAU)])
    pipe(wool,i%2?0xe2b379:0xa37650,hips,p,.007)
  }
  clasp(a,hips,.132,1.1,-.18,.032)
  oval(leather,hide,b,[0,1.26,-.278],[.073,.077,.02],20,8)
  ring(metal,gilt,b,[0,1.26,-.293],.068,.071,.008,24)
  oval(metal,0x2b5569,b,[0,1.26,-.294],[.06,.064,.008],18,7)
  rose(b,[0,1.26,-.301],.062,-1,edge)
  oval(light,0xb0f1e4,b,[0,1.26,-.316],[.007,.007,.005],8,6)
  for(let j=0;j<2;j++)line(metal,bronze,b,[[.136,1.431,-.096],[.065,1.399-j*.024,-.172],[-.069,1.394-j*.023,-.172],[-.139,1.428,-.107]],.004,5)
}

function fieldBag(a,r,d){
  const {id,chest,hips}=r,{pipe,line,cut,oval,ring,rose}=a
  const apothecary=id===2, x=apothecary?.071:-.065,y=apothecary?1.013:1.073,z=-.207
  const bind=p=>seam(hips,chest,smooth((p[1]-.936)/.317)), b=seam(hips,chest,.31)
  const s=apothecary?-1:1
  const c=apothecary?0x215052:0x603334, facing=apothecary?0x378985:0x9e5232
  belt(a,bind,[[-s*.138,.988,.07],[-s*.061,1.123,.112],[s*.038,1.263,.137],[s*.126,1.397,.132],[s*.132,1.469,.024],[s*.127,1.456,-.109],[s*.099,1.353,-.221],[s*.011,1.243,-.243],[x,1.094,-.191]])
  clasp(a,chest,s*.064,1.304,.143)
  oval(leather,hide,b,[x,y,z+.028],[.15,.113,.068],20,12,.35)
  oval(leather,c,b,[x,y,z-.023],[.15,.112,.048],20,12,.4)
  oval(leather,facing,b,[x,y+.036,z-.046],[.153,.081,.039],20,12,.42)
  const cord=[[-.146,.068],[-.14,.006],[-.112,-.025],[0,-.063],[.112,-.025],[.14,.006],[.146,.068]]
  line(leather,thread,b,cord.map(([u,v])=>[x+u,y+v,z-.085]),.0032,5)
  for(const j of [-1,1]){
    const X=x+j*.101
    pipe(leather,cordovan,b,curve([[X,y+.099,z-.017],[X,y+.069,z-.085],[X,y-.019,z-.089],[X,y-.087,z-.073]],3),.018,8,[0,0,1])
    clasp(a,b,X,y-.015,z-.101,.019)
  }
  if(apothecary){
    oval(wool,bone,b,[x,y+.026,z-.085],[.056,.056,.008],18,8)
    ring(metal,gilt,b,[x,y+.026,z-.092],.054,.054,.004,18)
    for(const [w,h] of [[.012,.04],[.04,.012]])oval(wool,0x277b76,b,[x,y+.026,z-.094],[w,h,.005],10,6,.33)
    for(let j=0;j<3;j++){
      const X=x-.18,z1=z+.046-j*.046,H=y+.062+(j%2)*.025
      cut(metal,0x427873,b,[[H-.137,.01,.01,z1,X],[H-.128,.021,.021,z1,X],[H-.041,.021,.021,z1,X],[H-.029,.013,.013,z1,X],[H-.019,.013,.013,z1,X]],10)
      cut(leather,thread,b,[[H-.017,.013,.013,z1,X],[H,.014,.014,z1,X]],10)
      for(const k of [.086,.036])cut(metal,gilt,b,[[H-k,.022,.022,z1,X],[H-k+.013,.022,.022,z1,X]],10)
      cut(light,j===1?0xffb856:0x7edde1,b,[[H-.072,.0215,.0215,z1,X],[H-.053,.0215,.0215,z1,X]],10)
    }
    line(leather,hide,b,[[x-.072,y+.089,z],[x-.06,y+.154,z],[x+.057,y+.154,z],[x+.072,y+.089,z]],.008)
  }else{
    oval(wool,bone,b,[x,y+.026,z-.083],[.071,.039,.01],14,8,.29)
    pipe(leather,thread,b,[[x-.064,y+.058,z-.095],[x,y+.011,z-.095],[x+.064,y+.058,z-.095]],.0029,5)
    oval(leather,0xb52f36,b,[x,y+.011,z-.099],[.016,.017,.006],9,6)
    rose(b,[x,y+.011,z-.104],.013,-1,gilt,5)
    const scroll=arc(16,t=>[x+mix(-.19,.19,t),y+.147+.036*t,z-.006-.032*sin(PI*t)])
    pipe(wool,bone,b,scroll,.037,14)
    for(const i of [0,4,11,15])pipe(i===4||i===11?leather:metal,i===4||i===11?cordovan:bronze,b,scroll.slice(i,i+2),.04,12)
    for(const j of [0,16])oval(wool,thread,b,scroll[j],[.004,.036,.036],10,6)
    // Free scarf ends give this character an asymmetric silhouette in motion.
    for(let j=0;j<2;j++){
      const path=curve([[.113,1.469,-.111],[.17,1.398,-.177],[.192,1.334,-.179],[.172,1.252,-.209],[.205+j*.054,1.123+j*.092,-.203]],4)
      const w=p=>seam(r.limbs[1].tip,r.limbs[1].cape,smooth((p[1]-1.19)/.104))
      pipe(wool,j?d.silk:0x52b1b0,w,path.map(([x,y,z])=>[x,y,z,.034,.007]),.034,7,[0,0,1])
      pipe(wool,bone,w,path.map(([x,y,z])=>[x+.027,y,z-.004]),.003,4)
    }
  }
}

function nightLamp({cut,pipe,line,ring,oval,rose},r,d){
  const {lantern:b,chest,limbs}=r,[X,Y,Z]=r.joints[b]
  // The bail and every cage rib hang from the same gravity-compensated joint.
  const h=Y-.305
  line(metal,bronze,b,[[X-.043,Y-.157,Z],[X-.067,Y-.072,Z],[X-.035,Y-.01,Z],[X,Y,Z],[X+.035,Y-.01,Z],[X+.067,Y-.072,Z],[X+.043,Y-.157,Z]],.008,8)
  const lathe=(m,c,profile,n=12)=>cut(m,c,b,profile.map(([y,w])=>[h+y,w,w,Z,X]),n)
  lathe(metal,0x653929,[[-.22,.005],[-.193,.021],[-.171,.032],[-.163,.069],[-.145,.096],[-.128,.106],[-.115,.097],[-.105,.08]])
  lathe(metal,0x905738,[[.113,.109],[.133,.108],[.148,.078],[.181,.049],[.186,.028],[.204,.016],[.21,.005]])
  for(const [y,w] of [[-.177,.048],[-.14,.111],[-.119,.098],[.108,.117],[.132,.113],[.164,.066]])lathe(metal,gilt,[[y-.006,w-.004],[y,w],[y+.006,w-.004]])
  lathe(fire,(_,u,v)=>v<.203||v>.82?0xff6924:v<.35||v>.7?0xffb42c:0xffe372,[[-.111,.072],[-.096,.084],[-.07,.088],[-.033,.09],[.033,.092],[.078,.093],[.094,.089],[.116,.082]],16)
  for(let i=0;i<8;i++){
    const a=i*PI*.25
    const p=(a,y,w)=>[X+w*sin(a),h+y,Z+w*cos(a)]
    line(metal,i%2?0x6d3829:bronze,b,[p(a,-.131,.091),p(a,-.06,.106),p(a,.064,.11),p(a,.119,.11)],.007,6)
    for(const s of [-1,1]){
      line(metal,0x7c4129,b,[p(a,-.104*s,.096),p(a+.257,-.064*s,.102),p(a+.393,-.028*s,.103)],.003,5)
      oval(metal,edge,b,p(a,s*.121,.111),[.008,.009,.008],8,5)
    }
  }
  oval(fire,0xffae38,b,[X,h-.204,Z],[.013,.024,.013],9,6)
  // Down the mantle: a wrought eclipse with two arcs of tarnished chain.
  for(const s of [-1,1]){
    const bind=limbs[s<0?0:1].cape
    const path=curve([[s*.194,1.445,-.102],[s*.147,1.354,-.194],[s*.078,1.269,-.248],[0,1.233,-.267]],7)
    pipe(metal,bronze,bind,path,.005,5)
    for(let j=0;j<path.length;j+=2)ring(metal,gilt,bind,path[j],.009,.013,.0027,9)
    for(let j=0;j<3;j++){
      line(metal,0xb07746,chest,[[s*.143,1.381,.126],[s*.096,1.332-j*.033,.138],[0,1.286-j*.041,.159]],.0046,5)
    }
  }
  const medallion=[0,1.228,-.266]
  oval(leather,ink,chest,medallion,[.082,.087,.018],16,8)
  ring(metal,gilt,chest,[0,1.228,-.278],.073,.077,.005,24)
  rose(chest,[0,1.228,-.286],.107,-1,bronze,12)
  oval(light,0xff7328,chest,[0,1.228,-.301],[.017,.036,.008],10,6)
  oval(light,0xffdd65,chest,[0,1.228,-.307],[.006,.022,.004],8,5)
}

let gradient
export function aura(r){
  if(!gradient){
    const data=new Uint8Array(64*64*4)
    for(let j=0;j<64;j++)for(let i=0;i<64;i++){
      const k=(j*64+i)*4, a=max(0,1-Math.hypot(i-31.5,j-31.5)/32)
      data[k]=255;data[k+1]=114;data[k+2]=29;data[k+3]=255*a*a
    }
    gradient=new T.DataTexture(data,64,64);gradient.magFilter=T.LinearFilter;gradient.needsUpdate=true
  }
  const halo=new T.Sprite(new T.SpriteMaterial({map:gradient,depthWrite:false,blending:T.AdditiveBlending,transparent:true,toneMapped:false}))
  halo.position.y=-.304;halo.name='Foxfire';r.bones[r.lantern].add(halo)
  return halo
}
