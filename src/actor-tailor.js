import {PI,TAU,sin,cos,abs,smooth,max,mix,seam,arc,curve,gilt,bronze,edge,thread,bone,hide,cordovan,wool,metal,leather} from './actor-atelier.js'

// Main cloth, shadow lining, facing, relief, neck silk, boot, glove.
const dyes=[
  [0x902641,0x381f35,0xc64655,0x572839,0xf6d6a7,0x412536,0x552f31],
  [0x22577a,0x17243c,0x4582a1,0x1a3b57,0xb93735,0x282437,0x3b2a30],
  [0xeedec1,0x174955,0xfff5dc,0x26928a,0x52c1aa,0x583e38,0xf8dfbf],
  [0xe39334,0x3a2933,0xffc356,0xa74c29,0x278894,0x503135,0x44272b],
  [0x352e45,0x181527,0x635066,0x732f3f,0xa0432e,0x241d2a,0x271f2f],
]
export function dress(a,r){
  const [coat,lining,facet,relief,silk,boot,glove]=dyes[r.id]
  const d={coat,lining,facet,relief,silk,boot,glove}
  for(const l of r.limbs){
    footwear(a,r,d,l); sleeve(a,r,d,l)
  }
  jacket(a,r,d); tails(a,r,d); mantle(a,r,d)
  return d
}

function footwear({cut,pipe,line,oval},r,d,l){
  const {id,hip,female,shade}=r,{s,thigh,calf,boot}=l
  const X=s*hip,B=s*(hip+.014),k=female?.964:shade?1.08:1.025
  const leg=p=>p[1]>.741?seam(thigh,r.hips,smooth((p[1]-.792)/.19)):seam(calf,thigh,smooth((p[1]-.454)/.119))
  const rows=[
    [.282,.047,.053,-.012],[.402,.061,.066,0],[.448,.061,.071,-.004],[.469,.057,.064,-.001],
    [.478,.062,.072,.002],[.487,.066,.073,.008],[.502,.059,.067,.016],[.523,.061,.07,.019],
    [.539,.065,.073,.009],[.552,.069,.079,.009],[.574,.065,.077,.009],[.595,.069,.08,.005],
    [.65,.077,.093,.005],[.728,.089,.11,.002],[.819,.094,.116,-.003],[.878,.095,.12,-.012],
    [.948,.085,.101,-.002],[.975,.041,.05,0],
  ].map(([y,w,b,z])=>[y,w*k,b*k,z,X+s*.012*smooth((.88-y)/.58)])
  const pants=cut(wool,id===2?0x26555c:id===3?0x3d3944:id===0?0x37293b:0x242439,leg,rows,16,(p,u,i)=>{
    p[1]+=.009*sin(2*u+i*.68)*smooth((.73-p[1])/.22)
    p[3]=.86+.105*cos(5*u+i*.24)-(i===6||i===10?.16:0)
    return p
  })
  pipe(wool,id===3?thread:d.relief,leg,rows.map((_,j)=>pants(s*1.59,j).slice(0,3)),.003,5)
  // Heel stack, welt, tapered vamp and articulated spat.
  const shoe=(mat,c,keys,bind=boot,n=16,tailor)=>cut(mat,c,bind,keys.map(([y,w,b,z=0,e=.8])=>[y,k*w,b,z,B,e]),n,tailor)
  shoe(leather,0x251c26,[[0,0,0,-.045],[0,.046,.052,-.045],[.011,.049,.054,-.045],[.056,.048,.055,-.04]])
  shoe(leather,0x281e27,[[.002,0,0,.095],[.002,.047,.085,.095],[.007,.058,.096,.093],[.023,.062,.105,.087],[.03,.061,.132,.059],[.04,.059,.143,.045]],boot,20,(p,u)=>{p[1]+=.018*smooth((-p[2]+.01)/.109);return p})
  shoe(leather,0x996044,[[.031,.059,.144,.044],[.035,.062,.145,.045],[.04,.061,.145,.045],[.044,.057,.143,.045]])
  shoe(leather,d.boot,[[.039,.06,.143,.045],[.056,.059,.142,.046],[.071,.057,.132,.039],[.078,.055,.114,.026],[.097,.052,.093,.009],[.124,.05,.069,-.011],[.158,.05,.058,-.015]],boot,20)
  line(leather,thread,boot,[[B-.055,.051,.099],[B-.043,.07,.112],[B,.083,.121],[B+.043,.07,.112],[B+.055,.051,.099]],.002)
  const top=[.395,.46,.329,.359,.459][id], sock=p=>seam(boot,calf,smooth((p[1]-.064)/.098))
  const gaiter=shoe(leather,d.boot,[[.071,.049,.056,-.016],[.113,.052,.063,-.011],[.133,.053,.063,-.011],[.142,.049,.057,-.012],[.153,.053,.061,-.012],[.17,.051,.058,-.013],[.196,.049,.057,-.013],[.242,.052,.06,-.012],[.288,.059,.067,-.01],[top-.03,.067,.075,-.004],[top,.068,.077,-.004]],sock,16,(p,u,i)=>{
    p[0]-=s*.006*smooth((p[1]-.2)/.24); p[1]+=i>8?.015*cos(u):i<6?.004*sin(i+u*2):0;p[3]=i===3?.63:.96;return p
  })
  for(const u of [s*1.84,s*.57])pipe(leather,0x916049,sock,arc(9,(_,j)=>gaiter(u,j+1).slice(0,3)),.0026,5)
  shoe(leather,id===2?0xf3dbb4:cordovan,[[top-.043,.066,.076,-.004],[top-.036,.072,.079,-.004],[top-.009,.073,.08,-.004],[top,.069,.079,-.004]],calf,16,(p,u)=>{p[1]+=.015*cos(u);p[0]-=.005*s;return p})
  shoe(metal,bronze,[[top-.015,.074,.081,-.004],[top-.009,.074,.081,-.004]],calf,16,(p,u)=>{p[1]+=.015*cos(u);p[0]-=.005*s;return p})
  shoe(leather,0x804535,[[.129,.055,.066,-.009],[.146,.056,.065,-.009]],sock,16,(p,u)=>{p[1]-=.021*cos(u);return p})
  for(const y of [.138,top-.024])oval(metal,gilt,y<.2?sock:calf,[B+.06*s,y,.013],[.007,.013,.016],8,5,.53)
  for(let j=0;j<4;j++){
    const y=.167+.024*j,z=.047+.001*j
    pipe(leather,thread,calf,[[B-.024,y,z-.004],[B,y+.008,z+.003],[B+.024,y+.015,z-.004]],.0028,4)
    oval(metal,bronze,calf,[B+.022*s,y+.013,z-.002],[.005,.005,.005],6,4)
  }
  if(id===3||id===0&&s===1){
    for(const y of [.646,.698])cut(leather,cordovan,thigh,[[y,.083,.1,.006,X],[y+.021,.088,.106,.005,X]],16,(p,u)=>{p[1]+=.021*sin(u);return p})
    oval(leather,hide,thigh,[X+s*.081,.671,.002],[.032,.075,.056],12,8,.4)
    oval(leather,cordovan,thigh,[X+s*.1,.701,0],[.018,.039,.058],10,6,.45)
    oval(metal,gilt,thigh,[X+s*.119,.683,0],[.004,.009,.01],8,5)
  }
}

function sleeve({cut,pipe,oval,line},r,d,l){
  const {id,shoulder,female,shade}=r,{s,arm,elbow,hand,fingers}=l
  const X=s*shoulder,F=X+s*.061,w=shade?1.16:female?.928:1.05
  const bind=p=>p[1]>1.27?seam(arm,l.clav,smooth((p[1]-1.35)/.14)):seam(elbow,arm,smooth((p[1]-1.066)/.105))
  const profile=[
    [.88,.041,.043,.021,.061],[.942,.046,.05,.014,.059],[.98,.052,.055,.011,.057],
    [1.015,.056,.06,.003,.053],[1.038,.055,.059,.001,.052],[1.052,.059,.065,.002,.051],
    [1.068,.053,.057,-.003,.049],[1.08,.059,.064,-.008,.048],[1.094,.056,.067,-.015,.047],
    [1.114,.056,.062,-.016,.046],[1.128,.055,.061,-.015,.045],[1.147,.063,.07,-.012,.043],
    [1.159,.06,.067,-.009,.041],[1.179,.064,.067,-.009,.04],[1.243,.062,.071,-.006,.033],
    [1.302,.067,.078,-.005,.025],[1.364,.077,.087,-.003,.014],[1.405,.077,.087,0,.004],
    [1.436,.06,.064,0,-.004],[1.455,.034,.04,0,-.008],[1.465,.002,.003,0,-.021],
  ].map(([y,x,z,c,f])=>[y,x*w,z*w,c,X+s*f])
  const sleeve=cut(wool,id===0?0x573045:id===4?0x36293a:d.coat,bind,profile,16,(p,u,j)=>{
    const amt=(j>3&&j<14)?.008:.003, pleat=cos(u*7+p[1]*12)
    p[1]+=amt*(sin(2*u+j*.4)+.52*cos(u*3+j*.23));p[0]+=sin(u)*amt*.46*pleat;p[2]+=cos(u)*amt*.46*pleat
    p[3]=(j===4||j===6||j===10||j===12?.67:.94)+pleat*.092; return p
  })
  for(const u of [s*1.34,s*2.46])pipe(wool,d.facet,bind,arc(17,(_,j)=>sleeve(u,j).slice(0,3)),.0022,5)
  const cuff=(mat,c,y,h,k,base=elbow)=>cut(mat,c,base,[[y,.05*k*w,.054*k*w,.019,F],[y+h,.055*k*w,.059*k*w,.016,F-.003*s]],16,(p,u)=>{p[1]+=.005*cos(u);return p})
  const cuffHeight=id===0||shade?.129:id===2?.067:.09
  cuff(leather,id===2?d.relief:d.boot,.869,cuffHeight,1)
  for(const y of [.87,.872+cuffHeight-.009])cuff(metal,gilt,y,.007,y>.89?1.075:1.013)
  cuff(wool,id===1?d.facet:bone,.852,.021,.89,hand)
  for(let i=0;i<3;i++)oval(metal,gilt,elbow,[F+s*.05*w,.891+i*(cuffHeight-.024)*.36,.035],[.006,.006,.006],8,4)
  if(id===1||id===2||id===3){
    const trim=(color,y,h)=>cut(wool,color,arm,[[y,.068*w,.08*w,-.007,X+.032*s],[y+h,.071*w,.081*w,-.007,X+.028*s]],16,(p,u)=>{p[1]+=.013*sin(u)*s;return p})
    trim(id===2?d.relief:d.lining,1.206,.077); trim(id===2?bone:gilt,1.208,.006);trim(id===2?bone:gilt,1.274,.006)
    if(id===2){
      for(const [w,h] of [[.003,.024],[.024,.005]])oval(wool,bone,arm,[X+.095*s,1.254,-.012],[.006,h,w],8,5,.28)
    }
  }
  // Thumb on the leading edge of the palm. Individual digits wrap inward.
  const palm=shade?1.13:1, handBind=p=>seam(fingers,hand,smooth((p[1]-.775)/.037))
  cut(leather,d.glove,handBind,[[.768,.012,.025,.041,F],[.781,.018,.04,.039,F+.003*s],[.813,.026,.042,.038,F],[.848,.024,.033,.026,F],[.873,.025,.032,.021,F]],12)
  const grip=shade&&s===1
  for(let i=0;i<4;i++){
    const z=.069-i*.019,H=.788-abs(i-1.2)*.004,L=[.072,.081,.074,.058][i]*palm
    const x=F+s*.004
    const keys=[[x,H+.012,z,.008],[x+.007*s,H-.012,z,.01],[x+s*.007,H-L*.48,z+.005,.009],
      [x-s*(grip?.039:.007),H-L*.82,z+.009,.008],[x-s*(grip?.05:.021),H-L*(grip?.63:1),z+.01,.007],
      [x-s*(grip?.05:.024),H-L*(grip?.6:1.033),z+.011,.001]]
    pipe(leather,d.glove,handBind,curve(keys,2),.01,7)
    if(i!==3)line(leather,id===2?thread:0x946155,hand,[[F+.023*s,.836,z-.009],[F+.026*s,.813,z],[F+.019*s,.79,z]],.0016,4)
  }
  line(leather,d.glove,hand,[[F,.836,.049,.014],[F-s*.013,.82,.072,.015],[F-s*.023,.796,.089,.012],[F-s*.033,.782,.086,.007],[F-s*.033,.78,.084,.001]],.012,8)
}

function jacket({cut,line,pipe,oval,rose,ring},r,d){
  const {id,female,shade,spine,hips,chest,shoulder,limbs}=r
  const waist=female?.122:shade?.145:id===1?.151:.133
  const bind=p=>p[1]<1.106?seam(hips,spine,smooth((p[1]-.964)/.108)):seam(spine,chest,smooth((p[1]-1.119)/.182))
  const rows=[
    [.851,.142,.098,0],[.904,waist+.038,.126,-.012],[.969,waist+.023,.119,-.004],
    [1.038,waist+.009,.104,0],[1.091,waist,.097,0],[1.147,waist+.008,.103,.001],
    [1.214,waist+.026,.111,.004],[1.273,shoulder-.014,.119,.008],[1.317,shoulder-.006,.119,.011],
    [1.382,shoulder+.017,.105,.002],[1.415,shoulder+.013,.098,0],[1.44,shoulder-.021,.081,0],
    [1.465,.082,.067,0],[1.473,.064,.061,0],
  ]
  const bodice=cut(wool,id===0?d.relief:id===2?0x2d8882:d.coat,bind,rows,32,(p,u,j)=>{
    const tuck=cos(u*9+p[1]*8), front=max(0,cos(u))
    p[2]+=tuck*.0024+front*(female?.014:.006)*Math.exp(-((abs(p[0])-.071)**2/.0019+(p[1]-1.29)**2/.003))
    p[3]=.91+.07*tuck-.16*smooth((p[1]-1.355)/.062)-.13*smooth((1.119-p[1])/.079)
    return p
  })
  const sample=(u,j,raise=.003)=>{const p=bodice(u,j);return [p[0]+sin(u)*raise,p[1],p[2]+cos(u)*raise]}
  for(const sign of [-1,1]){
    for(const u of [.55,1.31,2.38])pipe(leather,id===0?thread:d.facet,bind,arc(8,(_,i)=>sample(u*sign,i+3)),.0027,5)
    const lapel=[[.054,1.465,.066],[.107,1.409,.09],[.079,1.374,.112],[.109,1.361,.1],[.053,1.271,.141],[.007,1.185,.119]]
    const points=lapel.map(([x,y,z])=>[x*sign,y,z,.03*(y-1.1)*3,.008])
    pipe(wool,id===2?d.coat:d.lining,bind,points,.02,9,[0,0,1])
    line(metal,gilt,bind,lapel.map(([x,y,z])=>[x*sign,y,z+.009]),.003)
    for(let i=0;i<4;i++){
      const p=sample(sign*(.231+.051*i),i+4,.009)
      oval(metal,gilt,bind,p,[.0087,.0087,.006],9,5)
    }
  }
  // Silk stock, folded neckerchief, wrapped belt and the locking buckle.
  cut(wool,d.silk,chest,[[1.278,.009,.009,.147],[1.337,.05,.014,.124],[1.398,.06,.021,.097],[1.443,.052,.026,.083]],16,(p,u,i)=>{p[2]+=.005*sin(5*u+i*.42);return p})
  for(let j=0;j<3;j++)cut(wool,j===2&&shade?d.lining:d.silk,chest,[[1.419+j*.024,.09,.094,.01],[1.445+j*.024,.092,.098,.009],[1.471+j*.024,.083,.09,.007]],24,(p,u)=>{p[1]+=.014*cos(u+.7*j)+.006*sin(u*3);p[3]=.84+.13*cos(3*u+j);return p})
  oval(metal,bronze,chest,[0,1.408,.123],[.031,.036,.011],14,8)
  ring(metal,gilt,chest,[0,1.408,.135],.024,.029,.003,16)
  rose(chest,[0,1.408,.136],.023)
  const beltW=waist+.027
  const belt=(mat,c,y,h,e=0)=>cut(mat,c,bind,[[y,beltW+e,.125+e,-.002],[y+h,beltW+e-.005,.124+e,-.002]],32,(p,u)=>{p[1]+=.018*sin(u)+.009*cos(u*2);return p})
  belt(leather,hide,.969,.077)
  belt(leather,cordovan,.976,.063,.002)
  belt(metal,bronze,.98,.005,.004);belt(metal,gilt,1.033,.005,.001)
  oval(metal,gilt,bind,[.011,1.018,.132],[.05,.036,.011],14,8,.39)
  oval(leather,hide,bind,[.011,1.018,.139],[.039,.026,.007],14,8,.39)
  rose(bind,[.011,1.018,.145],.025)
  for(const l of limbs){
    const s=l.s
    for(let j=0;j<3;j++)oval(metal,bronze,bind,[s*(.071+j*.021),1.009+s*.011,.117-.012*j],[.005,.005,.005],7,4)
    if(id===3&&s<0||id===2&&s>0)continue
    const X=s*(beltW-.007),Z=.014
    oval(leather,hide,hips,[X, .965, Z],[.036,.076,.075],12,8,.44)
    oval(leather,cordovan,hips,[X+s*.019,.994,Z],[.024,.043,.077],12,8,.38)
    oval(metal,gilt,hips,[X+s*.045,.973,Z],[.005,.01,.01],8,5)
  }
}

function tails({cut,pipe,oval,rose},r,d){
  const {id,hips,shade,female,limbs}=r
  const length=[.326,.594,.528,.21,.847][id], width=female?.178:.19
  for(const l of limbs){
    const {s,skirt,hem}=l
    const bind=p=>p[1]>.852?seam(skirt,hips,smooth((p[1]-.852)/.145)):seam(hem,skirt,smooth((p[1]-.563)/.231))
    const m=14, rows=arc(m,t=>{
      const v=1-t
      return [.994-length*v,width+.019*sin(PI*v)+v*length*.165,.135+length*.151*v+.018*sin(PI*v),-.006-.085*length*v,0,.905]
    })
    const shape=(p,u,j,t)=>{
      const v=1-t, x=(u-.055)/(PI-.115), fold=.009*sin(8.3*u+.41*v)+.007*sin(13*u-v)
      const swing=v*(.014+.043*length)
      const front=max(0,cos(u)),back=max(0,-cos(u))
      p[0]=s*(p[0]+sin(u)*fold*v+.126*v**1.7*front+.018*v*v*back)
      p[2]+=(fold*cos(u)*1.4-swing)*v+front*(.032*sin(PI*v)+.039*v)
      p[1]+=length*v*v*(.43*front**3+.036*sin(6*u)+.013*cos(9*u)+.035*(1-x))
      if(shade){
        const rag=abs(sin(u*13+1.311*s)+.59*sin(u*27))
        p[1]+=v**5*(.048*rag+(s<0?.131:.016)*x+.034*cos(u*3.4))
      }
      p[3]=.85+fold*16-.14*t;return p
    }
    const c=id===0?d.relief:id===2?d.coat:id===3?d.lining:d.coat
    const skirtPiece=cut(wool,c,bind,rows,32,shape,.055,PI-.06)
    const band=(j,offset=0)=>arc(32,u=>{
      const q=skirtPiece(mix(.055,PI-.06,u),j);return [q[0]*1.012,q[1]+offset,q[2]*1.012]
    })
    pipe(wool,d.lining,bind,band(0),.009)
    pipe(metal,shade?bronze:gilt,bind,band(0,.011),.0033,5)
    pipe(wool,id===2?d.relief:d.facet,bind,band(1),.0063,5)
    for(const u of [.055,1.883,2.565,PI-.06]){
      const path=arc(m,(_,j)=>{const [x,y,z]=skirtPiece(u,j);return [x*1.008,y,z*1.009]})
      pipe(wool,u===1.883||u===2.565?d.relief:thread,bind,path,.0036,5)
      if(u===2.565&&id!==3){
        const [x,y,z]=path[3];rose(bind,[x,y,z-.014],.031,-1,gilt,6)
        for(let k=4;k<=7;k++)oval(metal,bronze,bind,path[k],[.006,.006,.005],7,4)
      }
    }
  }
}

// A mantle is not an ellipse: the shoulder is cut into the pattern, then
// gathered at the nape, with a vent in front and pleats widening to the back.
function mantle({surface,pipe,line,oval,rose},r,d){
  const {id,shade,chest,limbs,shoulder}=r
  const length=[.349,.259,.227,.17,.803][id], n=shade?60:44, m=shade?19:13
  const make=(u,v)=>{
    const a=(u-.5)*(TAU-.91-1.29*v), f=abs(a)/PI
    const back=max(0,cos(a)), outside=abs(sin(a)), pleat=sin(a*10+.53*v)+.36*cos(19*a-v)
    const gather=smooth(v/.322), spread=.093+(shoulder+.028)*gather+.043*v
    const ripple=.014*pleat*v+.009*sin(4*a+.76)*v
    const w=spread+(.072*v*back+.042*v)*Number(shade)
    // The central pleats are held in by the pack and its shoulder straps.
    const x=sin(a)*(w+ripple), z=-cos(a)*(.088+.082*gather+.046*v+ripple+.017*v*back)-.022*v+.042*back**4*v*Number(!shade)
    let y=1.49-.116*gather**2-length*max(0,(v-.246)/.754)*(.295+.691*back+.13*outside)+.021*pleat*v*v
    y+=.036*cos(2*a)*v-.014*f+.028*sin(v*PI)*outside
    if(shade) y+=v**4*(.112*(1+sin(a*1.83))+.078*abs(sin(12*a)+.57*cos(24*a)))*(.75+.25*back)
    return [x,y,z,.844+.144*pleat+.07*sin(6*a)-.12*(1-v)]
  }
  const bind=p=>{
    const l=limbs[p[0]>0?1:0], y=p[1]
    const tip=shade?1.072:1.23
    const pinned=smooth((abs(p[0])-(id===0?.126:.075))/.093)
    if(shade&&y<tip+.065)return seam(l.tip,l.cape,smooth((y-tip+.086)/.151))
    if(!shade&&y<tip+.065)return seam(chest,l.tip,pinned)
    return seam(chest,l.cape,pinned*(1-smooth((y-1.369)/.108)))
  }
  const color=id===0?0xb62d49:id===1?0x193d65:id===2?d.relief:id===3?0x276575:0x38293f
  const border=id===0?0xff806a:id===2?bone:id===3?0x69c4bb:id===1?0x6aa9bc:0x995152
  surface(wool,color,bind,n,m,make,false)
  const sample=(u,v,offset=0)=>{const [x,y,z]=make(u,v);return [x*(1+offset),y,z*(1+offset)]}
  const hem=(v,offset=.009)=>arc(n,u=>sample(u,v,offset))
  pipe(wool,d.lining,bind,hem(1),.009,6)
  pipe(metal,shade?bronze:gilt,bind,hem(.993,.022),.004,5)
  pipe(wool,border,bind,hem(.929,.026),.006,6)
  if(id!==3)pipe(metal,bronze,bind,hem(.881,.02),.0021,4)
  for(const u of [0,1]){
    const path=arc(m,v=>sample(u,v,.018))
    pipe(wool,d.lining,bind,path,.009);pipe(metal,gilt,bind,arc(m,v=>sample(u,v,.048)),.0037,5)
  }
  for(let j=1;j<10;j++){
    const u=j/10, center=sample(u,.807,.044), dir=center[2]<0?-1:1
    if(abs(center[0])<.27&&center[2]<-.08){
      if(id!==3)rose(bind,center,shade?.026:.017,dir,gilt,4)
      oval(metal,edge,bind,center,[.005,.005,.005],7,4)
    }
    if(j!==5)pipe(wool,border,bind,arc(9,v=>sample(u,.296+.427*v,.015)),.0019,4)
  }
  for(const s of [-1,1]){
    const x=s*.108
    oval(metal,bronze,chest,[x,1.397,.124],[.034,.032,.013],14,7)
    oval(metal,gilt,chest,[x,1.398,.131],[.028,.027,.011],12,7)
    rose(chest,[x,1.398,.144],.025,1,hide)
    if(id===1||shade){
      const y=shade?1.438:1.444, X=shoulder*s
      oval(leather,d.lining,chest,[X,y,0],[.086,.03,.1],16,8,.61)
      oval(metal,bronze,chest,[X,y+.018,0],[.082,.019,.097],16,8,.61)
      oval(wool,d.relief,chest,[X,y+.026,0],[.067,.019,.081],16,8,.61)
      for(let j=-3;j<=3;j++){
        const z=j*.023,x=X+s*(.072-.006*abs(j))
        line(metal,j%2?gilt:bronze,chest,[[x,y,z,.005],[x+s*.016,y-.028,z,.006],[x+s*.022,y-.067+.005*abs(j),z,.005],[x+s*.024,y-.073+.005*abs(j),z,.001]],.005,5)
      }
    }
  }
  for(let k=0;k<2;k++)pipe(metal,k?bronze:gilt,chest,arc(16,u=>[(u-.5)*.207,1.39-(.051+k*.027)*sin(PI*u),.139+.018*sin(PI*u)]),.0035,5)
}
