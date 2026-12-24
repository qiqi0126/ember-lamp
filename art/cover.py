"""Layered, reproducible painted title screen. All coordinates in a 1600 x 900 composition."""
import math,random,os
from pathlib import Path
import numpy as np
import aggdraw as agg
from PIL import Image,ImageDraw,ImageFilter,ImageColor
from math import sin,cos,pi
S=1.6
W,H=int(1600*S),int(900*S)
R=random.Random(2846);rng=np.random.default_rng(448)
rand=R.uniform;choose=R.choice
X,Y=np.meshgrid(np.arange(W,dtype=np.float32)/S,np.arange(H,dtype=np.float32)/S)
def noise(n,m=None):
    m=m or int(n*.56)
    return np.asarray(Image.fromarray(rng.standard_normal((m,n),dtype=np.float32)).resize((W,H),Image.Resampling.BICUBIC))
def fbm(n=8,k=6,fall=.57,ratio=.56):
    return sum(noise(n*2**i,max(3,int(n*2**i*ratio)))*(fall**i) for i in range(k))
def arr(im):return np.array(im,dtype=np.float32)
def pic(a):return Image.fromarray(a.clip(0,255).astype('uint8'))
def rgb(c):return np.array(ImageColor.getrgb(c),np.float32)
def tint(a,c,x):return a+(rgb(c)-a)*np.clip(x,0,1)[:,:,None]
def glow(x,y,r,v=1):return np.exp(-((X-x)**2+(Y-y)**2*v)/(r*r))
def overlay(im):
    global d,I
    I=im;d=ImageDraw.Draw(I,'RGBA')
def col(c,alpha):return ImageColor.getrgb(c)+(int(max(0,min(255,alpha))),)
def line(coords,c,w=1,a=255):d.line([(x*S,y*S) for x,y in coords],fill=col(c,a),width=max(1,round(w*S)),joint='curve')
def poly(coords,c,a=255):d.polygon([(x*S,y*S) for x,y in coords],fill=col(c,a))
def rect(x,y,w,h,c,a=255):d.rectangle((S*x,S*y,S*(x+w),S*(y+h)),fill=col(c,a))
def el(x,y,w,h,c,a=255,stroke=0):
    box=(S*(x-w),S*(y-h),S*(x+w),S*(y+h))
    if stroke:d.ellipse(box,outline=col(c,a),width=int(max(1,stroke*S)))
    else:d.ellipse(box,fill=col(c,a))
def path(s,c,a=255,w=0):
    g=agg.Draw(I); p=agg.Symbol(s,S)
    tool=agg.Pen(c,w*S,int(a)) if w else agg.Brush(c,int(a)); g.symbol((0,0),p,tool);g.flush()
def wire(x,y,u,v,sag,c,w=1,a=255):
    line([(x+(u-x)*t/40,y+(v-y)*t/40+4*sag*(t/40)*(1-t/40)) for t in range(41)],c,w,a)
def blurred(r):overlay(I.filter(ImageFilter.GaussianBlur(S*r)))
# Storm clouds curl into a broken ring of cold moonlight.
cloud=fbm(7,8,.645,.92);mist=fbm(6,7,.56,1.65)
sky=np.zeros((H,W,3),np.float32)+rgb('#192e3e')
sky=tint(sky,'#668297',Y/690+.27*cloud)
sky=tint(sky,'#b9d5d4',.76*glow(955,399,537,1.8)+.15*mist+.11*cloud)
sky=tint(sky,'#e5e7d2',.73*glow(922,225,243)+.28*glow(900,525,340,4))
sky=tint(sky,'#142230',np.clip(.59-(X/1010)+.08*cloud,0,.83))
moon=glow(966,234,119)
craters=fbm(21,6,.71)
sky=tint(sky,'#fffee6',(moon>.368)*np.clip(.89+.11*craters,.47,1))
sky=tint(sky,'#324f65',np.clip((mist*.35-.16),0,.56)*np.clip(1.4-moon,0,1))
sky=tint(sky,'#172d40',np.clip(.25-Y/430+.15*cloud,0,.68))
overlay(pic(sky));del sky,moon,craters
for i in range(240):
    x,y=rand(0,1600),rand(40,400);r=rand(.2,.9);el(x,y,r,r,'#d7ecf0',rand(40,140))
# City recedes into several planes of cloud, each with its own skyline.
def tower(x,y,w,h,c,spire=True,win=False):
    rect(x-w/2,y-h,w,h,c);top=y-h
    rect(x-w*.58,top,w*1.16,w*.12,c);rect(x-w*.55,top+w*.17,w*1.1,w*.048,c)
    if spire:
        poly([(x-w*.57,top),(x-w*.18,top-w*.76),(x,top-w*1.96),(x+w*.17,top-w*.76),(x+w*.57,top)],c)
        for q in [-1,1]:
            xx=x+q*w*.415;rect(xx-w*.05,top-w*.48,w*.10,w*.54,c);poly([(xx-w*.09,top-w*.48),(xx,top-w),(xx+w*.09,top-w*.48)],c)
        line([(x,top-w*1.86),(x,top-w*2.37)],c,1.25)
    if win:
        for row in range(2):
            for q in [-1,0,1]:
                z=x+q*w*.26;t=top+w*(.34+row*.57);rect(z-w*.039,t,w*.078,w*.29,'#e7c89f',rand(25,176))
                el(z,t,w*.039,w*.1,'#ebc8a1',99)
def city(start,end,y,c,scale):
    x=start
    while x<end:
        w=rand(22,64)*scale;h=rand(24,94)*scale;t=y-h
        rect(x,t,w,h+25,c);poly([(x-4,t+4),(x+w*.47,t-w*rand(.45,1.43)),(x+w+4,t+4)],c)
        for _ in range(R.randint(1,4)):
            u=x+rand(0,w);z=rand(6,38)*scale;rect(u,t-z,4*scale,z+2,c);rect(u-1,t-z,6*scale,3*scale,c)
        for u in range(1,int(w/scale/8)):
            for v in range(3):
                if R.random()<.22:rect(x+u*8*scale,t+(v*13+6)*scale,2*scale,4*scale,'#f3c898',rand(35,180))
        x+=w-1

def marine(x,y,k,c):
    for j,dh in enumerate([.6,1,.74]):
        b=x+(j-1)*91*k;z=y-320*dh*k
        line([(b,y),(b,z)],c,3*k);line([(b+2*k,y),(b+2*k,z+80*k)],c,3*k)
        for i in range(3):
            w=k*(27+14*i);top=z+k*(49+i*48)*dh
            line([(b-w,top+i*3),(b+w,top-i*3)],c,k*(2+i*.65))
            for q in [-1,1]:
                wire(b+q*w,top,b,z,2*k,c,k*.88);wire(b+q*w,top,b+q*49*k,y,5*k,c,.75*k)
        for j in [-1,1]:
            wire(b,z,b+j*134*k,y,18*k,c,1.1*k)
            for h in range(5):wire(b,z+55*k,b+j*(13+h*8)*k,y,2*k,c,.7*k)
        poly([(b,z),(b-22*k,z+3*k),(b-62*k,z-5*k),(b-29*k,z+11*k),(b,z+12*k)],c)
    poly([(x-186*k,y-39*k),(x-109*k,y-33*k),(x+32*k,y-21*k),(x+145*k,y-35*k),(x+179*k,y-63*k),(x+147*k,y),(x-153*k,y+3*k)],c)
    line([(x-242*k,y-76*k),(x-136*k,y-26*k)],c,3*k)
    for j in range(12):rect(x+(-120+j*22)*k,y-19*k,5*k,4*k,'#ffcc92',156)
city(0,1600,539,'#617984',.8)
for i in range(16):tower(rand(580,1590),529,rand(12,34),rand(68,178),'#607781')
blurred(2)
overlay(pic(tint(arr(I),'#b8cecf',glow(838,535,680,24)*.71)))
city(0,672,570,'#374e5e',1.3);city(891,1600,560,'#476877',1.2)
for x in [128,287,444,537,873,914,985,1100,1485]:tower(x,570,rand(18,45),rand(71,143),'#405d6e',True,True)
marine(1021,591,.89,'#3a5262');marine(637,560,.5,'#425968')
# Beacon on the middle promontory. Warm lamplight visible through railings.
B='#2b4050';L='#667b85'
poly([(639,581),(664,541),(707,516),(731,514),(749,492),(796,490),(861,537),(902,550),(922,590)],B)
city(687,836,534,B,.71)
x=774
poly([(x-35,510),(x-17,335),(x+15,335),(x+36,510)],B)
poly([(x+9,335),(x+16,335),(x+36,510),(x+6,510)],L)
for y in [371,409,447,486]:
    w=17+(y-335)*.105
    poly([(x-w,y),(x+w,y-10),(x+w+1,y-2),(x-w,y+9)],'#1c3545',186)
    rect(x+2,y+9,3,8,'#ffd88f',189)
for y,w,h in [(333,26,5),(329,32,4),(339,22,4),(301,23,5),(295,19,6)]:rect(x-w,y,w*2,h,B)
for q in range(-4,5):rect(x+q*7,316,1.2,13,B)
rect(x-29,316,59,1.6,B);rect(x-18,306,36,21,'#f8ce8e')
for i in range(5):rect(x-18+i*9,306,2,22,B)
poly([(x-21,297),(x-12,281),(x,273),(x+12,281),(x+21,297)],B);line([(x,278),(x,251)],B,2)
wire(x-2,271,685,510,34,B,1.3);wire(x+1,275,853,522,32,B,.9)
poly([(x+1,309),(1260,222),(1272,370),(x,323)],'#f5deb2',28)
poly([(x-7,310),(413,268),(357,332),(x,321)],'#fbe0b2',16)
for j in range(4):line([(x-25+j*9,339),(x-19+j*8,347)],B,2)
blurred(.61)
a=arr(I);a=tint(a,'#9bbcc5',glow(934,556,710,44)*.58+mist*.057);a+=glow(774,316,47)[:,:,None]*rgb('#72502a');overlay(pic(a));del a
# Water and streaking reflections
sea=arr(I);ripples=fbm(19,6,.65,7);ref=np.clip(((Y-557)*.012),0,1)
surf=np.zeros_like(sea)+rgb('#587787');surf=tint(surf,'#08131d',(Y-561)/278+ripples*.106)
surf+=glow(839,603,121,1.6)[:,:,None]*(np.maximum(0,.31+ripples*.24))[:,:,None]*rgb('#e5d8b7');surf+=ripples[:,:,None]*5
overlay(pic(sea*(1-ref[:,:,None])+surf*ref[:,:,None]));del surf,sea,ref,ripples
for i in range(2240):
    x,y=rand(200,1500),rand(571,900);w=rand(1,34)*(y-490)/270
    line([(x,y),(x+w,y+rand(-1,1))],choose(['#cbe1e1','#0d202a','#28404c']),rand(.4,1.6),rand(12,64))
for x,y in [(770,557),(721,554),(865,559),(1004,558)]:
    for i in range(90):
        z=rand(21,159);u=x+rand(-1,1)*z*.21;line([(u,y+z),(u+rand(1,8),y+z)],'#ffc87a',rand(.5,1.6),rand(10,98))
marine(303,640,1.2,'#233746')
# Wet dock, cables and splintered pilings.
for j in range(10):
    y=570+j**1.8*5;x=556-j**1.6*17;w=9+j*2
    rect(x,y-34,w,90,'#192c37');rect(x+1,y-34,w*.21,82,'#5d7276',104)
    if j:wire(x,y-20,u,v-20,11+j*3,'#172530',j*.67+1.5)
    u,v=x,y
poly([(0,578),(366,617),(872,732),(1439,900),(0,900)],'#101e29')
for i in range(85):
    y=618+i*3.75;x=362+(y-615)*4.1
    line([(x,y),(x-840,y+124)],choose(['#476372','#060e16','#10161c']),rand(1,5),rand(60,148))
for i in range(9):
    x=325+i**1.4*43;y=590+i**1.42*11;w=16+3*i
    rect(x,y,w,w*3.7,'#12212a');el(x+w/2,y,w/2,w/7,'#455766')
    for k in range(12):line([(x+rand(0,w),y+4),(x+rand(0,w),y+rand(9,w*3))],'#668395',.6,61)
    for k in range(4):wire(x-2,y+9+k*3,x+w+2,y+9+k*3,2,'#645848',2.1,178)
    if i:wire(u,v+10,x+w*.6,y+10,8+i*3,'#0e1c23',2+i*.8)
    u,v=x+w*.6,y
# Frame the illustrated negative space on the left with an old harbour crane and rigging.
for x,y,r in [(68,57,22),(408,-59,7),(1585,99,9)]:
    line([(x,y-186),(x-38,639)],'#172630',r*1.72);line([(x+r*.5,y),(x-35+r*.5,646)],'#39505d',r*.35)
for i in range(7):wire(485+i*28,-24,-56,rand(87,455),rand(17,83),'#192936',rand(.84,3),172)
for i in range(5):wire(1600,rand(-180,19),1315,rand(242,682),rand(5,46),'#152735',rand(1,3),173)
wire(0,180,1182,-86,104,'#0b212e',2,183)
for i in range(17):
    x=rand(572,1043);y=rand(136,370);k=rand(.4,1.3)*(1.5 if i<4 else .77)
    poly([(x+k*dx,y+k*dy) for dx,dy in [(-18,-5),(-10,-6),(-2,-2),(1,-1),(6,-6),(17,-8),(11,-5),(7,-4),(3,0),(-1,4),(-5,0),(-9,-3)]],'#1e3340',rand(100,236))
a=arr(I);a=tint(a,'#08131d',np.clip((670-X)/520+.06*cloud,0,.85)*.77);a=tint(a,'#172838',glow(530,634,391,6)*.59+.084*mist)
overlay(pic(a));del a
# Windblown ragged mantle, backlit seam by seam.
night='#09121b';edge='#9bb2b4';blue='#283d4d';mid='#192b39';black='#060c13';leather='#493b36';gold='#b58650';rust='#795539'
for i in range(32):
    y=rand(361,650);v=rand(24,250);x=rand(1488,1805);w=rand(3,48)
    path(f'M 1330 {y} Q 1520 {y-137} {x} {y-v} L {x-91} {y-v+w} Q 1500 {y-82} 1360 {y+40} Z',choose([night,blue,mid]),rand(110,252))
path('M 1217 271 Q 1267 241 1376 289 Q 1415 290 1473 329 L 1514 333 L 1489 342 Q 1616 339 1681 239 L 1663 404 Q 1570 518 1543 572 L 1753 842 L 1638 1033 L 965 1026 Q 1116 797 1114 685 L 1120 617 Q 1078 656 1006 607 L 992 561 L 1005 524 Q 1078 512 1114 414 Q 1123 376 1190 345 Z',night)
# Cloak with branching folds and fluted edge highlights.
for i in range(115):
    x=rand(1182,1440);y=rand(289,415);u=x+rand(-314,610);v=rand(760,1190);w=rand(9,144)
    if u<1080:u=1080
    b=rand(-20,109);l=rand(-22,56)
    path(f'M {x} {y} Q {x+b} {y+218} {u} {v} Q {x+b+l} {y+230} {x+rand(6,52)} {y+34} Z',choose([blue,black,black,'#38566a','#223445','#070b10']),rand(27,129))
    if i%4==0:path(f'M {x} {y} Q {x+b} {y+218} {u} {v}',choose([blue,black,'#57717d']),rand(30,98),rand(.5,2))
# Oversized turned-up collar and cowl.
path('M 1158 327 Q 1146 277 1137 258 Q 1175 282 1226 276 L 1366 221 L 1420 219 L 1395 282 L 1430 259 L 1400 325 L 1264 393 L 1201 386 Z','#13212e')
path('M 1231 331 Q 1349 252 1415 222 Q 1397 273 1380 294 L 1399 265 L 1364 282 Q 1307 315 1231 331',blue)
path('M 1137 259 Q 1177 272 1228 271 L 1366 221 L 1420 219',edge,131,2.8)
path('M 1143 270 Q 1177 284 1228 285 L 1363 235 L 1412 228',rust,178,2)
# The head is turned left, lit by the overcast sky and the lantern below.
path('M 1147 215 Q 1143 165 1191 125 Q 1243 85 1307 123 Q 1353 153 1357 202 L 1372 231 L 1344 277 Q 1280 341 1188 339 L 1171 303 L 1153 285 L 1147 252 L 1130 237 Z',black)
path('M 1149 213 L 1146 240 L 1137 259 L 1155 267 L 1155 284 L 1172 294 L 1186 322 L 1233 308 L 1242 258 L 1193 199 Z','#1c2025')
path('M 1157 206 L 1137 259 L 1154 266 L 1156 280 L 1184 304 L 1159 264 L 1174 249 Z','#674536')
path('M 1159 214 L 1146 242 L 1136 259 L 1153 264 L 1159 274 L 1164 271 L 1154 257 L 1169 226 Z',gold,206)
path('M 1150 224 L 1171 236 L 1218 216 L 1199 251 L 1175 258 L 1152 246 Z',black)
path('M 1153 234 Q 1164 240 1197 233 L 1174 246 L 1160 246 Z','#c26835')
path('M 1156 237 L 1187 237 L 1168 243 L 1161 242 Z','#ffdb89')
for i in range(7):
    x=1159+i*6;line([(x,276+i*.54),(x+5,288+i*2)],rust,1.3)
path('M 1145 267 L 1154 269 Q 1185 276 1212 255 M 1156 283 Q 1182 314 1215 303',gold,140,1.3)
# Heavy waxed hood with a rim, seams and chains.
path('M 1102 224 Q 1119 173 1153 124 Q 1172 103 1217 83 L 1268 85 Q 1349 102 1372 173 Q 1380 224 1356 273 L 1371 296 Q 1343 311 1323 346 L 1231 396 L 1196 359 Q 1204 304 1229 262 Q 1202 195 1153 208 Z','#12222e')
path('M 1104 221 Q 1129 143 1168 115 L 1216 86 L 1274 92 L 1285 102 Q 1214 95 1174 150 L 1161 180 L 1240 254 L 1228 267 Q 1198 192 1150 210 Z','#384e5d')
path('M 1120 200 Q 1157 134 1207 101 L 1247 89 L 1214 83 L 1167 111 Z','#5f7982')
path('M 1196 352 Q 1255 242 1241 168 Q 1305 195 1297 149 Q 1340 189 1326 230 Q 1323 258 1269 297 L 1246 360 Z','#1e3140')
path('M 1244 170 Q 1280 249 1217 335 L 1232 277 L 1225 239 L 1192 183 Z','#080f18')
path('M 1231 362 Q 1292 322 1357 216 L 1354 273 L 1371 296 L 1305 337 Z','#090e15')
for i in range(36):
    x=rand(1240,1360);z=rand(128,215);r=rand(9,50)
    path(f'M {x} {z} Q {x+12} {z+64} {x-r} {z+100}',choose(['#293f4e','#547082','#09121d','#0b1623']),rand(30,108),rand(.5,5))
path('M 1103 224 Q 1124 164 1154 124 Q 1176 101 1217 83 L 1268 85 Q 1349 103 1371 171',edge,213,3.4)
path('M 1105 225 Q 1169 188 1205 230 L 1229 262 Q 1211 297 1196 352',gold,172,3)
path('M 1108 218 Q 1164 178 1210 226 L 1236 262 Q 1218 296 1203 353','#04090e',233,4)
path('M 1112 206 Q 1176 105 1250 102 Q 1302 93 1354 158','#6c8184',151,1.5)
for i in range(31):
    t=i/30;x=1116+t*142;y=206-198*t+96*t*t;line([(x,y),(x+1.9,y+4)],'#bca984',1.4,138)
for x,y in [(1221,224),(1235,244),(1244,265),(1227,295),(1221,318),(1210,340)]:
    el(x,y,3.6,4.3,night);el(x,y,3.6,4.3,gold,169,1.35);el(x-1.2,y-1.5,.84,.84,'#e4d1ac')
# Scarf, broad shoulder and cape gathered at an engraved brooch.
path('M 1142 321 Q 1181 346 1236 341 Q 1369 282 1372 255 Q 1455 282 1509 327 L 1443 325 Q 1339 377 1309 412 L 1267 420 L 1207 392 Z','#0b141e')
for i in range(24):
    y=rand(318,347);q=rand(0,82)
    path(f'M 1146 {y} Q 1242 {y+96} {1370+q} {y-41}',choose(['#344756','#0c1620','#415966','#736151']),rand(40,174),rand(1,8))
path('M 1173 349 Q 1305 397 1401 293 L 1432 301 Q 1331 412 1197 383 Z','#182332',224)
path('M 1173 349 Q 1305 397 1401 293',gold,138,2)
# Arm cradling the swinging light.
path('M 1269 373 Q 1195 308 1128 370 Q 1082 412 1074 481 L 1041 465 L 1022 499 L 980 492 L 985 553 Q 1080 638 1135 588 L 1225 479 Z','#0c1721')
path('M 1219 375 Q 1168 320 1125 374 Q 1090 426 1080 482 L 1118 463 L 1157 386 Z','#31424d')
path('M 1139 368 Q 1093 410 1074 480 L 1035 468 L 1012 473',edge,167,3)
for i in range(21):
    x=rand(1090,1152);y=rand(431,501)
    path(f'M {x} {y} Q {x+9} {y-22} {x+86} {y-rand(5,63)} L {x+29} {y+12} Z',choose(['#071119','#263947','#22313e','#463c39']),rand(52,134))
path('M 1093 444 L 1111 400 Q 1167 425 1203 426 L 1187 475 Z','#332c29')
path('M 1093 444 L 1111 400 Q 1167 425 1203 426 M 1099 440 L 1192 468','#98704d',167,2.4)
path('M 1108 408 L 1144 421 L 1131 453 L 1096 439 Z',gold,193,4)
path('M 1114 423 L 1139 432',gold,209,3)
for j in range(5):el(1148+j*10,440+j*3,2.7,2.9,'#0d1216');el(1148+j*10,440+j*3,2.5,2.7,gold,160,1)
path('M 1014 463 Q 1067 474 1101 522 L 1061 586 L 1005 560 L 969 511 Z','#262428')
for j in range(8):
    x=992+9*j;y=457+j*5
    path(f'M {x} {y} Q {x-25} {y+38} {x-12} {y+77} L {x+5} {y+91} Q {x-10} {y+33} {x+14} {y+6} Z',choose([black,'#533f35','#2c2627']),227)
    path(f'M {x} {y} Q {x-25} {y+38} {x-12} {y+77}',gold,rand(78,181),1.6)
# Cape detailing, broad chest strap and engraved brass clasp.
path('M 1312 353 Q 1456 261 1537 402 L 1562 474 L 1501 448 L 1510 500 L 1454 473 L 1414 505 L 1391 465 L 1327 442 L 1278 458 Z','#1b2b39')
for i in range(32):
    x=rand(1304,1370);y=rand(334,397);u=rand(1378,1583);v=rand(395,568)
    path(f'M {x} {y} Q {u-55} {v-167} {u} {v} L {u-32} {v-69} Z',choose([black,mid,'#456072','#263f52','#0a101a']),rand(43,137))
path('M 1296 354 Q 1442 274 1522 394 L 1571 475 L 1520 461','#8c9893',83,3)
path('M 1318 379 Q 1354 498 1557 560 L 1544 594 Q 1347 535 1283 394 Z','#342e2b')
path('M 1318 379 Q 1354 498 1557 560 M 1545 590 Q 1347 531 1289 394',rust,136,2.6)
for j in range(45):
    t=j/44;x=1319+76*t+161*t*t;y=394+236*t-55*t*t
    line([(x,y),(x+1,y+3)],'#bc9764',1.4,131)
for off in [0,24,47]:
    for j in range(42):
        t=j/41;x=1182+132*t;y=417-42*t+(75+off)*4*t*(1-t)
        el(x,y,3.2,4.6,black,200,2);el(x,y,2.7,4.1,choose([rust,gold,leather]),200,1.3);el(x-1,y+3,1,1,'#dab481',148)
for r,c in [(43,night),(37,rust),(34,night),(31,gold),(28,leather),(23,black),(20,rust),(16,night)]:el(1301,376,r,r,c)
for j in range(22):
    t=j*2*pi/22;u,v=cos(t),sin(t);line([(1301+u*23,376+v*23),(1301+u*30,376+v*30)],'#dbb783',2,144)
poly([(1301,351),(1307,371),(1316,376),(1307,380),(1301,401),(1295,381),(1286,376),(1295,371)],gold)
el(1301,376,5,6,'#e3ba7e');el(1301,376,3,4,'#7a2d1a')
# Glove and iron handle.
el(950,517,39,55,black,255,8);el(950,517,39,55,'#986334',214,2.2)
path('M 1017 477 L 977 450 L 936 446 L 919 456 L 910 477 L 914 500 L 930 507 L 956 501 L 967 485 L 990 505 Z','#241e20')
for i in range(4):
    x=908+i*12;y=458-i*2
    path(f'M {x} {y+8} L {x+6} {y} L {x+16} {y+3} L {x+14} {y+34} L {x+10} {y+42} L {x} {y+35} Z','#382825')
    path(f'M {x+5} {y} L {x} {y+9} L {x+2} {y+34} L {x+11} {y+40}',gold,193,2.5)
    line([(x+3,y+16),(x+13,y+18)],black,2);line([(x+5,y+24),(x+12,y+25)],rust,2)
path('M 936 447 L 965 441 L 986 450 L 996 459 L 960 461 L 937 468 L 923 459 Z','#402f2a')
path('M 933 448 L 966 440 L 985 451 M 944 467 L 959 461 L 979 460','#b18a64',195,2.2)
# Flame is painted through translucent faceted glass, then framed with iron filigree.
for angle in [-1,1]:
    path(f'M {950+angle*10} 508 Q {950+angle*76} 519 {950+angle*57} 581 Q {950+angle*76} 622 {950+angle*37} 687',night,255,9)
    path(f'M {950+angle*10} 508 Q {950+angle*76} 519 {950+angle*57} 581 Q {950+angle*76} 622 {950+angle*37} 687',gold,232,2.6)
el(950,516,14,14,night);el(950,516,10,10,gold,221,2)
poly([(889,569),(912,541),(925,537),(940,520),(960,520),(973,535),(990,541),(1011,569)],night)
for j in range(-3,4):
    path(f'M {950+j*3} 526 Q {950+j*6} 548 {950+17*j} 568',gold,200,2.8)
for j,(y,w) in enumerate([(531,16),(538,28),(545,33),(558,45),(568,62),(576,55),(681,51),(691,60),(701,48),(710,32)]):
    el(950,y,w,8,night);el(950,y-3,w,5,rust,232,2);el(946,y-5,w*.8,4,gold,182,1.2)
for j in range(-5,6):
    x=950+j*6;rect(x,547,2.4,5,'#f6c478',220)
poly([(896,577),(1005,577),(994,680),(966,693),(921,687),(906,680)],'#d77021')
poly([(907,582),(988,584),(983,675),(958,685),(923,682)],'#ffb232')
for i in range(75):
    x=rand(902,989);line([(x,580),(x+rand(-6,6),rand(588,682))],'#ffea98',rand(.65,2),rand(5,67))
path('M 946 668 Q 916 649 937 615 Q 934 638 948 626 Q 965 600 951 585 Q 984 611 966 640 Q 981 629 979 612 Q 987 661 959 671 Z','#fff6a9')
path('M 947 666 Q 936 637 958 612 Q 952 628 964 639 Q 973 651 959 667 Z','#fffde9')
el(950,673,21,6,leather);rect(937,667,26,9,rust)
for j in [-1,1]:
    for dx in [26,53]:
        u=950+j*dx;v=950+j*(dx-6)
        line([(u,576),(v,683)],night,8);line([(u+j*2,576),(v+j*2,682)],gold,2.4)
    path(f'M {950+j*49} 580 Q {950+j*45} 620 {950+j*26} 638 Q {950+j*46} 649 {950+j*45} 680',night,255,3)
    path(f'M {950+j*21} 685 Q 950 655 {950-j*21} 685',night,215,3.8)
    wire(950+j*52,579,950+j*27,585,14,night,4)
    path(f'M {950+j*25} 585 Q 950 616 950 627',night,203,2)
path('M 921 714 L 950 734 L 979 714 Z',night);el(950,735,6,11,gold);el(950,735,4,8,night)
for i in range(6):el(950,743+8*i,4-(i%2)*2,6,gold,199,1.65)
# Scratches follow rain and fabric, avoiding a flat vector sheen.
for i in range(9500):
    x,y=rand(990,1633),rand(119,939)
    if x<1190 and y<368 or x<1097 and y>602:continue
    if sum(I.getpixel((min(W-1,int(S*x)),min(H-1,int(S*y)))))>255:continue
    u=rand(0,7);line([(x,y),(x+u*.2,y+u)],choose([edge,'#b5956d',black]),rand(.3,.95),rand(4,37))
# Threshold the local palette into small irregular dry brush strokes.
a=arr(I);bend=fbm(65,5,.62,.91);brush=fbm(245,4,.58,1.62)
yy=((Y+(.56*bend+.21*brush))*S).astype(np.int32).clip(0,H-1);xx=((X+.35*mist+.55*brush)*S).astype(np.int32).clip(0,W-1)
a=a[yy,xx];del yy,xx
a+=(mist*.9+cloud*.5+brush*2.05+bend*1.8)[:,:,None]
a=tint(a,'#050d16',np.clip((Y-717)/246,0,.82)*(.67-.12*cloud))
# Two pools of warm light. Add local bounced highlights to the sleeve and face.
for rad,color in [(290,[42,16,0]),(179,[78,27,2]),(92,[69,31,4]),(49,[72,83,28])]:
    a+=glow(950,632,rad)[:,:,None]*np.array(color,'f')
a+=glow(1172,240,31)[:,:,None]*np.array([57,19,1],'f')
a+=glow(1084,572,183)[:,:,None]*np.maximum(a[:,:,:1]-28,0)*np.array([.8,.16,0],'f')
a=tint(a,'#030b13',np.clip(((X-913)/1180)**2+((Y-386)/890)**2-.27,0,.75))
a=tint(a,'#081621',(.046*cloud+.042*mist+.05)*glow(1140,807,562,4))
overlay(pic(a));del a
for i in range(1540):
    x,y=rand(0,1600),rand(0,900);k=rand(1,26)
    line([(x,y),(x-k*.44,y+k)],'#a8c6cf',rand(.18,.72),rand(3,39))
for i in range(297):
    x,y=R.gauss(992,151),R.gauss(640,142);r=rand(.45,1.35)
    if r>1.2:el(x,y,r*3,r*3,'#ffa82c',18)
    line([(x,y),(x+rand(-1,3),y-r*rand(1,4))],choose(['#ffcd73','#f9983d','#cc6626']),r,rand(43,220))
a=arr(I)+rng.normal(0,3.1,(H,W,1)).astype('f');I=pic(a)
Path('public/art').mkdir(exist_ok=True,parents=True);I.save('public/art/harbor.webp',quality=94,method=5)
Path('qa-output').mkdir(exist_ok=True);I.resize((1280,720),Image.Resampling.LANCZOS).save('qa-output/cover.jpg',quality=95)
