import {TAU,PI,cos,sin,abs,max,mix,arc,smooth,seam,curve,ink,bone,hide,thread,gilt,edge,bronze,cordovan,skin,light,wool,hair,leather,metal} from './actor-atelier.js'

// Profiles follow the jaw, cheekbone, eye socket and temple rather than using
// a sphere. Features and painted details are projected onto that same shell.
export function portrait(a,r,d){
  if(r.shade){hood(a,r,d);return}
  const {cut,pipe,surface,oval,line,ring}=a,{id,female,head,neck}=r
  const face=[0xffc299,0xd99671,0xffc9aa,0xeda579][id]
  const iris=[0x3b9890,0x5badd0,0x6e7352,0x5bc1af][id]
  const lip=[0xb14550,0x8d4840,0xbe6261,0xa45649][id]
  const base=[0x261c2b,0x332433,0x442636,0x773c2d][id]
  const mid=[0x412d40,0x54313a,0x61323c,0xa34c2b][id]
  const glint=[0x684358,0x775251,0x955047,0xe1874a][id]
  const w=female?.972:id===1?1.057:1,z0=.019
  const rows=[
    [1.503,.008,.012,.074],[1.509,.031,.036,.062],[1.522,female?.044:.055,.053,.051],
    [1.539,female?.059:.071,.067,.041],[1.558,female?.069:.079,.08,.031],[1.58,.082,.089,.023],
    [1.606,.093,.097,z0],[1.624,.095,.098,z0],[1.641,.096,.1,z0],[1.661,.096,.104,z0],
    [1.681,.094,.105,z0],[1.706,.09,.104,.017],[1.727,.078,.095,.014],
    [1.75,.054,.067,.012],[1.762,.026,.03,.01],[1.766,0,0,.009],
  ].map(([y,x,b,z])=>[y,w*x,b,z,0,.93])
  const relief=(x,y)=>{
    const u=abs(x)
    const pit=(x0,y0,rx,ry)=>Math.exp(-(((u-x0)/rx)**2+((y-y0)/ry)**2))
    return .0051*pit(.042,1.604,.036,.019)-.005*pit(.044,1.632,.035,.014)+.0048*pit(.041,1.656,.05,.01)+.004*pit(0,1.554,.036,.02)+.0042*pit(0,1.52,.036,.01)
  }
  const z=(x,y)=>{
    let j=0
    while(j<rows.length-2&&rows[j+1][0]<y)j++
    const p=rows[j],q=rows[j+1],v=(y-p[0])/(q[0]-p[0]),w=mix(p[1],q[1],v)
    return mix(p[3],q[3],v)+mix(p[2],q[2],v)*max(0,1-(abs(x)/w)**(2/.93))**(.93/2)+relief(x,y)
  }
  cut(skin,face,p=>seam(neck,head,smooth((p[1]-1.505)/.062)),[[1.38,.066,.067,.006],[1.465,.052,.054,.011],[1.499,.047,.048,.015],[1.555,.047,.048,.007],[1.588,.062,.059,.011]],16)
  cut(skin,face,head,rows,44,(p,u)=>{
    const front=max(0,cos(u)),y=p[1],x=abs(p[0])
    p[2]+=relief(p[0],y)*smooth(front/.3)
    const eyes=Math.exp(-(((x-.046)/.038)**2+((y-1.637)/.018)**2))
    p[3]=(.85+.15*front-.23*eyes)*(.76+.24*smooth((y-1.506)/.042))*(1-.29*smooth((y-1.664)/.054))
    return p
  })
  // A separate wedge gives the nasal bridge a clean silhouette in profile.
  const nose=id===1?1.19:1
  cut(skin,face,head,[[1.571,.005,.004,.119],[1.577,.016,.01,.12],[1.582,.018,.013,.121],[1.59,.012,.016*nose,.123],[1.607,.01,.012*nose,.119],[1.63,.011,.009,.114],[1.654,.014,.006,.114]],14)
  for(const s of [-1,1]){
    const ear=w*.092*s
    oval(skin,face,head,[ear,1.588,.007],[.014,.03,.016],12,8,.88,.004*s)
    oval(skin,0xb76757,head,[ear+.004*s,1.59,.018],[.008,.018,.006],10,6)
    oval(skin,0x8e4743,head,[s*.011,1.579,.131],[.0048,.0021,.0022],7,4)
    if(female||id===1&&s===1){
      oval(metal,gilt,head,[ear,1.564,.019],[.006,.006,.004],8,6)
      ring(metal,gilt,head,[ear+s*.003,1.55,.019],.009,.015,.0026,12)
      if(female)oval(metal,id===2?bone:0x55c4bd,head,[ear+s*.003,1.529,.02],[.006,.011,.005],8,6)
    }
    const y0=id===1?1.624:1.627, ew=female?.055:.051, eh=female?.011:.009
    const eyelid=(u,v,add)=>{
      const x=s*(.017+ew*u), y=y0+.005*(u-.5)+eh*sin(u*PI)**.78*(v*1.99-.92)
      return [x,y,z(x,y)+add+.0056*sin(u*PI)*sin(v*PI)]
    }
    surface(skin,0xffead5,head,12,4,(u,v)=>eyelid(u,v,.0025),false)
    const x=s*(.017+ew*.478),cy=y0-.0003,Z=z(x,cy)+.008
    oval(skin,0x302231,head,[x,cy,Z],[.0112,eh*1.06,.003],14,7)
    oval(skin,iris,head,[x,cy-.001,Z+.001],[.009,eh*.84,.0033],14,7)
    oval(skin,0x211922,head,[x,cy+.001,Z+.004],[.0057,.007,.0021],10,7)
    oval(light,0xfff5de,head,[x-.0033,cy+.0047,Z+.006],[.0028,.0026,.001],7,4)
    for(const j of [0,1]){
      const path=arc(12,u=>[...eyelid(u,j,.005),.001+sin(PI*u)*(j?.0023:.00026)])
      if(j)path.push([s*.078,y0+.007,z(s*.078,y0+.007)+.003,.0003])
      pipe(hair,j?ink:0x9c5449,head,path,.002,5)
    }
    const brow=[[.016,1.647,.002],[.032,1.652,.004],[.053,1.655,.004],[.068,1.654,.0028],[.079,1.648,.0003]]
    line(hair,base,head,brow.map(([x,y,w])=>[s*x,y,z(x,y)+.004,w*(female?1:1.47)]),.003,6)
    if(id===3||id===0) for(const [x,y] of (id===0?[[.065,1.599]]:[[.029,1.602],[.043,1.604],[.048,1.596],[.06,1.601],[.036,1.595]])){
      if(id===0&&s>0)continue
      oval(skin,id===0?0x663444:0xb96b4f,head,[s*x,y,z(x,y)+.001],[.0018,.00165,.001],6,4)
    }
  }
  for(const j of [0,1,2]){
    const mouth=arc(14,u=>{
      const x=(u-.5)*(id===1?.07:.055), bow=sin(PI*u)
      const y=1.549+.0025*(1-bow)+(j===1?-.0042:j===0?.0025+.0017*cos(x*255-PI):0)*bow
      return [x,y,z(x,y)+(j===2?.006:.0045)*bow,.0004+bow*(j===2?.0012:j===1?.0036:.003)]
    })
    pipe(skin,j===2?0x74333a:lip,head,mouth,.002,6)
  }
  if(id===1){
    for(const s of [-1,1]){
      line(hair,base,head,[[s*.002,1.564,.119,.002],[s*.014,1.563,.119,.006],[s*.029,1.558,.112,.006],[s*.044,1.547,.104,.002],[s*.05,1.542,.098,.0005]],.004,7)
      line(hair,base,head,[[s*.093,1.636,.03,.01],[s*.095,1.591,.031,.012],[s*.08,1.555,.061,.011],[s*.055,1.524,.08,.011],[s*.025,1.51,.091,.011],[s*.005,1.505,.089,.01]],.008,8)
    }
    oval(hair,base,head,[0,1.509,.092],[.026,.011,.01],12,7)
  }
  locks(a,r,base,mid,glint)
  if(id===1)peakedCap(a,r,d)
  if(id===2)bonnet(a,r,d)
  if(id===3)goggles(a,r,d)
}

function locks({cut,pipe,line,oval,ring,rose},r,base,mid,glint){
  const {id,female,head,lock,end}=r
  // Scalloped hairline, temple curls, and combed panels, each with a specular ridge.
  const crown=(u,v)=>{
    const a=u*TAU, front=cos(a), edge=(female?1.555:1.571)+.115*smooth((front+.195)/1.05)
    const phi=(v-1)*PI*.52, k=-sin(phi), y=mix(edge,id===0?1.782:1.764,cos(phi)*.94+.06)
    const width=(.107+.007*sin(9*a+.9*v))*k
    return [sin(a)*width,y,.009+front*(id===0?.119:.112)*k]
  }
  const cap=arc(9,v=>[v,1,1])
  cut(hair,base,head,cap,40,(p,u,j)=>crown(u/TAU,j/9))
  for(let j=0;j<20;j++){
    const u=j/20, front=cos(u*TAU)
    if(id!==0&&front>.31)continue
    const trail=arc(10,t=>{
      const q=crown(u+.053*sin(PI*t)*(.6+front),1-t)
      const w=.001+(id===0?.024:.016)*sin(t*PI)**.73
      q[1]-=(.011+.006*cos(j*3.47))*t**5
      if(front<0)q[2]+=.014*t**5
      return [...q,w,w*.65]
    })
    pipe(hair,j%3?base:mid,head,trail,.012,7)
    if(front<.45){
      const path=trail.map(([x,y,z,w])=>[x*1.065,y+w*.61,z*1.105,w*.092])
      pipe(hair,glint,head,path,.002,4)
    }
  }
  for(const s of [-1,1]){
    const curl=[[.066,1.712,.066,.022],[.091,1.679,.062,.021],[.086,1.64,.052,.014],[.094,1.608,.042,.011],[.083,1.574,.052,.006],[.081,1.551,.065,.001]]
    const path=curl.map(([x,y,z,w],i)=>[x*s,y+(female?0:.006*i),z,w])
    line(hair,mid,head,path,.013,8)
    line(hair,glint,head,path.map(([x,y,z,w])=>[x+.004*s,y,z+w,w*.092]),.002,4)
  }
  // S-shaped swept fringe. Its ends taper to points rather than spherical beads.
  const paths=id===3?[
    [[-.072,1.716,.08],[-.075,1.689,.101],[-.063,1.662,.109],[-.043,1.672,.106]],
    [[-.043,1.71,.108],[-.039,1.675,.121],[-.024,1.658,.127],[-.01,1.648,.125]],
    [[.022,1.71,.103],[.007,1.684,.125],[.027,1.664,.121],[.051,1.659,.112]],
    [[.038,1.71,.103],[.062,1.682,.098],[.085,1.667,.086],[.08,1.644,.079]],
  ]:[
    [[-.038,1.741,.068],[-.059,1.712,.094],[-.079,1.68,.082],[-.087,1.65,.071]],
    [[-.035,1.752,.07],[-.001,1.707,.118],[.047,1.679,.113],[.077,1.649,.087]],
    [[-.024,1.749,.066],[.025,1.715,.111],[.071,1.688,.089],[.092,1.656,.065]],
  ]
  for(const path of paths){
    if(id===1)break
    const t=curve(path,4),width=id===3?.019:.024
    for(const p of [0,1])pipe(hair,p?glint:mid,head,t.map(([x,y,z],j)=>{
      const b=width*(1-j/(t.length-1))**.61
      return [x,y+(p?.002:0),z+(p?.69*b:0),b*(p?.092:1),b*(p?.063:.71)]
    }),.02,p?4:9,[0,0,1])
  }
  if(!female)return
  if(id===2){
    oval(hair,mid,head,[0,1.612,-.105],[.088,.077,.068],18,12)
    for(let i=0;i<5;i++)ring(hair,i%2?mid:base,head,[.009*i-.014,1.617,-.143],.054,.058,.0115,18,.013)
    for(const s of [-1,1])line(wool,s>0?0xd9c299:0xffe9bd,lock,[[s*.034,1.608,-.168,.018,.006],[s*.041,1.537,-.165,.018,.005],[s*.064,1.464,-.136,.017,.005],[s*.074,1.394,-.194,.012,.005]],.015,6,[0,0,1])
    return
  }
  const route=curve([[-.001,1.683,-.095],[-.051,1.609,-.106],[-.103,1.552,-.107],[-.139,1.49,-.132],[-.171,1.422,-.17],[-.186,1.358,-.19],[-.18,1.284,-.228],[-.194,1.199,-.235],[-.207,1.133,-.221]],6)
  const bind=p=>p[1]>1.45?seam(lock,head,smooth((p[1]-1.525)/.099)):seam(end,lock,smooth((p[1]-1.299)/.099))
  for(let i=0;i<3;i++){
    const path=route.map(([x,y,z],j)=>{
      const t=j/(route.length-1),a=t*TAU*3.49+TAU*i/3,k=1-t*.502
      return [x+.024*k*cos(a),y,z+.017*k*sin(2*a+.38),.025*k,.024*k]
    })
    pipe(hair,i===1?mid:base,bind,path,.022,9,[0,0,1])
    pipe(hair,i===1?glint:mid,bind,path.map(([x,y,z,w])=>[x+.004,y,z-w*.96,w*.12]),.003,5)
  }
  for(const j of [10,29,47]){
    const [x,y,z]=route[j], w=j===10?.043:j===29?.034:.026
    cut(metal,gilt,bind,[[y-.009,w*.97,w*.94,z,x],[y-.006,w,w,z,x],[y+.006,w,w,z,x],[y+.009,w*.97,w*.95,z,x]],14)
  }
  line(hair,mid,end,[[-.206,1.132,-.223,.014],[-.209,1.091,-.212,.021],[-.194,1.047,-.204,.01],[-.171,1.027,-.209,.0006]],.02,8)
  const jewel=[-.084,1.626,-.084]
  ring(metal,gilt,head,jewel,.036,.038,.005,18)
  rose(head,[-.084,1.626,-.094],.044,-1,gilt)
  oval(metal,0xcc4152,head,[-.084,1.626,-.105],[.011,.012,.009],9,6)
  for(const s of [-1,1]){
    line(metal,bronze,head,[[-.072,1.626,-.088],[-.102,1.668,-.09],[-.131+s*.019,1.733,-.074]],.0036,6)
    oval(metal,gilt,head,[-.131+s*.019,1.733,-.074],[.007,.011,.007],8,5)
  }
}

function peakedCap({cut,pipe,surface,oval,rose,ring},r,d){
  const h=r.head, navy=0x1a2c48
  const cap=(mat,c,rows)=>cut(mat,c,h,rows,32,(p,u)=>{p[1]+=(.014*sin(u)+.009*cos(u))*smooth((1.799-p[1])/.029);return p})
  cap(leather,0x292534,[[1.664,.113,.124,.014],[1.677,.119,.133,.014],[1.718,.122,.135,.014]])
  cap(wool,d.coat,[[1.706,.119,.135,.012],[1.724,.137,.149,.014],[1.754,.15,.165,.026],[1.768,.145,.159,.028],[1.782,.123,.132,.029],[1.794,.081,.087,.029],[1.799,.001,.001,.03]])
  for(const y of [1.669,1.711,1.754]){
    const w=y<1.73?.123:.151
    cap(metal,y===1.754?bronze:gilt,[[y,w,w+.015,y<1.73?.014:.026],[y+.005,w,w+.015,y<1.73?.014:.026]])
  }
  const peak=(u,v)=>{
    const a=(u-.5)*PI*.93, z=cos(a)
    return [sin(a)*(.119+.022*v),1.684-.03*v*z+.011*sin(a)-.016*sin(a)**2,.019+z*(.125+.06*v)]
  }
  surface(leather,navy,h,24,4,peak,false)
  pipe(leather,ink,h,arc(24,u=>peak(u,1)),.005)
  pipe(metal,bronze,h,arc(24,u=>peak(u,.88)),.0022,5)
  for(const s of [-1,1])oval(metal,gilt,h,[s*.113,1.692,.064],[.011,.012,.011],10,6)
  ring(metal,gilt,h,[0,1.723,.168],.025,.029,.004,18)
  rose(h,[0,1.724,.17],.036)
  rose(h,[0,1.739,-.14],.035,-1)
}

function bonnet({cut,pipe,oval,ring,rose},r,d){
  const h=r.head
  const linen=cut(wool,bone,h,[[1.651,.117,.126,-.006],[1.693,.123,.139,.002],[1.739,.119,.119,-.003],[1.778,.096,.103,-.007],[1.794,.067,.073,-.011],[1.796,.001,.001,-.012]],32,(p,u,j)=>{
    p[1]+=((j<3?.046:.008)*cos(u)+.007*sin(3*u))*(j===5?0:1);p[3]=.903+.073*cos(9*u);return p
  })
  for(let j=0;j<2;j++)pipe(wool,j?0x338e88:d.relief,h,arc(32,t=>linen(t*TAU,j).slice(0,3)),j?.006:.009,6)
  for(const s of [-1,1]){
    const x=s*.107
    oval(wool,bone,h,[x,1.675,-.033],[.021,.054,.085],12,7,.72,.018*s)
    ring(metal,gilt,h,[x,1.671,.014],.017,.021,.003,12)
  }
  oval(metal,0x3b9587,h,[0,1.738,.145],[.025,.024,.008],14,8)
  ring(metal,gilt,h,[0,1.738,.149],.025,.025,.003,16)
  rose(h,[0,1.738,.152],.024,1,edge,4)
  rose(h,[0,1.704,-.147],.036,-1,gilt)
}

function goggles({cut,pipe,oval,ring,line},r,d){
  const h=r.head, cap=cut(leather,cordovan,h,[[1.586,.11,.126,0],[1.647,.117,.132,.003],[1.69,.118,.131,.002],[1.742,.111,.124,.002],[1.775,.088,.093,.003],[1.799,.057,.063,.006],[1.806,.001,.001,.006]],30,(p,u,j)=>{
    p[1]+=(j===0?.116:j===1?.062:j===2?.031:0)*max(0,cos(u));p[3]=.94+.064*cos(6*u);return p
  })
  for(let i=0;i<8;i++)pipe(leather,thread,h,arc(6,(_,j)=>cap(TAU*i/8,j).slice(0,3)),.0024,5)
  pipe(wool,bone,h,arc(36,t=>cap(TAU*t,0).slice(0,3)),.011)
  cut(leather,hide,h,[[1.678,.123,.136,.003],[1.709,.124,.137,.003]],28,(p,u)=>{p[1]+=.029*cos(u);return p})
  for(const s of [-1,1]){
    oval(wool,bone,h,[s*.104,1.608,.002],[.025,.069,.05],14,8,.75)
    oval(leather,cordovan,h,[s*.117,1.608,.002],[.022,.063,.048],14,8,.75)
    oval(metal,bronze,h,[s*.135,1.617,0],[.008,.025,.025],10,6)
    line(leather,cordovan,h,[[s*.119,1.574,.004,.014,.006],[s*.11,1.527,.004,.014,.006],[s*.124,1.466,-.011,.013,.006]],.013,6,[1,0,0])
    const x=s*.051
    oval(leather,hide,h,[x,1.727,.125],[.054,.052,.029],16,9)
    ring(metal,gilt,h,[x,1.728,.151],.042,.043,.009,22)
    oval(metal,0x25748a,h,[x,1.729,.153],[.037,.037,.014],16,9)
    line(light,0x9adfdb,h,[[x-.026,1.733,.164,.001],[x-.019,1.748,.165,.003],[x-.007,1.753,.164,.0006]],.003,5)
    ring(metal,bronze,h,[x,1.728,.158],.035,.036,.003,20)
  }
  oval(metal,gilt,h,[0,1.728,.142],[.014,.007,.006],9,6)
}

function hood({surface,cut,line,pipe,oval,ring,rose},r,d){
  const h=r.head
  cut(wool,ink,h,[[1.4,.093,.094,0],[1.494,.11,.114,0],[1.635,.112,.112,.004],[1.778,.078,.098,.005]],20)
  oval(wool,0x181321,h,[0,1.617,.107],[.143,.18,.073],24,14)
  const rows=[[1.406,.131,.135,-.028],[1.45,.174,.159,-.028],[1.494,.17,.156,-.028],[1.563,.149,.155,-.03],[1.647,.151,.168,-.019],[1.726,.145,.164,-.001],[1.783,.125,.135,.009],[1.829,.083,.088,.016],[1.868,.023,.039,.032],[1.878,.001,.001,.041]]
  const cowl=cut(wool,0x292438,h,rows,36,(p,u,j)=>{
    const b=max(0,cos(u)), folds=sin(9*u+j*.41)*.011
    p[0]+=folds*sin(u);p[2]+=folds*cos(u)+b*b*(j>4?.042:.009)
    p[1]+=.011*sin(4*u+j*.46)*Number(j<9);p[3]=.841+folds*16+.089*cos(u*4);return p
  })
  for(const u of [1.43,2.12,2.91,3.38,4.25,4.82])pipe(wool,d.facet,h,arc(8,(_,j)=>cowl(u,j).slice(0,3)),.0033)
  const mouth=[[0,1.432,.124],[.073,1.463,.157],[.118,1.551,.169],[.121,1.646,.189],[.097,1.735,.206],[.054,1.777,.181],[0,1.81,.133]]
  for(const s of [-1,1]){
    const path=mouth.map(([x,y,z])=>[s*x,y,z])
    line(wool,0x4b374d,h,path,.021,9)
    line(metal,bronze,h,path.map(([x,y,z])=>[x-s*.008,y,z+.019]),.004,6)
    line(wool,0x8f453c,h,path.map(([x,y,z])=>[x+s*.009,y,z+.018]),.006)
  }
  const mask=cut(leather,0x100e19,h,[[1.445,.001,.019,.154],[1.508,.063,.043,.142],[1.559,.092,.053,.144],[1.626,.109,.061,.143],[1.686,.111,.058,.141],[1.728,.093,.048,.151],[1.764,.06,.036,.153],[1.79,.001,.019,.149]],28,(p,u)=>{
    p[2]+=.019*max(0,cos(u))**20;p[3]=.69+.144*cos(6*u);return p
  })
  for(const s of [-1,1]){
    const eye=(u,v)=>[s*(.013+u*.083),1.63+.027*u+.007*sin(PI*u)*(2*v-1),.223-u*.036+.002*sin(PI*u)]
    surface(light,0xffb437,h,12,2,eye,false)
    pipe(light,0xfff4ac,h,arc(12,u=>[...eye(u,.5),.0031*sin(PI*u)]),.003,5)
    line(metal,bronze,h,[[s*.013,1.645,.22,.002],[s*.066,1.677,.209,.004],[s*.096,1.687,.185,.002],[s*.103,1.703,.184,.001]],.003)
    line(metal,0x805140,h,[[s*.084,1.629,.192,.002],[s*.061,1.598,.205,.003],[s*.023,1.546,.204,.002],[0,1.491,.194,.001]],.003)
    pipe(metal,bronze,h,arc(4,(_,j)=>{const [x,y,z]=mask(s*.271,j+2);return [x,y,z+.003]}),.002)
    for(let j=0;j<3;j++)oval(light,0xe7782f,h,[s*(.062-.007*j),1.621-.016*j,.207],[.0017,.004*(3-j),.002],6,4)
  }
  rose(h,[0,1.726,.222],.034,1,gilt,6)
  rose(h,[0,1.653,-.19],.078,-1,bronze,8)
  ring(metal,bronze,h,[0,1.653,-.192],.054,.06,.003,24)
  oval(light,0xff9342,h,[0,1.653,-.207],[.008,.019,.005],9,6)
}
