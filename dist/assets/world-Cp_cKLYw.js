import{m as _h,c as xh,f as vh}from"./index-B8bxccCk.js";const ka="180",Mh=0,hc=1,yh=2,Rl=1,Cl=2,$n=3,gi=0,tn=1,un=2,di=0,Ii=1,pi=2,uc=3,fc=4,Sh=5,Pi=100,bh=101,Eh=102,Th=103,wh=104,Ah=200,Rh=201,Ch=202,Ph=203,qo=204,Yo=205,Dh=206,Lh=207,Ih=208,Uh=209,Nh=210,Fh=211,Oh=212,Bh=213,zh=214,jo=0,$o=1,Ko=2,hr=3,Zo=4,Jo=5,Qo=6,ta=7,Gs=0,kh=1,Hh=2,mi=0,Vh=1,Gh=2,Wh=3,Xh=4,qh=5,Yh=6,jh=7,dc="attached",$h="detached",Pl=300,ur=301,fr=302,ea=303,na=304,Ws=306,Br=1e3,li=1001,ia=1002,pn=1003,Kh=1004,Qr=1005,fn=1006,eo=1007,Kn=1008,kn=1009,Dl=1010,Ll=1011,zr=1012,Ha=1013,Ni=1014,Rn=1015,jr=1016,Va=1017,Ga=1018,kr=1020,Il=35902,Ul=35899,Nl=1021,Fl=1022,dn=1023,Hr=1026,Vr=1027,Xs=1028,Wa=1029,Ol=1030,Xa=1031,qa=1033,Ps=33776,Ds=33777,Ls=33778,Is=33779,ra=35840,sa=35841,oa=35842,aa=35843,ca=36196,la=37492,ha=37496,ua=37808,fa=37809,da=37810,pa=37811,ma=37812,ga=37813,_a=37814,xa=37815,va=37816,Ma=37817,ya=37818,Sa=37819,ba=37820,Ea=37821,Ta=36492,wa=36494,Aa=36495,Ra=36283,Ca=36284,Pa=36285,Da=36286,Zh=3200,Jh=3201,qs=0,Qh=1,ci="",ln="srgb",dr="srgb-linear",Fs="linear",_e="srgb",Bi=7680,pc=519,tu=512,eu=513,nu=514,Bl=515,iu=516,ru=517,su=518,ou=519,La=35044,au=35048,mc="300 es",On=2e3,Os=2001;class gr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let gc=1234567;const Nr=Math.PI/180,Gr=180/Math.PI;function zn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function Ya(i,t){return(i%t+t)%t}function cu(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function lu(i,t,e){return i!==t?(e-i)/(t-i):0}function Fr(i,t,e){return(1-e)*i+e*t}function hu(i,t,e,n){return Fr(i,t,1-Math.exp(-e*n))}function uu(i,t=1){return t-Math.abs(Ya(i,t*2)-t)}function fu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function du(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function pu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function mu(i,t){return i+Math.random()*(t-i)}function gu(i){return i*(.5-Math.random())}function _u(i){i!==void 0&&(gc=i);let t=gc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xu(i){return i*Nr}function vu(i){return i*Gr}function Mu(i){return(i&i-1)===0&&i!==0}function yu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Su(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bu(i,t,e,n,r){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),u=o((t+n)/2),h=s((t-n)/2),d=o((t-n)/2),m=s((n-t)/2),g=o((n-t)/2);switch(r){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*m,a*c);break;case"YXY":i.set(l*m,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*m,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function An(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ja={DEG2RAD:Nr,RAD2DEG:Gr,generateUUID:zn,clamp:ne,euclideanModulo:Ya,mapLinear:cu,inverseLerp:lu,lerp:Fr,damp:hu,pingpong:uu,smoothstep:fu,smootherstep:du,randInt:pu,randFloat:mu,randFloatSpread:gu,seededRandom:_u,degToRad:xu,radToDeg:vu,isPowerOfTwo:Mu,ceilPowerOfTwo:yu,floorPowerOfTwo:Su,setQuaternionFromProperEuler:bu,normalize:fe,denormalize:An};class kt{constructor(t=0,e=0){kt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Bn{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3];const d=s[o+0],m=s[o+1],g=s[o+2],x=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=m,t[e+2]=g,t[e+3]=x;return}if(h!==x||l!==d||c!==m||u!==g){let p=1-a;const f=l*d+c*m+u*g+h*x,M=f>=0?1:-1,E=1-f*f;if(E>Number.EPSILON){const S=Math.sqrt(E),T=Math.atan2(S,f*M);p=Math.sin(p*T)/S,a=Math.sin(a*T)/S}const y=a*M;if(l=l*p+d*y,c=c*p+m*y,u=u*p+g*y,h=h*p+x*y,p===1-a){const S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[o],d=s[o+1],m=s[o+2],g=s[o+3];return t[e]=a*g+u*h+l*m-c*d,t[e+1]=l*g+u*d+c*h-a*m,t[e+2]=c*g+u*m+a*d-l*h,t[e+3]=u*g-a*h-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),h=a(s/2),d=l(n/2),m=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*m*g,this._y=c*m*h-d*u*g,this._z=c*u*g+d*m*h,this._w=c*u*h-d*m*g;break;case"YXZ":this._x=d*u*h+c*m*g,this._y=c*m*h-d*u*g,this._z=c*u*g-d*m*h,this._w=c*u*h+d*m*g;break;case"ZXY":this._x=d*u*h-c*m*g,this._y=c*m*h+d*u*g,this._z=c*u*g+d*m*h,this._w=c*u*h-d*m*g;break;case"ZYX":this._x=d*u*h-c*m*g,this._y=c*m*h+d*u*g,this._z=c*u*g-d*m*h,this._w=c*u*h+d*m*g;break;case"YZX":this._x=d*u*h+c*m*g,this._y=c*m*h+d*u*g,this._z=c*u*g-d*m*h,this._w=c*u*h-d*m*g;break;case"XZY":this._x=d*u*h-c*m*g,this._y=c*m*h-d*u*g,this._z=c*u*g+d*m*h,this._w=c*u*h+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(n>a&&n>h){const m=2*Math.sqrt(1+n-a-h);this._w=(u-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>h){const m=2*Math.sqrt(1+a-n-h);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+h-n-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*r+e*this._y,this._z=m*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,n=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_c.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_c.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*n),u=2*(a*e-s*r),h=2*(s*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return no.copy(this).projectOnVector(t),this.sub(no)}reflect(t){return this.sub(no.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const no=new N,_c=new Bn;class Yt{constructor(t,e,n,r,s,o,a,l,c){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c)}set(t,e,n,r,s,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],m=n[5],g=n[8],x=r[0],p=r[3],f=r[6],M=r[1],E=r[4],y=r[7],S=r[2],T=r[5],b=r[8];return s[0]=o*x+a*M+l*S,s[3]=o*p+a*E+l*T,s[6]=o*f+a*y+l*b,s[1]=c*x+u*M+h*S,s[4]=c*p+u*E+h*T,s[7]=c*f+u*y+h*b,s[2]=d*x+m*M+g*S,s[5]=d*p+m*E+g*T,s[8]=d*f+m*y+g*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*s,m=c*s-o*l,g=e*h+n*d+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=h*x,t[1]=(r*c-u*n)*x,t[2]=(a*n-r*o)*x,t[3]=d*x,t[4]=(u*e-r*l)*x,t[5]=(r*s-a*e)*x,t[6]=m*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(io.makeScale(t,e)),this}rotate(t){return this.premultiply(io.makeRotation(-t)),this}translate(t,e){return this.premultiply(io.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const io=new Yt;function zl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Eu(){const i=Bs("canvas");return i.style.display="block",i}const xc={};function Wr(i){i in xc||(xc[i]=!0,console.warn(i))}function Tu(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const vc=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mc=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wu(){const i={enabled:!0,workingColorSpace:dr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===_e&&(r.r=Zn(r.r),r.g=Zn(r.g),r.b=Zn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(r.r=or(r.r),r.g=or(r.g),r.b=or(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ci?Fs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Wr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Wr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[dr]:{primaries:t,whitePoint:n,transfer:Fs,toXYZ:vc,fromXYZ:Mc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:vc,fromXYZ:Mc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}const ce=wu();function Zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let zi;class Au{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{zi===void 0&&(zi=Bs("canvas")),zi.width=t.width,zi.height=t.height;const r=zi.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=zi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Bs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Zn(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zn(e[n]/255)*255):e[n]=Zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ru=0;class $a{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=zn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ro(r[o].image)):s.push(ro(r[o]))}else s=ro(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function ro(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Au.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Cu=0;const so=new N;class $e extends gr{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,n=li,r=li,s=fn,o=Kn,a=dn,l=kn,c=$e.DEFAULT_ANISOTROPY,u=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=zn(),this.name="",this.source=new $a(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(so).x}get height(){return this.source.getSize(so).y}get depth(){return this.source.getSize(so).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Br:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Br:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=Pl;$e.DEFAULT_ANISOTROPY=1;class le{constructor(t=0,e=0,n=0,r=1){le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],m=l[5],g=l[9],x=l[2],p=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(c+1)/2,y=(m+1)/2,S=(f+1)/2,T=(u+d)/4,b=(h+x)/4,A=(g+p)/4;return E>y&&E>S?E<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(E),r=T/n,s=b/n):y>S?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=T/r,s=A/r):S<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),n=b/s,r=A/s),this.set(n,r,s,e),this}let M=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(h-x)/M,this.z=(d-u)/M,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Pu extends gr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);const r={width:t,height:e,depth:n.depth},s=new $e(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new $a(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fi extends Pu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class kl extends $e{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Du extends $e{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _i{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,En):En.fromBufferAttribute(s,o),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ts.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ts.copy(n.boundingBox)),ts.applyMatrix4(t.matrixWorld),this.union(ts)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Mr),es.subVectors(this.max,Mr),ki.subVectors(t.a,Mr),Hi.subVectors(t.b,Mr),Vi.subVectors(t.c,Mr),ni.subVectors(Hi,ki),ii.subVectors(Vi,Hi),yi.subVectors(ki,Vi);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-yi.z,yi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,yi.z,0,-yi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-yi.y,yi.x,0];return!oo(e,ki,Hi,Vi,es)||(e=[1,0,0,0,1,0,0,0,1],!oo(e,ki,Hi,Vi,es))?!1:(ns.crossVectors(ni,ii),e=[ns.x,ns.y,ns.z],oo(e,ki,Hi,Vi,es))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Gn=[new N,new N,new N,new N,new N,new N,new N,new N],En=new N,ts=new _i,ki=new N,Hi=new N,Vi=new N,ni=new N,ii=new N,yi=new N,Mr=new N,es=new N,ns=new N,Si=new N;function oo(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Si.fromArray(i,s);const a=r.x*Math.abs(Si.x)+r.y*Math.abs(Si.y)+r.z*Math.abs(Si.z),l=t.dot(Si),c=e.dot(Si),u=n.dot(Si);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Lu=new _i,yr=new N,ao=new N;class In{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Lu.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);const e=yr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(yr,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ao.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(ao)),this.expandByPoint(yr.copy(t.center).sub(ao))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Wn=new N,co=new N,is=new N,ri=new N,lo=new N,rs=new N,ho=new N;class Ys{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wn.copy(this.origin).addScaledVector(this.direction,e),Wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){co.copy(t).add(e).multiplyScalar(.5),is.copy(e).sub(t).normalize(),ri.copy(this.origin).sub(co);const s=t.distanceTo(e)*.5,o=-this.direction.dot(is),a=ri.dot(this.direction),l=-ri.dot(is),c=ri.lengthSq(),u=Math.abs(1-o*o);let h,d,m,g;if(u>0)if(h=o*l-a,d=o*a-l,g=s*u,h>=0)if(d>=-g)if(d<=g){const x=1/u;h*=x,d*=x,m=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),m=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-s,-l),s),m=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),m=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(co).addScaledVector(is,d),m}intersectSphere(t,e){Wn.subVectors(t.center,this.origin);const n=Wn.dot(this.direction),r=Wn.dot(Wn)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,r=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,r=(t.min.x-d.x)*c),u>=0?(s=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(s=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Wn)!==null}intersectTriangle(t,e,n,r,s){lo.subVectors(e,t),rs.subVectors(n,t),ho.crossVectors(lo,rs);let o=this.direction.dot(ho),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ri.subVectors(this.origin,t);const l=a*this.direction.dot(rs.crossVectors(ri,rs));if(l<0)return null;const c=a*this.direction.dot(lo.cross(ri));if(c<0||l+c>o)return null;const u=-a*ri.dot(ho);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Vt{constructor(t,e,n,r,s,o,a,l,c,u,h,d,m,g,x,p){Vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c,u,h,d,m,g,x,p)}set(t,e,n,r,s,o,a,l,c,u,h,d,m,g,x,p){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=m,f[7]=g,f[11]=x,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/Gi.setFromMatrixColumn(t,0).length(),s=1/Gi.setFromMatrixColumn(t,1).length(),o=1/Gi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const d=o*u,m=o*h,g=a*u,x=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=m+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+m*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*u,m=l*h,g=c*u,x=c*h;e[0]=d+x*a,e[4]=g*a-m,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=m*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*u,m=l*h,g=c*u,x=c*h;e[0]=d-x*a,e[4]=-o*h,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*u,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*u,m=o*h,g=a*u,x=a*h;e[0]=l*u,e[4]=g*c-m,e[8]=d*c+x,e[1]=l*h,e[5]=x*c+d,e[9]=m*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,m=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=x-d*h,e[8]=g*h+m,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=m*h+g,e[10]=d-x*h}else if(t.order==="XZY"){const d=o*l,m=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+x,e[5]=o*u,e[9]=m*h-g,e[2]=g*h-m,e[6]=a*u,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Iu,t,Uu)}lookAt(t,e,n){const r=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),si.crossVectors(n,an),si.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),si.crossVectors(n,an)),si.normalize(),ss.crossVectors(an,si),r[0]=si.x,r[4]=ss.x,r[8]=an.x,r[1]=si.y,r[5]=ss.y,r[9]=an.y,r[2]=si.z,r[6]=ss.z,r[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],m=n[13],g=n[2],x=n[6],p=n[10],f=n[14],M=n[3],E=n[7],y=n[11],S=n[15],T=r[0],b=r[4],A=r[8],_=r[12],v=r[1],w=r[5],P=r[9],L=r[13],F=r[2],O=r[6],B=r[10],q=r[14],V=r[3],$=r[7],G=r[11],ct=r[15];return s[0]=o*T+a*v+l*F+c*V,s[4]=o*b+a*w+l*O+c*$,s[8]=o*A+a*P+l*B+c*G,s[12]=o*_+a*L+l*q+c*ct,s[1]=u*T+h*v+d*F+m*V,s[5]=u*b+h*w+d*O+m*$,s[9]=u*A+h*P+d*B+m*G,s[13]=u*_+h*L+d*q+m*ct,s[2]=g*T+x*v+p*F+f*V,s[6]=g*b+x*w+p*O+f*$,s[10]=g*A+x*P+p*B+f*G,s[14]=g*_+x*L+p*q+f*ct,s[3]=M*T+E*v+y*F+S*V,s[7]=M*b+E*w+y*O+S*$,s[11]=M*A+E*P+y*B+S*G,s[15]=M*_+E*L+y*q+S*ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],m=t[14],g=t[3],x=t[7],p=t[11],f=t[15];return g*(+s*l*h-r*c*h-s*a*d+n*c*d+r*a*m-n*l*m)+x*(+e*l*m-e*c*d+s*o*d-r*o*m+r*c*u-s*l*u)+p*(+e*c*h-e*a*m-s*o*h+n*o*m+s*a*u-n*c*u)+f*(-r*a*u-e*l*h+e*a*d+r*o*h-n*o*d+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],m=t[11],g=t[12],x=t[13],p=t[14],f=t[15],M=h*p*c-x*d*c+x*l*m-a*p*m-h*l*f+a*d*f,E=g*d*c-u*p*c-g*l*m+o*p*m+u*l*f-o*d*f,y=u*x*c-g*h*c+g*a*m-o*x*m-u*a*f+o*h*f,S=g*h*l-u*x*l-g*a*d+o*x*d+u*a*p-o*h*p,T=e*M+n*E+r*y+s*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/T;return t[0]=M*b,t[1]=(x*d*s-h*p*s-x*r*m+n*p*m+h*r*f-n*d*f)*b,t[2]=(a*p*s-x*l*s+x*r*c-n*p*c-a*r*f+n*l*f)*b,t[3]=(h*l*s-a*d*s-h*r*c+n*d*c+a*r*m-n*l*m)*b,t[4]=E*b,t[5]=(u*p*s-g*d*s+g*r*m-e*p*m-u*r*f+e*d*f)*b,t[6]=(g*l*s-o*p*s-g*r*c+e*p*c+o*r*f-e*l*f)*b,t[7]=(o*d*s-u*l*s+u*r*c-e*d*c-o*r*m+e*l*m)*b,t[8]=y*b,t[9]=(g*h*s-u*x*s-g*n*m+e*x*m+u*n*f-e*h*f)*b,t[10]=(o*x*s-g*a*s+g*n*c-e*x*c-o*n*f+e*a*f)*b,t[11]=(u*a*s-o*h*s-u*n*c+e*h*c+o*n*m-e*a*m)*b,t[12]=S*b,t[13]=(u*x*r-g*h*r+g*n*d-e*x*d-u*n*p+e*h*p)*b,t[14]=(g*a*r-o*x*r-g*n*l+e*x*l+o*n*p-e*a*p)*b,t[15]=(o*h*r-u*a*r+u*n*l-e*h*l-o*n*d+e*a*d)*b,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,h=a+a,d=s*c,m=s*u,g=s*h,x=o*u,p=o*h,f=a*h,M=l*c,E=l*u,y=l*h,S=n.x,T=n.y,b=n.z;return r[0]=(1-(x+f))*S,r[1]=(m+y)*S,r[2]=(g-E)*S,r[3]=0,r[4]=(m-y)*T,r[5]=(1-(d+f))*T,r[6]=(p+M)*T,r[7]=0,r[8]=(g+E)*b,r[9]=(p-M)*b,r[10]=(1-(d+x))*b,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=Gi.set(r[0],r[1],r[2]).length();const o=Gi.set(r[4],r[5],r[6]).length(),a=Gi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Tn.copy(this);const c=1/s,u=1/o,h=1/a;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=u,Tn.elements[5]*=u,Tn.elements[6]*=u,Tn.elements[8]*=h,Tn.elements[9]*=h,Tn.elements[10]*=h,e.setFromRotationMatrix(Tn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=On,l=!1){const c=this.elements,u=2*s/(e-t),h=2*s/(n-r),d=(e+t)/(e-t),m=(n+r)/(n-r);let g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===On)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Os)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=On,l=!1){const c=this.elements,u=2/(e-t),h=2/(n-r),d=-(e+t)/(e-t),m=-(n+r)/(n-r);let g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===On)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===Os)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Gi=new N,Tn=new Vt,Iu=new N(0,0,0),Uu=new N(1,1,1),si=new N,ss=new N,an=new N,yc=new Vt,Sc=new Bn;class Ke{constructor(t=0,e=0,n=0,r=Ke.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sc.setFromEuler(this),this.setFromQuaternion(Sc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ke.DEFAULT_ORDER="XYZ";class Hl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Nu=0;const bc=new N,Wi=new Bn,Xn=new Vt,os=new N,Sr=new N,Fu=new N,Ou=new Bn,Ec=new N(1,0,0),Tc=new N(0,1,0),wc=new N(0,0,1),Ac={type:"added"},Bu={type:"removed"},Xi={type:"childadded",child:null},uo={type:"childremoved",child:null};class Ce extends gr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ce.DEFAULT_UP.clone();const t=new N,e=new Ke,n=new Bn,r=new N(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Vt},normalMatrix:{value:new Yt}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=Ce.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.premultiply(Wi),this}rotateX(t){return this.rotateOnAxis(Ec,t)}rotateY(t){return this.rotateOnAxis(Tc,t)}rotateZ(t){return this.rotateOnAxis(wc,t)}translateOnAxis(t,e){return bc.copy(t).applyQuaternion(this.quaternion),this.position.add(bc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ec,t)}translateY(t){return this.translateOnAxis(Tc,t)}translateZ(t){return this.translateOnAxis(wc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?os.copy(t):os.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Sr,os,this.up):Xn.lookAt(os,Sr,this.up),this.quaternion.setFromRotationMatrix(Xn),r&&(Xn.extractRotation(r.matrixWorld),Wi.setFromRotationMatrix(Xn),this.quaternion.premultiply(Wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ac),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bu),uo.child=t,this.dispatchEvent(uo),uo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ac),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,t,Fu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,Ou,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Ce.DEFAULT_UP=new N(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wn=new N,qn=new N,fo=new N,Yn=new N,qi=new N,Yi=new N,Rc=new N,po=new N,mo=new N,go=new N,_o=new le,xo=new le,vo=new le;class Mn{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),wn.subVectors(t,e),r.cross(wn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){wn.subVectors(r,e),qn.subVectors(n,e),fo.subVectors(t,e);const o=wn.dot(wn),a=wn.dot(qn),l=wn.dot(fo),c=qn.dot(qn),u=qn.dot(fo),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,m=(c*l-a*u)*d,g=(o*u-a*l)*d;return s.set(1-m-g,g,m)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(t,e,n,r,s,o,a,l){return this.getBarycoord(t,e,n,r,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Yn.x),l.addScaledVector(o,Yn.y),l.addScaledVector(a,Yn.z),l)}static getInterpolatedAttribute(t,e,n,r,s,o){return _o.setScalar(0),xo.setScalar(0),vo.setScalar(0),_o.fromBufferAttribute(t,e),xo.fromBufferAttribute(t,n),vo.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(_o,s.x),o.addScaledVector(xo,s.y),o.addScaledVector(vo,s.z),o}static isFrontFacing(t,e,n,r){return wn.subVectors(n,e),qn.subVectors(t,e),wn.cross(qn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),wn.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Mn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Mn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return Mn.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return Mn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Mn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;qi.subVectors(r,n),Yi.subVectors(s,n),po.subVectors(t,n);const l=qi.dot(po),c=Yi.dot(po);if(l<=0&&c<=0)return e.copy(n);mo.subVectors(t,r);const u=qi.dot(mo),h=Yi.dot(mo);if(u>=0&&h<=u)return e.copy(r);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(qi,o);go.subVectors(t,s);const m=qi.dot(go),g=Yi.dot(go);if(g>=0&&m<=g)return e.copy(s);const x=m*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Yi,a);const p=u*g-m*h;if(p<=0&&h-u>=0&&m-g>=0)return Rc.subVectors(s,r),a=(h-u)/(h-u+(m-g)),e.copy(r).addScaledVector(Rc,a);const f=1/(p+x+d);return o=x*f,a=d*f,e.copy(n).addScaledVector(qi,o).addScaledVector(Yi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Vl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},as={h:0,s:0,l:0};function Mo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Pt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=ce.workingColorSpace){if(t=Ya(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Mo(o,s,t+1/3),this.g=Mo(o,s,t),this.b=Mo(o,s,t-1/3)}return ce.colorSpaceToWorking(this,r),this}setStyle(t,e=ln){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){const n=Vl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=or(t.r),this.g=or(t.g),this.b=or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return ce.workingToColorSpace(Ge.copy(this),t),Math.round(ne(Ge.r*255,0,255))*65536+Math.round(ne(Ge.g*255,0,255))*256+Math.round(ne(Ge.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(Ge.copy(this),e);const n=Ge.r,r=Ge.g,s=Ge.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=ln){ce.workingToColorSpace(Ge.copy(this),t);const e=Ge.r,n=Ge.g,r=Ge.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(as);const n=Fr(oi.h,as.h,e),r=Fr(oi.s,as.s,e),s=Fr(oi.l,as.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ge=new Pt;Pt.NAMES=Vl;let zu=0;class Hn extends gr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=zn(),this.name="",this.type="Material",this.blending=Ii,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qo,this.blendDst=Yo,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bi,this.stencilZFail=Bi,this.stencilZPass=Bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ii&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qo&&(n.blendSrc=this.blendSrc),this.blendDst!==Yo&&(n.blendDst=this.blendDst),this.blendEquation!==Pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==hr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class bn extends Hn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=Gs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pe=new N,cs=new kt;let ku=0;class ke{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ku++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=La,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)cs.fromBufferAttribute(this,e),cs.applyMatrix3(t),this.setXY(e,cs.x,cs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=An(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=An(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=An(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=An(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=An(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),r=fe(r,this.array),s=fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==La&&(t.usage=this.usage),t}}class Ka extends ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Gl extends ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ue extends ke{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Hu=0;const _n=new Vt,yo=new Ce,ji=new N,cn=new _i,br=new _i,ze=new N;class Te extends gr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zl(t)?Gl:Ka)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Yt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return yo.lookAt(t),yo.updateMatrix(),this.applyMatrix4(yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ue(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];cn.setFromBufferAttribute(s),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];br.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(cn.min,br.min),cn.expandByPoint(ze),ze.addVectors(cn.max,br.max),cn.expandByPoint(ze)):(cn.expandByPoint(br.min),cn.expandByPoint(br.max))}cn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)ze.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(ze));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ze.fromBufferAttribute(a,c),l&&(ji.fromBufferAttribute(t,c),ze.add(ji)),r=Math.max(r,n.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new N,l[A]=new N;const c=new N,u=new N,h=new N,d=new kt,m=new kt,g=new kt,x=new N,p=new N;function f(A,_,v){c.fromBufferAttribute(n,A),u.fromBufferAttribute(n,_),h.fromBufferAttribute(n,v),d.fromBufferAttribute(s,A),m.fromBufferAttribute(s,_),g.fromBufferAttribute(s,v),u.sub(c),h.sub(c),m.sub(d),g.sub(d);const w=1/(m.x*g.y-g.x*m.y);isFinite(w)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(w),p.copy(h).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(w),a[A].add(x),a[_].add(x),a[v].add(x),l[A].add(p),l[_].add(p),l[v].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,_=M.length;A<_;++A){const v=M[A],w=v.start,P=v.count;for(let L=w,F=w+P;L<F;L+=3)f(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const E=new N,y=new N,S=new N,T=new N;function b(A){S.fromBufferAttribute(r,A),T.copy(S);const _=a[A];E.copy(_),E.sub(S.multiplyScalar(S.dot(_))).normalize(),y.crossVectors(T,_);const w=y.dot(l[A])<0?-1:1;o.setXYZW(A,E.x,E.y,E.z,w)}for(let A=0,_=M.length;A<_;++A){const v=M[A],w=v.start,P=v.count;for(let L=w,F=w+P;L<F;L+=3)b(t.getX(L+0)),b(t.getX(L+1)),b(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);const r=new N,s=new N,o=new N,a=new N,l=new N,c=new N,u=new N,h=new N;if(t)for(let d=0,m=t.count;d<m;d+=3){const g=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let m=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*u;for(let f=0;f<u;f++)d[g++]=c[m++]}return new ke(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Te,n=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],m=t(d,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const m=c[h];u.push(m.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(e))}const s=t.morphAttributes;for(const c in s){const u=[],h=s[c];for(let d=0,m=h.length;d<m;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Cc=new Vt,bi=new Ys,ls=new In,Pc=new N,hs=new N,us=new N,fs=new N,So=new N,ds=new N,Dc=new N,ps=new N;class Ne extends Ce{constructor(t=new Te,e=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){ds.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&(So.fromBufferAttribute(h,t),o?ds.addScaledVector(So,u):ds.addScaledVector(So.sub(e),u))}e.add(ds)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ls.copy(n.boundingSphere),ls.applyMatrix4(s),bi.copy(t.ray).recast(t.near),!(ls.containsPoint(bi.origin)===!1&&(bi.intersectSphere(ls,Pc)===null||bi.origin.distanceToSquared(Pc)>(t.far-t.near)**2))&&(Cc.copy(s).invert(),bi.copy(t.ray).applyMatrix4(Cc),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bi)))}_computeIntersections(t,e,n){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const p=d[g],f=o[p.materialIndex],M=Math.max(p.start,m.start),E=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let y=M,S=E;y<S;y+=3){const T=a.getX(y),b=a.getX(y+1),A=a.getX(y+2);r=ms(this,f,t,n,c,u,h,T,b,A),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{const g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=g,f=x;p<f;p+=3){const M=a.getX(p),E=a.getX(p+1),y=a.getX(p+2);r=ms(this,o,t,n,c,u,h,M,E,y),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const p=d[g],f=o[p.materialIndex],M=Math.max(p.start,m.start),E=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let y=M,S=E;y<S;y+=3){const T=y,b=y+1,A=y+2;r=ms(this,f,t,n,c,u,h,T,b,A),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{const g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=g,f=x;p<f;p+=3){const M=p,E=p+1,y=p+2;r=ms(this,o,t,n,c,u,h,M,E,y),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}}}function Vu(i,t,e,n,r,s,o,a){let l;if(t.side===tn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,t.side===gi,a),l===null)return null;ps.copy(a),ps.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ps);return c<e.near||c>e.far?null:{distance:c,point:ps.clone(),object:i}}function ms(i,t,e,n,r,s,o,a,l,c){i.getVertexPosition(a,hs),i.getVertexPosition(l,us),i.getVertexPosition(c,fs);const u=Vu(i,t,e,n,hs,us,fs,Dc);if(u){const h=new N;Mn.getBarycoord(Dc,hs,us,fs,h),r&&(u.uv=Mn.getInterpolatedAttribute(r,a,l,c,h,new kt)),s&&(u.uv1=Mn.getInterpolatedAttribute(s,a,l,c,h,new kt)),o&&(u.normal=Mn.getInterpolatedAttribute(o,a,l,c,h,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new N,materialIndex:0};Mn.getNormal(hs,us,fs,d.normal),u.face=d,u.barycoord=h}return u}class _r extends Te{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,m=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,r,o,2),g("x","z","y",1,-1,t,n,-e,r,o,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(h,2));function g(x,p,f,M,E,y,S,T,b,A,_){const v=y/b,w=S/A,P=y/2,L=S/2,F=T/2,O=b+1,B=A+1;let q=0,V=0;const $=new N;for(let G=0;G<B;G++){const ct=G*w-L;for(let Et=0;Et<O;Et++){const Ht=Et*v-P;$[x]=Ht*M,$[p]=ct*E,$[f]=F,c.push($.x,$.y,$.z),$[x]=0,$[p]=0,$[f]=T>0?1:-1,u.push($.x,$.y,$.z),h.push(Et/b),h.push(1-G/A),q+=1}}for(let G=0;G<A;G++)for(let ct=0;ct<b;ct++){const Et=d+ct+O*G,Ht=d+ct+O*(G+1),Jt=d+(ct+1)+O*(G+1),Xt=d+(ct+1)+O*G;l.push(Et,Ht,Xt),l.push(Ht,Jt,Xt),V+=6}a.addGroup(m,V,_),m+=V,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function pr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Qe(i){const t={};for(let e=0;e<i.length;e++){const n=pr(i[e]);for(const r in n)t[r]=n[r]}return t}function Gu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Wl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const Wu={clone:pr,merge:Qe};var Xu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ln extends Hn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xu,this.fragmentShader=qu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=pr(t.uniforms),this.uniformsGroups=Gu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Xl extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ai=new N,Lc=new kt,Ic=new kt;class hn extends Xl{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,Lc,Ic),e.subVectors(Ic,Lc)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Nr*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const $i=-90,Ki=1;class Yu extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new hn($i,Ki,t,e);r.layers=this.layers,this.add(r);const s=new hn($i,Ki,t,e);s.layers=this.layers,this.add(s);const o=new hn($i,Ki,t,e);o.layers=this.layers,this.add(o);const a=new hn($i,Ki,t,e);a.layers=this.layers,this.add(a);const l=new hn($i,Ki,t,e);l.layers=this.layers,this.add(l);const c=new hn($i,Ki,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Os)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,r),t.render(e,u),t.setRenderTarget(h,d,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ql extends $e{constructor(t=[],e=ur,n,r,s,o,a,l,c,u){super(t,e,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ju extends Fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new ql(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new _r(5,5,5),s=new Ln({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:di});s.uniforms.tEquirect.value=e;const o=new Ne(r,s),a=e.minFilter;return e.minFilter===Kn&&(e.minFilter=fn),new Yu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}class hi extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $u={type:"move"};class bo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,n),f=this._getHandJoint(c,x);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($u)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new hi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Za{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pt(t),this.density=e}clone(){return new Za(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Uc extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ke,this.environmentIntensity=1,this.environmentRotation=new Ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ku{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=La,this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Je=new N;class zs{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=An(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=An(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=An(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=An(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=An(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),r=fe(r,this.array),s=fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new zs(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Yl extends Hn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Zi;const Er=new N,Ji=new N,Qi=new N,tr=new kt,Tr=new kt,jl=new Vt,gs=new N,wr=new N,_s=new N,Nc=new kt,Eo=new kt,Fc=new kt;class Zu extends Ce{constructor(t=new Yl){if(super(),this.isSprite=!0,this.type="Sprite",Zi===void 0){Zi=new Te;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ku(e,5);Zi.setIndex([0,1,2,0,2,3]),Zi.setAttribute("position",new zs(n,3,0,!1)),Zi.setAttribute("uv",new zs(n,2,3,!1))}this.geometry=Zi,this.material=t,this.center=new kt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ji.setFromMatrixScale(this.matrixWorld),jl.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ji.multiplyScalar(-Qi.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const o=this.center;xs(gs.set(-.5,-.5,0),Qi,o,Ji,r,s),xs(wr.set(.5,-.5,0),Qi,o,Ji,r,s),xs(_s.set(.5,.5,0),Qi,o,Ji,r,s),Nc.set(0,0),Eo.set(1,0),Fc.set(1,1);let a=t.ray.intersectTriangle(gs,wr,_s,!1,Er);if(a===null&&(xs(wr.set(-.5,.5,0),Qi,o,Ji,r,s),Eo.set(0,1),a=t.ray.intersectTriangle(gs,_s,wr,!1,Er),a===null))return;const l=t.ray.origin.distanceTo(Er);l<t.near||l>t.far||e.push({distance:l,point:Er.clone(),uv:Mn.getInterpolation(Er,gs,wr,_s,Nc,Eo,Fc,new kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function xs(i,t,e,n,r,s){tr.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(Tr.x=s*tr.x-r*tr.y,Tr.y=r*tr.x+s*tr.y):Tr.copy(tr),i.copy(t),i.x+=Tr.x,i.y+=Tr.y,i.applyMatrix4(jl)}const Oc=new N,Bc=new le,zc=new le,Ju=new N,kc=new Vt,vs=new N,To=new In,Hc=new Vt,wo=new Ys;class Qu extends Ne{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dc,this.bindMatrix=new Vt,this.bindMatrixInverse=new Vt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new _i),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,vs),this.boundingBox.expandByPoint(vs)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new In),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,vs),this.boundingSphere.expandByPoint(vs)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),To.copy(this.boundingSphere),To.applyMatrix4(r),t.ray.intersectsSphere(To)!==!1&&(Hc.copy(r).invert(),wo.copy(t.ray).applyMatrix4(Hc),!(this.boundingBox!==null&&wo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,wo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new le,e=this.geometry.attributes.skinWeight;for(let n=0,r=e.count;n<r;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===dc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$h?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,r=this.geometry;Bc.fromBufferAttribute(r.attributes.skinIndex,t),zc.fromBufferAttribute(r.attributes.skinWeight,t),Oc.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const o=zc.getComponent(s);if(o!==0){const a=Bc.getComponent(s);kc.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Ju.copy(Oc).applyMatrix4(kc),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class $l extends Ce{constructor(){super(),this.isBone=!0,this.type="Bone"}}class $r extends $e{constructor(t=null,e=1,n=1,r,s,o,a,l,c=pn,u=pn,h,d){super(null,o,a,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Vc=new Vt,tf=new Vt;class Ja{constructor(t=[],e=[]){this.uuid=zn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Vt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Vt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=t.length;s<o;s++){const a=t[s]?t[s].matrixWorld:tf;Vc.multiplyMatrices(a,e[s]),Vc.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new Ja(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new $r(e,t,t,dn,Rn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const r=this.bones[e];if(r.name===t)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,r=t.bones.length;n<r;n++){const s=t.bones[n];let o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new $l),this.bones.push(o),this.boneInverses.push(new Vt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let r=0,s=e.length;r<s;r++){const o=e[r];t.bones.push(o.uuid);const a=n[r];t.boneInverses.push(a.toArray())}return t}}class ar extends ke{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const er=new Vt,Gc=new Vt,Ms=[],Wc=new _i,ef=new Vt,Ar=new Ne,Rr=new In;class Kl extends Ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ar(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,ef)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,er),Wc.copy(t.boundingBox).applyMatrix4(er),this.boundingBox.union(Wc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,er),Rr.copy(t.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Rr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(Ar.geometry=this.geometry,Ar.material=this.material,Ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(n),t.ray.intersectsSphere(Rr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,er),Gc.multiplyMatrices(n,er),Ar.matrixWorld=Gc,Ar.raycast(t,Ms);for(let o=0,a=Ms.length;o<a;o++){const l=Ms[o];l.instanceId=s,l.object=this,e.push(l)}Ms.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new $r(new Float32Array(r*this.count),r,this.count,Xs,Rn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ao=new N,nf=new N,rf=new Yt;class Ri{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=Ao.subVectors(n,e).cross(nf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ao),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||rf.getNormalMatrix(t),r=this.coplanarPoint(Ao).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ei=new In,sf=new kt(.5,.5),ys=new N;class Qa{constructor(t=new Ri,e=new Ri,n=new Ri,r=new Ri,s=new Ri,o=new Ri){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On,n=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],m=s[7],g=s[8],x=s[9],p=s[10],f=s[11],M=s[12],E=s[13],y=s[14],S=s[15];if(r[0].setComponents(c-o,m-u,f-g,S-M).normalize(),r[1].setComponents(c+o,m+u,f+g,S+M).normalize(),r[2].setComponents(c+a,m+h,f+x,S+E).normalize(),r[3].setComponents(c-a,m-h,f-x,S-E).normalize(),n)r[4].setComponents(l,d,p,y).normalize(),r[5].setComponents(c-l,m-d,f-p,S-y).normalize();else if(r[4].setComponents(c-l,m-d,f-p,S-y).normalize(),e===On)r[5].setComponents(c+l,m+d,f+p,S+y).normalize();else if(e===Os)r[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(t){Ei.center.set(0,0,0);const e=sf.distanceTo(t.center);return Ei.radius=.7071067811865476+e,Ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(ys.x=r.normal.x>0?t.max.x:t.min.x,ys.y=r.normal.y>0?t.max.y:t.min.y,ys.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(ys)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class of extends Hn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ks=new N,Hs=new N,Xc=new Vt,Cr=new Ys,Ss=new In,Ro=new N,qc=new N;class af extends Ce{constructor(t=new Te,e=new of){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)ks.fromBufferAttribute(e,r-1),Hs.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=ks.distanceTo(Hs);t.setAttribute("lineDistance",new ue(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ss.copy(n.boundingSphere),Ss.applyMatrix4(r),Ss.radius+=s,t.ray.intersectsSphere(Ss)===!1)return;Xc.copy(r).invert(),Cr.copy(t.ray).applyMatrix4(Xc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const m=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=m,p=g-1;x<p;x+=c){const f=u.getX(x),M=u.getX(x+1),E=bs(this,t,Cr,l,f,M,x);E&&e.push(E)}if(this.isLineLoop){const x=u.getX(g-1),p=u.getX(m),f=bs(this,t,Cr,l,x,p,g-1);f&&e.push(f)}}else{const m=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=m,p=g-1;x<p;x+=c){const f=bs(this,t,Cr,l,x,x+1,x);f&&e.push(f)}if(this.isLineLoop){const x=bs(this,t,Cr,l,g-1,m,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function bs(i,t,e,n,r,s,o){const a=i.geometry.attributes.position;if(ks.fromBufferAttribute(a,r),Hs.fromBufferAttribute(a,s),e.distanceSqToSegment(ks,Hs,Ro,qc)>n)return;Ro.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ro);if(!(c<t.near||c>t.far))return{distance:c,point:qc.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Yc=new N,jc=new N;class cf extends af{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)Yc.fromBufferAttribute(e,r),jc.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Yc.distanceTo(jc);t.setAttribute("lineDistance",new ue(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Zl extends Hn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const $c=new Vt,Ia=new Ys,Es=new In,Ts=new N;class lf extends Ce{constructor(t=new Te,e=new Zl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Es.copy(n.boundingSphere),Es.applyMatrix4(r),Es.radius+=s,t.ray.intersectsSphere(Es)===!1)return;$c.copy(r).invert(),Ia.copy(t.ray).applyMatrix4($c);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=d,x=m;g<x;g++){const p=c.getX(g);Ts.fromBufferAttribute(h,p),Kc(Ts,p,l,r,t,e,this)}}else{const d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let g=d,x=m;g<x;g++)Ts.fromBufferAttribute(h,g),Kc(Ts,g,l,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Kc(i,t,e,n,r,s,o){const a=Ia.distanceSqToPoint(i);if(a<e){const l=new N;Ia.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Jl extends $e{constructor(t,e,n,r,s,o,a,l,c){super(t,e,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ql extends $e{constructor(t,e,n=Ni,r,s,o,a=pn,l=pn,c,u=Hr,h=1){if(u!==Hr&&u!==Vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:h};super(d,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $a(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class th extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Nn extends Te{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],d=[],m=[];let g=0;const x=[],p=n/2;let f=0;M(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new ue(h,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(m,2));function M(){const y=new N,S=new N;let T=0;const b=(e-t)/n;for(let A=0;A<=s;A++){const _=[],v=A/s,w=v*(e-t)+t;for(let P=0;P<=r;P++){const L=P/r,F=L*l+a,O=Math.sin(F),B=Math.cos(F);S.x=w*O,S.y=-v*n+p,S.z=w*B,h.push(S.x,S.y,S.z),y.set(O,b,B).normalize(),d.push(y.x,y.y,y.z),m.push(L,1-v),_.push(g++)}x.push(_)}for(let A=0;A<r;A++)for(let _=0;_<s;_++){const v=x[_][A],w=x[_+1][A],P=x[_+1][A+1],L=x[_][A+1];(t>0||_!==0)&&(u.push(v,w,L),T+=3),(e>0||_!==s-1)&&(u.push(w,P,L),T+=3)}c.addGroup(f,T,0),f+=T}function E(y){const S=g,T=new kt,b=new N;let A=0;const _=y===!0?t:e,v=y===!0?1:-1;for(let P=1;P<=r;P++)h.push(0,p*v,0),d.push(0,v,0),m.push(.5,.5),g++;const w=g;for(let P=0;P<=r;P++){const F=P/r*l+a,O=Math.cos(F),B=Math.sin(F);b.x=_*B,b.y=p*v,b.z=_*O,h.push(b.x,b.y,b.z),d.push(0,v,0),T.x=O*.5+.5,T.y=B*.5*v+.5,m.push(T.x,T.y),g++}for(let P=0;P<r;P++){const L=S+P,F=w+P;y===!0?u.push(F,F+1,L):u.push(F+1,F,L),A+=3}c.addGroup(f,A,y===!0?1:2),f+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class js extends Te{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};const s=[],o=[];a(r),c(n),u(),this.setAttribute("position",new ue(s,3)),this.setAttribute("normal",new ue(s.slice(),3)),this.setAttribute("uv",new ue(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const E=new N,y=new N,S=new N;for(let T=0;T<e.length;T+=3)m(e[T+0],E),m(e[T+1],y),m(e[T+2],S),l(E,y,S,M)}function l(M,E,y,S){const T=S+1,b=[];for(let A=0;A<=T;A++){b[A]=[];const _=M.clone().lerp(y,A/T),v=E.clone().lerp(y,A/T),w=T-A;for(let P=0;P<=w;P++)P===0&&A===T?b[A][P]=_:b[A][P]=_.clone().lerp(v,P/w)}for(let A=0;A<T;A++)for(let _=0;_<2*(T-A)-1;_++){const v=Math.floor(_/2);_%2===0?(d(b[A][v+1]),d(b[A+1][v]),d(b[A][v])):(d(b[A][v+1]),d(b[A+1][v+1]),d(b[A+1][v]))}}function c(M){const E=new N;for(let y=0;y<s.length;y+=3)E.x=s[y+0],E.y=s[y+1],E.z=s[y+2],E.normalize().multiplyScalar(M),s[y+0]=E.x,s[y+1]=E.y,s[y+2]=E.z}function u(){const M=new N;for(let E=0;E<s.length;E+=3){M.x=s[E+0],M.y=s[E+1],M.z=s[E+2];const y=p(M)/2/Math.PI+.5,S=f(M)/Math.PI+.5;o.push(y,1-S)}g(),h()}function h(){for(let M=0;M<o.length;M+=6){const E=o[M+0],y=o[M+2],S=o[M+4],T=Math.max(E,y,S),b=Math.min(E,y,S);T>.9&&b<.1&&(E<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),S<.2&&(o[M+4]+=1))}}function d(M){s.push(M.x,M.y,M.z)}function m(M,E){const y=M*3;E.x=t[y+0],E.y=t[y+1],E.z=t[y+2]}function g(){const M=new N,E=new N,y=new N,S=new N,T=new kt,b=new kt,A=new kt;for(let _=0,v=0;_<s.length;_+=9,v+=6){M.set(s[_+0],s[_+1],s[_+2]),E.set(s[_+3],s[_+4],s[_+5]),y.set(s[_+6],s[_+7],s[_+8]),T.set(o[v+0],o[v+1]),b.set(o[v+2],o[v+3]),A.set(o[v+4],o[v+5]),S.copy(M).add(E).add(y).divideScalar(3);const w=p(S);x(T,v+0,M,w),x(b,v+2,E,w),x(A,v+4,y,w)}}function x(M,E,y,S){S<0&&M.x===1&&(o[E]=M.x-1),y.x===0&&y.z===0&&(o[E]=S/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new js(t.vertices,t.indices,t.radius,t.details)}}class tc extends js{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new tc(t.radius,t.detail)}}class ec extends js{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ec(t.radius,t.detail)}}class ti extends Te{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,h=t/a,d=e/l,m=[],g=[],x=[],p=[];for(let f=0;f<u;f++){const M=f*d-o;for(let E=0;E<c;E++){const y=E*h-s;g.push(y,-M,0),x.push(0,0,1),p.push(E/a),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<a;M++){const E=M+c*f,y=M+c*(f+1),S=M+1+c*(f+1),T=M+1+c*f;m.push(E,y,T),m.push(y,S,T)}this.setIndex(m),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(x,3)),this.setAttribute("uv",new ue(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ti(t.width,t.height,t.widthSegments,t.heightSegments)}}class nc extends Te{constructor(t=.5,e=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);const a=[],l=[],c=[],u=[];let h=t;const d=(e-t)/r,m=new N,g=new kt;for(let x=0;x<=r;x++){for(let p=0;p<=n;p++){const f=s+p/n*o;m.x=h*Math.cos(f),m.y=h*Math.sin(f),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,u.push(g.x,g.y)}h+=d}for(let x=0;x<r;x++){const p=x*(n+1);for(let f=0;f<n;f++){const M=f+p,E=M,y=M+n+1,S=M+n+2,T=M+1;a.push(E,y,T),a.push(y,S,T)}}this.setIndex(a),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(c,3)),this.setAttribute("uv",new ue(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class $s extends Te{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new N,d=new N,m=[],g=[],x=[],p=[];for(let f=0;f<=n;f++){const M=[],E=f/n;let y=0;f===0&&o===0?y=.5/e:f===n&&l===Math.PI&&(y=-.5/e);for(let S=0;S<=e;S++){const T=S/e;h.x=-t*Math.cos(r+T*s)*Math.sin(o+E*a),h.y=t*Math.cos(o+E*a),h.z=t*Math.sin(r+T*s)*Math.sin(o+E*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),p.push(T+y,1-E),M.push(c++)}u.push(M)}for(let f=0;f<n;f++)for(let M=0;M<e;M++){const E=u[f][M+1],y=u[f][M],S=u[f+1][M],T=u[f+1][M+1];(f!==0||o>0)&&m.push(E,y,T),(f!==n-1||l<Math.PI)&&m.push(y,S,T)}this.setIndex(m),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(x,3)),this.setAttribute("uv",new ue(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Or extends Te{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const o=[],a=[],l=[],c=[],u=new N,h=new N,d=new N;for(let m=0;m<=n;m++)for(let g=0;g<=r;g++){const x=g/r*s,p=m/n*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(x),h.y=(t+e*Math.cos(p))*Math.sin(x),h.z=e*Math.sin(p),a.push(h.x,h.y,h.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/r),c.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=r;g++){const x=(r+1)*m+g-1,p=(r+1)*(m-1)+g-1,f=(r+1)*(m-1)+g,M=(r+1)*m+g;o.push(x,p,M),o.push(p,f,M)}this.setIndex(o),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Or(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class hf extends Hn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qs,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class uf extends Hn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Pt(16777215),this.specular=new Pt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qs,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=Gs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Zc extends Hn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qs,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=Gs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ff extends Hn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class df extends Hn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ic extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class eh extends ic{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Co=new Vt,Jc=new N,Qc=new N;class nh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qa,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Jc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jc),Qc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qc),e.updateMatrixWorld(),Co.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Co,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Co)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const tl=new Vt,Pr=new N,Po=new N;class pf extends nh{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new kt(4,2),this._viewportCount=6,this._viewports=[new le(2,1,1,1),new le(0,1,1,1),new le(3,1,1,1),new le(1,1,1,1),new le(3,0,1,1),new le(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Pr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Pr),Po.copy(n.position),Po.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Po),n.updateMatrixWorld(),r.makeTranslation(-Pr.x,-Pr.y,-Pr.z),tl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tl,n.coordinateSystem,n.reversedDepth)}}class Ua extends ic{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new pf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ih extends Xl{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class mf extends nh{constructor(){super(new ih(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Na extends ic{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new mf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class gf extends Te{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class _f extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function el(i,t,e,n){const r=xf(n);switch(e){case Nl:return i*t;case Xs:return i*t/r.components*r.byteLength;case Wa:return i*t/r.components*r.byteLength;case Ol:return i*t*2/r.components*r.byteLength;case Xa:return i*t*2/r.components*r.byteLength;case Fl:return i*t*3/r.components*r.byteLength;case dn:return i*t*4/r.components*r.byteLength;case qa:return i*t*4/r.components*r.byteLength;case Ps:case Ds:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ls:case Is:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sa:case aa:return Math.max(i,16)*Math.max(t,8)/4;case ra:case oa:return Math.max(i,8)*Math.max(t,8)/2;case ca:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case da:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ma:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ga:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _a:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case va:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ya:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ba:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ea:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ta:case wa:case Aa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ra:case Ca:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Pa:case Da:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xf(i){switch(i){case kn:case Dl:return{byteLength:1,components:1};case zr:case Ll:case jr:return{byteLength:2,components:1};case Va:case Ga:return{byteLength:2,components:4};case Ni:case Ha:case Rn:return{byteLength:4,components:1};case Il:case Ul:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ka}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ka);function rh(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function vf(i){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<h.length;m++){const g=h[d],x=h[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let m=0,g=h.length;m<g;m++){const x=h[m];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Mf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Sf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ef=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Af=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Cf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Df=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,If=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Uf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Gf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Wf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Xf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,qf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$f=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Qf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,td=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ed=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,id=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,od=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ad=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,cd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ld=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ud=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,fd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,dd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,md=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_d=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,xd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,vd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Md=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,yd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ed=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Td=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ad=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Cd=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ld=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Id=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ud=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nd=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Fd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Od=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Bd=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,zd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vd=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Gd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,$d=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,n0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,i0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,r0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,s0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,a0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,l0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,d0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,p0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,x0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const v0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,w0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,A0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,R0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,L0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,I0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,U0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,F0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,B0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,z0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,k0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,H0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,V0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,W0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,X0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,q0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Y0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,j0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,K0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Z0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,J0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Zt={alphahash_fragment:Mf,alphahash_pars_fragment:yf,alphamap_fragment:Sf,alphamap_pars_fragment:bf,alphatest_fragment:Ef,alphatest_pars_fragment:Tf,aomap_fragment:wf,aomap_pars_fragment:Af,batching_pars_vertex:Rf,batching_vertex:Cf,begin_vertex:Pf,beginnormal_vertex:Df,bsdfs:Lf,iridescence_fragment:If,bumpmap_pars_fragment:Uf,clipping_planes_fragment:Nf,clipping_planes_pars_fragment:Ff,clipping_planes_pars_vertex:Of,clipping_planes_vertex:Bf,color_fragment:zf,color_pars_fragment:kf,color_pars_vertex:Hf,color_vertex:Vf,common:Gf,cube_uv_reflection_fragment:Wf,defaultnormal_vertex:Xf,displacementmap_pars_vertex:qf,displacementmap_vertex:Yf,emissivemap_fragment:jf,emissivemap_pars_fragment:$f,colorspace_fragment:Kf,colorspace_pars_fragment:Zf,envmap_fragment:Jf,envmap_common_pars_fragment:Qf,envmap_pars_fragment:td,envmap_pars_vertex:ed,envmap_physical_pars_fragment:fd,envmap_vertex:nd,fog_vertex:id,fog_pars_vertex:rd,fog_fragment:sd,fog_pars_fragment:od,gradientmap_pars_fragment:ad,lightmap_pars_fragment:cd,lights_lambert_fragment:ld,lights_lambert_pars_fragment:hd,lights_pars_begin:ud,lights_toon_fragment:dd,lights_toon_pars_fragment:pd,lights_phong_fragment:md,lights_phong_pars_fragment:gd,lights_physical_fragment:_d,lights_physical_pars_fragment:xd,lights_fragment_begin:vd,lights_fragment_maps:Md,lights_fragment_end:yd,logdepthbuf_fragment:Sd,logdepthbuf_pars_fragment:bd,logdepthbuf_pars_vertex:Ed,logdepthbuf_vertex:Td,map_fragment:wd,map_pars_fragment:Ad,map_particle_fragment:Rd,map_particle_pars_fragment:Cd,metalnessmap_fragment:Pd,metalnessmap_pars_fragment:Dd,morphinstance_vertex:Ld,morphcolor_vertex:Id,morphnormal_vertex:Ud,morphtarget_pars_vertex:Nd,morphtarget_vertex:Fd,normal_fragment_begin:Od,normal_fragment_maps:Bd,normal_pars_fragment:zd,normal_pars_vertex:kd,normal_vertex:Hd,normalmap_pars_fragment:Vd,clearcoat_normal_fragment_begin:Gd,clearcoat_normal_fragment_maps:Wd,clearcoat_pars_fragment:Xd,iridescence_pars_fragment:qd,opaque_fragment:Yd,packing:jd,premultiplied_alpha_fragment:$d,project_vertex:Kd,dithering_fragment:Zd,dithering_pars_fragment:Jd,roughnessmap_fragment:Qd,roughnessmap_pars_fragment:t0,shadowmap_pars_fragment:e0,shadowmap_pars_vertex:n0,shadowmap_vertex:i0,shadowmask_pars_fragment:r0,skinbase_vertex:s0,skinning_pars_vertex:o0,skinning_vertex:a0,skinnormal_vertex:c0,specularmap_fragment:l0,specularmap_pars_fragment:h0,tonemapping_fragment:u0,tonemapping_pars_fragment:f0,transmission_fragment:d0,transmission_pars_fragment:p0,uv_pars_fragment:m0,uv_pars_vertex:g0,uv_vertex:_0,worldpos_vertex:x0,background_vert:v0,background_frag:M0,backgroundCube_vert:y0,backgroundCube_frag:S0,cube_vert:b0,cube_frag:E0,depth_vert:T0,depth_frag:w0,distanceRGBA_vert:A0,distanceRGBA_frag:R0,equirect_vert:C0,equirect_frag:P0,linedashed_vert:D0,linedashed_frag:L0,meshbasic_vert:I0,meshbasic_frag:U0,meshlambert_vert:N0,meshlambert_frag:F0,meshmatcap_vert:O0,meshmatcap_frag:B0,meshnormal_vert:z0,meshnormal_frag:k0,meshphong_vert:H0,meshphong_frag:V0,meshphysical_vert:G0,meshphysical_frag:W0,meshtoon_vert:X0,meshtoon_frag:q0,points_vert:Y0,points_frag:j0,shadow_vert:$0,shadow_frag:K0,sprite_vert:Z0,sprite_frag:J0},ft={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Fn={basic:{uniforms:Qe([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Qe([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Qe([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Qe([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Qe([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Qe([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Qe([ft.points,ft.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Qe([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Qe([ft.common,ft.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Qe([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Qe([ft.sprite,ft.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Qe([ft.common,ft.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Qe([ft.lights,ft.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Fn.physical={uniforms:Qe([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const ws={r:0,b:0,g:0},Ti=new Ke,Q0=new Vt;function tp(i,t,e,n,r,s,o){const a=new Pt(0);let l=s===!0?0:1,c,u,h=null,d=0,m=null;function g(E){let y=E.isScene===!0?E.background:null;return y&&y.isTexture&&(y=(E.backgroundBlurriness>0?e:t).get(y)),y}function x(E){let y=!1;const S=g(E);S===null?f(a,l):S&&S.isColor&&(f(S,1),y=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(E,y){const S=g(y);S&&(S.isCubeTexture||S.mapping===Ws)?(u===void 0&&(u=new Ne(new _r(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:pr(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Ti.copy(y.backgroundRotation),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Q0.makeRotationFromEuler(Ti)),u.material.toneMapped=ce.getTransfer(S.colorSpace)!==_e,(h!==S||d!==S.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,h=S,d=S.version,m=i.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Ne(new ti(2,2),new Ln({name:"BackgroundMaterial",uniforms:pr(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ce.getTransfer(S.colorSpace)!==_e,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,d=S.version,m=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function f(E,y){E.getRGB(ws,Wl(i)),n.buffers.color.setClear(ws.r,ws.g,ws.b,y,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,y=1){a.set(E),l=y,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,f(a,l)},render:x,addToRenderList:p,dispose:M}}function ep(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null);let s=r,o=!1;function a(v,w,P,L,F){let O=!1;const B=h(L,P,w);s!==B&&(s=B,c(s.object)),O=m(v,L,P,F),O&&g(v,L,P,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,y(v,w,P,L),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function h(v,w,P){const L=P.wireframe===!0;let F=n[v.id];F===void 0&&(F={},n[v.id]=F);let O=F[w.id];O===void 0&&(O={},F[w.id]=O);let B=O[L];return B===void 0&&(B=d(l()),O[L]=B),B}function d(v){const w=[],P=[],L=[];for(let F=0;F<e;F++)w[F]=0,P[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:P,attributeDivisors:L,object:v,attributes:{},index:null}}function m(v,w,P,L){const F=s.attributes,O=w.attributes;let B=0;const q=P.getAttributes();for(const V in q)if(q[V].location>=0){const G=F[V];let ct=O[V];if(ct===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(ct=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(ct=v.instanceColor)),G===void 0||G.attribute!==ct||ct&&G.data!==ct.data)return!0;B++}return s.attributesNum!==B||s.index!==L}function g(v,w,P,L){const F={},O=w.attributes;let B=0;const q=P.getAttributes();for(const V in q)if(q[V].location>=0){let G=O[V];G===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(G=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(G=v.instanceColor));const ct={};ct.attribute=G,G&&G.data&&(ct.data=G.data),F[V]=ct,B++}s.attributes=F,s.attributesNum=B,s.index=L}function x(){const v=s.newAttributes;for(let w=0,P=v.length;w<P;w++)v[w]=0}function p(v){f(v,0)}function f(v,w){const P=s.newAttributes,L=s.enabledAttributes,F=s.attributeDivisors;P[v]=1,L[v]===0&&(i.enableVertexAttribArray(v),L[v]=1),F[v]!==w&&(i.vertexAttribDivisor(v,w),F[v]=w)}function M(){const v=s.newAttributes,w=s.enabledAttributes;for(let P=0,L=w.length;P<L;P++)w[P]!==v[P]&&(i.disableVertexAttribArray(P),w[P]=0)}function E(v,w,P,L,F,O,B){B===!0?i.vertexAttribIPointer(v,w,P,F,O):i.vertexAttribPointer(v,w,P,L,F,O)}function y(v,w,P,L){x();const F=L.attributes,O=P.getAttributes(),B=w.defaultAttributeValues;for(const q in O){const V=O[q];if(V.location>=0){let $=F[q];if($===void 0&&(q==="instanceMatrix"&&v.instanceMatrix&&($=v.instanceMatrix),q==="instanceColor"&&v.instanceColor&&($=v.instanceColor)),$!==void 0){const G=$.normalized,ct=$.itemSize,Et=t.get($);if(Et===void 0)continue;const Ht=Et.buffer,Jt=Et.type,Xt=Et.bytesPerElement,K=Jt===i.INT||Jt===i.UNSIGNED_INT||$.gpuType===Ha;if($.isInterleavedBufferAttribute){const tt=$.data,xt=tt.stride,Bt=$.offset;if(tt.isInstancedInterleavedBuffer){for(let Tt=0;Tt<V.locationSize;Tt++)f(V.location+Tt,tt.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Tt=0;Tt<V.locationSize;Tt++)p(V.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let Tt=0;Tt<V.locationSize;Tt++)E(V.location+Tt,ct/V.locationSize,Jt,G,xt*Xt,(Bt+ct/V.locationSize*Tt)*Xt,K)}else{if($.isInstancedBufferAttribute){for(let tt=0;tt<V.locationSize;tt++)f(V.location+tt,$.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let tt=0;tt<V.locationSize;tt++)p(V.location+tt);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let tt=0;tt<V.locationSize;tt++)E(V.location+tt,ct/V.locationSize,Jt,G,ct*Xt,ct/V.locationSize*tt*Xt,K)}}else if(B!==void 0){const G=B[q];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(V.location,G);break;case 3:i.vertexAttrib3fv(V.location,G);break;case 4:i.vertexAttrib4fv(V.location,G);break;default:i.vertexAttrib1fv(V.location,G)}}}}M()}function S(){A();for(const v in n){const w=n[v];for(const P in w){const L=w[P];for(const F in L)u(L[F].object),delete L[F];delete w[P]}delete n[v]}}function T(v){if(n[v.id]===void 0)return;const w=n[v.id];for(const P in w){const L=w[P];for(const F in L)u(L[F].object),delete L[F];delete w[P]}delete n[v.id]}function b(v){for(const w in n){const P=n[w];if(P[v.id]===void 0)continue;const L=P[v.id];for(const F in L)u(L[F].object),delete L[F];delete P[v.id]}}function A(){_(),o=!0,s!==r&&(s=r,c(s.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:_,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:p,disableUnusedAttributes:M}}function np(i,t,e){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let m=0;for(let g=0;g<h;g++)m+=u[g];e.update(m,n,1)}function l(c,u,h,d){if(h===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*d[x];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ip(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(b){return!(b!==dn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const A=b===jr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==kn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Rn&&!A)}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:y,vertexTextures:S,maxSamples:T}}function rp(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new Ri,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const m=h.length!==0||d||n!==0||r;return r=d,n=h.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,m){const g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,f=i.get(h);if(!r||g===null||g.length===0||s&&!p)s?u(null):c();else{const M=s?0:n,E=M*4;let y=f.clippingState||null;l.value=y,y=u(g,d,E,m);for(let S=0;S!==E;++S)y[S]=e[S];f.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,m,g){const x=h!==null?h.length:0;let p=null;if(x!==0){if(p=l.value,g!==!0||p===null){const f=m+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<f)&&(p=new Float32Array(f));for(let E=0,y=m;E!==x;++E,y+=4)o.copy(h[E]).applyMatrix4(M,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function sp(i){let t=new WeakMap;function e(o,a){return a===ea?o.mapping=ur:a===na&&(o.mapping=fr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ea||a===na)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new ju(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const rr=4,nl=[.125,.215,.35,.446,.526,.582],Di=20,Do=new ih,il=new Pt;let Lo=null,Io=0,Uo=0,No=!1;const Ci=(1+Math.sqrt(5))/2,nr=1/Ci,rl=[new N(-Ci,nr,0),new N(Ci,nr,0),new N(-nr,0,Ci),new N(nr,0,Ci),new N(0,Ci,-nr),new N(0,Ci,nr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],op=new N;class sl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){const{size:o=256,position:a=op}=s;Lo=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel(),No=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=al(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Lo,Io,Uo),this._renderer.xr.enabled=No,t.scissorTest=!1,As(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ur||t.mapping===fr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Lo=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel(),No=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:jr,format:dn,colorSpace:dr,depthBuffer:!1},r=ol(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ol(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ap(s)),this._blurMaterial=cp(s,t,e)}return r}_compileMaterial(t){const e=new Ne(this._lodPlanes[0],t);this._renderer.compile(e,Do)}_sceneToCubeUV(t,e,n,r,s){const l=new hn(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,m=h.toneMapping;h.getClearColor(il),h.toneMapping=mi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const x=new bn({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),p=new Ne(new _r,x);let f=!1;const M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,f=!0):(x.color.copy(il),f=!0);for(let E=0;E<6;E++){const y=E%3;y===0?(l.up.set(0,c[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[E],s.y,s.z)):y===1?(l.up.set(0,0,c[E]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[E],s.z)):(l.up.set(0,c[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[E]));const S=this._cubeSize;As(r,y*S,E>2?S:0,S,S),h.setRenderTarget(r),f&&h.render(p,l),h.render(t,l)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=m,h.autoClear=d,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===ur||t.mapping===fr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=cl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=al());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ne(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;As(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Do)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=rl[(r-s-1)%rl.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Ne(this._lodPlanes[r],c),d=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Di-1),x=s/g,p=isFinite(s)?1+Math.floor(u*x):Di;p>Di&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Di}`);const f=[];let M=0;for(let b=0;b<Di;++b){const A=b/x,_=Math.exp(-A*A/2);f.push(_),b===0?M+=_:b<p&&(M+=2*_)}for(let b=0;b<f.length;b++)f[b]=f[b]/M;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:E}=this;d.dTheta.value=g,d.mipInt.value=E-n;const y=this._sizeLods[r],S=3*y*(r>E-rr?r-E+rr:0),T=4*(this._cubeSize-y);As(e,S,T,3*y,2*y),l.setRenderTarget(e),l.render(h,Do)}}function ap(i){const t=[],e=[],n=[];let r=i;const s=i-rr+1+nl.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let l=1/a;o>i-rr?l=nl[o-i+rr-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,g=6,x=3,p=2,f=1,M=new Float32Array(x*g*m),E=new Float32Array(p*g*m),y=new Float32Array(f*g*m);for(let T=0;T<m;T++){const b=T%3*2/3-1,A=T>2?0:-1,_=[b,A,0,b+2/3,A,0,b+2/3,A+1,0,b,A,0,b+2/3,A+1,0,b,A+1,0];M.set(_,x*g*T),E.set(d,p*g*T);const v=[T,T,T,T,T,T];y.set(v,f*g*T)}const S=new Te;S.setAttribute("position",new ke(M,x)),S.setAttribute("uv",new ke(E,p)),S.setAttribute("faceIndex",new ke(y,f)),t.push(S),r>rr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ol(i,t,e){const n=new Fi(i,t,e);return n.texture.mapping=Ws,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function As(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function cp(i,t,e){const n=new Float32Array(Di),r=new N(0,1,0);return new Ln({name:"SphericalGaussianBlur",defines:{n:Di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function al(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function cl(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function rc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function lp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ea||l===na,u=l===ur||l===fr;if(c||u){let h=t.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new sl(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const m=a.image;return c&&m&&m.height>0||u&&m&&r(m)?(e===null&&(e=new sl(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function hp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&Wr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function up(i,t,e,n){const r={},s=new WeakMap;function o(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];const m=s.get(d);m&&(t.remove(m),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const m in d)t.update(d[m],i.ARRAY_BUFFER)}function c(h){const d=[],m=h.index,g=h.attributes.position;let x=0;if(m!==null){const M=m.array;x=m.version;for(let E=0,y=M.length;E<y;E+=3){const S=M[E+0],T=M[E+1],b=M[E+2];d.push(S,T,T,b,b,S)}}else if(g!==void 0){const M=g.array;x=g.version;for(let E=0,y=M.length/3-1;E<y;E+=3){const S=E+0,T=E+1,b=E+2;d.push(S,T,T,b,b,S)}}else return;const p=new(zl(d)?Gl:Ka)(d,1);p.version=x;const f=s.get(h);f&&t.remove(f),s.set(h,p)}function u(h){const d=s.get(h);if(d){const m=h.index;m!==null&&d.version<m.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function fp(i,t,e){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,m){i.drawElements(n,m,s,d*o),e.update(m,n,1)}function c(d,m,g){g!==0&&(i.drawElementsInstanced(n,m,s,d*o,g),e.update(m,n,g))}function u(d,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,d,0,g);let p=0;for(let f=0;f<g;f++)p+=m[f];e.update(p,n,1)}function h(d,m,g,x){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<d.length;f++)c(d[f]/o,m[f],x[f]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,s,d,0,x,0,g);let f=0;for(let M=0;M<g;M++)f+=m[M]*x[M];e.update(f,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function dp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function pp(i,t,e){const n=new WeakMap,r=new le;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let _=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let E=0;m===!0&&(E=1),g===!0&&(E=2),x===!0&&(E=3);let y=a.attributes.position.count*E,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const T=new Float32Array(y*S*4*h),b=new kl(T,y,S,h);b.type=Rn,b.needsUpdate=!0;const A=E*4;for(let v=0;v<h;v++){const w=p[v],P=f[v],L=M[v],F=y*S*4*v;for(let O=0;O<w.count;O++){const B=O*A;m===!0&&(r.fromBufferAttribute(w,O),T[F+B+0]=r.x,T[F+B+1]=r.y,T[F+B+2]=r.z,T[F+B+3]=0),g===!0&&(r.fromBufferAttribute(P,O),T[F+B+4]=r.x,T[F+B+5]=r.y,T[F+B+6]=r.z,T[F+B+7]=0),x===!0&&(r.fromBufferAttribute(L,O),T[F+B+8]=r.x,T[F+B+9]=r.y,T[F+B+10]=r.z,T[F+B+11]=L.itemSize===4?r.w:1)}}d={count:h,texture:b,size:new kt(y,S)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];const g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function mp(i,t,e,n){let r=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(r.get(h)!==c&&(t.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return h}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const sh=new $e,ll=new Ql(1,1),oh=new kl,ah=new Du,ch=new ql,hl=[],ul=[],fl=new Float32Array(16),dl=new Float32Array(9),pl=new Float32Array(4);function xr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=hl[r];if(s===void 0&&(s=new Float32Array(r),hl[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ks(i,t){let e=ul[t];e===void 0&&(e=new Int32Array(t),ul[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function gp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _p(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function xp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function vp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function Mp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;pl.set(n),i.uniformMatrix2fv(this.addr,!1,pl),Oe(e,n)}}function yp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;dl.set(n),i.uniformMatrix3fv(this.addr,!1,dl),Oe(e,n)}}function Sp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;fl.set(n),i.uniformMatrix4fv(this.addr,!1,fl),Oe(e,n)}}function bp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ep(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function Tp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function wp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function Ap(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Rp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function Cp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function Pp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function Dp(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(ll.compareFunction=Bl,s=ll):s=sh,e.setTexture2D(t||s,r)}function Lp(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||ah,r)}function Ip(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||ch,r)}function Up(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||oh,r)}function Np(i){switch(i){case 5126:return gp;case 35664:return _p;case 35665:return xp;case 35666:return vp;case 35674:return Mp;case 35675:return yp;case 35676:return Sp;case 5124:case 35670:return bp;case 35667:case 35671:return Ep;case 35668:case 35672:return Tp;case 35669:case 35673:return wp;case 5125:return Ap;case 36294:return Rp;case 36295:return Cp;case 36296:return Pp;case 35678:case 36198:case 36298:case 36306:case 35682:return Dp;case 35679:case 36299:case 36307:return Lp;case 35680:case 36300:case 36308:case 36293:return Ip;case 36289:case 36303:case 36311:case 36292:return Up}}function Fp(i,t){i.uniform1fv(this.addr,t)}function Op(i,t){const e=xr(t,this.size,2);i.uniform2fv(this.addr,e)}function Bp(i,t){const e=xr(t,this.size,3);i.uniform3fv(this.addr,e)}function zp(i,t){const e=xr(t,this.size,4);i.uniform4fv(this.addr,e)}function kp(i,t){const e=xr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Hp(i,t){const e=xr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Vp(i,t){const e=xr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Gp(i,t){i.uniform1iv(this.addr,t)}function Wp(i,t){i.uniform2iv(this.addr,t)}function Xp(i,t){i.uniform3iv(this.addr,t)}function qp(i,t){i.uniform4iv(this.addr,t)}function Yp(i,t){i.uniform1uiv(this.addr,t)}function jp(i,t){i.uniform2uiv(this.addr,t)}function $p(i,t){i.uniform3uiv(this.addr,t)}function Kp(i,t){i.uniform4uiv(this.addr,t)}function Zp(i,t,e){const n=this.cache,r=t.length,s=Ks(e,r);Fe(n,s)||(i.uniform1iv(this.addr,s),Oe(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||sh,s[o])}function Jp(i,t,e){const n=this.cache,r=t.length,s=Ks(e,r);Fe(n,s)||(i.uniform1iv(this.addr,s),Oe(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||ah,s[o])}function Qp(i,t,e){const n=this.cache,r=t.length,s=Ks(e,r);Fe(n,s)||(i.uniform1iv(this.addr,s),Oe(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||ch,s[o])}function tm(i,t,e){const n=this.cache,r=t.length,s=Ks(e,r);Fe(n,s)||(i.uniform1iv(this.addr,s),Oe(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||oh,s[o])}function em(i){switch(i){case 5126:return Fp;case 35664:return Op;case 35665:return Bp;case 35666:return zp;case 35674:return kp;case 35675:return Hp;case 35676:return Vp;case 5124:case 35670:return Gp;case 35667:case 35671:return Wp;case 35668:case 35672:return Xp;case 35669:case 35673:return qp;case 5125:return Yp;case 36294:return jp;case 36295:return $p;case 36296:return Kp;case 35678:case 36198:case 36298:case 36306:case 35682:return Zp;case 35679:case 36299:case 36307:return Jp;case 35680:case 36300:case 36308:case 36293:return Qp;case 36289:case 36303:case 36311:case 36292:return tm}}class nm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Np(e.type)}}class im{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=em(e.type)}}class rm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const Fo=/(\w+)(\])?(\[|\.)?/g;function ml(i,t){i.seq.push(t),i.map[t.id]=t}function sm(i,t,e){const n=i.name,r=n.length;for(Fo.lastIndex=0;;){const s=Fo.exec(n),o=Fo.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){ml(e,c===void 0?new nm(a,i,t):new im(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new rm(a),ml(e,h)),e=h}}}class Us{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);sm(s,o,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function gl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const om=37297;let am=0;function cm(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const _l=new Yt;function lm(i){ce._getMatrix(_l,ce.workingColorSpace,i);const t=`mat3( ${_l.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case Fs:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function xl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+cm(i.getShaderSource(t),a)}else return s}function hm(i,t){const e=lm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function um(i,t){let e;switch(t){case Vh:e="Linear";break;case Gh:e="Reinhard";break;case Wh:e="Cineon";break;case Xh:e="ACESFilmic";break;case Yh:e="AgX";break;case jh:e="Neutral";break;case qh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Rs=new N;function fm(){ce.getLuminanceCoefficients(Rs);const i=Rs.x.toFixed(4),t=Rs.y.toFixed(4),e=Rs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ur).join(`
`)}function pm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ur(i){return i!==""}function vl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ml(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const gm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fa(i){return i.replace(gm,xm)}const _m=new Map;function xm(i,t){let e=Zt[t];if(e===void 0){const n=_m.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Fa(e)}const vm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yl(i){return i.replace(vm,Mm)}function Mm(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Sl(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ym(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Rl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Cl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===$n&&(t="SHADOWMAP_TYPE_VSM"),t}function Sm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ur:case fr:t="ENVMAP_TYPE_CUBE";break;case Ws:t="ENVMAP_TYPE_CUBE_UV";break}return t}function bm(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===fr&&(t="ENVMAP_MODE_REFRACTION"),t}function Em(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Gs:t="ENVMAP_BLENDING_MULTIPLY";break;case kh:t="ENVMAP_BLENDING_MIX";break;case Hh:t="ENVMAP_BLENDING_ADD";break}return t}function Tm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function wm(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=ym(e),c=Sm(e),u=bm(e),h=Em(e),d=Tm(e),m=dm(e),g=pm(s),x=r.createProgram();let p,f,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ur).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ur).join(`
`),f.length>0&&(f+=`
`)):(p=[Sl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),f=[Sl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==mi?um("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,hm("linearToOutputTexel",e.outputColorSpace),fm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ur).join(`
`)),o=Fa(o),o=vl(o,e),o=Ml(o,e),a=Fa(a),a=vl(a,e),a=Ml(a,e),o=yl(o),a=yl(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",e.glslVersion===mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const E=M+p+o,y=M+f+a,S=gl(r,r.VERTEX_SHADER,E),T=gl(r,r.FRAGMENT_SHADER,y);r.attachShader(x,S),r.attachShader(x,T),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function b(w){if(i.debug.checkShaderErrors){const P=r.getProgramInfoLog(x)||"",L=r.getShaderInfoLog(S)||"",F=r.getShaderInfoLog(T)||"",O=P.trim(),B=L.trim(),q=F.trim();let V=!0,$=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,S,T);else{const G=xl(r,S,"vertex"),ct=xl(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+O+`
`+G+`
`+ct)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(B===""||q==="")&&($=!1);$&&(w.diagnostics={runnable:V,programLog:O,vertexShader:{log:B,prefix:p},fragmentShader:{log:q,prefix:f}})}r.deleteShader(S),r.deleteShader(T),A=new Us(r,x),_=mm(r,x)}let A;this.getUniforms=function(){return A===void 0&&b(this),A};let _;this.getAttributes=function(){return _===void 0&&b(this),_};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(x,om)),v},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=am++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=T,this}let Am=0;class Rm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Cm(t),e.set(t,n)),n}}class Cm{constructor(t){this.id=Am++,this.code=t,this.usedTimes=0}}function Pm(i,t,e,n,r,s,o){const a=new Hl,l=new Rm,c=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures;let m=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,v,w,P,L){const F=P.fog,O=L.geometry,B=_.isMeshStandardMaterial?P.environment:null,q=(_.isMeshStandardMaterial?e:t).get(_.envMap||B),V=q&&q.mapping===Ws?q.image.height:null,$=g[_.type];_.precision!==null&&(m=r.getMaxPrecision(_.precision),m!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",m,"instead."));const G=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ct=G!==void 0?G.length:0;let Et=0;O.morphAttributes.position!==void 0&&(Et=1),O.morphAttributes.normal!==void 0&&(Et=2),O.morphAttributes.color!==void 0&&(Et=3);let Ht,Jt,Xt,K;if($){const Kt=Fn[$];Ht=Kt.vertexShader,Jt=Kt.fragmentShader}else Ht=_.vertexShader,Jt=_.fragmentShader,l.update(_),Xt=l.getVertexShaderID(_),K=l.getFragmentShaderID(_);const tt=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Bt=L.isInstancedMesh===!0,Tt=L.isBatchedMesh===!0,Qt=!!_.map,Ie=!!_.matcap,I=!!q,jt=!!_.aoMap,Gt=!!_.lightMap,Dt=!!_.bumpMap,yt=!!_.normalMap,pe=!!_.displacementMap,mt=!!_.emissiveMap,At=!!_.metalnessMap,oe=!!_.roughnessMap,qt=_.anisotropy>0,D=_.clearcoat>0,R=_.dispersion>0,z=_.iridescence>0,Z=_.sheen>0,J=_.transmission>0,Y=qt&&!!_.anisotropyMap,Mt=D&&!!_.clearcoatMap,ot=D&&!!_.clearcoatNormalMap,ht=D&&!!_.clearcoatRoughnessMap,gt=z&&!!_.iridescenceMap,it=z&&!!_.iridescenceThicknessMap,ut=Z&&!!_.sheenColorMap,Lt=Z&&!!_.sheenRoughnessMap,Rt=!!_.specularMap,j=!!_.specularColorMap,_t=!!_.specularIntensityMap,U=J&&!!_.transmissionMap,nt=J&&!!_.thicknessMap,at=!!_.gradientMap,dt=!!_.alphaMap,et=_.alphaTest>0,Q=!!_.alphaHash,St=!!_.extensions;let Ct=mi;_.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Ct=i.toneMapping);const $t={shaderID:$,shaderType:_.type,shaderName:_.name,vertexShader:Ht,fragmentShader:Jt,defines:_.defines,customVertexShaderID:Xt,customFragmentShaderID:K,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:m,batching:Tt,batchingColor:Tt&&L._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&L.instanceColor!==null,instancingMorph:Bt&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:dr,alphaToCoverage:!!_.alphaToCoverage,map:Qt,matcap:Ie,envMap:I,envMapMode:I&&q.mapping,envMapCubeUVHeight:V,aoMap:jt,lightMap:Gt,bumpMap:Dt,normalMap:yt,displacementMap:d&&pe,emissiveMap:mt,normalMapObjectSpace:yt&&_.normalMapType===Qh,normalMapTangentSpace:yt&&_.normalMapType===qs,metalnessMap:At,roughnessMap:oe,anisotropy:qt,anisotropyMap:Y,clearcoat:D,clearcoatMap:Mt,clearcoatNormalMap:ot,clearcoatRoughnessMap:ht,dispersion:R,iridescence:z,iridescenceMap:gt,iridescenceThicknessMap:it,sheen:Z,sheenColorMap:ut,sheenRoughnessMap:Lt,specularMap:Rt,specularColorMap:j,specularIntensityMap:_t,transmission:J,transmissionMap:U,thicknessMap:nt,gradientMap:at,opaque:_.transparent===!1&&_.blending===Ii&&_.alphaToCoverage===!1,alphaMap:dt,alphaTest:et,alphaHash:Q,combine:_.combine,mapUv:Qt&&x(_.map.channel),aoMapUv:jt&&x(_.aoMap.channel),lightMapUv:Gt&&x(_.lightMap.channel),bumpMapUv:Dt&&x(_.bumpMap.channel),normalMapUv:yt&&x(_.normalMap.channel),displacementMapUv:pe&&x(_.displacementMap.channel),emissiveMapUv:mt&&x(_.emissiveMap.channel),metalnessMapUv:At&&x(_.metalnessMap.channel),roughnessMapUv:oe&&x(_.roughnessMap.channel),anisotropyMapUv:Y&&x(_.anisotropyMap.channel),clearcoatMapUv:Mt&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:ot&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:it&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&x(_.sheenRoughnessMap.channel),specularMapUv:Rt&&x(_.specularMap.channel),specularColorMapUv:j&&x(_.specularColorMap.channel),specularIntensityMapUv:_t&&x(_.specularIntensityMap.channel),transmissionMapUv:U&&x(_.transmissionMap.channel),thicknessMapUv:nt&&x(_.thicknessMap.channel),alphaMapUv:dt&&x(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(yt||qt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(Qt||dt),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:xt,skinning:L.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:Et,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ct,decodeVideoTexture:Qt&&_.map.isVideoTexture===!0&&ce.getTransfer(_.map.colorSpace)===_e,decodeVideoTextureEmissive:mt&&_.emissiveMap.isVideoTexture===!0&&ce.getTransfer(_.emissiveMap.colorSpace)===_e,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===un,flipSided:_.side===tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:St&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&_.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return $t.vertexUv1s=c.has(1),$t.vertexUv2s=c.has(2),$t.vertexUv3s=c.has(3),c.clear(),$t}function f(_){const v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(const w in _.defines)v.push(w),v.push(_.defines[w]);return _.isRawShaderMaterial===!1&&(M(v,_),E(v,_),v.push(i.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function M(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function E(_,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),_.push(a.mask)}function y(_){const v=g[_.type];let w;if(v){const P=Fn[v];w=Wu.clone(P.uniforms)}else w=_.uniforms;return w}function S(_,v){let w;for(let P=0,L=u.length;P<L;P++){const F=u[P];if(F.cacheKey===v){w=F,++w.usedTimes;break}}return w===void 0&&(w=new wm(i,v,_,s),u.push(w)),w}function T(_){if(--_.usedTimes===0){const v=u.indexOf(_);u[v]=u[u.length-1],u.pop(),_.destroy()}}function b(_){l.remove(_)}function A(){l.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:y,acquireProgram:S,releaseProgram:T,releaseShaderCache:b,programs:u,dispose:A}}function Dm(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function Lm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function bl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function El(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(h,d,m,g,x,p){let f=i[t];return f===void 0?(f={id:h.id,object:h,geometry:d,material:m,groupOrder:g,renderOrder:h.renderOrder,z:x,group:p},i[t]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=m,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=x,f.group=p),t++,f}function a(h,d,m,g,x,p){const f=o(h,d,m,g,x,p);m.transmission>0?n.push(f):m.transparent===!0?r.push(f):e.push(f)}function l(h,d,m,g,x,p){const f=o(h,d,m,g,x,p);m.transmission>0?n.unshift(f):m.transparent===!0?r.unshift(f):e.unshift(f)}function c(h,d){e.length>1&&e.sort(h||Lm),n.length>1&&n.sort(d||bl),r.length>1&&r.sort(d||bl)}function u(){for(let h=t,d=i.length;h<d;h++){const m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function Im(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new El,i.set(n,[o])):r>=s.length?(o=new El,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Um(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Pt};break;case"SpotLight":e={position:new N,direction:new N,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Nm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Fm=0;function Om(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bm(i){const t=new Um,e=Nm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);const r=new N,s=new Vt,o=new Vt;function a(c){let u=0,h=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let m=0,g=0,x=0,p=0,f=0,M=0,E=0,y=0,S=0,T=0,b=0;c.sort(Om);for(let _=0,v=c.length;_<v;_++){const w=c[_],P=w.color,L=w.intensity,F=w.distance,O=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=P.r*L,h+=P.g*L,d+=P.b*L;else if(w.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(w.sh.coefficients[B],L);b++}else if(w.isDirectionalLight){const B=t.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const q=w.shadow,V=e.get(w);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=w.shadow.matrix,M++}n.directional[m]=B,m++}else if(w.isSpotLight){const B=t.get(w);B.position.setFromMatrixPosition(w.matrixWorld),B.color.copy(P).multiplyScalar(L),B.distance=F,B.coneCos=Math.cos(w.angle),B.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),B.decay=w.decay,n.spot[x]=B;const q=w.shadow;if(w.map&&(n.spotLightMap[S]=w.map,S++,q.updateMatrices(w),w.castShadow&&T++),n.spotLightMatrix[x]=q.matrix,w.castShadow){const V=e.get(w);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=O,y++}x++}else if(w.isRectAreaLight){const B=t.get(w);B.color.copy(P).multiplyScalar(L),B.halfWidth.set(w.width*.5,0,0),B.halfHeight.set(0,w.height*.5,0),n.rectArea[p]=B,p++}else if(w.isPointLight){const B=t.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),B.distance=w.distance,B.decay=w.decay,w.castShadow){const q=w.shadow,V=e.get(w);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,V.shadowCameraNear=q.camera.near,V.shadowCameraFar=q.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=w.shadow.matrix,E++}n.point[g]=B,g++}else if(w.isHemisphereLight){const B=t.get(w);B.skyColor.copy(w.color).multiplyScalar(L),B.groundColor.copy(w.groundColor).multiplyScalar(L),n.hemi[f]=B,f++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const A=n.hash;(A.directionalLength!==m||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==p||A.hemiLength!==f||A.numDirectionalShadows!==M||A.numPointShadows!==E||A.numSpotShadows!==y||A.numSpotMaps!==S||A.numLightProbes!==b)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=y+S-T,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=b,A.directionalLength=m,A.pointLength=g,A.spotLength=x,A.rectAreaLength=p,A.hemiLength=f,A.numDirectionalShadows=M,A.numPointShadows=E,A.numSpotShadows=y,A.numSpotMaps=S,A.numLightProbes=b,n.version=Fm++)}function l(c,u){let h=0,d=0,m=0,g=0,x=0;const p=u.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){const E=c[f];if(E.isDirectionalLight){const y=n.directional[h];y.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(p),h++}else if(E.isSpotLight){const y=n.spot[m];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(p),m++}else if(E.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(p),o.identity(),s.copy(E.matrixWorld),s.premultiply(p),o.extractRotation(s),y.halfWidth.set(E.width*.5,0,0),y.halfHeight.set(0,E.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(E.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(p),d++}else if(E.isHemisphereLight){const y=n.hemi[x];y.direction.setFromMatrixPosition(E.matrixWorld),y.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:n}}function Tl(i){const t=new Bm(i),e=[],n=[];function r(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function zm(i){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new Tl(i),t.set(r,[a])):s>=o.length?(a=new Tl(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const km=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Vm(i,t,e){let n=new Qa;const r=new kt,s=new kt,o=new le,a=new ff({depthPacking:Jh}),l=new df,c={},u=e.maxTextureSize,h={[gi]:tn,[tn]:gi,[un]:un},d=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:km,fragmentShader:Hm}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const g=new Te;g.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ne(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rl;let f=this.type;this.render=function(T,b,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const _=i.getRenderTarget(),v=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),P=i.state;P.setBlending(di),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const L=f!==$n&&this.type===$n,F=f===$n&&this.type!==$n;for(let O=0,B=T.length;O<B;O++){const q=T[O],V=q.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);const $=V.getFrameExtents();if(r.multiply($),s.copy(V.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/$.x),r.x=s.x*$.x,V.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/$.y),r.y=s.y*$.y,V.mapSize.y=s.y)),V.map===null||L===!0||F===!0){const ct=this.type!==$n?{minFilter:pn,magFilter:pn}:{};V.map!==null&&V.map.dispose(),V.map=new Fi(r.x,r.y,ct),V.map.texture.name=q.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const G=V.getViewportCount();for(let ct=0;ct<G;ct++){const Et=V.getViewport(ct);o.set(s.x*Et.x,s.y*Et.y,s.x*Et.z,s.y*Et.w),P.viewport(o),V.updateMatrices(q,ct),n=V.getFrustum(),y(b,A,V.camera,q,this.type)}V.isPointLightShadow!==!0&&this.type===$n&&M(V,A),V.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(_,v,w)};function M(T,b){const A=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Fi(r.x,r.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(b,null,A,d,x,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(b,null,A,m,x,null)}function E(T,b,A,_){let v=null;const w=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(w!==void 0)v=w;else if(v=A.isPointLight===!0?l:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const P=v.uuid,L=b.uuid;let F=c[P];F===void 0&&(F={},c[P]=F);let O=F[L];O===void 0&&(O=v.clone(),F[L]=O,b.addEventListener("dispose",S)),v=O}if(v.visible=b.visible,v.wireframe=b.wireframe,_===$n?v.side=b.shadowSide!==null?b.shadowSide:b.side:v.side=b.shadowSide!==null?b.shadowSide:h[b.side],v.alphaMap=b.alphaMap,v.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,v.map=b.map,v.clipShadows=b.clipShadows,v.clippingPlanes=b.clippingPlanes,v.clipIntersection=b.clipIntersection,v.displacementMap=b.displacementMap,v.displacementScale=b.displacementScale,v.displacementBias=b.displacementBias,v.wireframeLinewidth=b.wireframeLinewidth,v.linewidth=b.linewidth,A.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const P=i.properties.get(v);P.light=A}return v}function y(T,b,A,_,v){if(T.visible===!1)return;if(T.layers.test(b.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===$n)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);const L=t.update(T),F=T.material;if(Array.isArray(F)){const O=L.groups;for(let B=0,q=O.length;B<q;B++){const V=O[B],$=F[V.materialIndex];if($&&$.visible){const G=E(T,$,_,v);T.onBeforeShadow(i,T,b,A,L,G,V),i.renderBufferDirect(A,null,L,G,T,V),T.onAfterShadow(i,T,b,A,L,G,V)}}}else if(F.visible){const O=E(T,F,_,v);T.onBeforeShadow(i,T,b,A,L,O,null),i.renderBufferDirect(A,null,L,O,T,null),T.onAfterShadow(i,T,b,A,L,O,null)}}const P=T.children;for(let L=0,F=P.length;L<F;L++)y(P[L],b,A,_,v)}function S(T){T.target.removeEventListener("dispose",S);for(const A in c){const _=c[A],v=T.target.uuid;v in _&&(_[v].dispose(),delete _[v])}}}const Gm={[jo]:$o,[Ko]:Qo,[Zo]:ta,[hr]:Jo,[$o]:jo,[Qo]:Ko,[ta]:Zo,[Jo]:hr};function Wm(i,t){function e(){let U=!1;const nt=new le;let at=null;const dt=new le(0,0,0,0);return{setMask:function(et){at!==et&&!U&&(i.colorMask(et,et,et,et),at=et)},setLocked:function(et){U=et},setClear:function(et,Q,St,Ct,$t){$t===!0&&(et*=Ct,Q*=Ct,St*=Ct),nt.set(et,Q,St,Ct),dt.equals(nt)===!1&&(i.clearColor(et,Q,St,Ct),dt.copy(nt))},reset:function(){U=!1,at=null,dt.set(-1,0,0,0)}}}function n(){let U=!1,nt=!1,at=null,dt=null,et=null;return{setReversed:function(Q){if(nt!==Q){const St=t.get("EXT_clip_control");Q?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT),nt=Q;const Ct=et;et=null,this.setClear(Ct)}},getReversed:function(){return nt},setTest:function(Q){Q?tt(i.DEPTH_TEST):xt(i.DEPTH_TEST)},setMask:function(Q){at!==Q&&!U&&(i.depthMask(Q),at=Q)},setFunc:function(Q){if(nt&&(Q=Gm[Q]),dt!==Q){switch(Q){case jo:i.depthFunc(i.NEVER);break;case $o:i.depthFunc(i.ALWAYS);break;case Ko:i.depthFunc(i.LESS);break;case hr:i.depthFunc(i.LEQUAL);break;case Zo:i.depthFunc(i.EQUAL);break;case Jo:i.depthFunc(i.GEQUAL);break;case Qo:i.depthFunc(i.GREATER);break;case ta:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=Q}},setLocked:function(Q){U=Q},setClear:function(Q){et!==Q&&(nt&&(Q=1-Q),i.clearDepth(Q),et=Q)},reset:function(){U=!1,at=null,dt=null,et=null,nt=!1}}}function r(){let U=!1,nt=null,at=null,dt=null,et=null,Q=null,St=null,Ct=null,$t=null;return{setTest:function(Kt){U||(Kt?tt(i.STENCIL_TEST):xt(i.STENCIL_TEST))},setMask:function(Kt){nt!==Kt&&!U&&(i.stencilMask(Kt),nt=Kt)},setFunc:function(Kt,en,me){(at!==Kt||dt!==en||et!==me)&&(i.stencilFunc(Kt,en,me),at=Kt,dt=en,et=me)},setOp:function(Kt,en,me){(Q!==Kt||St!==en||Ct!==me)&&(i.stencilOp(Kt,en,me),Q=Kt,St=en,Ct=me)},setLocked:function(Kt){U=Kt},setClear:function(Kt){$t!==Kt&&(i.clearStencil(Kt),$t=Kt)},reset:function(){U=!1,nt=null,at=null,dt=null,et=null,Q=null,St=null,Ct=null,$t=null}}}const s=new e,o=new n,a=new r,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,m=[],g=null,x=!1,p=null,f=null,M=null,E=null,y=null,S=null,T=null,b=new Pt(0,0,0),A=0,_=!1,v=null,w=null,P=null,L=null,F=null;const O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,q=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(V)[1]),B=q>=1):V.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),B=q>=2);let $=null,G={};const ct=i.getParameter(i.SCISSOR_BOX),Et=i.getParameter(i.VIEWPORT),Ht=new le().fromArray(ct),Jt=new le().fromArray(Et);function Xt(U,nt,at,dt){const et=new Uint8Array(4),Q=i.createTexture();i.bindTexture(U,Q),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let St=0;St<at;St++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,et):i.texImage2D(nt+St,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,et);return Q}const K={};K[i.TEXTURE_2D]=Xt(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=Xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=Xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=Xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(i.DEPTH_TEST),o.setFunc(hr),Dt(!1),yt(hc),tt(i.CULL_FACE),jt(di);function tt(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function xt(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function Bt(U,nt){return h[U]!==nt?(i.bindFramebuffer(U,nt),h[U]=nt,U===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=nt),U===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function Tt(U,nt){let at=m,dt=!1;if(U){at=d.get(nt),at===void 0&&(at=[],d.set(nt,at));const et=U.textures;if(at.length!==et.length||at[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,St=et.length;Q<St;Q++)at[Q]=i.COLOR_ATTACHMENT0+Q;at.length=et.length,dt=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,dt=!0);dt&&i.drawBuffers(at)}function Qt(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const Ie={[Pi]:i.FUNC_ADD,[bh]:i.FUNC_SUBTRACT,[Eh]:i.FUNC_REVERSE_SUBTRACT};Ie[Th]=i.MIN,Ie[wh]=i.MAX;const I={[Ah]:i.ZERO,[Rh]:i.ONE,[Ch]:i.SRC_COLOR,[qo]:i.SRC_ALPHA,[Nh]:i.SRC_ALPHA_SATURATE,[Ih]:i.DST_COLOR,[Dh]:i.DST_ALPHA,[Ph]:i.ONE_MINUS_SRC_COLOR,[Yo]:i.ONE_MINUS_SRC_ALPHA,[Uh]:i.ONE_MINUS_DST_COLOR,[Lh]:i.ONE_MINUS_DST_ALPHA,[Fh]:i.CONSTANT_COLOR,[Oh]:i.ONE_MINUS_CONSTANT_COLOR,[Bh]:i.CONSTANT_ALPHA,[zh]:i.ONE_MINUS_CONSTANT_ALPHA};function jt(U,nt,at,dt,et,Q,St,Ct,$t,Kt){if(U===di){x===!0&&(xt(i.BLEND),x=!1);return}if(x===!1&&(tt(i.BLEND),x=!0),U!==Sh){if(U!==p||Kt!==_){if((f!==Pi||y!==Pi)&&(i.blendEquation(i.FUNC_ADD),f=Pi,y=Pi),Kt)switch(U){case Ii:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pi:i.blendFunc(i.ONE,i.ONE);break;case uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ii:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,E=null,S=null,T=null,b.set(0,0,0),A=0,p=U,_=Kt}return}et=et||nt,Q=Q||at,St=St||dt,(nt!==f||et!==y)&&(i.blendEquationSeparate(Ie[nt],Ie[et]),f=nt,y=et),(at!==M||dt!==E||Q!==S||St!==T)&&(i.blendFuncSeparate(I[at],I[dt],I[Q],I[St]),M=at,E=dt,S=Q,T=St),(Ct.equals(b)===!1||$t!==A)&&(i.blendColor(Ct.r,Ct.g,Ct.b,$t),b.copy(Ct),A=$t),p=U,_=!1}function Gt(U,nt){U.side===un?xt(i.CULL_FACE):tt(i.CULL_FACE);let at=U.side===tn;nt&&(at=!at),Dt(at),U.blending===Ii&&U.transparent===!1?jt(di):jt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const dt=U.stencilWrite;a.setTest(dt),dt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),mt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(U){v!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),v=U)}function yt(U){U!==Mh?(tt(i.CULL_FACE),U!==w&&(U===hc?i.cullFace(i.BACK):U===yh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xt(i.CULL_FACE),w=U}function pe(U){U!==P&&(B&&i.lineWidth(U),P=U)}function mt(U,nt,at){U?(tt(i.POLYGON_OFFSET_FILL),(L!==nt||F!==at)&&(i.polygonOffset(nt,at),L=nt,F=at)):xt(i.POLYGON_OFFSET_FILL)}function At(U){U?tt(i.SCISSOR_TEST):xt(i.SCISSOR_TEST)}function oe(U){U===void 0&&(U=i.TEXTURE0+O-1),$!==U&&(i.activeTexture(U),$=U)}function qt(U,nt,at){at===void 0&&($===null?at=i.TEXTURE0+O-1:at=$);let dt=G[at];dt===void 0&&(dt={type:void 0,texture:void 0},G[at]=dt),(dt.type!==U||dt.texture!==nt)&&($!==at&&(i.activeTexture(at),$=at),i.bindTexture(U,nt||K[U]),dt.type=U,dt.texture=nt)}function D(){const U=G[$];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function R(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function gt(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(U){Ht.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Ht.copy(U))}function Lt(U){Jt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Jt.copy(U))}function Rt(U,nt){let at=c.get(nt);at===void 0&&(at=new WeakMap,c.set(nt,at));let dt=at.get(U);dt===void 0&&(dt=i.getUniformBlockIndex(nt,U.name),at.set(U,dt))}function j(U,nt){const dt=c.get(nt).get(U);l.get(nt)!==dt&&(i.uniformBlockBinding(nt,dt,U.__bindingPointIndex),l.set(nt,dt))}function _t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},$=null,G={},h={},d=new WeakMap,m=[],g=null,x=!1,p=null,f=null,M=null,E=null,y=null,S=null,T=null,b=new Pt(0,0,0),A=0,_=!1,v=null,w=null,P=null,L=null,F=null,Ht.set(0,0,i.canvas.width,i.canvas.height),Jt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:tt,disable:xt,bindFramebuffer:Bt,drawBuffers:Tt,useProgram:Qt,setBlending:jt,setMaterial:Gt,setFlipSided:Dt,setCullFace:yt,setLineWidth:pe,setPolygonOffset:mt,setScissorTest:At,activeTexture:oe,bindTexture:qt,unbindTexture:D,compressedTexImage2D:R,compressedTexImage3D:z,texImage2D:gt,texImage3D:it,updateUBOMapping:Rt,uniformBlockBinding:j,texStorage2D:ot,texStorage3D:ht,texSubImage2D:Z,texSubImage3D:J,compressedTexSubImage2D:Y,compressedTexSubImage3D:Mt,scissor:ut,viewport:Lt,reset:_t}}function Xm(i,t,e,n,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,u=new WeakMap;let h;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,R){return m?new OffscreenCanvas(D,R):Bs("canvas")}function x(D,R,z){let Z=1;const J=qt(D);if((J.width>z||J.height>z)&&(Z=z/Math.max(J.width,J.height)),Z<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Y=Math.floor(Z*J.width),Mt=Math.floor(Z*J.height);h===void 0&&(h=g(Y,Mt));const ot=R?g(Y,Mt):h;return ot.width=Y,ot.height=Mt,ot.getContext("2d").drawImage(D,0,0,Y,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Y+"x"+Mt+")."),ot}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),D;return D}function p(D){return D.generateMipmaps}function f(D){i.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(D,R,z,Z,J=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Y=R;if(R===i.RED&&(z===i.FLOAT&&(Y=i.R32F),z===i.HALF_FLOAT&&(Y=i.R16F),z===i.UNSIGNED_BYTE&&(Y=i.R8)),R===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.R8UI),z===i.UNSIGNED_SHORT&&(Y=i.R16UI),z===i.UNSIGNED_INT&&(Y=i.R32UI),z===i.BYTE&&(Y=i.R8I),z===i.SHORT&&(Y=i.R16I),z===i.INT&&(Y=i.R32I)),R===i.RG&&(z===i.FLOAT&&(Y=i.RG32F),z===i.HALF_FLOAT&&(Y=i.RG16F),z===i.UNSIGNED_BYTE&&(Y=i.RG8)),R===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RG8UI),z===i.UNSIGNED_SHORT&&(Y=i.RG16UI),z===i.UNSIGNED_INT&&(Y=i.RG32UI),z===i.BYTE&&(Y=i.RG8I),z===i.SHORT&&(Y=i.RG16I),z===i.INT&&(Y=i.RG32I)),R===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),z===i.UNSIGNED_INT&&(Y=i.RGB32UI),z===i.BYTE&&(Y=i.RGB8I),z===i.SHORT&&(Y=i.RGB16I),z===i.INT&&(Y=i.RGB32I)),R===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),z===i.UNSIGNED_INT&&(Y=i.RGBA32UI),z===i.BYTE&&(Y=i.RGBA8I),z===i.SHORT&&(Y=i.RGBA16I),z===i.INT&&(Y=i.RGBA32I)),R===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),R===i.RGBA){const Mt=J?Fs:ce.getTransfer(Z);z===i.FLOAT&&(Y=i.RGBA32F),z===i.HALF_FLOAT&&(Y=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Y=Mt===_e?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function y(D,R){let z;return D?R===null||R===Ni||R===kr?z=i.DEPTH24_STENCIL8:R===Rn?z=i.DEPTH32F_STENCIL8:R===zr&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ni||R===kr?z=i.DEPTH_COMPONENT24:R===Rn?z=i.DEPTH_COMPONENT32F:R===zr&&(z=i.DEPTH_COMPONENT16),z}function S(D,R){return p(D)===!0||D.isFramebufferTexture&&D.minFilter!==pn&&D.minFilter!==fn?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function T(D){const R=D.target;R.removeEventListener("dispose",T),A(R),R.isVideoTexture&&u.delete(R)}function b(D){const R=D.target;R.removeEventListener("dispose",b),v(R)}function A(D){const R=n.get(D);if(R.__webglInit===void 0)return;const z=D.source,Z=d.get(z);if(Z){const J=Z[R.__cacheKey];J.usedTimes--,J.usedTimes===0&&_(D),Object.keys(Z).length===0&&d.delete(z)}n.remove(D)}function _(D){const R=n.get(D);i.deleteTexture(R.__webglTexture);const z=D.source,Z=d.get(z);delete Z[R.__cacheKey],o.memory.textures--}function v(D){const R=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(R.__webglFramebuffer[Z]))for(let J=0;J<R.__webglFramebuffer[Z].length;J++)i.deleteFramebuffer(R.__webglFramebuffer[Z][J]);else i.deleteFramebuffer(R.__webglFramebuffer[Z]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[Z])}else{if(Array.isArray(R.__webglFramebuffer))for(let Z=0;Z<R.__webglFramebuffer.length;Z++)i.deleteFramebuffer(R.__webglFramebuffer[Z]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let Z=0;Z<R.__webglColorRenderbuffer.length;Z++)R.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[Z]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const z=D.textures;for(let Z=0,J=z.length;Z<J;Z++){const Y=n.get(z[Z]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(z[Z])}n.remove(D)}let w=0;function P(){w=0}function L(){const D=w;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),w+=1,D}function F(D){const R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function O(D,R){const z=n.get(D);if(D.isVideoTexture&&At(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&z.__version!==D.version){const Z=D.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(z,D,R);return}}else D.isExternalTexture&&(z.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+R)}function B(D,R){const z=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&z.__version!==D.version){K(z,D,R);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+R)}function q(D,R){const z=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&z.__version!==D.version){K(z,D,R);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+R)}function V(D,R){const z=n.get(D);if(D.version>0&&z.__version!==D.version){tt(z,D,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+R)}const $={[Br]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[ia]:i.MIRRORED_REPEAT},G={[pn]:i.NEAREST,[Kh]:i.NEAREST_MIPMAP_NEAREST,[Qr]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[eo]:i.LINEAR_MIPMAP_NEAREST,[Kn]:i.LINEAR_MIPMAP_LINEAR},ct={[tu]:i.NEVER,[ou]:i.ALWAYS,[eu]:i.LESS,[Bl]:i.LEQUAL,[nu]:i.EQUAL,[su]:i.GEQUAL,[iu]:i.GREATER,[ru]:i.NOTEQUAL};function Et(D,R){if(R.type===Rn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===fn||R.magFilter===eo||R.magFilter===Qr||R.magFilter===Kn||R.minFilter===fn||R.minFilter===eo||R.minFilter===Qr||R.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,$[R.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,$[R.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,$[R.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,G[R.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,G[R.minFilter]),R.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ct[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===pn||R.minFilter!==Qr&&R.minFilter!==Kn||R.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Ht(D,R){let z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",T));const Z=R.source;let J=d.get(Z);J===void 0&&(J={},d.set(Z,J));const Y=F(R);if(Y!==D.__cacheKey){J[Y]===void 0&&(J[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),J[Y].usedTimes++;const Mt=J[D.__cacheKey];Mt!==void 0&&(J[D.__cacheKey].usedTimes--,Mt.usedTimes===0&&_(R)),D.__cacheKey=Y,D.__webglTexture=J[Y].texture}return z}function Jt(D,R,z){return Math.floor(Math.floor(D/z)/R)}function Xt(D,R,z,Z){const Y=D.updateRanges;if(Y.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,z,Z,R.data);else{Y.sort((it,ut)=>it.start-ut.start);let Mt=0;for(let it=1;it<Y.length;it++){const ut=Y[Mt],Lt=Y[it],Rt=ut.start+ut.count,j=Jt(Lt.start,R.width,4),_t=Jt(ut.start,R.width,4);Lt.start<=Rt+1&&j===_t&&Jt(Lt.start+Lt.count-1,R.width,4)===j?ut.count=Math.max(ut.count,Lt.start+Lt.count-ut.start):(++Mt,Y[Mt]=Lt)}Y.length=Mt+1;const ot=i.getParameter(i.UNPACK_ROW_LENGTH),ht=i.getParameter(i.UNPACK_SKIP_PIXELS),gt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let it=0,ut=Y.length;it<ut;it++){const Lt=Y[it],Rt=Math.floor(Lt.start/4),j=Math.ceil(Lt.count/4),_t=Rt%R.width,U=Math.floor(Rt/R.width),nt=j,at=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,_t,U,nt,at,z,Z,R.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ot),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),i.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function K(D,R,z){let Z=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Z=i.TEXTURE_3D);const J=Ht(D,R),Y=R.source;e.bindTexture(Z,D.__webglTexture,i.TEXTURE0+z);const Mt=n.get(Y);if(Y.version!==Mt.__version||J===!0){e.activeTexture(i.TEXTURE0+z);const ot=ce.getPrimaries(ce.workingColorSpace),ht=R.colorSpace===ci?null:ce.getPrimaries(R.colorSpace),gt=R.colorSpace===ci||ot===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let it=x(R.image,!1,r.maxTextureSize);it=oe(R,it);const ut=s.convert(R.format,R.colorSpace),Lt=s.convert(R.type);let Rt=E(R.internalFormat,ut,Lt,R.colorSpace,R.isVideoTexture);Et(Z,R);let j;const _t=R.mipmaps,U=R.isVideoTexture!==!0,nt=Mt.__version===void 0||J===!0,at=Y.dataReady,dt=S(R,it);if(R.isDepthTexture)Rt=y(R.format===Vr,R.type),nt&&(U?e.texStorage2D(i.TEXTURE_2D,1,Rt,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,Rt,it.width,it.height,0,ut,Lt,null));else if(R.isDataTexture)if(_t.length>0){U&&nt&&e.texStorage2D(i.TEXTURE_2D,dt,Rt,_t[0].width,_t[0].height);for(let et=0,Q=_t.length;et<Q;et++)j=_t[et],U?at&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,j.width,j.height,ut,Lt,j.data):e.texImage2D(i.TEXTURE_2D,et,Rt,j.width,j.height,0,ut,Lt,j.data);R.generateMipmaps=!1}else U?(nt&&e.texStorage2D(i.TEXTURE_2D,dt,Rt,it.width,it.height),at&&Xt(R,it,ut,Lt)):e.texImage2D(i.TEXTURE_2D,0,Rt,it.width,it.height,0,ut,Lt,it.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){U&&nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Rt,_t[0].width,_t[0].height,it.depth);for(let et=0,Q=_t.length;et<Q;et++)if(j=_t[et],R.format!==dn)if(ut!==null)if(U){if(at)if(R.layerUpdates.size>0){const St=el(j.width,j.height,R.format,R.type);for(const Ct of R.layerUpdates){const $t=j.data.subarray(Ct*St/j.data.BYTES_PER_ELEMENT,(Ct+1)*St/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,Ct,j.width,j.height,1,ut,$t)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,j.width,j.height,it.depth,ut,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,Rt,j.width,j.height,it.depth,0,j.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?at&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,j.width,j.height,it.depth,ut,Lt,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,Rt,j.width,j.height,it.depth,0,ut,Lt,j.data)}else{U&&nt&&e.texStorage2D(i.TEXTURE_2D,dt,Rt,_t[0].width,_t[0].height);for(let et=0,Q=_t.length;et<Q;et++)j=_t[et],R.format!==dn?ut!==null?U?at&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,j.width,j.height,ut,j.data):e.compressedTexImage2D(i.TEXTURE_2D,et,Rt,j.width,j.height,0,j.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?at&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,j.width,j.height,ut,Lt,j.data):e.texImage2D(i.TEXTURE_2D,et,Rt,j.width,j.height,0,ut,Lt,j.data)}else if(R.isDataArrayTexture)if(U){if(nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Rt,it.width,it.height,it.depth),at)if(R.layerUpdates.size>0){const et=el(it.width,it.height,R.format,R.type);for(const Q of R.layerUpdates){const St=it.data.subarray(Q*et/it.data.BYTES_PER_ELEMENT,(Q+1)*et/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,it.width,it.height,1,ut,Lt,St)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ut,Lt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Rt,it.width,it.height,it.depth,0,ut,Lt,it.data);else if(R.isData3DTexture)U?(nt&&e.texStorage3D(i.TEXTURE_3D,dt,Rt,it.width,it.height,it.depth),at&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ut,Lt,it.data)):e.texImage3D(i.TEXTURE_3D,0,Rt,it.width,it.height,it.depth,0,ut,Lt,it.data);else if(R.isFramebufferTexture){if(nt)if(U)e.texStorage2D(i.TEXTURE_2D,dt,Rt,it.width,it.height);else{let et=it.width,Q=it.height;for(let St=0;St<dt;St++)e.texImage2D(i.TEXTURE_2D,St,Rt,et,Q,0,ut,Lt,null),et>>=1,Q>>=1}}else if(_t.length>0){if(U&&nt){const et=qt(_t[0]);e.texStorage2D(i.TEXTURE_2D,dt,Rt,et.width,et.height)}for(let et=0,Q=_t.length;et<Q;et++)j=_t[et],U?at&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ut,Lt,j):e.texImage2D(i.TEXTURE_2D,et,Rt,ut,Lt,j);R.generateMipmaps=!1}else if(U){if(nt){const et=qt(it);e.texStorage2D(i.TEXTURE_2D,dt,Rt,et.width,et.height)}at&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,Lt,it)}else e.texImage2D(i.TEXTURE_2D,0,Rt,ut,Lt,it);p(R)&&f(Z),Mt.__version=Y.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function tt(D,R,z){if(R.image.length!==6)return;const Z=Ht(D,R),J=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+z);const Y=n.get(J);if(J.version!==Y.__version||Z===!0){e.activeTexture(i.TEXTURE0+z);const Mt=ce.getPrimaries(ce.workingColorSpace),ot=R.colorSpace===ci?null:ce.getPrimaries(R.colorSpace),ht=R.colorSpace===ci||Mt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);const gt=R.isCompressedTexture||R.image[0].isCompressedTexture,it=R.image[0]&&R.image[0].isDataTexture,ut=[];for(let Q=0;Q<6;Q++)!gt&&!it?ut[Q]=x(R.image[Q],!0,r.maxCubemapSize):ut[Q]=it?R.image[Q].image:R.image[Q],ut[Q]=oe(R,ut[Q]);const Lt=ut[0],Rt=s.convert(R.format,R.colorSpace),j=s.convert(R.type),_t=E(R.internalFormat,Rt,j,R.colorSpace),U=R.isVideoTexture!==!0,nt=Y.__version===void 0||Z===!0,at=J.dataReady;let dt=S(R,Lt);Et(i.TEXTURE_CUBE_MAP,R);let et;if(gt){U&&nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,_t,Lt.width,Lt.height);for(let Q=0;Q<6;Q++){et=ut[Q].mipmaps;for(let St=0;St<et.length;St++){const Ct=et[St];R.format!==dn?Rt!==null?U?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St,0,0,Ct.width,Ct.height,Rt,Ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St,_t,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St,0,0,Ct.width,Ct.height,Rt,j,Ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St,_t,Ct.width,Ct.height,0,Rt,j,Ct.data)}}}else{if(et=R.mipmaps,U&&nt){et.length>0&&dt++;const Q=qt(ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,_t,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(it){U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ut[Q].width,ut[Q].height,Rt,j,ut[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,_t,ut[Q].width,ut[Q].height,0,Rt,j,ut[Q].data);for(let St=0;St<et.length;St++){const $t=et[St].image[Q].image;U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St+1,0,0,$t.width,$t.height,Rt,j,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St+1,_t,$t.width,$t.height,0,Rt,j,$t.data)}}else{U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Rt,j,ut[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,_t,Rt,j,ut[Q]);for(let St=0;St<et.length;St++){const Ct=et[St];U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St+1,0,0,Rt,j,Ct.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St+1,_t,Rt,j,Ct.image[Q])}}}p(R)&&f(i.TEXTURE_CUBE_MAP),Y.__version=J.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function xt(D,R,z,Z,J,Y){const Mt=s.convert(z.format,z.colorSpace),ot=s.convert(z.type),ht=E(z.internalFormat,Mt,ot,z.colorSpace),gt=n.get(R),it=n.get(z);if(it.__renderTarget=R,!gt.__hasExternalTextures){const ut=Math.max(1,R.width>>Y),Lt=Math.max(1,R.height>>Y);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,Y,ht,ut,Lt,R.depth,0,Mt,ot,null):e.texImage2D(J,Y,ht,ut,Lt,0,Mt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),mt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,J,it.__webglTexture,0,pe(R)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,J,it.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(D,R,z){if(i.bindRenderbuffer(i.RENDERBUFFER,D),R.depthBuffer){const Z=R.depthTexture,J=Z&&Z.isDepthTexture?Z.type:null,Y=y(R.stencilBuffer,J),Mt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=pe(R);mt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,Y,R.width,R.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,Y,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Y,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,D)}else{const Z=R.textures;for(let J=0;J<Z.length;J++){const Y=Z[J],Mt=s.convert(Y.format,Y.colorSpace),ot=s.convert(Y.type),ht=E(Y.internalFormat,Mt,ot,Y.colorSpace),gt=pe(R);z&&mt(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,ht,R.width,R.height):mt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,ht,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ht,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(D,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(R.depthTexture);Z.__renderTarget=R,(!Z.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),O(R.depthTexture,0);const J=Z.__webglTexture,Y=pe(R);if(R.depthTexture.format===Hr)mt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(R.depthTexture.format===Vr)mt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Qt(D){const R=n.get(D),z=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){const Z=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Z){const J=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Z.removeEventListener("dispose",J)};Z.addEventListener("dispose",J),R.__depthDisposeCallback=J}R.__boundDepthTexture=Z}if(D.depthTexture&&!R.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const Z=D.texture.mipmaps;Z&&Z.length>0?Tt(R.__webglFramebuffer[0],D):Tt(R.__webglFramebuffer,D)}else if(z){R.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[Z]),R.__webglDepthbuffer[Z]===void 0)R.__webglDepthbuffer[Z]=i.createRenderbuffer(),Bt(R.__webglDepthbuffer[Z],D,!1);else{const J=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=R.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Y)}}else{const Z=D.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),Bt(R.__webglDepthbuffer,D,!1);else{const J=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Y)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(D,R,z){const Z=n.get(D);R!==void 0&&xt(Z.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Qt(D)}function I(D){const R=D.texture,z=n.get(D),Z=n.get(R);D.addEventListener("dispose",b);const J=D.textures,Y=D.isWebGLCubeRenderTarget===!0,Mt=J.length>1;if(Mt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=R.version,o.memory.textures++),Y){z.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(R.mipmaps&&R.mipmaps.length>0){z.__webglFramebuffer[ot]=[];for(let ht=0;ht<R.mipmaps.length;ht++)z.__webglFramebuffer[ot][ht]=i.createFramebuffer()}else z.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){z.__webglFramebuffer=[];for(let ot=0;ot<R.mipmaps.length;ot++)z.__webglFramebuffer[ot]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let ot=0,ht=J.length;ot<ht;ot++){const gt=n.get(J[ot]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&mt(D)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ot=0;ot<J.length;ot++){const ht=J[ot];z.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ot]);const gt=s.convert(ht.format,ht.colorSpace),it=s.convert(ht.type),ut=E(ht.internalFormat,gt,it,ht.colorSpace,D.isXRRenderTarget===!0),Lt=pe(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,ut,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,z.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Bt(z.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Et(i.TEXTURE_CUBE_MAP,R);for(let ot=0;ot<6;ot++)if(R.mipmaps&&R.mipmaps.length>0)for(let ht=0;ht<R.mipmaps.length;ht++)xt(z.__webglFramebuffer[ot][ht],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ht);else xt(z.__webglFramebuffer[ot],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);p(R)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ot=0,ht=J.length;ot<ht;ot++){const gt=J[ot],it=n.get(gt);let ut=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ut=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,it.__webglTexture),Et(ut,gt),xt(z.__webglFramebuffer,D,gt,i.COLOR_ATTACHMENT0+ot,ut,0),p(gt)&&f(ut)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ot=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,Z.__webglTexture),Et(ot,R),R.mipmaps&&R.mipmaps.length>0)for(let ht=0;ht<R.mipmaps.length;ht++)xt(z.__webglFramebuffer[ht],D,R,i.COLOR_ATTACHMENT0,ot,ht);else xt(z.__webglFramebuffer,D,R,i.COLOR_ATTACHMENT0,ot,0);p(R)&&f(ot),e.unbindTexture()}D.depthBuffer&&Qt(D)}function jt(D){const R=D.textures;for(let z=0,Z=R.length;z<Z;z++){const J=R[z];if(p(J)){const Y=M(D),Mt=n.get(J).__webglTexture;e.bindTexture(Y,Mt),f(Y),e.unbindTexture()}}}const Gt=[],Dt=[];function yt(D){if(D.samples>0){if(mt(D)===!1){const R=D.textures,z=D.width,Z=D.height;let J=i.COLOR_BUFFER_BIT;const Y=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(D),ot=R.length>1;if(ot)for(let gt=0;gt<R.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer);const ht=D.texture.mipmaps;ht&&ht.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let gt=0;gt<R.length;gt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[gt]);const it=n.get(R[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,z,Z,0,0,z,Z,J,i.NEAREST),l===!0&&(Gt.length=0,Dt.length=0,Gt.push(i.COLOR_ATTACHMENT0+gt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Gt.push(Y),Dt.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Dt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let gt=0;gt<R.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[gt]);const it=n.get(R[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,it,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const R=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function pe(D){return Math.min(r.maxSamples,D.samples)}function mt(D){const R=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function At(D){const R=o.render.frame;u.get(D)!==R&&(u.set(D,R),D.update())}function oe(D,R){const z=D.colorSpace,Z=D.format,J=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||z!==dr&&z!==ci&&(ce.getTransfer(z)===_e?(Z!==dn||J!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),R}function qt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=P,this.setTexture2D=O,this.setTexture2DArray=B,this.setTexture3D=q,this.setTextureCube=V,this.rebindTextures=Ie,this.setupRenderTarget=I,this.updateRenderTargetMipmap=jt,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=mt}function qm(i,t){function e(n,r=ci){let s;const o=ce.getTransfer(r);if(n===kn)return i.UNSIGNED_BYTE;if(n===Va)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ga)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Il)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ul)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dl)return i.BYTE;if(n===Ll)return i.SHORT;if(n===zr)return i.UNSIGNED_SHORT;if(n===Ha)return i.INT;if(n===Ni)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===jr)return i.HALF_FLOAT;if(n===Nl)return i.ALPHA;if(n===Fl)return i.RGB;if(n===dn)return i.RGBA;if(n===Hr)return i.DEPTH_COMPONENT;if(n===Vr)return i.DEPTH_STENCIL;if(n===Xs)return i.RED;if(n===Wa)return i.RED_INTEGER;if(n===Ol)return i.RG;if(n===Xa)return i.RG_INTEGER;if(n===qa)return i.RGBA_INTEGER;if(n===Ps||n===Ds||n===Ls||n===Is)if(o===_e)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ps)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ds)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ls)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Is)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ps)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ds)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ls)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Is)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ra||n===sa||n===oa||n===aa)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ra)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===aa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ca||n===la||n===ha)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ca||n===la)return o===_e?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ha)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ua||n===fa||n===da||n===pa||n===ma||n===ga||n===_a||n===xa||n===va||n===Ma||n===ya||n===Sa||n===ba||n===Ea)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ua)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fa)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===da)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pa)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ma)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ga)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_a)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xa)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===va)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ma)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ya)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sa)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ba)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ea)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ta||n===wa||n===Aa)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Ta)return o===_e?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Aa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ra||n===Ca||n===Pa||n===Da)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ra)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ca)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Da)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Ym=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jm=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class $m{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new th(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ln({vertexShader:Ym,fragmentShader:jm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Km extends gr{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,m=null,g=null;const x=typeof XRWebGLBinding<"u",p=new $m,f={},M=e.getContextAttributes();let E=null,y=null;const S=[],T=[],b=new kt;let A=null;const _=new hn;_.viewport=new le;const v=new hn;v.viewport=new le;const w=[_,v],P=new _f;let L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let tt=S[K];return tt===void 0&&(tt=new bo,S[K]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(K){let tt=S[K];return tt===void 0&&(tt=new bo,S[K]=tt),tt.getGripSpace()},this.getHand=function(K){let tt=S[K];return tt===void 0&&(tt=new bo,S[K]=tt),tt.getHandSpace()};function O(K){const tt=T.indexOf(K.inputSource);if(tt===-1)return;const xt=S[tt];xt!==void 0&&(xt.update(K.inputSource,K.frame,c||o),xt.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",q);for(let K=0;K<S.length;K++){const tt=T[K];tt!==null&&(T[K]=null,S[K].disconnect(tt))}L=null,F=null,p.reset();for(const K in f)delete f[K];t.setRenderTarget(E),m=null,d=null,h=null,r=null,y=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,e)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(E=t.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",B),r.addEventListener("inputsourceschange",q),M.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Bt=null,Tt=null;M.depth&&(Tt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=M.stencil?Vr:Hr,Bt=M.stencil?kr:Ni);const Qt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Qt),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Fi(d.textureWidth,d.textureHeight,{format:dn,type:kn,depthTexture:new Ql(d.textureWidth,d.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const xt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,e,xt),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Fi(m.framebufferWidth,m.framebufferHeight,{format:dn,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Xt.setContext(r),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function q(K){for(let tt=0;tt<K.removed.length;tt++){const xt=K.removed[tt],Bt=T.indexOf(xt);Bt>=0&&(T[Bt]=null,S[Bt].disconnect(xt))}for(let tt=0;tt<K.added.length;tt++){const xt=K.added[tt];let Bt=T.indexOf(xt);if(Bt===-1){for(let Qt=0;Qt<S.length;Qt++)if(Qt>=T.length){T.push(xt),Bt=Qt;break}else if(T[Qt]===null){T[Qt]=xt,Bt=Qt;break}if(Bt===-1)break}const Tt=S[Bt];Tt&&Tt.connect(xt)}}const V=new N,$=new N;function G(K,tt,xt){V.setFromMatrixPosition(tt.matrixWorld),$.setFromMatrixPosition(xt.matrixWorld);const Bt=V.distanceTo($),Tt=tt.projectionMatrix.elements,Qt=xt.projectionMatrix.elements,Ie=Tt[14]/(Tt[10]-1),I=Tt[14]/(Tt[10]+1),jt=(Tt[9]+1)/Tt[5],Gt=(Tt[9]-1)/Tt[5],Dt=(Tt[8]-1)/Tt[0],yt=(Qt[8]+1)/Qt[0],pe=Ie*Dt,mt=Ie*yt,At=Bt/(-Dt+yt),oe=At*-Dt;if(tt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(oe),K.translateZ(At),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Tt[10]===-1)K.projectionMatrix.copy(tt.projectionMatrix),K.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const qt=Ie+At,D=I+At,R=pe-oe,z=mt+(Bt-oe),Z=jt*I/D*qt,J=Gt*I/D*qt;K.projectionMatrix.makePerspective(R,z,Z,J,qt,D),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ct(K,tt){tt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(tt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let tt=K.near,xt=K.far;p.texture!==null&&(p.depthNear>0&&(tt=p.depthNear),p.depthFar>0&&(xt=p.depthFar)),P.near=v.near=_.near=tt,P.far=v.far=_.far=xt,(L!==P.near||F!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),L=P.near,F=P.far),P.layers.mask=K.layers.mask|6,_.layers.mask=P.layers.mask&3,v.layers.mask=P.layers.mask&5;const Bt=K.parent,Tt=P.cameras;ct(P,Bt);for(let Qt=0;Qt<Tt.length;Qt++)ct(Tt[Qt],Bt);Tt.length===2?G(P,_,v):P.projectionMatrix.copy(_.projectionMatrix),Et(K,P,Bt)};function Et(K,tt,xt){xt===null?K.matrix.copy(tt.matrixWorld):(K.matrix.copy(xt.matrixWorld),K.matrix.invert(),K.matrix.multiply(tt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(tt.projectionMatrix),K.projectionMatrixInverse.copy(tt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Gr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(K){return f[K]};let Ht=null;function Jt(K,tt){if(u=tt.getViewerPose(c||o),g=tt,u!==null){const xt=u.views;m!==null&&(t.setRenderTargetFramebuffer(y,m.framebuffer),t.setRenderTarget(y));let Bt=!1;xt.length!==P.cameras.length&&(P.cameras.length=0,Bt=!0);for(let I=0;I<xt.length;I++){const jt=xt[I];let Gt=null;if(m!==null)Gt=m.getViewport(jt);else{const yt=h.getViewSubImage(d,jt);Gt=yt.viewport,I===0&&(t.setRenderTargetTextures(y,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(y))}let Dt=w[I];Dt===void 0&&(Dt=new hn,Dt.layers.enable(I),Dt.viewport=new le,w[I]=Dt),Dt.matrix.fromArray(jt.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(jt.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),I===0&&(P.matrix.copy(Dt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Bt===!0&&P.cameras.push(Dt)}const Tt=r.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=n.getBinding();const I=h.getDepthInformation(xt[0]);I&&I.isValid&&I.texture&&p.init(I,r.renderState)}if(Tt&&Tt.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let I=0;I<xt.length;I++){const jt=xt[I].camera;if(jt){let Gt=f[jt];Gt||(Gt=new th,f[jt]=Gt);const Dt=h.getCameraImage(jt);Gt.sourceTexture=Dt}}}}for(let xt=0;xt<S.length;xt++){const Bt=T[xt],Tt=S[xt];Bt!==null&&Tt!==void 0&&Tt.update(Bt,tt,c||o)}Ht&&Ht(K,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}const Xt=new rh;Xt.setAnimationLoop(Jt),this.setAnimationLoop=function(K){Ht=K},this.dispose=function(){}}}const wi=new Ke,Zm=new Vt;function Jm(i,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,Wl(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function r(p,f,M,E,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(p,f):f.isMeshToonMaterial?(s(p,f),h(p,f)):f.isMeshPhongMaterial?(s(p,f),u(p,f)):f.isMeshStandardMaterial?(s(p,f),d(p,f),f.isMeshPhysicalMaterial&&m(p,f,y)):f.isMeshMatcapMaterial?(s(p,f),g(p,f)):f.isMeshDepthMaterial?s(p,f):f.isMeshDistanceMaterial?(s(p,f),x(p,f)):f.isMeshNormalMaterial?s(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?l(p,f,M,E):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===tn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===tn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);const M=t.get(f),E=M.envMap,y=M.envMapRotation;E&&(p.envMap.value=E,wi.copy(y),wi.x*=-1,wi.y*=-1,wi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),p.envMapRotation.value.setFromMatrix4(Zm.makeRotationFromEuler(wi)),p.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,M,E){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*M,p.scale.value=E*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function u(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function h(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,M){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===tn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function x(p,f){const M=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Qm(i,t,e,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,E){const y=E.program;n.uniformBlockBinding(M,y)}function c(M,E){let y=r[M.id];y===void 0&&(g(M),y=u(M),r[M.id]=y,M.addEventListener("dispose",p));const S=E.program;n.updateUBOMapping(M,S);const T=t.render.frame;s[M.id]!==T&&(d(M),s[M.id]=T)}function u(M){const E=h();M.__bindingPointIndex=E;const y=i.createBuffer(),S=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,y),y}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const E=r[M.id],y=M.uniforms,S=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,b=y.length;T<b;T++){const A=Array.isArray(y[T])?y[T]:[y[T]];for(let _=0,v=A.length;_<v;_++){const w=A[_];if(m(w,T,_,S)===!0){const P=w.__offset,L=Array.isArray(w.value)?w.value:[w.value];let F=0;for(let O=0;O<L.length;O++){const B=L[O],q=x(B);typeof B=="number"||typeof B=="boolean"?(w.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,P+F,w.__data)):B.isMatrix3?(w.__data[0]=B.elements[0],w.__data[1]=B.elements[1],w.__data[2]=B.elements[2],w.__data[3]=0,w.__data[4]=B.elements[3],w.__data[5]=B.elements[4],w.__data[6]=B.elements[5],w.__data[7]=0,w.__data[8]=B.elements[6],w.__data[9]=B.elements[7],w.__data[10]=B.elements[8],w.__data[11]=0):(B.toArray(w.__data,F),F+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(M,E,y,S){const T=M.value,b=E+"_"+y;if(S[b]===void 0)return typeof T=="number"||typeof T=="boolean"?S[b]=T:S[b]=T.clone(),!0;{const A=S[b];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return S[b]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function g(M){const E=M.uniforms;let y=0;const S=16;for(let b=0,A=E.length;b<A;b++){const _=Array.isArray(E[b])?E[b]:[E[b]];for(let v=0,w=_.length;v<w;v++){const P=_[v],L=Array.isArray(P.value)?P.value:[P.value];for(let F=0,O=L.length;F<O;F++){const B=L[F],q=x(B),V=y%S,$=V%q.boundary,G=V+$;y+=$,G!==0&&S-G<q.storage&&(y+=S-G),P.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=q.storage}}}const T=y%S;return T>0&&(y+=S-T),M.__size=y,M.__cache={},this}function x(M){const E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=48,E.storage=48):M.isMatrix4?(E.boundary=64,E.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),E}function p(M){const E=M.target;E.removeEventListener("dispose",p);const y=o.indexOf(E.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function f(){for(const M in r)i.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:l,update:c,dispose:f}}class t1{constructor(t={}){const{canvas:e=Eu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const g=new Uint32Array(4),x=new Int32Array(4);let p=null,f=null;const M=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let S=!1;this._outputColorSpace=ln;let T=0,b=0,A=null,_=-1,v=null;const w=new le,P=new le;let L=null;const F=new Pt(0);let O=0,B=e.width,q=e.height,V=1,$=null,G=null;const ct=new le(0,0,B,q),Et=new le(0,0,B,q);let Ht=!1;const Jt=new Qa;let Xt=!1,K=!1;const tt=new Vt,xt=new N,Bt=new le,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Qt=!1;function Ie(){return A===null?V:1}let I=n;function jt(C,k){return e.getContext(C,k)}try{const C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ka}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",et,!1),I===null){const k="webgl2";if(I=jt(k,C),I===null)throw jt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Gt,Dt,yt,pe,mt,At,oe,qt,D,R,z,Z,J,Y,Mt,ot,ht,gt,it,ut,Lt,Rt,j,_t;function U(){Gt=new hp(I),Gt.init(),Rt=new qm(I,Gt),Dt=new ip(I,Gt,t,Rt),yt=new Wm(I,Gt),Dt.reversedDepthBuffer&&d&&yt.buffers.depth.setReversed(!0),pe=new dp(I),mt=new Dm,At=new Xm(I,Gt,yt,mt,Dt,Rt,pe),oe=new sp(y),qt=new lp(y),D=new vf(I),j=new ep(I,D),R=new up(I,D,pe,j),z=new mp(I,R,D,pe),it=new pp(I,Dt,At),ot=new rp(mt),Z=new Pm(y,oe,qt,Gt,Dt,j,ot),J=new Jm(y,mt),Y=new Im,Mt=new zm(Gt),gt=new tp(y,oe,qt,yt,z,m,l),ht=new Vm(y,z,Dt),_t=new Qm(I,pe,Dt,yt),ut=new np(I,Gt,pe),Lt=new fp(I,Gt,pe),pe.programs=Z.programs,y.capabilities=Dt,y.extensions=Gt,y.properties=mt,y.renderLists=Y,y.shadowMap=ht,y.state=yt,y.info=pe}U();const nt=new Km(y,I);this.xr=nt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const C=Gt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Gt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(C){C!==void 0&&(V=C,this.setSize(B,q,!1))},this.getSize=function(C){return C.set(B,q)},this.setSize=function(C,k,W=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=C,q=k,e.width=Math.floor(C*V),e.height=Math.floor(k*V),W===!0&&(e.style.width=C+"px",e.style.height=k+"px"),this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(B*V,q*V).floor()},this.setDrawingBufferSize=function(C,k,W){B=C,q=k,V=W,e.width=Math.floor(C*W),e.height=Math.floor(k*W),this.setViewport(0,0,C,k)},this.getCurrentViewport=function(C){return C.copy(w)},this.getViewport=function(C){return C.copy(ct)},this.setViewport=function(C,k,W,X){C.isVector4?ct.set(C.x,C.y,C.z,C.w):ct.set(C,k,W,X),yt.viewport(w.copy(ct).multiplyScalar(V).round())},this.getScissor=function(C){return C.copy(Et)},this.setScissor=function(C,k,W,X){C.isVector4?Et.set(C.x,C.y,C.z,C.w):Et.set(C,k,W,X),yt.scissor(P.copy(Et).multiplyScalar(V).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(C){yt.setScissorTest(Ht=C)},this.setOpaqueSort=function(C){$=C},this.setTransparentSort=function(C){G=C},this.getClearColor=function(C){return C.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor(...arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha(...arguments)},this.clear=function(C=!0,k=!0,W=!0){let X=0;if(C){let H=!1;if(A!==null){const rt=A.texture.format;H=rt===qa||rt===Xa||rt===Wa}if(H){const rt=A.texture.type,pt=rt===kn||rt===Ni||rt===zr||rt===kr||rt===Va||rt===Ga,wt=gt.getClearColor(),vt=gt.getClearAlpha(),Ot=wt.r,zt=wt.g,Ut=wt.b;pt?(g[0]=Ot,g[1]=zt,g[2]=Ut,g[3]=vt,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=Ot,x[1]=zt,x[2]=Ut,x[3]=vt,I.clearBufferiv(I.COLOR,0,x))}else X|=I.COLOR_BUFFER_BIT}k&&(X|=I.DEPTH_BUFFER_BIT),W&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",et,!1),gt.dispose(),Y.dispose(),Mt.dispose(),mt.dispose(),oe.dispose(),qt.dispose(),z.dispose(),j.dispose(),_t.dispose(),Z.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",me),nt.removeEventListener("sessionend",Ue),Be.stop()};function at(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const C=pe.autoReset,k=ht.enabled,W=ht.autoUpdate,X=ht.needsUpdate,H=ht.type;U(),pe.autoReset=C,ht.enabled=k,ht.autoUpdate=W,ht.needsUpdate=X,ht.type=H}function et(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Q(C){const k=C.target;k.removeEventListener("dispose",Q),St(k)}function St(C){Ct(C),mt.remove(C)}function Ct(C){const k=mt.get(C).programs;k!==void 0&&(k.forEach(function(W){Z.releaseProgram(W)}),C.isShaderMaterial&&Z.releaseShaderCache(C))}this.renderBufferDirect=function(C,k,W,X,H,rt){k===null&&(k=Tt);const pt=H.isMesh&&H.matrixWorld.determinant()<0,wt=uh(C,k,W,X,H);yt.setMaterial(X,pt);let vt=W.index,Ot=1;if(X.wireframe===!0){if(vt=R.getWireframeAttribute(W),vt===void 0)return;Ot=2}const zt=W.drawRange,Ut=W.attributes.position;let te=zt.start*Ot,ge=(zt.start+zt.count)*Ot;rt!==null&&(te=Math.max(te,rt.start*Ot),ge=Math.min(ge,(rt.start+rt.count)*Ot)),vt!==null?(te=Math.max(te,0),ge=Math.min(ge,vt.count)):Ut!=null&&(te=Math.max(te,0),ge=Math.min(ge,Ut.count));const Ee=ge-te;if(Ee<0||Ee===1/0)return;j.setup(H,X,wt,W,vt);let Me,xe=ut;if(vt!==null&&(Me=D.get(vt),xe=Lt,xe.setIndex(Me)),H.isMesh)X.wireframe===!0?(yt.setLineWidth(X.wireframeLinewidth*Ie()),xe.setMode(I.LINES)):xe.setMode(I.TRIANGLES);else if(H.isLine){let Ft=X.linewidth;Ft===void 0&&(Ft=1),yt.setLineWidth(Ft*Ie()),H.isLineSegments?xe.setMode(I.LINES):H.isLineLoop?xe.setMode(I.LINE_LOOP):xe.setMode(I.LINE_STRIP)}else H.isPoints?xe.setMode(I.POINTS):H.isSprite&&xe.setMode(I.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Wr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))xe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ft=H._multiDrawStarts,ye=H._multiDrawCounts,ae=H._multiDrawCount,sn=vt?D.get(vt).bytesPerElement:1,Oi=mt.get(X).currentProgram.getUniforms();for(let on=0;on<ae;on++)Oi.setValue(I,"_gl_DrawID",on),xe.render(Ft[on]/sn,ye[on])}else if(H.isInstancedMesh)xe.renderInstances(te,Ee,H.count);else if(W.isInstancedBufferGeometry){const Ft=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,ye=Math.min(W.instanceCount,Ft);xe.renderInstances(te,Ee,ye)}else xe.render(te,Ee)};function $t(C,k,W){C.transparent===!0&&C.side===un&&C.forceSinglePass===!1?(C.side=tn,C.needsUpdate=!0,vi(C,k,W),C.side=gi,C.needsUpdate=!0,vi(C,k,W),C.side=un):vi(C,k,W)}this.compile=function(C,k,W=null){W===null&&(W=C),f=Mt.get(W),f.init(k),E.push(f),W.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),C!==W&&C.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),f.setupLights();const X=new Set;return C.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const rt=H.material;if(rt)if(Array.isArray(rt))for(let pt=0;pt<rt.length;pt++){const wt=rt[pt];$t(wt,W,H),X.add(wt)}else $t(rt,W,H),X.add(rt)}),f=E.pop(),X},this.compileAsync=function(C,k,W=null){const X=this.compile(C,k,W);return new Promise(H=>{function rt(){if(X.forEach(function(pt){mt.get(pt).currentProgram.isReady()&&X.delete(pt)}),X.size===0){H(C);return}setTimeout(rt,10)}Gt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let Kt=null;function en(C){Kt&&Kt(C)}function me(){Be.stop()}function Ue(){Be.start()}const Be=new rh;Be.setAnimationLoop(en),typeof self<"u"&&Be.setContext(self),this.setAnimationLoop=function(C){Kt=C,nt.setAnimationLoop(C),C===null?Be.stop():Be.start()},nt.addEventListener("sessionstart",me),nt.addEventListener("sessionend",Ue),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(k),k=nt.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,k,A),f=Mt.get(C,E.length),f.init(k),E.push(f),tt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Jt.setFromProjectionMatrix(tt,On,k.reversedDepth),K=this.localClippingEnabled,Xt=ot.init(this.clippingPlanes,K),p=Y.get(C,M.length),p.init(),M.push(p),nt.enabled===!0&&nt.isPresenting===!0){const rt=y.xr.getDepthSensingMesh();rt!==null&&we(rt,k,-1/0,y.sortObjects)}we(C,k,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort($,G),Qt=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Qt&&gt.addToRenderList(p,C),this.info.render.frame++,Xt===!0&&ot.beginShadows();const W=f.state.shadowsArray;ht.render(W,C,k),Xt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=p.opaque,H=p.transmissive;if(f.setupLights(),k.isArrayCamera){const rt=k.cameras;if(H.length>0)for(let pt=0,wt=rt.length;pt<wt;pt++){const vt=rt[pt];Jr(X,H,C,vt)}Qt&&gt.render(C);for(let pt=0,wt=rt.length;pt<wt;pt++){const vt=rt[pt];Vn(p,C,vt,vt.viewport)}}else H.length>0&&Jr(X,H,C,k),Qt&&gt.render(C),Vn(p,C,k);A!==null&&b===0&&(At.updateMultisampleRenderTarget(A),At.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(y,C,k),j.resetDefaultState(),_=-1,v=null,E.pop(),E.length>0?(f=E[E.length-1],Xt===!0&&ot.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function we(C,k,W,X){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)W=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(k);else if(C.isLight)f.pushLight(C),C.castShadow&&f.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Jt.intersectsSprite(C)){X&&Bt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(tt);const pt=z.update(C),wt=C.material;wt.visible&&p.push(C,pt,wt,W,Bt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Jt.intersectsObject(C))){const pt=z.update(C),wt=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Bt.copy(C.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Bt.copy(pt.boundingSphere.center)),Bt.applyMatrix4(C.matrixWorld).applyMatrix4(tt)),Array.isArray(wt)){const vt=pt.groups;for(let Ot=0,zt=vt.length;Ot<zt;Ot++){const Ut=vt[Ot],te=wt[Ut.materialIndex];te&&te.visible&&p.push(C,pt,te,W,Bt.z,Ut)}}else wt.visible&&p.push(C,pt,wt,W,Bt.z,null)}}const rt=C.children;for(let pt=0,wt=rt.length;pt<wt;pt++)we(rt[pt],k,W,X)}function Vn(C,k,W,X){const H=C.opaque,rt=C.transmissive,pt=C.transparent;f.setupLightsView(W),Xt===!0&&ot.setGlobalState(y.clippingPlanes,W),X&&yt.viewport(w.copy(X)),H.length>0&&xi(H,k,W),rt.length>0&&xi(rt,k,W),pt.length>0&&xi(pt,k,W),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Jr(C,k,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[X.id]===void 0&&(f.state.transmissionRenderTarget[X.id]=new Fi(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?jr:kn,minFilter:Kn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const rt=f.state.transmissionRenderTarget[X.id],pt=X.viewport||w;rt.setSize(pt.z*y.transmissionResolutionScale,pt.w*y.transmissionResolutionScale);const wt=y.getRenderTarget(),vt=y.getActiveCubeFace(),Ot=y.getActiveMipmapLevel();y.setRenderTarget(rt),y.getClearColor(F),O=y.getClearAlpha(),O<1&&y.setClearColor(16777215,.5),y.clear(),Qt&&gt.render(W);const zt=y.toneMapping;y.toneMapping=mi;const Ut=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),f.setupLightsView(X),Xt===!0&&ot.setGlobalState(y.clippingPlanes,X),xi(C,W,X),At.updateMultisampleRenderTarget(rt),At.updateRenderTargetMipmap(rt),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let ge=0,Ee=k.length;ge<Ee;ge++){const Me=k[ge],xe=Me.object,Ft=Me.geometry,ye=Me.material,ae=Me.group;if(ye.side===un&&xe.layers.test(X.layers)){const sn=ye.side;ye.side=tn,ye.needsUpdate=!0,He(xe,W,X,Ft,ye,ae),ye.side=sn,ye.needsUpdate=!0,te=!0}}te===!0&&(At.updateMultisampleRenderTarget(rt),At.updateRenderTargetMipmap(rt))}y.setRenderTarget(wt,vt,Ot),y.setClearColor(F,O),Ut!==void 0&&(X.viewport=Ut),y.toneMapping=zt}function xi(C,k,W){const X=k.isScene===!0?k.overrideMaterial:null;for(let H=0,rt=C.length;H<rt;H++){const pt=C[H],wt=pt.object,vt=pt.geometry,Ot=pt.group;let zt=pt.material;zt.allowOverride===!0&&X!==null&&(zt=X),wt.layers.test(W.layers)&&He(wt,k,W,vt,zt,Ot)}}function He(C,k,W,X,H,rt){C.onBeforeRender(y,k,W,X,H,rt),C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),H.onBeforeRender(y,k,W,X,C,rt),H.transparent===!0&&H.side===un&&H.forceSinglePass===!1?(H.side=tn,H.needsUpdate=!0,y.renderBufferDirect(W,k,X,H,C,rt),H.side=gi,H.needsUpdate=!0,y.renderBufferDirect(W,k,X,H,C,rt),H.side=un):y.renderBufferDirect(W,k,X,H,C,rt),C.onAfterRender(y,k,W,X,H,rt)}function vi(C,k,W){k.isScene!==!0&&(k=Tt);const X=mt.get(C),H=f.state.lights,rt=f.state.shadowsArray,pt=H.state.version,wt=Z.getParameters(C,H.state,rt,k,W),vt=Z.getProgramCacheKey(wt);let Ot=X.programs;X.environment=C.isMeshStandardMaterial?k.environment:null,X.fog=k.fog,X.envMap=(C.isMeshStandardMaterial?qt:oe).get(C.envMap||X.environment),X.envMapRotation=X.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,Ot===void 0&&(C.addEventListener("dispose",Q),Ot=new Map,X.programs=Ot);let zt=Ot.get(vt);if(zt!==void 0){if(X.currentProgram===zt&&X.lightsStateVersion===pt)return lc(C,wt),zt}else wt.uniforms=Z.getUniforms(C),C.onBeforeCompile(wt,y),zt=Z.acquireProgram(wt,vt),Ot.set(vt,zt),X.uniforms=wt.uniforms;const Ut=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ut.clippingPlanes=ot.uniform),lc(C,wt),X.needsLights=dh(C),X.lightsStateVersion=pt,X.needsLights&&(Ut.ambientLightColor.value=H.state.ambient,Ut.lightProbe.value=H.state.probe,Ut.directionalLights.value=H.state.directional,Ut.directionalLightShadows.value=H.state.directionalShadow,Ut.spotLights.value=H.state.spot,Ut.spotLightShadows.value=H.state.spotShadow,Ut.rectAreaLights.value=H.state.rectArea,Ut.ltc_1.value=H.state.rectAreaLTC1,Ut.ltc_2.value=H.state.rectAreaLTC2,Ut.pointLights.value=H.state.point,Ut.pointLightShadows.value=H.state.pointShadow,Ut.hemisphereLights.value=H.state.hemi,Ut.directionalShadowMap.value=H.state.directionalShadowMap,Ut.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ut.spotShadowMap.value=H.state.spotShadowMap,Ut.spotLightMatrix.value=H.state.spotLightMatrix,Ut.spotLightMap.value=H.state.spotLightMap,Ut.pointShadowMap.value=H.state.pointShadowMap,Ut.pointShadowMatrix.value=H.state.pointShadowMatrix),X.currentProgram=zt,X.uniformsList=null,zt}function ei(C){if(C.uniformsList===null){const k=C.currentProgram.getUniforms();C.uniformsList=Us.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function lc(C,k){const W=mt.get(C);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.batchingColor=k.batchingColor,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.instancingMorph=k.instancingMorph,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function uh(C,k,W,X,H){k.isScene!==!0&&(k=Tt),At.resetTextureUnits();const rt=k.fog,pt=X.isMeshStandardMaterial?k.environment:null,wt=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:dr,vt=(X.isMeshStandardMaterial?qt:oe).get(X.envMap||pt),Ot=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,zt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ut=!!W.morphAttributes.position,te=!!W.morphAttributes.normal,ge=!!W.morphAttributes.color;let Ee=mi;X.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ee=y.toneMapping);const Me=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,xe=Me!==void 0?Me.length:0,Ft=mt.get(X),ye=f.state.lights;if(Xt===!0&&(K===!0||C!==v)){const Ze=C===v&&X.id===_;ot.setState(X,C,Ze)}let ae=!1;X.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==ye.state.version||Ft.outputColorSpace!==wt||H.isBatchedMesh&&Ft.batching===!1||!H.isBatchedMesh&&Ft.batching===!0||H.isBatchedMesh&&Ft.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ft.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ft.instancing===!1||!H.isInstancedMesh&&Ft.instancing===!0||H.isSkinnedMesh&&Ft.skinning===!1||!H.isSkinnedMesh&&Ft.skinning===!0||H.isInstancedMesh&&Ft.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ft.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ft.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ft.instancingMorph===!1&&H.morphTexture!==null||Ft.envMap!==vt||X.fog===!0&&Ft.fog!==rt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==ot.numPlanes||Ft.numIntersection!==ot.numIntersection)||Ft.vertexAlphas!==Ot||Ft.vertexTangents!==zt||Ft.morphTargets!==Ut||Ft.morphNormals!==te||Ft.morphColors!==ge||Ft.toneMapping!==Ee||Ft.morphTargetsCount!==xe)&&(ae=!0):(ae=!0,Ft.__version=X.version);let sn=Ft.currentProgram;ae===!0&&(sn=vi(X,k,H));let Oi=!1,on=!1,vr=!1;const Se=sn.getUniforms(),mn=Ft.uniforms;if(yt.useProgram(sn.program)&&(Oi=!0,on=!0,vr=!0),X.id!==_&&(_=X.id,on=!0),Oi||v!==C){yt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Se.setValue(I,"projectionMatrix",C.projectionMatrix),Se.setValue(I,"viewMatrix",C.matrixWorldInverse);const nn=Se.map.cameraPosition;nn!==void 0&&nn.setValue(I,xt.setFromMatrixPosition(C.matrixWorld)),Dt.logarithmicDepthBuffer&&Se.setValue(I,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Se.setValue(I,"isOrthographic",C.isOrthographicCamera===!0),v!==C&&(v=C,on=!0,vr=!0)}if(H.isSkinnedMesh){Se.setOptional(I,H,"bindMatrix"),Se.setOptional(I,H,"bindMatrixInverse");const Ze=H.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),Se.setValue(I,"boneTexture",Ze.boneTexture,At))}H.isBatchedMesh&&(Se.setOptional(I,H,"batchingTexture"),Se.setValue(I,"batchingTexture",H._matricesTexture,At),Se.setOptional(I,H,"batchingIdTexture"),Se.setValue(I,"batchingIdTexture",H._indirectTexture,At),Se.setOptional(I,H,"batchingColorTexture"),H._colorsTexture!==null&&Se.setValue(I,"batchingColorTexture",H._colorsTexture,At));const gn=W.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&it.update(H,W,sn),(on||Ft.receiveShadow!==H.receiveShadow)&&(Ft.receiveShadow=H.receiveShadow,Se.setValue(I,"receiveShadow",H.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(mn.envMap.value=vt,mn.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&k.environment!==null&&(mn.envMapIntensity.value=k.environmentIntensity),on&&(Se.setValue(I,"toneMappingExposure",y.toneMappingExposure),Ft.needsLights&&fh(mn,vr),rt&&X.fog===!0&&J.refreshFogUniforms(mn,rt),J.refreshMaterialUniforms(mn,X,V,q,f.state.transmissionRenderTarget[C.id]),Us.upload(I,ei(Ft),mn,At)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Us.upload(I,ei(Ft),mn,At),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Se.setValue(I,"center",H.center),Se.setValue(I,"modelViewMatrix",H.modelViewMatrix),Se.setValue(I,"normalMatrix",H.normalMatrix),Se.setValue(I,"modelMatrix",H.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Ze=X.uniformsGroups;for(let nn=0,to=Ze.length;nn<to;nn++){const Mi=Ze[nn];_t.update(Mi,sn),_t.bind(Mi,sn)}}return sn}function fh(C,k){C.ambientLightColor.needsUpdate=k,C.lightProbe.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function dh(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,k,W){const X=mt.get(C);X.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),mt.get(C.texture).__webglTexture=k,mt.get(C.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,k){const W=mt.get(C);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0};const ph=I.createFramebuffer();this.setRenderTarget=function(C,k=0,W=0){A=C,T=k,b=W;let X=!0,H=null,rt=!1,pt=!1;if(C){const vt=mt.get(C);if(vt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(I.FRAMEBUFFER,null),X=!1;else if(vt.__webglFramebuffer===void 0)At.setupRenderTarget(C);else if(vt.__hasExternalTextures)At.rebindTextures(C,mt.get(C.texture).__webglTexture,mt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ut=C.depthTexture;if(vt.__boundDepthTexture!==Ut){if(Ut!==null&&mt.has(Ut)&&(C.width!==Ut.image.width||C.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");At.setupDepthRenderbuffer(C)}}const Ot=C.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(pt=!0);const zt=mt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(zt[k])?H=zt[k][W]:H=zt[k],rt=!0):C.samples>0&&At.useMultisampledRTT(C)===!1?H=mt.get(C).__webglMultisampledFramebuffer:Array.isArray(zt)?H=zt[W]:H=zt,w.copy(C.viewport),P.copy(C.scissor),L=C.scissorTest}else w.copy(ct).multiplyScalar(V).floor(),P.copy(Et).multiplyScalar(V).floor(),L=Ht;if(W!==0&&(H=ph),yt.bindFramebuffer(I.FRAMEBUFFER,H)&&X&&yt.drawBuffers(C,H),yt.viewport(w),yt.scissor(P),yt.setScissorTest(L),rt){const vt=mt.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+k,vt.__webglTexture,W)}else if(pt){const vt=k;for(let Ot=0;Ot<C.textures.length;Ot++){const zt=mt.get(C.textures[Ot]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ot,zt.__webglTexture,W,vt)}}else if(C!==null&&W!==0){const vt=mt.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,vt.__webglTexture,W)}_=-1},this.readRenderTargetPixels=function(C,k,W,X,H,rt,pt,wt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=mt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&pt!==void 0&&(vt=vt[pt]),vt){yt.bindFramebuffer(I.FRAMEBUFFER,vt);try{const Ot=C.textures[wt],zt=Ot.format,Ut=Ot.type;if(!Dt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=C.width-X&&W>=0&&W<=C.height-H&&(C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+wt),I.readPixels(k,W,X,H,Rt.convert(zt),Rt.convert(Ut),rt))}finally{const Ot=A!==null?mt.get(A).__webglFramebuffer:null;yt.bindFramebuffer(I.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(C,k,W,X,H,rt,pt,wt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=mt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&pt!==void 0&&(vt=vt[pt]),vt)if(k>=0&&k<=C.width-X&&W>=0&&W<=C.height-H){yt.bindFramebuffer(I.FRAMEBUFFER,vt);const Ot=C.textures[wt],zt=Ot.format,Ut=Ot.type;if(!Dt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const te=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,te),I.bufferData(I.PIXEL_PACK_BUFFER,rt.byteLength,I.STREAM_READ),C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+wt),I.readPixels(k,W,X,H,Rt.convert(zt),Rt.convert(Ut),0);const ge=A!==null?mt.get(A).__webglFramebuffer:null;yt.bindFramebuffer(I.FRAMEBUFFER,ge);const Ee=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Tu(I,Ee,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,te),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,rt),I.deleteBuffer(te),I.deleteSync(Ee),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,k=null,W=0){const X=Math.pow(2,-W),H=Math.floor(C.image.width*X),rt=Math.floor(C.image.height*X),pt=k!==null?k.x:0,wt=k!==null?k.y:0;At.setTexture2D(C,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,pt,wt,H,rt),yt.unbindTexture()};const mh=I.createFramebuffer(),gh=I.createFramebuffer();this.copyTextureToTexture=function(C,k,W=null,X=null,H=0,rt=null){rt===null&&(H!==0?(Wr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=H,H=0):rt=0);let pt,wt,vt,Ot,zt,Ut,te,ge,Ee;const Me=C.isCompressedTexture?C.mipmaps[rt]:C.image;if(W!==null)pt=W.max.x-W.min.x,wt=W.max.y-W.min.y,vt=W.isBox3?W.max.z-W.min.z:1,Ot=W.min.x,zt=W.min.y,Ut=W.isBox3?W.min.z:0;else{const gn=Math.pow(2,-H);pt=Math.floor(Me.width*gn),wt=Math.floor(Me.height*gn),C.isDataArrayTexture?vt=Me.depth:C.isData3DTexture?vt=Math.floor(Me.depth*gn):vt=1,Ot=0,zt=0,Ut=0}X!==null?(te=X.x,ge=X.y,Ee=X.z):(te=0,ge=0,Ee=0);const xe=Rt.convert(k.format),Ft=Rt.convert(k.type);let ye;k.isData3DTexture?(At.setTexture3D(k,0),ye=I.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(At.setTexture2DArray(k,0),ye=I.TEXTURE_2D_ARRAY):(At.setTexture2D(k,0),ye=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,k.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,k.unpackAlignment);const ae=I.getParameter(I.UNPACK_ROW_LENGTH),sn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Oi=I.getParameter(I.UNPACK_SKIP_PIXELS),on=I.getParameter(I.UNPACK_SKIP_ROWS),vr=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Me.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Me.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ot),I.pixelStorei(I.UNPACK_SKIP_ROWS,zt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ut);const Se=C.isDataArrayTexture||C.isData3DTexture,mn=k.isDataArrayTexture||k.isData3DTexture;if(C.isDepthTexture){const gn=mt.get(C),Ze=mt.get(k),nn=mt.get(gn.__renderTarget),to=mt.get(Ze.__renderTarget);yt.bindFramebuffer(I.READ_FRAMEBUFFER,nn.__webglFramebuffer),yt.bindFramebuffer(I.DRAW_FRAMEBUFFER,to.__webglFramebuffer);for(let Mi=0;Mi<vt;Mi++)Se&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mt.get(C).__webglTexture,H,Ut+Mi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mt.get(k).__webglTexture,rt,Ee+Mi)),I.blitFramebuffer(Ot,zt,pt,wt,te,ge,pt,wt,I.DEPTH_BUFFER_BIT,I.NEAREST);yt.bindFramebuffer(I.READ_FRAMEBUFFER,null),yt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(H!==0||C.isRenderTargetTexture||mt.has(C)){const gn=mt.get(C),Ze=mt.get(k);yt.bindFramebuffer(I.READ_FRAMEBUFFER,mh),yt.bindFramebuffer(I.DRAW_FRAMEBUFFER,gh);for(let nn=0;nn<vt;nn++)Se?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,gn.__webglTexture,H,Ut+nn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,gn.__webglTexture,H),mn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ze.__webglTexture,rt,Ee+nn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ze.__webglTexture,rt),H!==0?I.blitFramebuffer(Ot,zt,pt,wt,te,ge,pt,wt,I.COLOR_BUFFER_BIT,I.NEAREST):mn?I.copyTexSubImage3D(ye,rt,te,ge,Ee+nn,Ot,zt,pt,wt):I.copyTexSubImage2D(ye,rt,te,ge,Ot,zt,pt,wt);yt.bindFramebuffer(I.READ_FRAMEBUFFER,null),yt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else mn?C.isDataTexture||C.isData3DTexture?I.texSubImage3D(ye,rt,te,ge,Ee,pt,wt,vt,xe,Ft,Me.data):k.isCompressedArrayTexture?I.compressedTexSubImage3D(ye,rt,te,ge,Ee,pt,wt,vt,xe,Me.data):I.texSubImage3D(ye,rt,te,ge,Ee,pt,wt,vt,xe,Ft,Me):C.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,rt,te,ge,pt,wt,xe,Ft,Me.data):C.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,rt,te,ge,Me.width,Me.height,xe,Me.data):I.texSubImage2D(I.TEXTURE_2D,rt,te,ge,pt,wt,xe,Ft,Me);I.pixelStorei(I.UNPACK_ROW_LENGTH,ae),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,sn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Oi),I.pixelStorei(I.UNPACK_SKIP_ROWS,on),I.pixelStorei(I.UNPACK_SKIP_IMAGES,vr),rt===0&&k.generateMipmaps&&I.generateMipmap(ye),yt.unbindTexture()},this.initRenderTarget=function(C){mt.get(C).__webglFramebuffer===void 0&&At.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?At.setTextureCube(C,0):C.isData3DTexture?At.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?At.setTexture2DArray(C,0):At.setTexture2D(C,0),yt.unbindTexture()},this.resetState=function(){T=0,b=0,A=null,yt.reset(),j.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}const{sin:lt,cos:bt,abs:qe,max:De,min:ui,PI:de}=Math,be=de*2,Cn=(i,t,e)=>i+(t-i)*e,sr=i=>ui(1,De(0,i));function ie(i){return i=sr(i),i*i*(3-2*i)}const ir=(i,t)=>Math.sign(i)*qe(i)**t,e1=[-1,1],Le=(i,t,e)=>[i,t,sr(e)],ve=(i,t)=>Array.from({length:i+1},(e,n)=>t(n/i,n)),It=16764018,se=12021816,Zs=16769697,Kr=2169899,Pn=5910569,Dn=3745321,Sn=14064473,rn=16771010,Wt=0,Nt=1,st=2,xn=3,Xe=4,je=5,Oa=6;let Un;function n1(){if(Un)return Un;const i=64,t=new Uint8Array(i*i*4);for(let e=0;e<i;e++)for(let n=0;n<i;n++){const r=4*(n+i*e),o=226+(((n+e)%6<3?n:e)%2?15:-15)+9*lt(3*n+17*e)*bt(16*n+e);t[r]=t[r+1]=t[r+2]=o,t[r+3]=255}return Un=new $r(t,i,i),Un.wrapS=Un.wrapT=Br,Un.generateMipmaps=!0,Un.minFilter=Kn,Un.magFilter=fn,Un.needsUpdate=!0,Un}function i1(i){const t={vertexColors:!0,side:un},e=i>=je?new bn({...t,toneMapped:!1}):new hf({...t,map:i===Wt?n1():null,roughness:[.82,.52,.33,.72,.47][i],metalness:i===st?.56:.02});return i<je&&(e.emissive.setHex([1053211,722957,2365194,3020563,854288][i]),e.color.setScalar(i===st?1.22:i===Wt?1.12:1.04)),e.name=["Twill","Hide","Chased metal","Porcelain","Locks","Luminescence","Lamp heart"][i],e}function wl(i){const t=Math.hypot(...i)||1;return i.map(e=>e/t)}function Oo(i,t){return[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]]}function Qn(i,t=3){const e=i.length-1;return ve(e*t,(n,r)=>{const s=ui(e-1,Math.floor(r/t)),o=r/t-s,a=i[De(0,s-1)],l=i[s],c=i[s+1],u=i[ui(e,s+2)];return l.map((h,d)=>h+.5*o*(c[d]-a[d]+o*(2*a[d]-5*h+4*c[d]-u[d]+o*(3*(h-c[d])+u[d]-a[d]))))})}function r1(){const i=[],t=[],e=[],n=[],r=[],s=[],o=new Map;function a(x,p,f,M,E,y,S=!0,T=!1){const b=i.length/3,A=S?M:M+1,_=s[x]??=[],v=typeof p=="function",w=typeof f=="function";for(let P=0;P<=E;P++)for(let L=0;L<A;L++){const F=L/M,O=P/E,B=y(F,O,L,P),[q,V,$,G=1]=B,ct=v?p(B,F,O,L,P):p;let Et=o.get(ct);Et||(Et=new Pt(ct),o.set(ct,Et)),i.push(q,V,$),t.push(Et.r*G,Et.g*G,Et.b*G),r.push((q+$*.68)*3.7,(V-$*.56)*3.7);const Ht=w?f(B,F,O,L,P):f;if(typeof Ht=="number"?(e.push(Ht,0,0,0),n.push(1,0,0,0)):(e.push(Ht[0],Ht[1],0,0),n.push(1-Ht[2],Ht[2],0,0)),P===E||L===M)continue;const Jt=b+P*A+L,Xt=Jt+(L+1===A?1-A:1),K=Jt+A,tt=Xt+A;T?_.push(Jt,K,Xt,Xt,K,tt):_.push(Jt,Xt,K,Xt,tt,K)}}function l(x,p,f,M,E=20,y=null,S=0,T=be){const b=(A,_)=>{const[v,w,P,L=0,F=0,O=1,B=1]=M[_],q=[F+w*ir(lt(A),O),v,L+P*ir(bt(A),O),B];return y?y(q,A,_,_/(M.length-1)):q};return a(x,p,f,E,M.length-1,(A,_,v,w)=>b(Cn(S,T,A),w),T-S>=be-1e-5),b}function c(x,p,f,M,E,y=12,S=8,T=1,b=0){const[A,_,v]=M,[w,P,L]=E;a(x,p,f,y,S,(F,O)=>{const B=F*be,q=de*(O-.5),V=ir(bt(q),T),$=ir(lt(q),T);return[A+w*ir(lt(B),T)*V+b*$,_+P*$,v+L*ir(bt(B),T)*V,.82+.18*O]})}function u(x,p,f,M,E=.003,y=6,S=null){const T=M.length-1,b=[];let A;for(let _=0;_<=T;_++){const v=M[De(0,_-1)],w=M[ui(_+1,T)],P=wl([w[0]-v[0],w[1]-v[1],w[2]-v[2]]);let L=Oo(P,S||A||[0,0,1]);Math.hypot(...L)<.005&&(L=Oo(P,qe(P[1])<.92?[0,1,0]:[1,0,0]));const F=wl(L),O=Oo(F,P);A=O,b.push([F,O])}a(x,p,f,y,T,(_,v,w,P)=>{const[L,F,O,B=E,q=B]=M[P],[V,$]=b[P],G=B*lt(_*be),ct=q*bt(_*be);return[L+V[0]*G+$[0]*ct,F+V[1]*G+$[1]*ct,O+V[2]*G+$[2]*ct]})}function h(x,p,f,M,E,y,S,T=24,b=0){const[A,_,v]=M;u(x,p,f,ve(T,w=>[A+E*lt(be*w),_+y*bt(be*w),v+b*bt(be*w)]),S,6,[0,0,1])}function d(x,p,f,M,E=.003,y=5,S=null){u(x,p,f,Qn(M),E,y,S)}function m(x,p,f,M=1,E=It,y=8){const[S,T,b]=p;for(let A=0;A<y;A++){const _=A*be/y,v=f*(A%2?.69:1),w=f*.135;a(st,E,x,2,1,(P,L)=>{const F=(P-.5)*w*2*(1-L),O=L*v;return[S+F*bt(_)+O*lt(_),T-F*lt(_)+O*bt(_),b+M*(1-L)*(P===.5?.014:.003),P===1?.55:1]},!1)}}function g(){const x=new Te,p=[],f=[];return s.forEach((M,E)=>{x.addGroup(p.length,M.length,f.length),f.push(E);for(const y of M)p.push(y)}),x.setIndex(p),x.setAttribute("position",new ue(i,3)),x.setAttribute("color",new ue(t,3)),x.setAttribute("uv",new ue(r,2)),x.setAttribute("skinIndex",new Ka(e,4)),x.setAttribute("skinWeight",new ue(n,4)),x.computeVertexNormals(),{geometry:x,used:f}}return{surface:a,cut:l,oval:c,pipe:u,ring:h,line:d,rose:m,finish:g}}function s1(i){const t=i===0||i===2,e=i===4,n=e?.222:t?.179:i===1?.206:.192,r=t?.094:.099,s=[.997,1.017,.978,.971,1.206][i],o=new hi,a=new hi,l=[],c=[];o.name=["Lamplighter","Navigator","Physician","Courier","Wickkeeper"][i],o.add(a),a.scale.setScalar(s);function u(y,S,T,b,A){const _=new $l,v=c[S]||[0,0,0];return _.name=y,_.position.set(T-v[0],b-v[1],A-v[2]),_.rotation.order="YXZ",(l[S]||a).add(_),c.push([T,b,A]),l.push(_)-1}const h=u("Pelvis",-1,0,.928,0),d=u("Lumbar",h,0,1.022,0),m=u("Thorax",d,0,1.211,0),g=u("Neck",m,0,1.457,0),x=u("Head",g,0,1.534,.016),p=e1.map(y=>{const S=y<0?".R":".L",T=($,...G)=>u($+S,...G),b=T("Thigh",h,y*r,.928,0),A=T("Shin",b,y*(r+.006),.51,.014),_=T("Ankle",A,y*(r+.014),.104,-.015),v=T("Clavicle",m,y*.055,1.419,0),w=T("Upper arm",v,y*n,1.393,0),P=T("Elbow",w,y*(n+.046),1.112,-.015),L=T("Wrist",P,y*(n+.061),.868,.022),F=T("Knuckles",L,y*(n+.064),.792,.034),O=T("Coat",h,y*r,.99,-.057),B=T("Coattail",O,y*r,.696,-.125),q=T("Mantle",m,y*.138,1.4,-.107),V=T("Mantle tip",q,y*.158,e?1.067:1.229,-.167);return{s:y,thigh:b,calf:A,boot:_,clav:v,arm:w,elbow:P,hand:L,fingers:F,skirt:O,hem:B,cape:q,tip:V}});let f,M,E;return(i===0||i===2)&&(f=u("Plait",x,-.074,1.565,-.079),M=u("Ribbon",f,-.155,1.36,-.158)),e&&(E=u("Censer",p[1].hand,n+.055,.798,.047)),{root:o,figure:a,id:i,scale:s,female:t,shade:e,shoulder:n,hip:r,bones:l,joints:c,hips:h,spine:d,chest:m,neck:g,head:x,limbs:p,lock:f,end:M,lantern:E}}function o1(i,t,e){const{id:n,shade:r,bones:s,hips:o,spine:a,chest:l,neck:c,head:u,limbs:h,lock:d,end:m,lantern:g}=i,x=new Float32Array(s.length*3),p=new Ke(0,0,0,"YXZ"),f=new Bn,M=new Bn,E=new Bn,y=[];if(r)for(let O=s[g].parent;O.isBone;O=O.parent)y.unshift(O);const S=(O,B,q=0,V=0)=>{x[3*O]=B,x[3*O+1]=q,x[3*O+2]=V},T=new N,b=new N,A=new Bn;function _(O){const{boot:B,calf:q,thigh:V}=O,$=s[o];T.copy(s[B].position).applyQuaternion(s[q].quaternion).add(s[q].position).applyQuaternion(s[V].quaternion).add(s[V].position).applyQuaternion($.quaternion),A.copy($.quaternion).multiply(s[V].quaternion).multiply(s[q].quaternion).multiply(s[B].quaternion),b.set(0,1,0).applyQuaternion(A.invert());const G=-.104*b.y-.03*b.z-Math.hypot(.046*b.x,.052*b.z),ct=-.102*b.y+.11*b.z-Math.hypot(.047*b.x,.085*b.z);return T.y+ui(G,ct)}let v=!0,w=n*1.47,P=0,L=1,F=.928;return function(B,q={}){const{time:V=0,speed:$=0,action:G="idle",phase:ct=0}=q,Et=V+n*1.36,Ht=sr(ct),Jt=ui(.12,De(0,B)),Xt=G==="crouch",K=G==="run",tt=G==="down",xt=G==="carry",Bt=G==="attack"||G==="cast"||G==="break"||G==="vault"||G==="hit",Tt=v?1:1-Math.exp(-Jt*(Bt?27:15)),Qt=sr($/1.6),Ie=sr(($-2.45)/2.5);P+=(Qt-P)*(v?1:1-Math.exp(-Jt*13));const I=P,jt=I*(K?De(.75,Ie):Ie),Gt=(Xt?6.6:tt?5.5:5.1+$*1.48)/(r?1.13:1);w=(w+Jt*Gt*sr(I*2))%be;const Dt=lt(w),yt=bt(w),pe=bt(w*2),mt=Dt*I,At=lt(Et*(r?1.65:2.27)),oe=lt(Et*.83)+.28*bt(Et*1.78),qt=lt(Ht*de),D=ie(Ht/.36)*(1-ie((Ht-.58)/.42)),R=ie((Ht-.16)/.21)*(1-ie((Ht-.5)/.48)),z=lt(Et*6.3),Z=lt(Et*10.2);x.fill(0);let J=.928-.005+.004*At+I*(-.043-.033*pe)+jt*(.027-.021*pe),Y=.008*lt(Et*1.2)+.025*yt*I,Mt=0,ot=.025+jt*.15+I*.037;const ht=G==="idle"?1-I:0,gt=ht*[-.041,.039,.051,-.048,-.062][n],it=.026*oe-.033*mt,ut=mt*.178;if(r&&(ot+=.095),Y-=gt*.59,S(o,0,-.108*mt+gt,.017*oe+.035*mt+gt*.38),S(a,ot,ut*.58-gt*.47,it-gt),S(l,.014*At,ut*.67-gt*1.58,-it*.4+gt*.52),S(c,-ot*.49+.014*At,.047*oe),S(u,-.022+.019*oe+.035*jt,.096*oe*(1-.73*I),-.032*bt(.96*Et)),Xt)J=.658-.027*pe*I,Mt=-.108,S(a,.57,.11*mt,it),S(l,.17,ut),S(c,-.36),S(u,-.275,.155*oe);else if(G==="repair"||G==="use"||G==="rescue"||G==="heal"){const j=G==="heal",_t=G==="rescue";J=j?.598:_t?.845:.881,J+=.015*z,Mt=j?-.095:-.046,S(a,(j?.76:_t?.33:.22)+.037*z,.066*z,j?.064:0),S(l,.08+.038*bt(6*Et),.11*z),S(c,.04),S(u,.16+.062*At,-.135*z)}else if(tt)J=.229+.012*yt*I,Mt=-.09,S(o,1.54,.09*mt,.073*At),S(a,-.156,.06*Dt),S(l,-.186,.055*At),S(c,-.365),S(u,-.406+.12*At,.137*oe);else if(G==="carried")J=.103+.034*z,Y=.014*z,Mt=-.118,S(o,1.31+.09*z,.065*z,.043*Z),S(a,.34),S(l,.43+.123*z),S(c,.22),S(u,.26+.1*At,.24*z,.15);else if(G==="bound")J=.836+.012*z,Mt=.035,S(o,-.114),S(a,.182,.12*At,.05*z),S(l,.085,-.125*At),S(c,.214),S(u,.358+.115*At,-.13*oe,.165);else if(G==="hit"||G==="stun"){const j=G==="hit"?D:1;J-=.155*j,S(a,j*(.63+.059*Z),-.368*j,-.24*j),S(l,.148*j,.23*j,.104*j),S(u,j*(.23+.059*z),.38*j,.125*j)}else if(G==="vault")J-=.084*qt,S(o,.123*qt,-.448*D,-.26*D),S(a,.685*qt,.354*qt,-.45*D),S(l,.14*D),S(c,-.39*qt);else if(G==="attack"||G==="cast"||G==="break"){const j=G==="break";J-=.111*D,Mt=.1*R,Y=.051*D,S(o,0,.229*qt-.483*R,-.093*D),S(a,.08-.23*qt+(j?.93:.54)*R,.44*qt-.76*R,.23*D),S(l,.07,.363*qt-.621*R,-.08*R),S(c,-.18*D),S(u,-.085,.39*R-.32*qt)}else xt&&(S(a,.21,.08*Dt,-.117),S(l,.078),S(c,-.12,.08*oe));for(let j=0;j<2;j++){const _t=h[j],U=_t.s,nt=U*Dt,at=U*yt,dt=lt(Et*2.05+U),et=De(0,at),Q=.469*I+.23*jt,St=ht*(U*gt<0?1:0);let Ct=-nt*Q-.092*I-(.23*I+.205*jt)*et-.156*St,$t=.068+I*(.16+.591*et)+jt*(.078+.633*et)+.119*St,Kt=-.024-.81*(Ct+$t)+(.144*I+.375*jt)*et,en=.029+U*.011*oe,me=.091+.019*dt+nt*(.465*I+.31*jt),Ue=U*(.048+.021*At+.045*I),Be=-U*.04,we=-.221-.037*dt-.321*I-.566*jt+.155*nt*I,Vn=-.086;if(G==="idle")(n===0||n===3)&&j===0&&(me+=.33*ht,we-=.796*ht,Ue-=.264*ht,Be=.512*ht),n===2&&j===1&&(me-=.137*ht,we-=.56*ht,Be=-.736*ht),n===1&&j===1&&(me+=.343*ht,we-=.491*ht,Ue+=.219*ht,Be=-.453*ht),n===4&&j===0&&(me+=.18*ht,we-=.314*ht,Ue-=.133*ht);else if(Xt)Ct=-.912-.321*nt*I-.119*et,$t=1.633+.319*et*I,Kt=-Ct-$t,me=-.01+.307*nt*I,we=-.946-.24*nt*I,Ue=U*.217;else if(tt)Ct=-.146-.495*et*I,$t=.201+.842*et*I,Kt=.98,en=.116+.218*et,me=-1.779-.326*nt*I,we=-1.011+.256*nt*I,Ue=.331*U,Vn=.224;else if(G==="carried")Ct=-.912+.294*U*z,$t=.663+.383*U*z,Kt=.31,en=.134,me=-1.957+.293*U*z,we=-.504+.115*Z,Ue=.14*U;else if(G==="bound")Ct=-.508-.207*U,$t=.877+.123*U,Kt=-.32,me=.297+.054*Z,Ue=-U*.247,we=.165,Be=U*.31;else if(G==="repair"||G==="use"||G==="heal"||G==="rescue"){const He=G==="heal",vi=G==="rescue";Ct=(He?-.981:-.282)+U*(He?.24:.18),$t=(He?1.805:.528)-U*.129,Kt=-Ct-$t;const ei=lt(Et*(He?4.4:6.3)+j*2.42);me=(He?-1.216:vi?-1.639:-1.07)-.232*ei,we=(vi?-.594:-.955)+.387*ei,Ue=U*(.251+.124*ei),Be=-U*.427,Vn=.218*Z,S(_t.clav,-.146*ei,-.19*U,.067*ei*U)}else if(G==="vault")Ct=-(j?.77:1.465)*D,$t=D*(j?1.944:1.524),Kt=.233*D,me=-(j?1.915:.66)*qt,Ue=U*(j?.334:1.12)*qt,we=-.291-.158*qt,Vn=-.904*qt;else if(G==="hit"||G==="stun"){const He=G==="hit"?D:1;Ct-=.677*He,$t+=1.12*He,Kt-=.433*He,me-=He*(j?.545:.176),we-=He*(j?1.073:.53),Be=-U*.96*He,Ue=U*.435*He}(G==="attack"||G==="cast"||G==="break")&&(Ct-=(j?.727:.164)*D,$t+=(j?.998:.67)*D,Kt=-(Ct+$t),en+=.102*D),r&&j===1?(me=.014+.16*nt*I,Ue=.315+.046*dt,we=-.796+.153*At-.155*jt,Be=-.065,xt&&(Ue+=.227,me+=.16,we+=.17),(G==="attack"||G==="cast"||G==="break")&&(me+=.125*qt-(G==="break"?1.02:1.76)*R,we+=.66*R-.676*qt,Be+=.63*qt-.645*R,Ue+=.669*qt-.63*R,Vn=.594*R)):xt&&j===0?(me=-1.19,Ue=.314,Be=.896,we=-.694,Vn=-.327):(G==="attack"||G==="cast"||G==="break")&&(me-=.79*qt,Ue=U*(.211+1.087*D),we-=.416*qt),S(_t.thigh,Ct,U*.064,U*en),S(_t.calf,$t),S(_t.boot,Kt,U*.034),S(_t.arm,me,Be,Ue),S(_t.elbow,we,0,-U*.045),S(_t.hand,Vn,-U*.116,-U*.058),S(_t.fingers,r&&j===1?-.18:-.074,0,-U*(r&&j===1?.96:.264+.204*jt));const Jr=.043+.049*dt+.072*I+.089*jt,xi=r?ie((.908-J)/.13):0;S(_t.skirt,De(-.313,Ct*.59)+.052*I+.034*At+.37*xi,-U*.021,.029*U),S(_t.hem,.06+.16*I+.133*mt*U+.093*dt+.41*xi,0,U*.032),S(_t.cape,.017+.066*I+.113*jt+.016*dt+.043*mt*U,.023*dt,.042*U*I),S(_t.tip,Jr+.035*bt(w*2+U)*I,.026*dt,.024*dt)}d!==void 0&&(S(d,.045+.123*I+.038*At,.058*oe,.039*oe-.123*mt),S(m,.033+.151*I+.114*jt+.089*a1(Et,w,I),.08*At,-.189*mt+.046*At));const Lt=s[o].position;F=Cn(F,J,Tt),Lt.set(Cn(Lt.x,Y,Tt),F,Cn(Lt.z,Mt,Tt));for(let j=0;j<s.length;j++){if(j===g)continue;const _t=3*j;f.setFromEuler(p.set(x[_t],x[_t+1],x[_t+2])),s[j].quaternion.slerp(f,Tt)}if(L=Cn(L,tt||G==="carried"||G==="vault"||G==="bound"?0:1,Tt),L>.001){const j=-ui(_(h[0]),_(h[1])),_t=.05*jt*Dt*Dt*Number(K);Lt.y+=L*De(-.17,ui(.17,j+_t-Lt.y))}if(r){M.identity();for(const _t of y)M.multiply(_t.quaternion);E.setFromEuler(p.set(.056*At+.244*mt-.398*R,.226*oe,.061*z+.33*D)),s[g].quaternion.copy(M.invert().multiply(E));const j=.97+.085*lt(Et*18.6)+.059*lt(Et*11.13)+.54*D;t.color.setRGB(j,j,j),e.material.opacity=.41*j,e.scale.setScalar(.672*j)}v=!1}}function a1(i,t,e){return lt(i*2.32)+bt(t*2-.66)*e}const c1=[[9446977,3678005,12994133,5711929,16176807,4269366,5582641],[2250618,1516604,4555425,1719127,12138293,2630711,3877424],[15654593,1526101,16774620,2527882,5423530,5783096,16310207],[14914356,3811635,16761686,10964009,2590868,5255477,4466475],[3485253,1578279,6508646,7548735,10502958,2366762,2563887]];function l1(i,t){const[e,n,r,s,o,a,l]=c1[t.id],c={coat:e,lining:n,facet:r,relief:s,silk:o,boot:a,glove:l};for(const u of t.limbs)h1(i,t,c,u),u1(i,t,c,u);return f1(i,t,c),d1(i,t,c),p1(i,t,c),c}function h1({cut:i,pipe:t,line:e,oval:n},r,s,o){const{id:a,hip:l,female:c,shade:u}=r,{s:h,thigh:d,calf:m,boot:g}=o,x=h*l,p=h*(l+.014),f=c?.964:u?1.08:1.025,M=_=>_[1]>.741?Le(d,r.hips,ie((_[1]-.792)/.19)):Le(m,d,ie((_[1]-.454)/.119)),E=[[.282,.047,.053,-.012],[.402,.061,.066,0],[.448,.061,.071,-.004],[.469,.057,.064,-.001],[.478,.062,.072,.002],[.487,.066,.073,.008],[.502,.059,.067,.016],[.523,.061,.07,.019],[.539,.065,.073,.009],[.552,.069,.079,.009],[.574,.065,.077,.009],[.595,.069,.08,.005],[.65,.077,.093,.005],[.728,.089,.11,.002],[.819,.094,.116,-.003],[.878,.095,.12,-.012],[.948,.085,.101,-.002],[.975,.041,.05,0]].map(([_,v,w,P])=>[_,v*f,w*f,P,x+h*.012*ie((.88-_)/.58)]),y=i(Wt,a===2?2512220:a===3?4012356:a===0?3615035:2368569,M,E,16,(_,v,w)=>(_[1]+=.009*lt(2*v+w*.68)*ie((.73-_[1])/.22),_[3]=.86+.105*bt(5*v+w*.24)-(w===6||w===10?.16:0),_));t(Wt,a===3?Sn:s.relief,M,E.map((_,v)=>y(h*1.59,v).slice(0,3)),.003,5);const S=(_,v,w,P=g,L=16,F)=>i(_,v,P,w.map(([O,B,q,V=0,$=.8])=>[O,f*B,q,V,p,$]),L,F);S(Nt,2432038,[[0,0,0,-.045],[0,.046,.052,-.045],[.011,.049,.054,-.045],[.056,.048,.055,-.04]]),S(Nt,2629159,[[.002,0,0,.095],[.002,.047,.085,.095],[.007,.058,.096,.093],[.023,.062,.105,.087],[.03,.061,.132,.059],[.04,.059,.143,.045]],g,20,(_,v)=>(_[1]+=.018*ie((-_[2]+.01)/.109),_)),S(Nt,10051652,[[.031,.059,.144,.044],[.035,.062,.145,.045],[.04,.061,.145,.045],[.044,.057,.143,.045]]),S(Nt,s.boot,[[.039,.06,.143,.045],[.056,.059,.142,.046],[.071,.057,.132,.039],[.078,.055,.114,.026],[.097,.052,.093,.009],[.124,.05,.069,-.011],[.158,.05,.058,-.015]],g,20),e(Nt,Sn,g,[[p-.055,.051,.099],[p-.043,.07,.112],[p,.083,.121],[p+.043,.07,.112],[p+.055,.051,.099]],.002);const T=[.395,.46,.329,.359,.459][a],b=_=>Le(g,m,ie((_[1]-.064)/.098)),A=S(Nt,s.boot,[[.071,.049,.056,-.016],[.113,.052,.063,-.011],[.133,.053,.063,-.011],[.142,.049,.057,-.012],[.153,.053,.061,-.012],[.17,.051,.058,-.013],[.196,.049,.057,-.013],[.242,.052,.06,-.012],[.288,.059,.067,-.01],[T-.03,.067,.075,-.004],[T,.068,.077,-.004]],b,16,(_,v,w)=>(_[0]-=h*.006*ie((_[1]-.2)/.24),_[1]+=w>8?.015*bt(v):w<6?.004*lt(w+v*2):0,_[3]=w===3?.63:.96,_));for(const _ of[h*1.84,h*.57])t(Nt,9527369,b,ve(9,(v,w)=>A(_,w+1).slice(0,3)),.0026,5);S(Nt,a===2?15981492:Pn,[[T-.043,.066,.076,-.004],[T-.036,.072,.079,-.004],[T-.009,.073,.08,-.004],[T,.069,.079,-.004]],m,16,(_,v)=>(_[1]+=.015*bt(v),_[0]-=.005*h,_)),S(st,se,[[T-.015,.074,.081,-.004],[T-.009,.074,.081,-.004]],m,16,(_,v)=>(_[1]+=.015*bt(v),_[0]-=.005*h,_)),S(Nt,8406325,[[.129,.055,.066,-.009],[.146,.056,.065,-.009]],b,16,(_,v)=>(_[1]-=.021*bt(v),_));for(const _ of[.138,T-.024])n(st,It,_<.2?b:m,[p+.06*h,_,.013],[.007,.013,.016],8,5,.53);for(let _=0;_<4;_++){const v=.167+.024*_,w=.047+.001*_;t(Nt,Sn,m,[[p-.024,v,w-.004],[p,v+.008,w+.003],[p+.024,v+.015,w-.004]],.0028,4),n(st,se,m,[p+.022*h,v+.013,w-.002],[.005,.005,.005],6,4)}if(a===3||a===0&&h===1){for(const _ of[.646,.698])i(Nt,Pn,d,[[_,.083,.1,.006,x],[_+.021,.088,.106,.005,x]],16,(v,w)=>(v[1]+=.021*lt(w),v));n(Nt,Dn,d,[x+h*.081,.671,.002],[.032,.075,.056],12,8,.4),n(Nt,Pn,d,[x+h*.1,.701,0],[.018,.039,.058],10,6,.45),n(st,It,d,[x+h*.119,.683,0],[.004,.009,.01],8,5)}}function u1({cut:i,pipe:t,oval:e,line:n},r,s,o){const{id:a,shoulder:l,female:c,shade:u}=r,{s:h,arm:d,elbow:m,hand:g,fingers:x}=o,p=h*l,f=p+h*.061,M=u?1.16:c?.928:1.05,E=w=>w[1]>1.27?Le(d,o.clav,ie((w[1]-1.35)/.14)):Le(m,d,ie((w[1]-1.066)/.105)),y=[[.88,.041,.043,.021,.061],[.942,.046,.05,.014,.059],[.98,.052,.055,.011,.057],[1.015,.056,.06,.003,.053],[1.038,.055,.059,.001,.052],[1.052,.059,.065,.002,.051],[1.068,.053,.057,-.003,.049],[1.08,.059,.064,-.008,.048],[1.094,.056,.067,-.015,.047],[1.114,.056,.062,-.016,.046],[1.128,.055,.061,-.015,.045],[1.147,.063,.07,-.012,.043],[1.159,.06,.067,-.009,.041],[1.179,.064,.067,-.009,.04],[1.243,.062,.071,-.006,.033],[1.302,.067,.078,-.005,.025],[1.364,.077,.087,-.003,.014],[1.405,.077,.087,0,.004],[1.436,.06,.064,0,-.004],[1.455,.034,.04,0,-.008],[1.465,.002,.003,0,-.021]].map(([w,P,L,F,O])=>[w,P*M,L*M,F,p+h*O]),S=i(Wt,a===0?5713989:a===4?3549498:s.coat,E,y,16,(w,P,L)=>{const F=L>3&&L<14?.008:.003,O=bt(P*7+w[1]*12);return w[1]+=F*(lt(2*P+L*.4)+.52*bt(P*3+L*.23)),w[0]+=lt(P)*F*.46*O,w[2]+=bt(P)*F*.46*O,w[3]=(L===4||L===6||L===10||L===12?.67:.94)+O*.092,w});for(const w of[h*1.34,h*2.46])t(Wt,s.facet,E,ve(17,(P,L)=>S(w,L).slice(0,3)),.0022,5);const T=(w,P,L,F,O,B=m)=>i(w,P,B,[[L,.05*O*M,.054*O*M,.019,f],[L+F,.055*O*M,.059*O*M,.016,f-.003*h]],16,(q,V)=>(q[1]+=.005*bt(V),q)),b=a===0||u?.129:a===2?.067:.09;T(Nt,a===2?s.relief:s.boot,.869,b,1);for(const w of[.87,.872+b-.009])T(st,It,w,.007,w>.89?1.075:1.013);T(Wt,a===1?s.facet:rn,.852,.021,.89,g);for(let w=0;w<3;w++)e(st,It,m,[f+h*.05*M,.891+w*(b-.024)*.36,.035],[.006,.006,.006],8,4);if(a===1||a===2||a===3){const w=(P,L,F)=>i(Wt,P,d,[[L,.068*M,.08*M,-.007,p+.032*h],[L+F,.071*M,.081*M,-.007,p+.028*h]],16,(O,B)=>(O[1]+=.013*lt(B)*h,O));if(w(a===2?s.relief:s.lining,1.206,.077),w(a===2?rn:It,1.208,.006),w(a===2?rn:It,1.274,.006),a===2)for(const[P,L]of[[.003,.024],[.024,.005]])e(Wt,rn,d,[p+.095*h,1.254,-.012],[.006,L,P],8,5,.28)}const A=u?1.13:1,_=w=>Le(x,g,ie((w[1]-.775)/.037));i(Nt,s.glove,_,[[.768,.012,.025,.041,f],[.781,.018,.04,.039,f+.003*h],[.813,.026,.042,.038,f],[.848,.024,.033,.026,f],[.873,.025,.032,.021,f]],12);const v=u&&h===1;for(let w=0;w<4;w++){const P=.069-w*.019,L=.788-qe(w-1.2)*.004,F=[.072,.081,.074,.058][w]*A,O=f+h*.004,B=[[O,L+.012,P,.008],[O+.007*h,L-.012,P,.01],[O+h*.007,L-F*.48,P+.005,.009],[O-h*(v?.039:.007),L-F*.82,P+.009,.008],[O-h*(v?.05:.021),L-F*(v?.63:1),P+.01,.007],[O-h*(v?.05:.024),L-F*(v?.6:1.033),P+.011,.001]];t(Nt,s.glove,_,Qn(B,2),.01,7),w!==3&&n(Nt,a===2?Sn:9724245,g,[[f+.023*h,.836,P-.009],[f+.026*h,.813,P],[f+.019*h,.79,P]],.0016,4)}n(Nt,s.glove,g,[[f,.836,.049,.014],[f-h*.013,.82,.072,.015],[f-h*.023,.796,.089,.012],[f-h*.033,.782,.086,.007],[f-h*.033,.78,.084,.001]],.012,8)}function f1({cut:i,line:t,pipe:e,oval:n,rose:r,ring:s},o,a){const{id:l,female:c,shade:u,spine:h,hips:d,chest:m,shoulder:g,limbs:x}=o,p=c?.122:u?.145:l===1?.151:.133,f=b=>b[1]<1.106?Le(d,h,ie((b[1]-.964)/.108)):Le(h,m,ie((b[1]-1.119)/.182)),M=[[.851,.142,.098,0],[.904,p+.038,.126,-.012],[.969,p+.023,.119,-.004],[1.038,p+.009,.104,0],[1.091,p,.097,0],[1.147,p+.008,.103,.001],[1.214,p+.026,.111,.004],[1.273,g-.014,.119,.008],[1.317,g-.006,.119,.011],[1.382,g+.017,.105,.002],[1.415,g+.013,.098,0],[1.44,g-.021,.081,0],[1.465,.082,.067,0],[1.473,.064,.061,0]],E=i(Wt,l===0?a.relief:l===2?2984066:a.coat,f,M,32,(b,A,_)=>{const v=bt(A*9+b[1]*8),w=De(0,bt(A));return b[2]+=v*.0024+w*(c?.014:.006)*Math.exp(-((qe(b[0])-.071)**2/.0019+(b[1]-1.29)**2/.003)),b[3]=.91+.07*v-.16*ie((b[1]-1.355)/.062)-.13*ie((1.119-b[1])/.079),b}),y=(b,A,_=.003)=>{const v=E(b,A);return[v[0]+lt(b)*_,v[1],v[2]+bt(b)*_]};for(const b of[-1,1]){for(const v of[.55,1.31,2.38])e(Nt,l===0?Sn:a.facet,f,ve(8,(w,P)=>y(v*b,P+3)),.0027,5);const A=[[.054,1.465,.066],[.107,1.409,.09],[.079,1.374,.112],[.109,1.361,.1],[.053,1.271,.141],[.007,1.185,.119]],_=A.map(([v,w,P])=>[v*b,w,P,.03*(w-1.1)*3,.008]);e(Wt,l===2?a.coat:a.lining,f,_,.02,9,[0,0,1]),t(st,It,f,A.map(([v,w,P])=>[v*b,w,P+.009]),.003);for(let v=0;v<4;v++){const w=y(b*(.231+.051*v),v+4,.009);n(st,It,f,w,[.0087,.0087,.006],9,5)}}i(Wt,a.silk,m,[[1.278,.009,.009,.147],[1.337,.05,.014,.124],[1.398,.06,.021,.097],[1.443,.052,.026,.083]],16,(b,A,_)=>(b[2]+=.005*lt(5*A+_*.42),b));for(let b=0;b<3;b++)i(Wt,b===2&&u?a.lining:a.silk,m,[[1.419+b*.024,.09,.094,.01],[1.445+b*.024,.092,.098,.009],[1.471+b*.024,.083,.09,.007]],24,(A,_)=>(A[1]+=.014*bt(_+.7*b)+.006*lt(_*3),A[3]=.84+.13*bt(3*_+b),A));n(st,se,m,[0,1.408,.123],[.031,.036,.011],14,8),s(st,It,m,[0,1.408,.135],.024,.029,.003,16),r(m,[0,1.408,.136],.023);const S=p+.027,T=(b,A,_,v,w=0)=>i(b,A,f,[[_,S+w,.125+w,-.002],[_+v,S+w-.005,.124+w,-.002]],32,(P,L)=>(P[1]+=.018*lt(L)+.009*bt(L*2),P));T(Nt,Dn,.969,.077),T(Nt,Pn,.976,.063,.002),T(st,se,.98,.005,.004),T(st,It,1.033,.005,.001),n(st,It,f,[.011,1.018,.132],[.05,.036,.011],14,8,.39),n(Nt,Dn,f,[.011,1.018,.139],[.039,.026,.007],14,8,.39),r(f,[.011,1.018,.145],.025);for(const b of x){const A=b.s;for(let w=0;w<3;w++)n(st,se,f,[A*(.071+w*.021),1.009+A*.011,.117-.012*w],[.005,.005,.005],7,4);if(l===3&&A<0||l===2&&A>0)continue;const _=A*(S-.007),v=.014;n(Nt,Dn,d,[_,.965,v],[.036,.076,.075],12,8,.44),n(Nt,Pn,d,[_+A*.019,.994,v],[.024,.043,.077],12,8,.38),n(st,It,d,[_+A*.045,.973,v],[.005,.01,.01],8,5)}}function d1({cut:i,pipe:t,oval:e,rose:n},r,s){const{id:o,hips:a,shade:l,female:c,limbs:u}=r,h=[.326,.594,.528,.21,.847][o],d=c?.178:.19;for(const m of u){const{s:g,skirt:x,hem:p}=m,f=A=>A[1]>.852?Le(x,a,ie((A[1]-.852)/.145)):Le(p,x,ie((A[1]-.563)/.231)),M=14,E=ve(M,A=>{const _=1-A;return[.994-h*_,d+.019*lt(de*_)+_*h*.165,.135+h*.151*_+.018*lt(de*_),-.006-.085*h*_,0,.905]}),y=(A,_,v,w)=>{const P=1-w,L=(_-.055)/(de-.115),F=.009*lt(8.3*_+.41*P)+.007*lt(13*_-P),O=P*(.014+.043*h),B=De(0,bt(_)),q=De(0,-bt(_));if(A[0]=g*(A[0]+lt(_)*F*P+.126*P**1.7*B+.018*P*P*q),A[2]+=(F*bt(_)*1.4-O)*P+B*(.032*lt(de*P)+.039*P),A[1]+=h*P*P*(.43*B**3+.036*lt(6*_)+.013*bt(9*_)+.035*(1-L)),l){const V=qe(lt(_*13+1.311*g)+.59*lt(_*27));A[1]+=P**5*(.048*V+(g<0?.131:.016)*L+.034*bt(_*3.4))}return A[3]=.85+F*16-.14*w,A},S=o===0?s.relief:o===2?s.coat:o===3?s.lining:s.coat,T=i(Wt,S,f,E,32,y,.055,de-.06),b=(A,_=0)=>ve(32,v=>{const w=T(Cn(.055,de-.06,v),A);return[w[0]*1.012,w[1]+_,w[2]*1.012]});t(Wt,s.lining,f,b(0),.009),t(st,l?se:It,f,b(0,.011),.0033,5),t(Wt,o===2?s.relief:s.facet,f,b(1),.0063,5);for(const A of[.055,1.883,2.565,de-.06]){const _=ve(M,(v,w)=>{const[P,L,F]=T(A,w);return[P*1.008,L,F*1.009]});if(t(Wt,A===1.883||A===2.565?s.relief:Sn,f,_,.0036,5),A===2.565&&o!==3){const[v,w,P]=_[3];n(f,[v,w,P-.014],.031,-1,It,6);for(let L=4;L<=7;L++)e(st,se,f,_[L],[.006,.006,.005],7,4)}}}}function p1({surface:i,pipe:t,line:e,oval:n,rose:r},s,o){const{id:a,shade:l,chest:c,limbs:u,shoulder:h}=s,d=[.349,.259,.227,.17,.803][a],m=l?60:44,g=l?19:13,x=(S,T)=>{const b=(S-.5)*(be-.91-1.29*T),A=qe(b)/de,_=De(0,bt(b)),v=qe(lt(b)),w=lt(b*10+.53*T)+.36*bt(19*b-T),P=ie(T/.322),L=.093+(h+.028)*P+.043*T,F=.014*w*T+.009*lt(4*b+.76)*T,O=L+(.072*T*_+.042*T)*Number(l),B=lt(b)*(O+F),q=-bt(b)*(.088+.082*P+.046*T+F+.017*T*_)-.022*T+.042*_**4*T*+!l;let V=1.49-.116*P**2-d*De(0,(T-.246)/.754)*(.295+.691*_+.13*v)+.021*w*T*T;return V+=.036*bt(2*b)*T-.014*A+.028*lt(T*de)*v,l&&(V+=T**4*(.112*(1+lt(b*1.83))+.078*qe(lt(12*b)+.57*bt(24*b)))*(.75+.25*_)),[B,V,q,.844+.144*w+.07*lt(6*b)-.12*(1-T)]},p=S=>{const T=u[S[0]>0?1:0],b=S[1],A=l?1.072:1.23,_=ie((qe(S[0])-(a===0?.126:.075))/.093);return l&&b<A+.065?Le(T.tip,T.cape,ie((b-A+.086)/.151)):!l&&b<A+.065?Le(c,T.tip,_):Le(c,T.cape,_*(1-ie((b-1.369)/.108)))},f=a===0?11939145:a===1?1654117:a===2?o.relief:a===3?2581877:3680575,M=a===0?16744554:a===2?rn:a===3?6931643:a===1?6990268:10047826;i(Wt,f,p,m,g,x,!1);const E=(S,T,b=0)=>{const[A,_,v]=x(S,T);return[A*(1+b),_,v*(1+b)]},y=(S,T=.009)=>ve(m,b=>E(b,S,T));t(Wt,o.lining,p,y(1),.009,6),t(st,l?se:It,p,y(.993,.022),.004,5),t(Wt,M,p,y(.929,.026),.006,6),a!==3&&t(st,se,p,y(.881,.02),.0021,4);for(const S of[0,1]){const T=ve(g,b=>E(S,b,.018));t(Wt,o.lining,p,T,.009),t(st,It,p,ve(g,b=>E(S,b,.048)),.0037,5)}for(let S=1;S<10;S++){const T=S/10,b=E(T,.807,.044),A=b[2]<0?-1:1;qe(b[0])<.27&&b[2]<-.08&&(a!==3&&r(p,b,l?.026:.017,A,It,4),n(st,Zs,p,b,[.005,.005,.005],7,4)),S!==5&&t(Wt,M,p,ve(9,_=>E(T,.296+.427*_,.015)),.0019,4)}for(const S of[-1,1]){const T=S*.108;if(n(st,se,c,[T,1.397,.124],[.034,.032,.013],14,7),n(st,It,c,[T,1.398,.131],[.028,.027,.011],12,7),r(c,[T,1.398,.144],.025,1,Dn),a===1||l){const b=l?1.438:1.444,A=h*S;n(Nt,o.lining,c,[A,b,0],[.086,.03,.1],16,8,.61),n(st,se,c,[A,b+.018,0],[.082,.019,.097],16,8,.61),n(Wt,o.relief,c,[A,b+.026,0],[.067,.019,.081],16,8,.61);for(let _=-3;_<=3;_++){const v=_*.023,w=A+S*(.072-.006*qe(_));e(st,_%2?It:se,c,[[w,b,v,.005],[w+S*.016,b-.028,v,.006],[w+S*.022,b-.067+.005*qe(_),v,.005],[w+S*.024,b-.073+.005*qe(_),v,.001]],.005,5)}}}for(let S=0;S<2;S++)t(st,S?se:It,c,ve(16,T=>[(T-.5)*.207,1.39-(.051+S*.027)*lt(de*T),.139+.018*lt(de*T)]),.0035,5)}function m1(i,t,e){if(t.shade){M1(i,t,e);return}const{cut:n,pipe:r,surface:s,oval:o,line:a,ring:l}=i,{id:c,female:u,head:h,neck:d}=t,m=[16761497,14259825,16763306,15574393][c],g=[3905680,6008272,7238482,6013359][c],x=[11617616,9259072,12477025,10769993][c],p=[2497579,3351603,4466230,7814189][c],f=[4271424,5517626,6369852,10701867][c],M=[6832984,7819857,9785415,14780234][c],E=u?.972:c===1?1.057:1,y=.019,S=[[1.503,.008,.012,.074],[1.509,.031,.036,.062],[1.522,u?.044:.055,.053,.051],[1.539,u?.059:.071,.067,.041],[1.558,u?.069:.079,.08,.031],[1.58,.082,.089,.023],[1.606,.093,.097,y],[1.624,.095,.098,y],[1.641,.096,.1,y],[1.661,.096,.104,y],[1.681,.094,.105,y],[1.706,.09,.104,.017],[1.727,.078,.095,.014],[1.75,.054,.067,.012],[1.762,.026,.03,.01],[1.766,0,0,.009]].map(([_,v,w,P])=>[_,E*v,w,P,0,.93]),T=(_,v)=>{const w=qe(_),P=(L,F,O,B)=>Math.exp(-(((w-L)/O)**2+((v-F)/B)**2));return .0051*P(.042,1.604,.036,.019)-.005*P(.044,1.632,.035,.014)+.0048*P(.041,1.656,.05,.01)+.004*P(0,1.554,.036,.02)+.0042*P(0,1.52,.036,.01)},b=(_,v)=>{let w=0;for(;w<S.length-2&&S[w+1][0]<v;)w++;const P=S[w],L=S[w+1],F=(v-P[0])/(L[0]-P[0]),O=Cn(P[1],L[1],F);return Cn(P[3],L[3],F)+Cn(P[2],L[2],F)*De(0,1-(qe(_)/O)**(2/.93))**(.93/2)+T(_,v)};n(xn,m,_=>Le(d,h,ie((_[1]-1.505)/.062)),[[1.38,.066,.067,.006],[1.465,.052,.054,.011],[1.499,.047,.048,.015],[1.555,.047,.048,.007],[1.588,.062,.059,.011]],16),n(xn,m,h,S,44,(_,v)=>{const w=De(0,bt(v)),P=_[1],L=qe(_[0]);_[2]+=T(_[0],P)*ie(w/.3);const F=Math.exp(-(((L-.046)/.038)**2+((P-1.637)/.018)**2));return _[3]=(.85+.15*w-.23*F)*(.76+.24*ie((P-1.506)/.042))*(1-.29*ie((P-1.664)/.054)),_});const A=c===1?1.19:1;n(xn,m,h,[[1.571,.005,.004,.119],[1.577,.016,.01,.12],[1.582,.018,.013,.121],[1.59,.012,.016*A,.123],[1.607,.01,.012*A,.119],[1.63,.011,.009,.114],[1.654,.014,.006,.114]],14);for(const _ of[-1,1]){const v=E*.092*_;o(xn,m,h,[v,1.588,.007],[.014,.03,.016],12,8,.88,.004*_),o(xn,12019543,h,[v+.004*_,1.59,.018],[.008,.018,.006],10,6),o(xn,9324355,h,[_*.011,1.579,.131],[.0048,.0021,.0022],7,4),(u||c===1&&_===1)&&(o(st,It,h,[v,1.564,.019],[.006,.006,.004],8,6),l(st,It,h,[v+_*.003,1.55,.019],.009,.015,.0026,12),u&&o(st,c===2?rn:5620925,h,[v+_*.003,1.529,.02],[.006,.011,.005],8,6));const w=c===1?1.624:1.627,P=u?.055:.051,L=u?.011:.009,F=($,G,ct)=>{const Et=_*(.017+P*$),Ht=w+.005*($-.5)+L*lt($*de)**.78*(G*1.99-.92);return[Et,Ht,b(Et,Ht)+ct+.0056*lt($*de)*lt(G*de)]};s(xn,16771797,h,12,4,($,G)=>F($,G,.0025),!1);const O=_*(.017+P*.478),B=w-3e-4,q=b(O,B)+.008;o(xn,3154481,h,[O,B,q],[.0112,L*1.06,.003],14,7),o(xn,g,h,[O,B-.001,q+.001],[.009,L*.84,.0033],14,7),o(xn,2169122,h,[O,B+.001,q+.004],[.0057,.007,.0021],10,7),o(je,16774622,h,[O-.0033,B+.0047,q+.006],[.0028,.0026,.001],7,4);for(const $ of[0,1]){const G=ve(12,ct=>[...F(ct,$,.005),.001+lt(de*ct)*($?.0023:26e-5)]);$&&G.push([_*.078,w+.007,b(_*.078,w+.007)+.003,3e-4]),r(Xe,$?Kr:10245193,h,G,.002,5)}if(a(Xe,p,h,[[.016,1.647,.002],[.032,1.652,.004],[.053,1.655,.004],[.068,1.654,.0028],[.079,1.648,3e-4]].map(([$,G,ct])=>[_*$,G,b($,G)+.004,ct*(u?1:1.47)]),.003,6),c===3||c===0)for(const[$,G]of c===0?[[.065,1.599]]:[[.029,1.602],[.043,1.604],[.048,1.596],[.06,1.601],[.036,1.595]])c===0&&_>0||o(xn,c===0?6698052:12151631,h,[_*$,G,b($,G)+.001],[.0018,.00165,.001],6,4)}for(const _ of[0,1,2]){const v=ve(14,w=>{const P=(w-.5)*(c===1?.07:.055),L=lt(de*w),F=1.549+.0025*(1-L)+(_===1?-.0042:_===0?.0025+.0017*bt(P*255-de):0)*L;return[P,F,b(P,F)+(_===2?.006:.0045)*L,4e-4+L*(_===2?.0012:_===1?.0036:.003)]});r(xn,_===2?7615290:x,h,v,.002,6)}if(c===1){for(const _ of[-1,1])a(Xe,p,h,[[_*.002,1.564,.119,.002],[_*.014,1.563,.119,.006],[_*.029,1.558,.112,.006],[_*.044,1.547,.104,.002],[_*.05,1.542,.098,5e-4]],.004,7),a(Xe,p,h,[[_*.093,1.636,.03,.01],[_*.095,1.591,.031,.012],[_*.08,1.555,.061,.011],[_*.055,1.524,.08,.011],[_*.025,1.51,.091,.011],[_*.005,1.505,.089,.01]],.008,8);o(Xe,p,h,[0,1.509,.092],[.026,.011,.01],12,7)}g1(i,t,p,f,M),c===1&&_1(i,t,e),c===2&&x1(i,t,e),c===3&&v1(i,t)}function g1({cut:i,pipe:t,line:e,oval:n,ring:r,rose:s},o,a,l,c){const{id:u,female:h,head:d,lock:m,end:g}=o,x=(S,T)=>{const b=S*be,A=bt(b),_=(h?1.555:1.571)+.115*ie((A+.195)/1.05),v=(T-1)*de*.52,w=-lt(v),P=Cn(_,u===0?1.782:1.764,bt(v)*.94+.06),L=(.107+.007*lt(9*b+.9*T))*w;return[lt(b)*L,P,.009+A*(u===0?.119:.112)*w]},p=ve(9,S=>[S,1,1]);i(Xe,a,d,p,40,(S,T,b)=>x(T/be,b/9));for(let S=0;S<20;S++){const T=S/20,b=bt(T*be);if(u!==0&&b>.31)continue;const A=ve(10,_=>{const v=x(T+.053*lt(de*_)*(.6+b),1-_),w=.001+(u===0?.024:.016)*lt(_*de)**.73;return v[1]-=(.011+.006*bt(S*3.47))*_**5,b<0&&(v[2]+=.014*_**5),[...v,w,w*.65]});if(t(Xe,S%3?a:l,d,A,.012,7),b<.45){const _=A.map(([v,w,P,L])=>[v*1.065,w+L*.61,P*1.105,L*.092]);t(Xe,c,d,_,.002,4)}}for(const S of[-1,1]){const b=[[.066,1.712,.066,.022],[.091,1.679,.062,.021],[.086,1.64,.052,.014],[.094,1.608,.042,.011],[.083,1.574,.052,.006],[.081,1.551,.065,.001]].map(([A,_,v,w],P)=>[A*S,_+(h?0:.006*P),v,w]);e(Xe,l,d,b,.013,8),e(Xe,c,d,b.map(([A,_,v,w])=>[A+.004*S,_,v+w,w*.092]),.002,4)}const f=u===3?[[[-.072,1.716,.08],[-.075,1.689,.101],[-.063,1.662,.109],[-.043,1.672,.106]],[[-.043,1.71,.108],[-.039,1.675,.121],[-.024,1.658,.127],[-.01,1.648,.125]],[[.022,1.71,.103],[.007,1.684,.125],[.027,1.664,.121],[.051,1.659,.112]],[[.038,1.71,.103],[.062,1.682,.098],[.085,1.667,.086],[.08,1.644,.079]]]:[[[-.038,1.741,.068],[-.059,1.712,.094],[-.079,1.68,.082],[-.087,1.65,.071]],[[-.035,1.752,.07],[-.001,1.707,.118],[.047,1.679,.113],[.077,1.649,.087]],[[-.024,1.749,.066],[.025,1.715,.111],[.071,1.688,.089],[.092,1.656,.065]]];for(const S of f){if(u===1)break;const T=Qn(S,4),b=u===3?.019:.024;for(const A of[0,1])t(Xe,A?c:l,d,T.map(([_,v,w],P)=>{const L=b*(1-P/(T.length-1))**.61;return[_,v+(A?.002:0),w+(A?.69*L:0),L*(A?.092:1),L*(A?.063:.71)]}),.02,A?4:9,[0,0,1])}if(!h)return;if(u===2){n(Xe,l,d,[0,1.612,-.105],[.088,.077,.068],18,12);for(let S=0;S<5;S++)r(Xe,S%2?l:a,d,[.009*S-.014,1.617,-.143],.054,.058,.0115,18,.013);for(const S of[-1,1])e(Wt,S>0?14271129:16771517,m,[[S*.034,1.608,-.168,.018,.006],[S*.041,1.537,-.165,.018,.005],[S*.064,1.464,-.136,.017,.005],[S*.074,1.394,-.194,.012,.005]],.015,6,[0,0,1]);return}const M=Qn([[-.001,1.683,-.095],[-.051,1.609,-.106],[-.103,1.552,-.107],[-.139,1.49,-.132],[-.171,1.422,-.17],[-.186,1.358,-.19],[-.18,1.284,-.228],[-.194,1.199,-.235],[-.207,1.133,-.221]],6),E=S=>S[1]>1.45?Le(m,d,ie((S[1]-1.525)/.099)):Le(g,m,ie((S[1]-1.299)/.099));for(let S=0;S<3;S++){const T=M.map(([b,A,_],v)=>{const w=v/(M.length-1),P=w*be*3.49+be*S/3,L=1-w*.502;return[b+.024*L*bt(P),A,_+.017*L*lt(2*P+.38),.025*L,.024*L]});t(Xe,S===1?l:a,E,T,.022,9,[0,0,1]),t(Xe,S===1?c:l,E,T.map(([b,A,_,v])=>[b+.004,A,_-v*.96,v*.12]),.003,5)}for(const S of[10,29,47]){const[T,b,A]=M[S],_=S===10?.043:S===29?.034:.026;i(st,It,E,[[b-.009,_*.97,_*.94,A,T],[b-.006,_,_,A,T],[b+.006,_,_,A,T],[b+.009,_*.97,_*.95,A,T]],14)}e(Xe,l,g,[[-.206,1.132,-.223,.014],[-.209,1.091,-.212,.021],[-.194,1.047,-.204,.01],[-.171,1.027,-.209,6e-4]],.02,8),r(st,It,d,[-.084,1.626,-.084],.036,.038,.005,18),s(d,[-.084,1.626,-.094],.044,-1,It),n(st,13386066,d,[-.084,1.626,-.105],[.011,.012,.009],9,6);for(const S of[-1,1])e(st,se,d,[[-.072,1.626,-.088],[-.102,1.668,-.09],[-.131+S*.019,1.733,-.074]],.0036,6),n(st,It,d,[-.131+S*.019,1.733,-.074],[.007,.011,.007],8,5)}function _1({cut:i,pipe:t,surface:e,oval:n,rose:r,ring:s},o,a){const l=o.head,c=1715272,u=(d,m,g)=>i(d,m,l,g,32,(x,p)=>(x[1]+=(.014*lt(p)+.009*bt(p))*ie((1.799-x[1])/.029),x));u(Nt,2696500,[[1.664,.113,.124,.014],[1.677,.119,.133,.014],[1.718,.122,.135,.014]]),u(Wt,a.coat,[[1.706,.119,.135,.012],[1.724,.137,.149,.014],[1.754,.15,.165,.026],[1.768,.145,.159,.028],[1.782,.123,.132,.029],[1.794,.081,.087,.029],[1.799,.001,.001,.03]]);for(const d of[1.669,1.711,1.754]){const m=d<1.73?.123:.151;u(st,d===1.754?se:It,[[d,m,m+.015,d<1.73?.014:.026],[d+.005,m,m+.015,d<1.73?.014:.026]])}const h=(d,m)=>{const g=(d-.5)*de*.93,x=bt(g);return[lt(g)*(.119+.022*m),1.684-.03*m*x+.011*lt(g)-.016*lt(g)**2,.019+x*(.125+.06*m)]};e(Nt,c,l,24,4,h,!1),t(Nt,Kr,l,ve(24,d=>h(d,1)),.005),t(st,se,l,ve(24,d=>h(d,.88)),.0022,5);for(const d of[-1,1])n(st,It,l,[d*.113,1.692,.064],[.011,.012,.011],10,6);s(st,It,l,[0,1.723,.168],.025,.029,.004,18),r(l,[0,1.724,.17],.036),r(l,[0,1.739,-.14],.035,-1)}function x1({cut:i,pipe:t,oval:e,ring:n,rose:r},s,o){const a=s.head,l=i(Wt,rn,a,[[1.651,.117,.126,-.006],[1.693,.123,.139,.002],[1.739,.119,.119,-.003],[1.778,.096,.103,-.007],[1.794,.067,.073,-.011],[1.796,.001,.001,-.012]],32,(c,u,h)=>(c[1]+=((h<3?.046:.008)*bt(u)+.007*lt(3*u))*(h===5?0:1),c[3]=.903+.073*bt(9*u),c));for(let c=0;c<2;c++)t(Wt,c?3378824:o.relief,a,ve(32,u=>l(u*be,c).slice(0,3)),c?.006:.009,6);for(const c of[-1,1]){const u=c*.107;e(Wt,rn,a,[u,1.675,-.033],[.021,.054,.085],12,7,.72,.018*c),n(st,It,a,[u,1.671,.014],.017,.021,.003,12)}e(st,3904903,a,[0,1.738,.145],[.025,.024,.008],14,8),n(st,It,a,[0,1.738,.149],.025,.025,.003,16),r(a,[0,1.738,.152],.024,1,Zs,4),r(a,[0,1.704,-.147],.036,-1,It)}function v1({cut:i,pipe:t,oval:e,ring:n,line:r},s,o){const a=s.head,l=i(Nt,Pn,a,[[1.586,.11,.126,0],[1.647,.117,.132,.003],[1.69,.118,.131,.002],[1.742,.111,.124,.002],[1.775,.088,.093,.003],[1.799,.057,.063,.006],[1.806,.001,.001,.006]],30,(c,u,h)=>(c[1]+=(h===0?.116:h===1?.062:h===2?.031:0)*De(0,bt(u)),c[3]=.94+.064*bt(6*u),c));for(let c=0;c<8;c++)t(Nt,Sn,a,ve(6,(u,h)=>l(be*c/8,h).slice(0,3)),.0024,5);t(Wt,rn,a,ve(36,c=>l(be*c,0).slice(0,3)),.011),i(Nt,Dn,a,[[1.678,.123,.136,.003],[1.709,.124,.137,.003]],28,(c,u)=>(c[1]+=.029*bt(u),c));for(const c of[-1,1]){e(Wt,rn,a,[c*.104,1.608,.002],[.025,.069,.05],14,8,.75),e(Nt,Pn,a,[c*.117,1.608,.002],[.022,.063,.048],14,8,.75),e(st,se,a,[c*.135,1.617,0],[.008,.025,.025],10,6),r(Nt,Pn,a,[[c*.119,1.574,.004,.014,.006],[c*.11,1.527,.004,.014,.006],[c*.124,1.466,-.011,.013,.006]],.013,6,[1,0,0]);const u=c*.051;e(Nt,Dn,a,[u,1.727,.125],[.054,.052,.029],16,9),n(st,It,a,[u,1.728,.151],.042,.043,.009,22),e(st,2454666,a,[u,1.729,.153],[.037,.037,.014],16,9),r(je,10149851,a,[[u-.026,1.733,.164,.001],[u-.019,1.748,.165,.003],[u-.007,1.753,.164,6e-4]],.003,5),n(st,se,a,[u,1.728,.158],.035,.036,.003,20)}e(st,It,a,[0,1.728,.142],[.014,.007,.006],9,6)}function M1({surface:i,cut:t,line:e,pipe:n,oval:r,ring:s,rose:o},a,l){const c=a.head;t(Wt,Kr,c,[[1.4,.093,.094,0],[1.494,.11,.114,0],[1.635,.112,.112,.004],[1.778,.078,.098,.005]],20),r(Wt,1577761,c,[0,1.617,.107],[.143,.18,.073],24,14);const h=t(Wt,2696248,c,[[1.406,.131,.135,-.028],[1.45,.174,.159,-.028],[1.494,.17,.156,-.028],[1.563,.149,.155,-.03],[1.647,.151,.168,-.019],[1.726,.145,.164,-.001],[1.783,.125,.135,.009],[1.829,.083,.088,.016],[1.868,.023,.039,.032],[1.878,.001,.001,.041]],36,(g,x,p)=>{const f=De(0,bt(x)),M=lt(9*x+p*.41)*.011;return g[0]+=M*lt(x),g[2]+=M*bt(x)+f*f*(p>4?.042:.009),g[1]+=.011*lt(4*x+p*.46)*+(p<9),g[3]=.841+M*16+.089*bt(x*4),g});for(const g of[1.43,2.12,2.91,3.38,4.25,4.82])n(Wt,l.facet,c,ve(8,(x,p)=>h(g,p).slice(0,3)),.0033);const d=[[0,1.432,.124],[.073,1.463,.157],[.118,1.551,.169],[.121,1.646,.189],[.097,1.735,.206],[.054,1.777,.181],[0,1.81,.133]];for(const g of[-1,1]){const x=d.map(([p,f,M])=>[g*p,f,M]);e(Wt,4929357,c,x,.021,9),e(st,se,c,x.map(([p,f,M])=>[p-g*.008,f,M+.019]),.004,6),e(Wt,9389372,c,x.map(([p,f,M])=>[p+g*.009,f,M+.018]),.006)}const m=t(Nt,1052185,c,[[1.445,.001,.019,.154],[1.508,.063,.043,.142],[1.559,.092,.053,.144],[1.626,.109,.061,.143],[1.686,.111,.058,.141],[1.728,.093,.048,.151],[1.764,.06,.036,.153],[1.79,.001,.019,.149]],28,(g,x)=>(g[2]+=.019*De(0,bt(x))**20,g[3]=.69+.144*bt(6*x),g));for(const g of[-1,1]){const x=(p,f)=>[g*(.013+p*.083),1.63+.027*p+.007*lt(de*p)*(2*f-1),.223-p*.036+.002*lt(de*p)];i(je,16757815,c,12,2,x,!1),n(je,16774316,c,ve(12,p=>[...x(p,.5),.0031*lt(de*p)]),.003,5),e(st,se,c,[[g*.013,1.645,.22,.002],[g*.066,1.677,.209,.004],[g*.096,1.687,.185,.002],[g*.103,1.703,.184,.001]],.003),e(st,8409408,c,[[g*.084,1.629,.192,.002],[g*.061,1.598,.205,.003],[g*.023,1.546,.204,.002],[0,1.491,.194,.001]],.003),n(st,se,c,ve(4,(p,f)=>{const[M,E,y]=m(g*.271,f+2);return[M,E,y+.003]}),.002);for(let p=0;p<3;p++)r(je,15169583,c,[g*(.062-.007*p),1.621-.016*p,.207],[.0017,.004*(3-p),.002],6,4)}o(c,[0,1.726,.222],.034,1,It,6),o(c,[0,1.653,-.19],.078,-1,se,8),s(st,se,c,[0,1.653,-.192],.054,.06,.003,24),r(je,16749378,c,[0,1.653,-.207],[.008,.019,.005],9,6)}function y1(i,t,e){if(t.shade){T1(i,t);return}const{id:n}=t;n===0&&S1(i,t),n===1&&b1(i,t),(n===2||n===3)&&E1(i,t,e)}function sc({pipe:i},t,e,n=.027){const r=Qn(e,4);for(const s of[0,-1,1]){const o=r.map(([a,l,c],u)=>{const[h,d]=r[De(0,u-1)],[m,g]=r[Math.min(r.length-1,u+1)],x=s*.78*n/(Math.hypot(m-h,g-d)||1);return[a+(g-d)*x,l+(h-m)*x,c+(s?Math.sign(c)*.008:0),s?.002:n,s?.002:.008]});i(Nt,s?Sn:Pn,t,o,n,s?4:8,[0,0,1])}}function Xr({oval:i,pipe:t},e,n,r,s,o=.024){i(Nt,Dn,e,[n,r,s],[o,.038,.01],10,6,.4);const a=Math.sign(s);t(st,It,e,[[-o,.019],[o,.019],[o,-.019],[-o,-.019],[-o,.019]].map(([l,c])=>[n+l,r+c,s+a*.009]),.0035,6),i(st,It,e,[n,r-.009,s+a*.011],[.003,.014,.004],7,4)}function S1(i,t){const{chest:e}=t,{cut:n,pipe:r,line:s,oval:o,ring:a,rose:l}=i,c=.029,u=1.198,h=-.256;for(const x of[-1,1])sc(i,e,[[c+x*.087,1.08,-.169],[x*.14,1.188,-.188],[x*.137,1.334,-.217],[x*.149,1.44,-.126],[x*.133,1.488,-.004],[x*.125,1.427,.095],[x*.129,1.314,.104],[x*.097,1.166,.088]],.016),Xr(i,e,x*.128,1.322,.11,.015);o(Nt,5516337,e,[c,u,h+.031],[.143,.156,.063],20,12,.4),o(st,11758387,e,[c,u,h-.007],[.135,.147,.058],20,12,.39),o(Nt,4269618,e,[c,u,h-.035],[.123,.137,.033],16,10,.32);for(const x of[-1,1]){const p=c+x*.117;n(st,se,e,[[u-.141,.018,.02,h-.033,p],[u-.126,.022,.023,h-.033,p],[u+.127,.022,.023,h-.033,p],[u+.141,.015,.017,h-.033,p]],12);for(const f of[-1,1])n(st,It,e,[[u+f*.105,.024,.025,h-.033,p],[u+f*.105+.014,.024,.026,h-.033,p]],12),o(st,It,e,[c+x*.091,u+f*.113,h-.069],[.007,.007,.006],8,5)}const d=(x,p,f,M,E)=>{o(st,7881508,e,[x,p,f],[M,M,.011],24,8);for(let y=0;y<E;y++){const S=be*y/E;o(st,y%3?It:se,e,[x+M*lt(S),p+M*bt(S),f-.002],[.01,.01,.01],6,4,.36)}a(st,It,e,[x,p,f-.009],M*.87,M*.87,.005,24),o(Nt,Kr,e,[x,p,f-.01],[M*.77,M*.77,.005],20,6)};d(c,u+.014,h-.071,.086,18),d(c-.064,u-.081,h-.077,.034,10),l(e,[c-.064,u-.081,h-.092],.027,-1,It,6);const m=[c,u+.014,h-.088];o(je,16752190,e,m,[.058,.058,.009],18,8),o(je,16769165,e,[c,u+.014,h-.094],[.042,.042,.008],16,7),a(st,se,e,[c,u+.014,h-.096],.045,.046,.004,24),l(e,[c,u+.014,h-.104],.059,-1,9720103),o(je,16774326,e,[c,u+.014,h-.12],[.009,.012,.005],9,6);for(let x=0;x<3;x++){const p=u-.072-x*.015;s(st,It,e,[[c+.003,p,h-.07],[c+.051,p,h-.071],[c+.084,p,h-.068]],.0045)}s(st,It,e,[[c-.065,u+.141,h],[c-.058,u+.174,h],[c,u+.184,h],[c+.058,u+.174,h],[c+.065,u+.141,h]],.009,7);const g=c+.16;n(st,8998964,e,[[1.064,.017,.018,h,g],[1.08,.026,.026,h,g],[1.287,.026,.026,h,g],[1.299,.019,.02,h,g]],12),n(je,16222517,e,[[1.128,.027,.027,h,g],[1.25,.027,.027,h,g]],12);for(const x of[1.088,1.116,1.201,1.239,1.277])n(st,It,e,[[x,.029,.03,h,g],[x+.011,.029,.03,h,g]],12);s(st,se,e,[[g,1.299,h],[g,1.353,h+.007],[g-.033,1.377,h],[c+.078,1.377,h],[c+.071,1.338,h]],.01,7)}function b1(i,t,e){const{chest:n,hips:r}=t,{pipe:s,oval:o,line:a,ring:l,rose:c}=i,u=d=>Le(r,n,ie((d[1]-.975)/.281));sc(i,u,[[-.138,1.043,.048],[-.067,1.169,.114],[.017,1.263,.147],[.124,1.389,.122],[.157,1.485,.024],[.149,1.46,-.101],[.088,1.361,-.224],[-.049,1.219,-.257],[-.112,1.094,-.149],[-.154,1.029,-.061]]),Xr(i,n,.083,1.341,.149);const h=Qn([[-.135,1.062,-.165],[-.069,1.142,-.227],[.048,1.286,-.249],[.142,1.413,-.165]],5);s(Nt,7749943,u,h,.049,12);for(const d of[0,3,11,14])s(st,d===3||d===11?se:It,u,h.slice(d,d+2),.054,12);for(let d=0;d<4;d++){const m=ve(24,g=>[.109+.055*bt(be*g)+.007*d,1.027+.124*lt(be*g)+.003*d,-.135-.011*d+.009*lt(2*g*be)]);s(Wt,d%2?14857081:10712656,r,m,.007)}Xr(i,r,.132,1.1,-.18,.032),o(Nt,Dn,n,[0,1.26,-.278],[.073,.077,.02],20,8),l(st,It,n,[0,1.26,-.293],.068,.071,.008,24),o(st,2839913,n,[0,1.26,-.294],[.06,.064,.008],18,7),c(n,[0,1.26,-.301],.062,-1,Zs),o(je,11596260,n,[0,1.26,-.316],[.007,.007,.005],8,6);for(let d=0;d<2;d++)a(st,se,n,[[.136,1.431,-.096],[.065,1.399-d*.024,-.172],[-.069,1.394-d*.023,-.172],[-.139,1.428,-.107]],.004,5)}function E1(i,t,e){const{id:n,chest:r,hips:s}=t,{pipe:o,line:a,cut:l,oval:c,ring:u,rose:h}=i,d=n===2,m=d?.071:-.065,g=d?1.013:1.073,x=-.207,p=T=>Le(s,r,ie((T[1]-.936)/.317)),f=Le(s,r,.31),M=d?-1:1,E=d?2183250:6304564,y=d?3639685:10375730;sc(i,p,[[-M*.138,.988,.07],[-M*.061,1.123,.112],[M*.038,1.263,.137],[M*.126,1.397,.132],[M*.132,1.469,.024],[M*.127,1.456,-.109],[M*.099,1.353,-.221],[M*.011,1.243,-.243],[m,1.094,-.191]]),Xr(i,r,M*.064,1.304,.143),c(Nt,Dn,f,[m,g,x+.028],[.15,.113,.068],20,12,.35),c(Nt,E,f,[m,g,x-.023],[.15,.112,.048],20,12,.4),c(Nt,y,f,[m,g+.036,x-.046],[.153,.081,.039],20,12,.42),a(Nt,Sn,f,[[-.146,.068],[-.14,.006],[-.112,-.025],[0,-.063],[.112,-.025],[.14,.006],[.146,.068]].map(([T,b])=>[m+T,g+b,x-.085]),.0032,5);for(const T of[-1,1]){const b=m+T*.101;o(Nt,Pn,f,Qn([[b,g+.099,x-.017],[b,g+.069,x-.085],[b,g-.019,x-.089],[b,g-.087,x-.073]],3),.018,8,[0,0,1]),Xr(i,f,b,g-.015,x-.101,.019)}if(d){c(Wt,rn,f,[m,g+.026,x-.085],[.056,.056,.008],18,8),u(st,It,f,[m,g+.026,x-.092],.054,.054,.004,18);for(const[T,b]of[[.012,.04],[.04,.012]])c(Wt,2587510,f,[m,g+.026,x-.094],[T,b,.005],10,6,.33);for(let T=0;T<3;T++){const b=m-.18,A=x+.046-T*.046,_=g+.062+T%2*.025;l(st,4356211,f,[[_-.137,.01,.01,A,b],[_-.128,.021,.021,A,b],[_-.041,.021,.021,A,b],[_-.029,.013,.013,A,b],[_-.019,.013,.013,A,b]],10),l(Nt,Sn,f,[[_-.017,.013,.013,A,b],[_,.014,.014,A,b]],10);for(const v of[.086,.036])l(st,It,f,[[_-v,.022,.022,A,b],[_-v+.013,.022,.022,A,b]],10);l(je,T===1?16758870:8314337,f,[[_-.072,.0215,.0215,A,b],[_-.053,.0215,.0215,A,b]],10)}a(Nt,Dn,f,[[m-.072,g+.089,x],[m-.06,g+.154,x],[m+.057,g+.154,x],[m+.072,g+.089,x]],.008)}else{c(Wt,rn,f,[m,g+.026,x-.083],[.071,.039,.01],14,8,.29),o(Nt,Sn,f,[[m-.064,g+.058,x-.095],[m,g+.011,x-.095],[m+.064,g+.058,x-.095]],.0029,5),c(Nt,11874102,f,[m,g+.011,x-.099],[.016,.017,.006],9,6),h(f,[m,g+.011,x-.104],.013,-1,It,5);const T=ve(16,b=>[m+Cn(-.19,.19,b),g+.147+.036*b,x-.006-.032*lt(de*b)]);o(Wt,rn,f,T,.037,14);for(const b of[0,4,11,15])o(b===4||b===11?Nt:st,b===4||b===11?Pn:se,f,T.slice(b,b+2),.04,12);for(const b of[0,16])c(Wt,Sn,f,T[b],[.004,.036,.036],10,6);for(let b=0;b<2;b++){const A=Qn([[.113,1.469,-.111],[.17,1.398,-.177],[.192,1.334,-.179],[.172,1.252,-.209],[.205+b*.054,1.123+b*.092,-.203]],4),_=v=>Le(t.limbs[1].tip,t.limbs[1].cape,ie((v[1]-1.19)/.104));o(Wt,b?e.silk:5419440,_,A.map(([v,w,P])=>[v,w,P,.034,.007]),.034,7,[0,0,1]),o(Wt,rn,_,A.map(([v,w,P])=>[v+.027,w,P-.004]),.003,4)}}}function T1({cut:i,pipe:t,line:e,ring:n,oval:r,rose:s},o,a){const{lantern:l,chest:c,limbs:u}=o,[h,d,m]=o.joints[l],g=d-.305;e(st,se,l,[[h-.043,d-.157,m],[h-.067,d-.072,m],[h-.035,d-.01,m],[h,d,m],[h+.035,d-.01,m],[h+.067,d-.072,m],[h+.043,d-.157,m]],.008,8);const x=(f,M,E,y=12)=>i(f,M,l,E.map(([S,T])=>[g+S,T,T,m,h]),y);x(st,6633769,[[-.22,.005],[-.193,.021],[-.171,.032],[-.163,.069],[-.145,.096],[-.128,.106],[-.115,.097],[-.105,.08]]),x(st,9459512,[[.113,.109],[.133,.108],[.148,.078],[.181,.049],[.186,.028],[.204,.016],[.21,.005]]);for(const[f,M]of[[-.177,.048],[-.14,.111],[-.119,.098],[.108,.117],[.132,.113],[.164,.066]])x(st,It,[[f-.006,M-.004],[f,M],[f+.006,M-.004]]);x(Oa,(f,M,E)=>E<.203||E>.82?16738596:E<.35||E>.7?16757804:16769906,[[-.111,.072],[-.096,.084],[-.07,.088],[-.033,.09],[.033,.092],[.078,.093],[.094,.089],[.116,.082]],16);for(let f=0;f<8;f++){const M=f*de*.25,E=(y,S,T)=>[h+T*lt(y),g+S,m+T*bt(y)];e(st,f%2?7157801:se,l,[E(M,-.131,.091),E(M,-.06,.106),E(M,.064,.11),E(M,.119,.11)],.007,6);for(const y of[-1,1])e(st,8143145,l,[E(M,-.104*y,.096),E(M+.257,-.064*y,.102),E(M+.393,-.028*y,.103)],.003,5),r(st,Zs,l,E(M,y*.121,.111),[.008,.009,.008],8,5)}r(Oa,16756280,l,[h,g-.204,m],[.013,.024,.013],9,6);for(const f of[-1,1]){const M=u[f<0?0:1].cape,E=Qn([[f*.194,1.445,-.102],[f*.147,1.354,-.194],[f*.078,1.269,-.248],[0,1.233,-.267]],7);t(st,se,M,E,.005,5);for(let y=0;y<E.length;y+=2)n(st,It,M,E[y],.009,.013,.0027,9);for(let y=0;y<3;y++)e(st,11564870,c,[[f*.143,1.381,.126],[f*.096,1.332-y*.033,.138],[0,1.286-y*.041,.159]],.0046,5)}r(Nt,Kr,c,[0,1.228,-.266],[.082,.087,.018],16,8),n(st,It,c,[0,1.228,-.278],.073,.077,.005,24),s(c,[0,1.228,-.286],.107,-1,se,12),r(je,16741160,c,[0,1.228,-.301],[.017,.036,.008],10,6),r(je,16768357,c,[0,1.228,-.307],[.006,.022,.004],8,5)}let Dr;function w1(i){if(!Dr){const e=new Uint8Array(16384);for(let n=0;n<64;n++)for(let r=0;r<64;r++){const s=(n*64+r)*4,o=De(0,1-Math.hypot(r-31.5,n-31.5)/32);e[s]=255,e[s+1]=114,e[s+2]=29,e[s+3]=255*o*o}Dr=new $r(e,64,64),Dr.magFilter=fn,Dr.needsUpdate=!0}const t=new Zu(new Yl({map:Dr,depthWrite:!1,blending:pi,transparent:!0,toneMapped:!1}));return t.position.y=-.304,t.name="Foxfire",i.bones[i.lantern].add(t),t}const Bo=[];function A1(i){const t=s1(i);if(!Bo[i]){const a=r1(),l=l1(a,t);m1(a,t,l),y1(a,t,l),Bo[i]=a.finish()}const{geometry:e,used:n}=Bo[i],r=n.map(i1),s=new Qu(e,r);s.name=t.root.name+" · skin",s.castShadow=!0,s.receiveShadow=!0,s.boundingSphere=new In(new N(0,.75,0),1.93),t.figure.add(s),t.root.updateMatrixWorld(!0),s.bind(new Ja(t.bones),s.matrixWorld);const o=o1(t,r[n.indexOf(Oa)],t.shade?w1(t):null);return{root:t.root,update:o}}function Zr(i){return()=>(i=Math.imul(i,1664525)+1013904223|0,(i>>>0)/4294967296)}const jn=i=>Math.max(0,Math.min(1,i)),Cs=i=>i-Math.floor(i),zo=(i,t)=>{let e=Math.imul(i,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function Js(i,t,e,n=dn){const r=new $r(i,t,e,n);return r.wrapS=r.wrapT=Br,r.magFilter=fn,r.minFilter=Kn,r.generateMipmaps=!0,r.needsUpdate=!0,r}function R1(){const i=Zr(8658739),t=Uint8Array.from({length:256*256},()=>256*i()),e=(r,s,o)=>t[(r&o)+((s&o)<<8)];function n(r,s,o){const a=Math.floor(r),l=Math.floor(s),c=o-1,u=r-a,h=s-l;return((e(a,l,c)*(1-u)+e(a+1,l,c)*u)*(1-h)+(e(a,l+1,c)*(1-u)+e(a+1,l+1,c)*u)*h)/255}return{texture:Js(t,256,256,Xs),sample:n}}function C1(i,t,e,n){const r=Zr(19351),s=new Uint8Array(t*t*4),o=new Float32Array(t*t),a=i==="timber",l=i==="slate",c=i==="causeway",u=c?10:l?8:9,h=c?18:l?10:18;for(let g=0,x=0;g<t;g++)for(let p=0;p<t;p++,x++){const f=p/t,M=g/t,E=e(f*8,M*8,8)-.5,y=e(f*32,M*32,32)-.5,S=e(f*128,M*128,128)-.5,T=r()-.5;let b,A;if(a){const _=f*3,v=M*4,w=Math.floor(v),P=Math.floor(_),L=(Cs(_)-.5)*4,F=Cs(v)-.5,O=Math.exp(-5*(L*L+F*F))*zo(P,w),B=M+.017*E+.003*y+O*F*.22,q=e(f*7+y*.1,B*256,256),V=Math.sin(B*753.982+y*2+q*3),$=jn((q-.73)*8)*jn(.48+E*2+S);A=1-$,b=.48+E*.21+y*.13+S*.08+T*.14+q*.17+V*.062-$*.34-O*.27,o[x]=(.65*q+.17*V+.17*T+.3*E-$*.6)*.45}else{const _=(E*.042+y*.025+S*.01+T*.004)*(c?2:l?.18:1),v=M*h+_,w=Math.floor(v),P=(w+h)%h,L=f*u+.5*(w&1)+_+(c?zo(12,P)*.48:0),F=Math.floor(L),O=(F+u)%u,B=zo(O,P),q=Math.abs(Cs(L)-.5)*(h/u),V=Cs(v),$=c?.14+B*.14:l?.21:.04+B*.045,G=q-.5*h/u+$,ct=Math.abs(V-.5)-.5+$,Ht=$-Math.sqrt(Math.max(0,G)**2+Math.max(0,ct)**2)-Math.min(0,Math.max(G,ct))-(c?.019:l?.008:.038);A=jn(Ht*(c?16:25));const Jt=jn(Ht*(c?6:12)),Xt=jn((y*.66+S*.41+T*.24-.27)*6),K=E*.16+y*.15+S*.14+T*.21-Xt*.13,tt=.465+(B-.4)*(c?.23:.3)+K+Jt*.07;b=.19+K*.5+A*(tt-.19-K*.5)+(A-Jt)*.18,l&&(b*=.83+.26*(1-V)),o[x]=Jt*.62+A*(.22+B*.07+(l?(1-V)*.36:0))+K*(c?.48:.34)}s[4*x]=jn(b)*255,s[4*x+3]=jn(A)*255}const d=(a?.56:.85)*(t/512);for(let g=0,x=0;g<t;g++)for(let p=0;p<t;p++,x++){const f=o[x+(p===0?t-1:-1)]-o[x+(p===t-1?1-t:1)],M=o[(x+o.length-t)%o.length]-o[(x+t)%o.length];s[4*x+1]=jn(.5+f*d)*255,s[4*x+2]=jn(.5+M*d)*255}const m=Js(s,t,t);return m.anisotropy=[1,4,8][n],m}function P1(i,t,e){const n=e===0?256:512,r=64/n,s=new Uint8Array(n*n*4);for(let l=0;l<s.length;l+=4)s[l]=255;function o(l,c,u,h,d,m){const g=l+32,x=c+32,p=u/2+d,f=h/2+d,M=Math.max(0,Math.floor((g-p)/r)),E=Math.min(n,(g+p)/r),y=Math.max(0,Math.floor((x-f)/r)),S=Math.min(n,(x+f)/r);for(let T=y;T<S;T++)for(let b=M;b<E;b++){const A=Math.abs((b+.5)*r-g)-u/2,_=Math.abs((T+.5)*r-x)-h/2,v=Math.sqrt(Math.max(A,0)**2+Math.max(_,0)**2);m((T*n+b)*4,v)}}for(const l of[...i.walls,...i.objects]){if(l.kind==="pallet"||l.kind==="hatch")continue;const c=l.h??(l.kind==="gate"?4:l.kind==="window"||l.kind==="chest"?1:2);o(l.x,l.z,l.w,l.d,2.5,(u,h)=>{s[u]*=1-.53*Math.exp(-5.7*h)-.28*Math.exp(-h*3/Math.sqrt(c)),h===0&&(s[u+1]=Math.min(255,28*c))})}for(const l of t){if(l.object?.kind==="lamp"||l.object?.kind==="hatch")continue;const{x:c,z:u}=l.position,h=l.object?.kind==="shrine",d=h?2.3:4;o(c,u,0,0,d,(m,g)=>{const x=m+(h?3:2);s[x]=Math.max(s[x],Math.max(0,1-g/d)**2*255)})}const a=Js(s,n,n);return a.wrapT=a.wrapS=li,a}function D1(){if(typeof document>"u")return Js(new Uint8Array([160,140,100,255]),1,1);const i=document.createElement("canvas");i.width=2048,i.height=1024;const t=i.getContext("2d"),e=Zr(37390),n=["CUSTOM HOUSE","THE SALT MILL","OLD CHANDLERY","FOUNDRY","PILOT  OFFICE","NORTH  LOCK","SOUTH  LOCK","TIDE  WATCH","QUAY  IV","FOG  BELL","PIER  IX","Nº  176"],r="#edcd87";t.textAlign="center",t.textBaseline="middle";for(let o=0;o<16;o++){if(t.save(),t.translate(o%4*512+256,Math.floor(o/4)*256+128),t.beginPath(),t.rect(-256,-128,512,256),t.clip(),o<n.length){t.fillStyle=o===3||o===9?"#5a281a":"#142931",t.fillRect(-256,-128,512,256),t.strokeStyle=t.fillStyle=r;for(const a of[11,20])t.lineWidth=a===11?4:2,t.strokeRect(a-256,a-128,512-a*2,256-a*2);for(const a of[-214,214])for(const l of[-86,86])t.beginPath(),t.arc(a,l,6,0,7),t.fill();t.font="bold 60px Georgia, serif",t.fillText(n[o],0,5,434),t.font="bold 22px Georgia, serif",t.fillText("M A R I N E   •   1 8 7 6",0,73),t.fillText("—   "+(o<5?"P O R T   A U T H O R I T Y":"H A R B O U R   W O R K S")+"   —",0,-66,370);for(let a=0;a<3200;a++)t.fillStyle=e()>.5?"#110b0960":"#dccca722",t.fillRect(e()*512-256,e()*256-128,1+e()*4,.5+e()*2)}else if(o===12){t.scale(2,1),t.beginPath(),t.arc(0,0,120,0,7),t.fillStyle="#ebd69e",t.fill(),t.fillStyle="#32231d";for(let a=0;a<36;a++)t.fillRect(-2,-112,4,a%3===0?25:13),t.rotate(Math.PI/18);t.beginPath(),t.arc(0,0,13,0,7),t.fill(),t.rotate(.7),t.fillRect(-4,-88,8,100)}else if(o===13)t.fillStyle="#efd9a5",t.font="bold 102px Georgia, serif",t.fillText("H • M",0,-40),t.font="bold 50px Georgia, serif",t.fillText("N°  04 — SALT",0,55),t.strokeStyle=t.fillStyle,t.lineWidth=10,t.strokeRect(-245,-117,490,234);else if(o===14){t.fillStyle="#f0cc72";for(const a of[-185,-62,61,184])t.beginPath(),t.moveTo(a-52,110),t.lineTo(a+18,0),t.lineTo(a-52,-110),t.lineTo(a+5,-110),t.lineTo(a+75,0),t.lineTo(a+5,110),t.fill()}else{t.scale(2,1),t.strokeStyle=t.fillStyle=r,t.lineWidth=7,t.beginPath(),t.arc(0,0,92,0,7),t.stroke();for(let a=0;a<8;a++)t.beginPath(),t.moveTo(0,-123),t.lineTo(25,0),t.lineTo(0,-12),t.fill(),t.rotate(Math.PI/4)}t.restore()}const s=new Jl(i);return s.colorSpace=ln,s.anisotropy=4,s}const L1=`
  mat3 surfaceFrame(vec3 N, vec3 p, vec2 st) {
    vec3 dx = dFdx(p), dy = dFdy(p);
    vec2 a = dFdx(st), b = dFdy(st);
    vec3 x = cross(dy, N), y = cross(N, dx);
    vec3 T = x * a.x + y * b.x, B = x * a.y + y * b.y;
    float inv = inversesqrt(max(max(dot(T,T), dot(B,B)), 1.e-18));
    return mat3(T * inv, B * inv, N);
  }
`,I1=`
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
`,U1=`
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
`;function N1(i,t,e,n){const r=i==="causeway",s=i==="timber",o=i==="metal",a=!!t[i],l=new uf({specular:o?6447721:r?3159874:2237995,shininess:o?48:r?34:17,name:`Harbor / ${i}`});return l.customProgramCacheKey=()=>`quay-${i}-${n}`,l.defines={PORT_DETAIL:n,PORT_GLINTS:e.uHue.value.length},l.onBeforeCompile=c=>{Object.assign(c.uniforms,e,{uRelief:{value:t[i]},uBoard:{value:t.timber}}),c.vertexShader=`varying vec3 vPort; varying vec2 vCell; varying vec4 vEdge;
`+c.vertexShader.replace("#include <begin_vertex>",`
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
      ${s?"if (span.y > span.x) cell = cell.yx;":""}
      vCell = cell / ${s?"vec2(3.25, .96)":i==="slate"?"vec2(2.42,1.85)":"vec2(3.18,3.18)"};
      ${s?"vCell += fract(vec2(instanceMatrix[3].x * 3.71 + instanceMatrix[3].z * 1.87, instanceMatrix[3].y * 2.14 + instanceMatrix[3].x * 6.33 + instanceMatrix[3].z * .75));":""}
    `),c.fragmentShader=`
      varying vec3 vPort; varying vec2 vCell; varying vec4 vEdge;
      uniform sampler2D uGrain, uCache, uRelief, uBoard;
      uniform float uClock;
      uniform vec4 uShimmer[PORT_GLINTS];
      uniform vec3 uHue[PORT_GLINTS];
      ${L1}
    `+c.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      ${r?I1:`
        vec2 streak = vec2(vPort.x + vPort.z*.867, vPort.y + (vPort.z-vPort.x)*.39);
        float wear = texture2D(uGrain,streak * vec2(.054,.013)).r;
        float pock = texture2D(uGrain,streak * .205).r;
        float grime = texture2D(uGrain,streak * .004).r;
        float low = 1. - smoothstep(-.05,.82, vPort.y - .34*grime);
        float border = min(min(vEdge.x, vEdge.y), min(vEdge.z, vEdge.w));
        float rim = 1. - smoothstep(0.,.016, border);
        vec2 detailUV = vCell;
        ${a?`
          vec4 relief = texture2D(uRelief,detailUV);
          diffuseColor.rgb *= max(.03,relief.r * 1.85);
          ${s?"":"diffuseColor.rgb = mix(vec3(.033,.033,.032), diffuseColor.rgb, .47+.53*relief.a);"}
          vec2 slope = (relief.gb - .5) * ${s?".91":"1.34"};
        `:"vec2 slope = vec2(pock - .5, wear - .5)*.12;"}
        diffuseColor.rgb *= (.64 + wear * .31 + pock * .27 + grime * .16) * (1. - .47*low);
        diffuseColor.rgb += rim * (.002 + pock * .03);
        ${o?"diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.133,.049,.021),smoothstep(.75,.95,wear*.45+pock*.55)*.68);":""}
      `}
    `).replace("#include <normal_fragment_maps>",`
      normal = normalize(surfaceFrame(normal, -vViewPosition, detailUV) * vec3(slope,1.));
      ${r?"specularStrength *= (.25 + .74*wet) * cache.r;":"specularStrength *= .42 + wear * .82;"}
    `).replace("#include <opaque_fragment>",`${r?U1:""}
#include <opaque_fragment>`)},l}function F1(i){const t=new bn;return t.customProgramCacheKey=()=>"tide-well",t.onBeforeCompile=e=>{e.uniforms.uClock=i.uClock,e.uniforms.uGrain=i.uGrain,e.vertexShader=`varying vec2 vWell;
`+e.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vWell = position.xz;
    `),e.fragmentShader=`uniform sampler2D uGrain; uniform float uClock; varying vec2 vWell;
`+e.fragmentShader.replace("#include <opaque_fragment>",`
      float r = length(vWell);
      float a = atan(vWell.y,vWell.x) + r * 4. - uClock * 1.16;
      vec2 p = vec2(cos(a),sin(a))*r;
      float tide = texture2D(uGrain, p*.055 + uClock*.009).r;
      float curl = sin(r*23. + tide*3.7 + uClock*2.4) * .5 + .5;
      float vortex = .022 + smoothstep(.07,.85,r) * (.11 + .42*curl + .51*tide);
      float lip = smoothstep(.84,.94,r);
      outgoingLight *= vortex + .79*lip;
      #include <opaque_fragment>
    `)},t}function O1(i){const t=new bn;return t.customProgramCacheKey=()=>"leaded-panes",t.onBeforeCompile=e=>{e.uniforms.uGrain={value:i},e.vertexShader=`varying vec3 vPane;
`+e.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vPane = vec3(uv, instanceMatrix[3].x * 13. + instanceMatrix[3].z * 9.);
    `),e.fragmentShader=`uniform sampler2D uGrain; varying vec3 vPane;
`+e.fragmentShader.replace("#include <opaque_fragment>",`
      vec2 p = vPane.xy;
      float f = vPane.z;
      float dust = texture2D(uGrain,p * vec2(.35,.63) + f).r;
      float gauze = texture2D(uGrain,p * vec2(.051,.009) + f).r;
      float falloff = 1. - smoothstep(.09,.72,length(p - vec2(.48,.39)));
      float curtain = smoothstep(.47,.58, gauze*.3 + abs(p.x - .5));
      outgoingLight *= (.38 + .59 * falloff + .21*dust + .21*gauze) * (1. - .46*curtain);
      outgoingLight *= mix(vec3(1.,.56,.37),vec3(1.,1.08,1.32),falloff);
      #include <opaque_fragment>
    `)},t}function Al(i){const t=new bn({fog:!1});return t.customProgramCacheKey=()=>`shore-${i}`,t.onBeforeCompile=e=>{e.vertexShader=`varying vec2 vShore;
`+e.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      vShore = vec2(length(mvPosition.xyz), (modelMatrix * instanceMatrix * vec4(position,1.)).y);
    `),e.fragmentShader=`varying vec2 vShore;
`+e.fragmentShader.replace("#include <opaque_fragment>",`
      float h = vShore.y;
      float air = (1. - exp(-.000155 * vShore.x * vShore.x)) * (1. - smoothstep(1., 19., h)*.31);
      ${i?"air *= .73;":"outgoingLight *= .65 + .3*smoothstep(-1.,22.,h);"}
      outgoingLight = mix(outgoingLight,vec3(.047,.118,.16),air);
      #include <opaque_fragment>
    `)},t}function B1(i){const{texture:t,sample:e}=R1(),n={noise:t,enamel:D1()};for(const a of["timber","brick","slate","causeway"]){const l=a==="causeway"&&i===2?1024:i===0&&a==="slate"?256:512;n[a]=C1(a,l,e,i)}const r=[2,4,6][i],s={uClock:{value:0},uGrain:{value:t},uCache:{value:null},uShimmer:{value:Array.from({length:r},()=>new le)},uHue:{value:Array.from({length:r},()=>new N)}},o={shore:Al(!1),farLight:Al(!0),pane:O1(t),lit:new bn,well:F1(s),label:new bn({map:n.enamel,alphaTest:.38}),iron:new Zc,green:new Zc({side:un,vertexColors:!0})};for(const a of["timber","brick","slate","causeway","metal","stone"])o[a]=N1(a,n,s,i);return o.label.onBeforeCompile=a=>{a.vertexShader=`attribute float plate;
`+a.vertexShader.replace("#include <uv_vertex>",`
      #include <uv_vertex>
      vMapUv = (vec2(mod(plate,4.), 3. - floor(plate/4.)) + .011 + .978*uv) / 4.;
    `)},{materials:o,shared:s,bake(a,l){n.cache=P1(a,l,i),s.uCache.value=n.cache},dispose(){for(const a of Object.values(n))a.dispose();for(const a of Object.values(o))a.dispose()}}}const ee=Math.PI,Ns=ee*2,lh=ja.clamp,We=3423814,Ae=2370869,qr=6845560,vn=11233342,re=14000987,Qs=7688250,mr=4666927,z1=2248786,fi=16757559,Yr=4915155,ko=14558520,Ye=[-1,1];function cr(i,t){const e=i.batch.mesh;e.setColorAt(i.id,t),e.instanceColor.needsUpdate=!0}function oc(i,t,e,n,r=.024){for(let s=0;s<n;s++){const o=Ns*s/n;i.cyl("metal",re,Math.cos(o)*t,e,Math.sin(o)*t,r,r)}}function k1(i,t,e,n,r){i.cyl("metal",vn,t,e,n,.072,r);for(const s of Ye)i.cyl("metal",re,t,e+s*(r*.5-.086),n,.092,.086),i.cyl("metal",qr,t,e+s*(r*.5+.043),n,.046,.183)}function H1(i,t){const{animations:e}=i.port;i.box("metal",Ae,0,.106,0,1.36,.212,1.22),i.box("metal",re,0,.215,0,1.32,.04,1.18),i.box("metal",z1,0,.52,0,1.2,.596,1.012),i.cyl("metal",vn,0,.876,0,.451,.532);for(const x of[.798,1.079])i.cyl("metal",re,0,x,0,.482,.079);oc(i,.429,1.129,16);const n=[];for(const x of Ye){const p=i.at(0,0,0,x>0?0:ee);for(const M of Ye){const E=M*.479;p.box("metal",Ae,E,.519,.523,.076,.574,.058),p.cyl("metal",re,E,.662,.566,.031,.052,ee/2),p.cyl("metal",re,E,.351,.566,.031,.052,ee/2),k1(p,E,1.027,.352,.64),p.cyl("metal",vn,E*.77,1.475,.352,.048,.236,0,ee/2),p.piece("ball","metal",vn,E,1.475,.352,.055,.055,.055)}const f=p.pivot(-.187,.622,.607);n.push(f),f.piece("ring","metal",vn,0,0,0,.337,.337,.337),f.piece("hoop","metal",re,0,0,.032,.343,.343,.343);for(let M=0;M<4;M++)f.box("metal",re,0,0,0,.031,.651,.036,0,0,M*ee/4);for(let M=0;M<14;M++){const E=M*Ns/14;f.box("metal",qr,Math.sin(E)*.36,Math.cos(E)*.36,-.024,.048,.06,.046,0,0,-E)}f.cyl("metal",Ae,0,0,.024,.088,.094,ee/2),f.cyl("metal",re,0,0,.079,.046,.056,ee/2),f.cyl("metal",mr,0,-.271,.06,.029,.154,ee/2),p.cyl("metal",Ae,.267,.768,.535,.146,.123,ee/2),p.cyl("metal",re,.267,.768,.607,.132,.032,ee/2),p.sign(12,.267,.768,.627,.237,.237);for(let M=0;M<3;M++)p.box("metal",Ae,.282,.352+M*.069,.522,.251,.037,.059);p.cyl("metal",vn,.566,.771,0,.055,.775),p.piece("ring","metal",vn,.566,1.121,0,.21,.21,.21,0,ee/2)}const r=[],s=[];for(const[x,p,f]of[[1.175,.362,.099],[1.258,.425,.071],[1.972,.453,.084],[2.061,.351,.076]])i.cyl("metal",x===1.175||x===2.061?Ae:re,.001,x,0,p,f);for(let x=0;x<7;x++){const p=.305+.026*Math.cos((x-3)*.82);r.push(i.cyl("lit",fi,0,1.343+x*.09,0,p,.092)),s.push(i.cyl("lit",16768899,0,1.359+x*.09,0,p+.009,.021))}for(let x=0;x<8;x++){const p=i.at(0,0,0,Ns*(x+.5)/8);p.cyl("metal",Ae,0,1.621,.372,.022,.653),p.cyl("metal",re,0,1.354,.372,.031,.108)}i.piece("cone","metal",7754806,0,2.125,0,.421,.278,.421),i.cyl("metal",re,0,2.24,0,.065,.121),i.piece("ball","metal",re,0,2.308,0,.056,.057,.056);const o=[];for(let x=0;x<12;x++){const p=i.at(0,0,0,Ns*x/12);o.push(p.box("lit",5848866,0,.974,.454,.129,.052,.028))}const a=i.glow(0,1.632,0,3.92,fi,.68,t),l=i.light(0,1.861,0,fi,8,6.5,t),c=new Pt,u=new Pt,h=new Pt(6111268);let d=0,m=-1,g=NaN;e.push((x,p)=>{const f=lh(t.progress||0,0,1),M=t.sealed>0,E=t.done?14:M?13:Math.floor(f*12);if(m!==E){m=E,c.set(t.done?Yr:M?16729898:fi),u.set(t.done?12910576:M?16755808:16772012),a.color.copy(c),l.color.copy(c);for(const S of r)cr(S,c);for(const S of s)cr(S,u);for(let S=0;S<o.length;S++)cr(o[S],S<E?c:h)}if(t.done?d+=x*1.75:d=f*18.85,d!==g){for(const S of n)S.pose(0,0,0,0,0,d);g=d}const y=Math.sin(p*8+t.x)*.039+Math.sin(p*17-t.z)*.019;a.strength=(t.done?.84:.57+f*.21)+y,l.strength=(t.done?11.5:7.8+f*2.56)*(1+y)})}function V1(i,t,e){for(const[c,u,h]of[[.657,.048,.096],[.602,.128,.084],[.631,2.128,.106],[.578,2.249,.148]])i.cyl("metal",u<1?Ae:6697273,0,u,0,c,h);oc(i,.554,.171,12);for(const c of[.176,2.186])i.piece("hoop","lit",ko,0,c,0,.473,.473,.473,ee/2);for(let c=0;c<4;c++){const u=i.at(0,0,0,c*ee/2);u.box("metal",Ae,.431,1.128,.431,.097,2.108,.097);for(const h of[.273,.543,1.677,2.04])u.cyl("metal",9918532,.431,h,.431,.086,.099);e(u,0,1.635,.431,.422,.496,.057,.053,"metal",Ae,5);for(const h of Ye)u.beam("metal",We,[h*.411,.293,.431],[h*.246,.585,.489],.038),u.piece("cone","metal",6697273,h*.246,.679,.489,.065,.237,.065),u.box("metal",6697273,h*.344,1.017,.449,.034,1.756,.034);u.piece("cone","metal",We,.431,2.326,.431,.115,.53,.115),u.beam("metal",9458237,[.431,2.28,.431],[0,2.923,0],.072),u.box("metal",Ae,0,2.135,.633,.267,.267,.066,0,0,ee/4),u.box("lit",ko,0,2.136,.671,.137,.137,.048,0,0,ee/4),u.piece("ring","metal",re,0,1.961,.618,.084,.094,.084);for(let h=0;h<5;h++)u.piece("link","metal",9859670,.479,1.878-h*.101,.479,.032,.072,.039,0,h%2*ee/2);u.piece("chip","lit",13445684,.479,1.33,.479,.039,.095,.039)}i.piece("cone","metal",4862518,0,2.551,0,.588,.539,.588),i.piece("ring","metal",10512712,0,2.894,0,.176,.201,.176),i.piece("chip","lit",16726336,0,2.879,0,.068,.123,.068);const r=i.pivot(0,1.146,0);for(let c=0;c<3;c++)r.piece("hoop","lit",ko,0,c*.37-.37,0,.504,.504,.504,ee/2+.17*(c-1),ee*c/3);const s=i.glow(0,1.333,.024,3.07,16720950,.28,t),o=i.glow(0,2.875,.013,1.23,16725060,.56,t),a=i.light(0,1.56,0,16723770,2.71,4.12,t);let l;i.port.animations.push((c,u)=>{const h=t.occupant>=0;(h||h!==l)&&r.pose(0,Math.sin(u*2)*.128,0,0,u,0,h),l=h;const d=.91+.085*Math.sin(u*(h?6:2.6)+t.x);s.strength=d*(h?.53:.24),o.strength=d*(h?.89:.53),a.strength=d*(h?6.6:2.71)})}function G1(i,t,e){const n=t.w/2,r=n-.329;for(const m of Ye){const g=r*m;i.box("brick",8932666,g,2.027,0,.657,4.054,.788);for(const x of[.172,.55,3.39,3.81,4.05])i.box("stone",7959140,g,x,0,.761,.186,.917);i.piece("roof","metal",We,g,4.52,0,.489,.799,.536),i.piece("cone","metal",re,g,4.978,0,.116,.518,.116);for(const x of Ye){const p=i.at(g,0,x*.425,x<0?ee:0);p.box("metal",We,0,1.37,0,.439,.819,.14),p.box("metal",re,0,1.37,.081,.374,.692,.061),p.box("metal",Ae,0,1.34,.126,.12,.501,.034),p.cyl("metal",vn,0,1.281,.214,.043,.262,ee/2),p.piece("ball","metal",9519414,0,1.281,.356,.079,.079,.079),p.box("metal",We,0,2.753,.024,.271,.532,.127),p.cyl("lit",16762231,0,2.771,.191,.116,.348),p.piece("cone","metal",We,0,3.01,.191,.181,.167,.181),p.glow(0,2.77,.21,1.84,16757849,.52)}i.light(g,2.49,.788,16758115,4.67,5)}i.box("metal",We,0,3.47,0,t.w-.69,.397,.585),e(i,0,3.655,0,r,1.21,.137,.312,"metal",We,9);for(let m=-8;m<=8;m++){const g=m*.251,x=Math.sqrt(1-Math.abs(g)/r)*1.21;i.box("metal",We,g,3.544+x/2,0,.041,x+.13,.041)}const s=t.w-1.33;for(const m of Ye){const g=m*(s/2+.061);i.box("metal",Ae,g,3.476,-.132,.118,6.91,.143),i.box("metal",qr,g,5.437,.041,.066,2.854,.064),i.beam("metal",We,[g,5.793,-.119],[g-m*.913,6.707,-.119],.093),i.piece("ring","metal",re,g,6.668,.08,.263,.263,.263);for(let x=0;x<4;x++)i.box("metal",re,g,6.668,.08,.035,.527,.05,0,0,x*ee/4);i.cyl("metal",vn,g,6.668,.112,.089,.151,ee/2)}i.box("metal",We,0,6.72,-.166,t.w-.94,.157,.186),i.box("metal",We,0,6.923,-.166,t.w-.75,.074,.205);const o=i.pivot(0,0,0);for(let m=0;m<15;m++){const g=s*(m-7)/15;o.box("metal",We,g,1.725,0,.081,3.45,.095),o.box("timber",m%2?mr:Qs,g,.489,0,s/15-.011,.944,.097),o.piece("cone","metal",re,g,3.114,0,.085,.284,.085)}for(const m of[.117,.92,1.913,2.782])o.box("metal",Ae,0,m,0,s,.135,.179);for(const m of Ye)o.beam("metal",We,[0,.867,.061],[m*s/2,2.749,.061],.092),o.cyl("metal",qr,(s/2+.034)*m,1.708,0,.059,3.416);const a=[];for(const m of Ye){const g=i.at(0,0,0,m<0?ee:0);g.box("metal",re,0,3.667,.259,2.66,.599,.115),g.sign(t.z<0?5:6,0,3.667,.331,2.558,.53);for(let x=-2;x<=2;x++)a.push(g.box("lit",5782049,x*.497,3.256,.322,.434,.097,.098))}const l=i.glow(0,3.26,.51,4.45,Yr,0,t),c=new Pt,u=new Pt(5715497);let h=-1,d=-1;i.port.animations.push((m,g)=>{const x=t.done?1:lh(t.progress||0,0,1);d!==x&&o.pose(0,x*3.42,0),d=x;const p=t.done?7:t.active?1+Math.floor(x*5):0;if(h!==p){h=p,c.set(t.done?Yr:fi);for(let f=0;f<a.length;f++)cr(a[f],f%5<p?c:u);l.color.copy(c)}l.strength=t.done?.64:t.active?.314+.066*Math.sin(g*3):0})}function W1(i,t){i.cyl("metal",Ae,0,.021,0,.849,.042),i.cyl("metal",qr,0,.051,0,.821,.054);const e=i.cyl("well",793374,0,.083,0,.693,.012);oc(i,.772,.083,20,.031),i.piece("hoop","metal",re,0,.089,0,.693,.693,.693,ee/2);const n=i.pivot(0,.127,-.684);n.cyl("metal",3622729,0,0,.684,.671,.079),n.piece("hoop","metal",vn,0,-.043,.684,.581,.581,.581,ee/2);for(let l=0;l<4;l++)n.box("metal",Ae,0,-.061,.684,.038,.041,1.147,0,ee/4*l);n.cyl("metal",re,0,-.084,.684,.118,.035);for(const l of Ye)i.cyl("metal",vn,l*.228,.1,-.657,.077,.195,0,ee/2);for(let l=-3;l<=3;l++){const c=l*.163;n.box("metal",Ae,c,.047,.684,.065,.031,2*Math.sqrt(.607**2-c**2))}n.piece("ring","metal",re,0,.095,1.025,.137,.137,.137,ee/2);const r=i.glow(0,.317,0,3.54,Yr,0,t),s=i.light(0,.782,0,Yr,0,3.63,t),o=new Pt;let a;i.port.animations.push((l,c)=>{const u=!!t.active;a!==u&&(n.pose(0,0,0,u?-1.69:0),cr(e,o.set(u?3525027:793374)),a=u),r.strength=u?.52+.086*Math.sin(c*2.5):0,s.strength=u?6:0})}function X1(i,t){i.box("timber",3943719,0,.244,0,1.138,.461,.735),i.box("metal",Ae,0,.473,0,1.112,.02,.708);const e=i.pivot(0,.495,-.374);for(const o of Ye)i.box("metal",re,0,.452,o*.382,1.18,.065,.038),i.box("metal",re,0,.063,o*.38,1.192,.073,.039),i.box("metal",vn,.452*o,.247,0,.09,.477,.795),i.piece("ring","metal",re,.578*o,.242,0,.097,.088,.112,0,ee/2),e.box("metal",re,.452*o,.088,.374,.091,.213,.792),e.box("metal",re,0,.088,.374+o*.376,1.152,.134,.039);e.box("timber",Qs,0,.079,.374,1.153,.185,.746),e.box("metal",re,0,.069,.748,.19,.232,.074),e.box("metal",Ae,0,.023,.792,.068,.079,.017),e.at(0,.182,.374,0,-ee/2).sign(15,0,0,0,.435,.435);const n=i.box("lit",fi,0,.358,.401,.161,.109,.044),r=i.glow(0,.394,.423,1.042,fi,.34,t);let s;i.port.animations.push(()=>{const o=!!t.used;o!==s&&(s=o,e.pose(0,0,0,o?-1.803:0),cr(n,new Pt(o?5521973:fi)),r.strength=o?0:.34)})}function q1(i){i.box("timber",3557444,0,1.108,0,1.246,2.216,1.016);for(const e of[.137,2.163])i.box("timber",mr,0,e,0,1.315,.184,1.123);i.box("metal",5399396,0,2.285,0,1.338,.086,1.131);for(const e of Ye){const n=e*.299;i.box("timber",3496026,n,1.134,.509,.568,1.888,.073);for(const r of Ye)i.box("timber",5862769,n+r*.249,1.155,.552,.054,1.803,.048);for(const r of[.309,1.519,1.97])i.box("timber",4810083,n,r,.564,.541,.097,.036);i.box("metal",Ae,n,1.746,.556,.392,.335,.03);for(let r=0;r<5;r++)i.box("metal",3496026,n,1.609+r*.066,.582,.414,.045,.051,.48);i.box("metal",re,e*.135,1.051,.58,.103,.273,.037),i.cyl("metal",re,e*.135,1.092,.638,.027,.187);for(const r of[.524,1.423,1.872])i.box("metal",We,e*.581,r,.566,.139,.087,.054);for(const r of[-.436,.436])i.box("timber",mr,e*.622,1.116,r,.045,1.987,.092)}i.sign(15,0,2.161,.567,.19,.19)}function Y1(i,t,e){const n=Math.max(t.w,t.d);i.box("brick",8998461,0,.43,0,n-.04,.86,.377),i.box("stone",9406587,0,.882,0,n,.138,.468),i.box("timber",10648148,0,.971,0,n,.081,.48);for(const r of Ye){const s=r*(n/2-.166);i.box("timber",mr,s,1.338,0,.248,2.675,.442);for(const o of[.397,1.127,2.239])i.box("metal",We,s,o,0,.27,.097,.466);i.beam("timber",Qs,[s,2.068,0],[s-r*.461,2.633,0],.105,.138),i.box("metal",re,r*.961,.977,0,.094,.1,.503),i.box("lit",12682811,r*1.189,.884,0,.174,.052,.487)}i.box("timber",mr,0,2.693,0,n,.168,.317),e(i,0,2.442,0,n/2-.214,.286,.06,.072,"metal",re,5)}function j1(i,t){const e=Math.max(t.w,t.d),n=i.pivot(0,0,0),r=[2713991,3177376,3438746,2582153];for(let o=0;o<4;o++)n.box("timber",r[o],0,(o-1.5)*.244,0,e-.031,.234,.126);for(const o of Ye){const a=n.at(0,0,0,o<0?ee:0);for(const l of Ye){const c=l*(e/2-.326);a.box("timber",8801075,c,0,.121,.202,1.013,.108);for(const u of[-.37,.37])a.box("metal",re,c,u,.195,.224,.117,.051),a.cyl("metal",Ae,c,u,.222,.034,.027,ee/2);a.box("timber",14395465,l*(e/2-.623),0,.074,.103,.967,.022,0,0,-.293)}a.sign(14,0,0,.082,1.284,.489),a.beam("timber",Qs,[-1.269,-.408,.124],[1.27,.417,.124],.077,.076)}let s=-1;i.port.animations.push(()=>{const o=t.broken?2:t.used?1:0;o!==s&&(s=o,o===0?n.pose(.534-e/2,e/2+.016,0,0,0,ee/2-.051):n.pose(0,.517,0,0,0,0,o!==2))})}function $1(i,t,e){const n={lamp:H1,shrine:V1,gate:G1,hatch:W1,chest:X1,locker:q1,window:Y1,pallet:j1};for(const r of t){const s=r.axis==="z"?-ee/2:r.kind==="gate"&&r.z>0?ee:0;n[r.kind]?.(i.at(r.x,0,r.z,s),r,e)}}const ac=`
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
`,hh="const vec3 moonDir = normalize(vec3(-.38, .335, -1.));",K1=`
  varying vec3 vRay;
  void main() {
    vRay = position;
    gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.);
    gl_Position.z = gl_Position.w;
  }
`,Z1=`
  ${ac}
  ${hh}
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
`,J1=`
  uniform float uClock;
  varying vec3 vWater;
  void main() {
    vWater = (modelMatrix * vec4(position, 1.)).xyz;
    vWater.y += sin(vWater.x*.92 + vWater.z*.47 + uClock * 1.36)*.055
                + sin(vWater.z*1.34 - vWater.x*.38 - uClock * 1.64)*.087;
    gl_Position = projectionMatrix * viewMatrix * vec4(vWater,1.);
  }
`,Q1=`
  ${ac}
  ${hh}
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
`,tg=`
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
`,eg=`
  varying float vLength;
  varying vec3 vNormal;
  varying vec3 vEye;
  void main() {
    float edge = max(0., dot(normalize(vEye),normalize(vNormal)));
    float power = pow(edge, .75) * pow(max(0., 1.-vLength), 1.69);
    gl_FragColor = vec4(.99,.876,.658,power*.257);
    #include <colorspace_fragment>
  }
`,ng=`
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
`,ig=`
  ${ac}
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
`;function Ho(i,t,e,n){const r=new gf,s=new ti;r.index=s.index,r.setAttribute("position",s.getAttribute("position")),r.setAttribute("uv",s.getAttribute("uv")),r.instanceCount=e.length;const o=new ar(new Float32Array(3*e.length),3),a=new ar(new Float32Array(2*e.length),2),l=new ar(new Float32Array(4*e.length),4);e.forEach((h,d)=>{o.setXYZ(d,h.position.x,h.position.y,h.position.z),a.setXY(d,h.size,h.height||h.size),l.setXYZW(d,h.color.r,h.color.g,h.color.b,h.strength)}),r.setAttribute("center",o),r.setAttribute("span",a),r.setAttribute("hue",l);const c=new Ln({defines:{[n]:1},uniforms:t,transparent:!0,depthWrite:!1,blending:n==="LIGHT"?pi:Ii,vertexShader:ng,fragmentShader:ig}),u=new Ne(r,c);return u.name=`Haze / ${n}`,u.frustumCulled=!1,u.renderOrder=n==="LIGHT"?4:1,i.add(u),{mat:c,hue:l}}const rg=`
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
`,sg=`
  varying float vOpacity;
  void main() {
    gl_FragColor = vec4(.409,.654,.78,.37 * vOpacity);
    #include <colorspace_fragment>
  }
`;function og(i,t){const{root:e,rand:n,quality:r}=i,s=[420,920,1480][r],o=new Float32Array(s*6),a=new Float32Array(s*2);for(let h=0;h<s;h++){const d=n()*24,m=n()*15,g=n()*24;o.set([d,m,g,d,m,g],h*6),a[h*2+1]=1}const l=new Te;l.setAttribute("position",new ke(o,3)),l.setAttribute("end",new ke(a,1));const c=new Ln({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:rg,fragmentShader:sg}),u=new cf(l,c);return u.name="Drizzle",u.frustumCulled=!1,u.renderOrder=5,e.add(u),c}function ag(i,t,e){const{root:n,quality:r,rand:s,smoke:o,halos:a}=i,l=[];function c(y,S,T){const b=new Ln({uniforms:t,...T}),A=new Ne(S,b);return l.push(b),A.name=y,n.add(A),A}t.uBeacon={value:e};const u=c("Moon & stratus",new $s(1,32,20),{vertexShader:K1,fragmentShader:Z1,side:tn,depthWrite:!1});u.frustumCulled=!1,u.renderOrder=12;const h=[52,80,120][r],d=c("Tidal basin",new ti(270,270,h,h),{vertexShader:J1,fragmentShader:Q1});d.rotation.x=-Math.PI/2,d.position.y=-1.47;const m=new Nn(.86,8.53,78,32,1,!0).translate(0,-39,0),g=c("Revolving beacon",m,{vertexShader:tg,fragmentShader:eg,transparent:!0,depthWrite:!1,blending:pi});g.position.copy(e),g.renderOrder=2;const x=Ho(n,t,a,"LIGHT"),p=[];for(const y of o)for(let S=0;S<5;++S)p.push({position:y,color:new Pt(2109754),size:2.34,strength:s()});const f=[];for(let y=0;y<42;y++){const S=y*2.4,T=y<25,b=T?40+s()*17:s()*32,A=new N(Math.cos(S)*b,T?1.5+s()*2.8:.38+s()*.66,Math.sin(S)*b);f.push({position:A,color:new Pt(8168370),size:T?38:9+s()*8,height:T?13:2.15,strength:T?.39:.142})}r&&p.length&&l.push(Ho(n,t,p,"SMOKE").mat),l.push(x.mat,Ho(n,t,f,"BANK").mat,og(i,t));const M=new N(0,-1,0),E=new N;return{update(y){const S=y*.248-.59;E.set(Math.sin(S),-.101,Math.cos(S)).normalize(),g.quaternion.setFromUnitVectors(M,E);for(let T=0;T<a.length;T++){const b=a[T];b.object&&x.hue.setXYZW(T,b.color.r,b.color.g,b.color.b,b.strength)}x.hue.needsUpdate=!0},dispose(){for(const y of l)y.dispose()}}}const he=Math.PI,Ba=2*he,cg=new N(0,1,0),Re=3752263,Jn=11961159,yn=3616040,Ui=[8805699,7426877,9860439,8939339,6310461,7754554],lr=[7762798,7498594,8487290,6382950],Li=[10113857,8471863,8803395,7685689,9850425];function lg(){const i=[[-8.5,1.31,.66],[-7.6,1.97,.47],[-5.2,2.24,.19],[-2.5,2.3,.03],[1,2.32,0],[4.2,2.11,.069],[6,1.81,.23],[7.83,1.14,.46],[9.26,.035,.99]],t=[],e=[];for(const[s,o,a]of i)for(const[l,c]of[[0,1],[-.56,1.017],[-1.61,.828],[-2.14,.27],[-2.14,-.27],[-1.61,-.828],[-.56,-1.017],[0,-1]])t.push(s,a+l,o*c);for(let s=0;s<i.length-1;s++)for(let o=0;o<8;o++){const a=s*8+o,l=s*8+(o+1)%8;e.push(a,l,a+8,l,l+8,a+8)}const n=(i.length-1)*8;for(let s=1;s<7;s++)e.push(0,s+1,s,n,n+s,n+s+1);const r=new Te;return r.setAttribute("position",new ue(t,3)),r.setIndex(e),r.computeVertexNormals(),r}function hg(i){const t=i===0?10:16;return{block:new _r,pipe:new Nn(1,1,1,t),rod:new Nn(1,1,1,i===0?5:7),rope:new Nn(1,1,1,5,1,!0),cone:new Nn(.015,1,1,t),roof:new Nn(0,1,1,4).rotateY(he/4).scale(Math.SQRT2,1,Math.SQRT2),taper:new Nn(.63,1,1,t),ring:new Or(1,.105,6,t+4),hoop:new Or(1,.044,5,t+6),ball:new $s(1,t,8),chip:new tc(1,0),link:new Or(1,.137,4,9),hull:lg(),sign:new ti,gable:new Nn(1,1,1,3).rotateX(-he/2).scale(1/Math.sqrt(3),2/3,1).translate(0,-1/6,0)}}class Vs{constructor(t,e=new Vt,n=null){this.port=t,this.basis=e,this.joint=n}at(t,e,n,r=0,s=0,o=0){const a=new Vt().makeRotationFromEuler(new Ke(s,r,o,"YXZ"));return a.setPosition(t,e,n),new Vs(this.port,this.basis.clone().multiply(a),this.joint)}world(t,e,n){return new N(t,e,n).applyMatrix4(this.basis)}pivot(t,e,n){const r=this.at(t,e,n).basis,s=[],o=new Vs(this.port,new Vt,s),a=new Vt,l=new Ke(0,0,0,"YXZ"),c=new Vt;return o.pose=(u,h,d,m=0,g=0,x=0,p=!0)=>{a.makeRotationFromEuler(l.set(m,g,x)).setPosition(u,h,d),p||a.makeTranslation(0,-100,0),a.premultiply(r);for(const f of s){const M=f.batch.mesh;M.setMatrixAt(f.id,c.multiplyMatrices(a,f.matrix)),M.instanceMatrix.needsUpdate=!0}},o}piece(t,e,n,r,s,o,a,l,c,u=0,h=0,d=0,m){const g=new Vt().makeRotationFromEuler(new Ke(u,h,d,"YXZ"));return g.scale(new N(a,l,c)).setPosition(r,s,o).premultiply(this.basis),this.add(t,e,n,g,m)}add(t,e,n,r,s){const{batches:o}=this.port,a=t==="block"&&["timber","stone","metal","shore"].includes(e)||["pipe","rod","ring","link"].includes(t)&&e==="metal"||t==="chip"&&e==="stone",l=(r.elements[12]<0?1:0)+(r.elements[14]<0?2:0),c=`${e}:${t}`+(this.joint?":joint":a?`:${l}`:"");o.has(c)||o.set(c,{shape:t,finish:e,entries:[],animated:!1});const u=o.get(c),h={matrix:r,color:n,plate:s,batch:u,id:u.entries.length};return u.entries.push(h),this.joint&&(this.joint.push(h),u.animated=!0),h}box(t,e,n,r,s,o,a,l,c,u,h){return this.piece("block",t,e,n,r,s,o,a,l,c,u,h)}cyl(t,e,n,r,s,o,a,l,c){return this.piece(o<.081?"rod":"pipe",t,e,n,r,s,o,a,o,l,0,c)}beam(t,e,n,r,s,o=s,a=!1){const l=new N(r[0]-n[0],r[1]-n[1],r[2]-n[2]),c=l.length();if(c<1e-4)return;const u=new Bn().setFromUnitVectors(cg,l.normalize()),h=new Vt().makeRotationFromQuaternion(u);return h.scale(new N(s,c,o)),h.setPosition((n[0]+r[0])/2,(n[1]+r[1])/2,(n[2]+r[2])/2),this.add(a?"rope":"block",t,e,h.premultiply(this.basis))}sign(t,e,n,r,s,o,a=16777215){return this.piece("sign","label",a,e,n,r,s,o,1,0,0,0,t)}glow(t,e,n,r,s,o,a=null){const l={position:this.world(t,e,n),size:r,color:new Pt(s),strength:o,object:a};return this.port.halos.push(l),l}light(t,e,n,r,s,o,a=null){const l={position:this.world(t,e,n),color:new Pt(r),strength:s,radius:o,object:a};return this.port.lights.push(l),l}}function ug(i,t,e){const n=new Pt;for(const[r,s]of i.batches){const{shape:o,finish:a,entries:l}=s,c=a==="label"?t[o].clone():t[o];a==="label"&&c.setAttribute("plate",new ar(Float32Array.from(l,h=>h.plate),1));const u=new Kl(c,e[a],l.length);u.name=`Quay / ${r}`,s.mesh=u,s.animated&&u.instanceMatrix.setUsage(au);for(const h of l)u.setMatrixAt(h.id,h.matrix),u.setColorAt(h.id,n.set(h.color));u.receiveShadow=i.quality>0&&!["shore","farLight","lit","label","pane","well"].includes(a),u.castShadow=u.receiveShadow&&["block","roof","gable","pipe","taper"].includes(o),s.animated&&(u.boundingSphere=new In(new N,51)),u.matrixAutoUpdate=!1,i.root.add(u),l.length=0}}function cc(i,t,e,n,r,s,o,a,l,c,u=6){for(const h of[-1,1]){let d=[t+r*h,e,n];for(let m=1;m<=u;m++){const g=m/u,x=[t+h*r*(1-g*g),e+s*(g*1.32-.32*g*g),n];i.beam(l,c,d,x,o,a),d=x}}}function za(i,t,e,n){const r=i.at(t,e,n);r.box("metal",Re,0,.43,.26,.055,.074,.58),r.beam("metal",Re,[0,.15,.01],[0,.43,.42],.044),r.cyl("metal",Jn,0,.33,.48,.034,.25),r.piece("cone","metal",Re,0,.239,.48,.235,.17,.235),r.cyl("metal",Jn,0,-.217,.48,.16,.075),r.cyl("lit",16765569,0,-.009,.48,.14,.36);for(let s=0;s<4;s++){const o=s*he/2+he/4;r.box("metal",Re,.143*Math.cos(o),-.005,.48+.143*Math.sin(o),.025,.384,.025)}r.glow(0,0,.5,2.35,16751170,.52),r.light(0,-.17,.67,16753499,5.1,5.5)}function fg(i,t,e,n){const{rand:r,pick:s}=i.port,o=Math.max(2,Math.round(t/3)),a=t/o,l=s(Li),c=n-.47;i.box("brick",l,0,c/2,0,t-.06,c,e-.16),i.box("stone",s(lr),0,.16,0,t-.02,.32,e-.07);for(let d=0;d<=o;d++){const m=-.5*(t-.46)+(t-.46)*d/o;i.box("brick",s(Li),m,(n-.08)/2,0,.431,n-.08,e);for(const g of[.24,n-.32,n-.09])i.box("stone",s(lr),m,g,0,.49,.151,e+.048);for(const g of[-1,1])i.box("metal",Re,m,1.68,g*(e/2+.01),.225,.222,.031,0,0,he/4),i.box("metal",Jn,m,1.68,g*(e/2+.031),.059,.059,.04)}const u=Math.round(t/.355),h=(t-.13)/u;for(let d=0;d<u;d++){const m=-t/2+.065+(d+.5)*h,g=Math.sin(d*.74+a)+r()>.9,x=g?1:2;for(let p=0;p<x;p++)i.box("stone",s(Li),m,c+.083+.17*p,0,h-.009,.163,e-.14+r()*.04,(r()-.5)*.05,(r()-.5)*.074);!g&&r()<.86&&i.box("stone",s(lr),m,c+.39,0,h-.006,.1,e-.048)}for(const d of[-1,1]){const m=i.at(0,0,d*(e/2-.077),d<0?he:0);for(let g=0;g<o;g++){const x=-t/2+a*(g+.5);cc(m,x,1.58,0,(a-.54)/2,.74,.088,.063,"stone",7948604);for(let p=0;p<8;p++){const f=x+(r()-.5)*(a-.97),M=.39+r()*1.97;m.box("stone",s(Li),f,M,.009,.08+r()*.18,.034,.034,0,0,r()*.3)}}}}function dg(i,t,e,n){const{rand:r,pick:s}=i.port,o=Math.ceil(t/.205);for(let l=0;l<o;l++){const c=n-r()*.15-(r()>.89?r()*.35:0),u=t*((l+.5)/o-.5);i.box("timber",s(Ui),u,c/2,(r()-.5)*.023,t/o-.009,c,.135,0,0,(r()-.5)*.013)}const a=Math.ceil(t/2.75);for(let l=0;l<=a;l++){const c=(l/a-.5)*(t-.2);i.box("timber",yn,c,n/2,0,.195,n+.11,e-.056);for(const u of[.25,n-.12])i.box("metal",Re,c,u,0,.207,.12,e-.03)}for(const l of[-1,1]){const c=i.at(0,0,0,l<0?he:0);for(const u of[.44,1.94])c.box("timber",s(Ui),0,u,.124,t-.06,.174,.09);for(let u=0;u<a;u++){const h=t*(u/a-.5)+.14,d=h+t/a-.28,m=u%2?1.89:.49,g=2.38-m;c.beam("timber",s(Ui),[h,m,.173],[d,g,.173],.16,.085);for(const[x,p]of[[h,m],[d,g]])c.box("metal",Re,x,p,.217,.12,.123,.03),c.cyl("metal",10261632,x,p,.236,.026,.025,he/2)}}}function Vo(i,t,e,n,r){const{pick:s}=i.port,o=s(Ui),a=s(Ui);i.box("timber",a,0,e/2,0,t-.13,e-.09,n-.13);for(let l=0;l<4;l++){const c=i.at(0,0,0,he/2*l),u=l%2?n:t,h=(l%2?t:n)/2-.043;for(const d of[.072,e-.072])c.box("timber",o,0,d,h,u-.06,.126,.074);for(const d of[-1,1]){const m=(u/2-.097)*d;c.box("timber",o,m,e/2,h,.127,e-.22,.077);for(const g of[.117,e-.117])c.box("metal",Re,m,g,h+.043,.157,.103,.026)}r&&l%2===0?c.sign(13,0,e*.52,h-.019,u*.55,Math.min(.36,.5*e),11377266):c.beam("timber",o,[-u/2+.158,.135,h],[u/2-.158,e-.135,h],.114,.063)}for(const l of[-.36,.36])i.box("metal",Re,l*t,e-.037,0,.056,.069,n-.06)}function pg(i,t,e,n){const{rand:r}=i.port,s=Math.round(t/1.34),o=Math.round(e/1.4);for(let a=0;a<s;a++)for(let l=0;l<o;l++){const c=(a+l)%2===0,u=n-(c?0:r()*.35),h=t*((a+.5)/s-.5),d=e*((l+.5)/o-.5),m=i.at(h,0,d,(r()-.5)*.04);c?(Vo(m,t/s-.02,.52*u,e/o-.02,r()>.55),Vo(m.at(0,.52*u,0,(r()-.5)*.1),t/s-.084,.48*u,e/o-.084,r()>.35)):Vo(m,t/s-.035,u,e/o-.035,!1)}}function Go(i,t,e,n,r){const s=i.at(t,e,.034),o=8552827;s.box("metal",1450795,0,0,0,.98,n+.11,.086),s.box("pane",r?15773025:2113364,0,0,.048,.814,n-.086,.02);for(const a of[-1,1])s.box("stone",o,a*.477,0,.078,.092,n+.1,.12),s.box("stone",o,0,a*(n/2+.036),.082,1.19,.11,.19);for(let a=-1;a<=1;a++)s.box("timber",yn,.22*a,0,.079,.037,n,.057);for(const a of[-1,1])s.box("timber",yn,0,a*n/6,.08,.884,.044,.051);cc(s,0,n/2+.025,.055,.505,.38,.101,.126,"stone",8869446,4),s.box("stone",o,0,n/2+.386,.086,.16,.204,.169,0,0,he/4),r&&s.glow(0,0,.175,2.6,16754003,.16)}function mg(i,t,e,n,r){const{pick:s,rand:o}=i.port,a=s(Li),l=Math.min(2.96,e*.42),c=Math.atan2(l,e/2);i.box("brick",a,0,n/2,0,t,n,e),i.box("stone",6448489,0,.275,0,t+.088,.55,e+.088);const u=Math.min(3.05,n*.52);for(const m of[.51,u,n-.1])i.box("stone",9865593,0,m,0,t+.16,.12,e+.166);i.piece("gable","stone",6111285,0,n+l*.5,0,e,l,t,0,he/2);const h=Math.hypot(l,e/2);for(const m of[-1,1]){const g=i.at(0,n+l/2,e*.25*m,m<0?he:0,c);g.box("slate",4412771,0,0,0,t+.46,.154,h+.48);for(let p=-2;p<=2;p++)g.box("metal",Re,p*t/4,.08,0,.059,.056,h+.42);const x=i.at(0,0,m*e/2,m<0?he:0);x.box("timber",yn,0,n-.13,.187,t+.48,.24,.19);for(let p=0;p<=10;p++)x.box("timber",yn,t*(p/10-.5),n-.34,.12,.09,.27,.19,-.42);x.cyl("metal",Re,t/2-.32,n/2,.142,.068,n);for(const p of[.43,2.45,n-.56])x.cyl("metal",Jn,t/2-.32,p,.142,.085,.093)}i.box("metal",Re,0,n+l+.068,0,t+.65,.165,.28);const d=i.at(t*(.19+o()*.16),n,e*.165);d.box("brick",s(Li),0,l*.56,0,.82,l*1.12,.76),d.box("stone",7959925,0,l*1.12,0,1,.25,.92);for(const m of[-.2,.2])d.cyl("stone",8409920,m,l*1.12+.3,0,.153,.53),d.cyl("stone",4800829,m,l*1.12+.53,0,.178,.108);i.port.smoke.push(d.world(0,l*1.12+.62,0));for(let m=0;m<4;m++){const g=m%2?e:t,x=m%2?t:e,p=i.at(0,0,0,m*he/2).at(0,0,x/2),f=m%2===0;for(const E of[-1,1]){for(let y=0;y<Math.floor(n/.34);y++){const S=(y+m)%2?.164:.348;p.box("stone",s(lr),E*(g/2-S/2+.05),y*.34+.17,.016,S,.327,.105)}Go(p,E*g*.312,1.53,1.44,o()>.49)}if(f){p.box("timber",4666156,0,1.18,.044,1.72,2.36,.11);for(let E=0;E<10;E++)p.box("timber",s([3818046,4670523,4278592]),(E-4.5)*.149,1.12,.122,.143,2.22,.07);for(const E of[-1,1]){p.box("stone",7563876,E*.861,1.19,.085,.19,2.38,.186);for(const y of[.32,1.86])p.box("metal",Re,E*.6,y,.182,.52,.082,.053);p.cyl("metal",Jn,E*.119,1.07,.217,.061,.063,he/2),p.piece("ring","metal",Jn,E*.119,1,.245,.078,.078,.078)}p.box("timber",yn,0,2.535,.144,2.31,.557,.23),p.sign(r%5,0,2.536,.264,2.2,.488),za(p,-1.052,2.19,.126)}else{Go(p,0,1.53,1.44,o()>.6),p.piece("ring","stone",10258804,0,n+l*.35,.049,.537,.537,.537),p.cyl("lit",11894084,0,n+l*.35,.024,.49,.056,he/2);for(let E=0;E<4;E++)p.box("metal",Re,0,n+l*.35,.09,.046,.953,.055,0,0,E*he/4);for(const E of[-1,1])p.beam("timber",yn,[0,n+l,.216],[E*(g/2+.24),n-.214,.216],.175,.145),p.box("timber",yn,E*.918,n+l*.26,.092,.117,l*.56,.13)}const M=n-u-.93;for(let E=-1;E<=1;E++)Go(p,E*g*.302,(n+u)/2-.09,Math.min(1.88,M),o()>.49)}}function gg(i,t,e){const{rand:n,pick:r,quality:s}=i.port,o=new Ne(new ti(64.36,64.36),e.materials.causeway);o.rotation.x=-he/2,o.receiveShadow=s>0,o.name="Wet setts & pier",i.port.root.add(o),i.box("stone",Re,0,-1.07,0,57,2,57);for(let M=0;M<4;M++){const E=i.at(0,0,0,M*he/2);for(let y=0;y<56;y++)E.box("stone",r(lr),y-27.5,-.059,27.815,.987,.156,.278);for(const y of[28.36,31.95])E.box("timber",yn,0,-.274,y,64.35,.486,.385);for(let y=0;y<32;y++){const S=2*y-31;if(E.box("timber",r(Ui),S,-.25,30.02,.218,.327,4.34),!(M%2===0&&Math.abs(S)<3)){E.cyl("timber",yn,S,-.72,32.05,.149,3.21);for(const T of[.29,.77])E.cyl("metal",Re,S,T,32.05,.16,.083);if(E.cyl("metal",7890512,S,.934,32.05,.125,.105),y%4===1&&(E.cyl("metal",Re,S,1.182,32.05,.064,.48),E.cyl("metal",Jn,S,1.39,32.05,.088,.09)),!(y===31||M%2===0&&S===-3)){for(const T of[.45,.815])for(let b=0;b<4;b++){const A=_=>[S+_*.5,T-.142*Math.sin(_*he/4),32.05];E.beam("iron",4866100,A(b),A(b+1),.023,.023,!0)}if(y%8===4){const T=E.at(S,0,32.24,he);T.cyl("metal",Re,0,1.52,0,.074,3.02),T.cyl("metal",Re,0,.42,0,.165,.83);for(const b of[.82,2.31,3.03])T.cyl("metal",Jn,0,b,0,.119,.117);za(T,0,2.58,0)}}}}if(M%2===0){for(let y=0;y<38;y++)if(E.box("timber",r(Ui),0,-.155,32.31+.244*y,5.71,.248,.233),y%6===0)for(const S of[-1,1])E.cyl("timber",yn,S*2.81,-.5,32.31+.244*y,.162,2.51)}}const a=[],l=[],c=[],u=new Pt(3554089),h=new Pt;function d(M,E,y){for(let S=0;S<7+s*3;S++){const T=n()*Ba,b=y*(.38+.62*n()),A=.14+.92*n(),_=Math.cos(T),v=Math.sin(T),w=.01+n()*.021,P=M+_*n()*.136,L=E+v*n()*.136;a.push(P-v*w,.006,L+_*w,P+v*w,.006,L-_*w,P+_*b*A,b,L+v*b*A);for(let F=0;F<3;F++)l.push(-_*.56,.828,-v*.56);h.set(r([9015395,7891778,7636821,10588006])),c.push(u.r,u.g,u.b,u.r,u.g,u.b,h.r,h.g,h.b)}}const m=Zr(269215),g=new Pt;function x(M,E,y,S,T,b,A,_){const v=M.x,w=M.y,P=M.z,L=T+E,F=b+y,O=A+S;a.push(v-E,w-y,P-S,v+T,w+b,P+A,v+L,w+F,P+O,v-E,w-y,P-S,v+L,w+F,P+O,v-T,w-b,P-A),g.set(_);for(let B=0;B<6;B++){const q=B===2||B===4?1.2:.66;c.push(g.r*q,g.g*q,g.b*q),l.push(.13,.95,.274)}}function p(M,E,y,S){const T=M.at(0,0,0,m()>.5?he:0),b=(m()-.5)*(E-1.45);for(let A=0;A<7;A++){const _=b+(A-3)*.164,v=Math.floor(5+m()*15);let w=[_,S-.34,y/2+.036];for(let P=0;P<v;P++){const L=_+Math.sin(P*.493+A)*.089,F=S-.339-P*.064,O=y/2+.039+m()*.025,B=.023+m()*.037;if(P%3===2){const $=[L,F,O];T.beam("iron",5130032,w,$,.013),w=$}const q=T.world(L,F,O),V=T.world(L+B,F,O).sub(q);x(q,V.x,.01,V.z,(m()-.5)*.05,-B*1.6,(m()-.5)*.059,m()>.44?5267516:7425843)}}}let f=0;for(const M of t.walls){const E=Math.max(M.w,M.d),y=Math.min(M.w,M.d),S=i.at(M.x,0,M.z,M.w<M.d?-he/2:0);if(M.kind==="house"?mg(S,E,y,M.h,f++):M.kind==="brick"?fg(S,E,y,M.h):M.kind==="wood"?dg(S,E,y,M.h):pg(S,E,y,M.h),M.kind==="brick"||M.kind==="wood"){const b=S.at(0,0,0,n()>.5?he:0);if(n()>.43){const A=E*(n()-.5)*.47;b.box("timber",yn,A,1.61,y/2+.042,1.35,.5,.092),b.sign(7+Math.floor(n()*5),A,1.61,y/2+.092,1.28,.457)}n()>.64&&za(b,E/2-.28,2.09,y/2+.028)}s&&M.kind==="brick"&&p(S,E,y,M.h);const T=s===0?E:E*2;for(let b=0;b<T;b++){const A=S.world((n()-.5)*E,0,(n()>.5?1:-1)*(y/2+n()**2*.92+.033));n()>.27&&d(A.x,A.z,.12+n()*.39);for(let _=0;_<s*4;_++){const v=m()*.055+.023,w=m()*Ba,P=new N(A.x+m()*1.03-.515,.01+m()*.017,A.z+m()*1.03-.515),L=v*Math.cos(w),F=v*Math.sin(w);x(P,L,.005,F,-F*.54,.007,L*.54,m()>.36?9790010:6375734)}for(let _=0;_<3;_++){const v=.031+n()**3*.117;i.piece("chip","stone",r(n()>.67?Li:lr),A.x+n()*.52-.26,.009,A.z+n()*.42-.21,v,v*.38,v*.7,.1,n()*he,.1)}}}if(a.length){const M=new Te;for(const[y,S]of[["position",a],["normal",l],["color",c]])M.setAttribute(y,new ue(S,3));const E=new Ne(M,e.materials.green);E.name="Sedge",E.receiveShadow=s>0,i.port.root.add(E)}}function _g(i){const{rand:t,pick:e,quality:n}=i.port,r=1320244,s=1716284;for(let o=0;o<2;o++){const a=o?68:45;for(let l=0;l<a;l++){const c=(l+t()*.56)/a*Ba;if(Math.abs(c-1.64)<.44||o===0&&(t()>.73||Math.abs(c-3)<.22))continue;const u=i.at(0,0,0,c).at(0,0,(o?86:64)+t()*11,he),h=e([r,s,2305335,2702146]),d=5+t()*7,m=5+t()*6,g=4+t()*(o?17:9),x=t()>.72;u.box("shore",h,0,g/2-1.5,0,d,g+3,m),u.piece("roof","shore",r,0,g+1.66,0,d*.558,3.62,m*.562);for(let p=-2;p<=2;p++){const f=p*d*.17;u.box("shore",r,f,g*.48,m/2,.31,g*1.13,.416);for(let M=2;M<g-1;M+=2.5)t()>.62&&u.box("farLight",e([14387527,16759394,13338178]),f-d*.072,M,m/2+.025,.48,.96,.058)}if(x){const p=u.at(d*(t()-.5)*.81,g,m*.15),f=5.8+t()*9;p.box("shore",h,0,1.57,0,3.48,8.72,3.48),p.box("shore",r,0,5.7,0,3.81,.37,3.81);for(const M of[-1.48,1.48]){for(const E of[-1.48,1.48])p.piece("roof","shore",r,M,6.75,E,.456,4.2,.456);p.box("farLight",15183208,M*.29,3.78,1.766,.275,1.48,.05)}p.piece("roof","shore",r,0,5.83+f/2,0,1.841,f,1.841),p.box("shore",r,0,6.38+f,0,.114,2.12,.114),p.box("shore",r,0,6.85+f,0,1.17,.136,.136)}else u.box("shore",r,d*.32,g+1.66,0,.838,5,.882)}}for(const[o,a,l]of[[-47,-26,.8],[40,-36,.49],[49,4,-1.16],[-18,46,.27],[30,48,-.34],[-51,24,.9],[-30,-49,-.38]]){const c=i.at(o,-.47,a,l);c.piece("hull","shore",1516586,0,.501,0,1,1,1),c.piece("hull","shore",8606258,0,.543,0,1.004,.964,1.008),c.piece("hull","shore",2438464,0,.404,0,1.006,1.05,1.014),c.box("shore",3880241,-5.82,1.479,0,3.13,1.78,3.46),c.box("shore",7951410,-5.82,2.34,0,3.35,.127,3.79),c.box("shore",r,-5.82,2.51,0,3.44,.171,3.88),c.box("shore",r,.02,.786,0,5.66,.45,2.54),c.beam("shore",r,[6.9,.92,0],[12.91,2.69,0],.107),c.beam("shore",r,[8.5,-.46,0],[12.91,2.69,0],.029);for(const u of[-1,1]){const h=d=>{const m=d/15;return[-7.63+16.86*m,.53+.47*(1-m)**5+1.016*m**6,u*(2.32-.35*(1-m)**5-2.28*m**4)]};for(let d=0;d<15;d++){const m=h(d),g=h(d+1),x=([p,f,M],E)=>[p,f+E,M];c.beam("shore",r,m,x(m,.58),.065),c.beam("shore",7820344,x(m,.58),x(g,.58),.078),c.beam("shore",9070411,m,g,.093)}for(let d=0;d<4;d++)c.box("farLight",16362078,-6.91+d*.73,1.69,u*1.741,.39,.522,.042),c.box("shore",r,-6.91+d*.73,1.69,u*1.783,.044,.536,.048);for(let d=-3;d<=3;d++){const m=d*1.735,g=u*(2.38-.046*Math.max(d,0)**2+.028*Math.min(d,0));c.cyl("shore",7950898,m,-.119,g,.214,.244,he/2),c.cyl("farLight",15707499,m,-.119,g+u*.129,.141,.047,he/2)}c.beam("shore",r,[-7.16,2.57,u*1.61],[-7.16,3.18,u*1.61],.074),c.box("farLight",16760427,-7.16,3.26,u*1.61,.174,.318,.176),c.glow(-7.16,3.26,u*1.61,3.51,16758632,.44)}for(const u of[-1,0,1]){const h=c.at(u*5.15,0,0),d=10.7+t()*4+(u===0?4.91:0);h.cyl("shore",r,0,d/2,0,.105,d),h.cyl("shore",r,0,d*.67,0,.57,.41),h.box("shore",6368547,.76,d-.64,0,1.56,.618,.046,.16,0,-.11);for(let m=0;m<3;m++){const g=7.3-1.22*m,x=d*(.432+m*.2);h.box("shore",r,0,x,0,.135,.129,g);for(const p of[-1,1])h.beam("shore",s,[0,x+1.76,0],[0,x,p*g/2],.025),h.beam("shore",5394770,[0,x-.49,0],[0,x-.076,p*g/2],.132,.16)}for(const m of[-1,1])for(let g=-n;g<=n;g++)h.beam("shore",r,[0,d*.77,0],[.55*g,.315,m*1.94],.022);u!==0&&h.beam("shore",r,[0,d*.92,0],[u*(u>0?6.7:3),.78,0],.032)}}for(const[o,a,l]of[[-39,-7,1.9],[38,23,-.57],[-26,39,2.6]]){const c=i.at(o,0,a,l);c.box("shore",r,0,-.832,0,7,1.94,6);for(const u of[-1,1]){for(const h of[-1,1])c.beam("shore",s,[u*2,0,h*2],[u*.87,7,h*.87],.32);c.beam("shore",r,[-2,0,u*2],[.87,7,u*.87],.16),c.beam("shore",r,[2,0,u*2],[-.87,7,u*.87],.16);for(const h of[0,.98])c.beam("shore",r,[-3,6.5+h,u*.48],[7,11.5+h,u*.48],.2);for(let h=0;h<10;h++)c.beam("shore",r,[h-3,6.5+h*.5,u*.48],[h-2,8+h*.5,u*.48],.072);c.beam("shore",r,[-3,7.5,u*.48],[0,13.62,0],.056),c.beam("shore",r,[0,13.62,0],[7,12.47,u*.48],.056)}c.box("shore",s,0,6.46,0,3.25,1.57,3.47),c.box("shore",r,0,10,0,.29,7.5,.27),c.box("shore",r,7,8.72,0,.044,7.4,.044),c.box("shore",r,7,5.53,0,.37,.72,.37),c.box("farLight",16434023,0,13.87,0,.22,.23,.22)}}function xg(i){const t=i.at(8,0,-49),e=11645863,n=3491408;for(let r=0;r<22;r++){const s=r*2.4,o=r**.56*1.2;t.piece("chip","stone",3491412,Math.cos(s)*o,-1.05,Math.sin(s)*o,3.16,1.19+r%3*.44,2.6,.34,s,.16)}t.cyl("stone",n,0,.83,0,4.3,2.57),t.piece("taper","stone",e,0,9.61,0,3.33,15.82,3.33);for(const r of[2.66,8.48,14.21])t.cyl("stone",8537145,0,r,0,3.386-(r-1.7)*.077,1.68),t.cyl("stone",n,0,r-.827,0,3.49-(r-1.7)*.077,.162);for(let r=0;r<8;r++){const s=r*1.799+3.37,o=t.at(0,s,0,Math.sin(r*1.61)*1.38);o.box("metal",Re,0,0,3.46-s*.077,.624,1.012,.252),o.box("lit",16758883,0,.005,3.61-s*.077,.38,.73,.087)}for(const[r,s,o]of[[17.1,2.53,.5],[17.44,2.81,.341],[17.8,3.11,.448],[18.2,1.85,.83],[21.45,2.37,.44]])t.cyl("metal",n,0,r,0,s,o);t.cyl("lit",16772539,0,19.88,0,1.46,2.74);for(let r=0;r<16;r++){const s=t.at(0,0,0,r*he/8);s.cyl("metal",n,0,18.58,3,.051,1.24),r%2===0&&s.cyl("metal",n,0,19.92,1.62,.095,2.91);for(const o of[18.56,19.07])s.box("metal",n,.574,o,2.884,1.23,.074,.079,0,he/16)}return t.piece("cone","metal",6305838,0,22.61,0,2.63,2.12,2.63),t.cyl("metal",Re,0,24.23,0,.109,2.11),t.piece("ball","metal",Jn,0,23.63,0,.31,.31,.31),t.glow(0,19.87,.1,18,16767637,1.09),t.world(0,19.87,0)}function vg(i,t){const{root:e,quality:n,lights:r}=i,s=new eh(12705526,6256534,1.22),o=new Na(12771327,1.71);o.position.set(-25,43,-44),o.castShadow=n>0,o.castShadow&&(Object.assign(o.shadow.camera,{left:-45,right:45,top:42,bottom:-42,near:.5,far:132}),o.shadow.camera.updateProjectionMatrix(),o.shadow.mapSize.setScalar(n===2?2048:1024),o.shadow.normalBias=n===2?.037:.067,o.shadow.bias=-23e-5,o.shadow.intensity=.72);const a=new Na(9553636,.625);a.position.set(36,14,21),e.add(s,o,o.target,a);const l=Array.from({length:[1,2,3][n]},()=>{const u=new Ua(16761467,0,6,1.8);return e.add(u),u}),c=r.slice();return{update(u){for(const h of c)h.rank=h.position.distanceToSquared(u.position)/Math.max(.01,h.strength);c.sort((h,d)=>h.rank-d.rank);for(let h=0;h<t.uHue.value.length;h++){const d=c[h],m=t.uHue.value[h];if(!d){m.setScalar(0);continue}if(t.uShimmer.value[h].copy(d.position),m.set(d.color.r,d.color.g,d.color.b).multiplyScalar(d.strength*.13),h<l.length){const g=l[h];g.position.copy(d.position),g.color.copy(d.color),g.distance=d.radius,g.intensity=d.strength*(1-ja.smoothstep(d.rank,15,56))}}},dispose(){o.shadow.dispose()}}}function Mg(i,t,e=1){e=ja.clamp(e|0,0,2);const n=new hi,r={fog:i.fog,background:i.background};n.name="Fogbound harbor",i.add(n);const s=new Pt(3563381),o=new Za(3694708,.0228);i.background=s,i.fog=o;const a=Zr(197699),l={root:n,quality:e,rand:a,pick:f=>f[Math.floor(a()*f.length)],batches:new Map,lights:[],halos:[],smoke:[],animations:[]},c=new Vs(l),u=B1(e),h=hg(e);gg(c,t,u),_g(c);const d=xg(c);$1(c,t.objects,cc),ug(l,h,u.materials),u.bake(t,l.lights);const m=vg(l,u.shared),g=ag(l,u.shared,d);let x=!1;function p(f,M,E){if(!x){u.shared.uClock.value=M;for(const y of l.animations)y(f,M);m.update(E),g.update(M)}}return p(0,0,{position:new N(0,2,0)}),{update:p,dispose(){if(x)return;x=!0,i.remove(n),i.fog===o&&(i.fog=r.fog),i.background===s&&(i.background=r.background);const f=new Set(Object.values(h));n.traverse(M=>{M.isInstancedMesh&&M.dispose(),M.geometry&&f.add(M.geometry)});for(const M of f)M.dispose();g.dispose(),m.dispose(),u.dispose(),l.animations.length=0,l.batches.clear()}}}function yg(){const i=new hi,t=new nc(.968,1,80);function e(M){const E=new bn({color:M,blending:pi,transparent:!0,side:un,depthWrite:!1}),y=new Ne(t,E);return y.rotation.x=-Math.PI/2,y.visible=!1,i.add(y),y}const n=Array.from({length:4},()=>e(6811614)),r=e(16234090),s=e(7055358),o=new Te,a=32,l=new Float32Array((a+1)*6),c=new Float32Array(l.length),u=[];for(let M=0;M<=a;M++){const E=M/a;if(c.set([.87*E,.19*E,.026*E,1.4*E,.83*E,.32*E],6*M),M<a){const y=M*2;u.push(y,y+1,y+3,y,y+3,y+2)}}o.setIndex(u),o.setAttribute("position",new ke(l,3)),o.setAttribute("color",new ke(c,3));const h=new Ne(o,new bn({vertexColors:!0,transparent:!0,side:un,depthWrite:!1,blending:pi}));i.add(h),h.frustumCulled=!1;const d=86,m=new Te,g=new Float32Array(3*d);m.setAttribute("position",new ke(g,3));const x=new lf(m,new Zl({size:.046,color:16755526,transparent:!0,blending:pi,depthWrite:!1}));x.frustumCulled=!1,i.add(x);let p=-10;function f(M,E){const y=M.hunter;for(const v of M.people){const w=n[v.id];w.visible=_h(v)&&v.guard>0,w.visible&&(w.position.set(v.x,.12+.055*Math.sin(4*E),v.z),w.scale.setScalar(.63+.05*Math.cos(5*E)),w.material.opacity=.58*Math.min(1,v.guard))}y.cast>.4&&(p=E);const S=E-p;if(r.visible=S<1,s.visible=M.surge>0,r.visible&&(r.position.set(y.x,.16,y.z),r.scale.setScalar(1+S*13),r.material.opacity=(1-S)*.61),s.visible&&(s.position.set(0,.29,0),s.scale.setScalar((2-M.surge)*23),s.material.opacity=.32*M.surge),h.visible=x.visible=y.attack>0,!h.visible)return;const T=1-y.attack/.55,b=Math.sin(Math.PI*T)**.66,A=Math.min(1,1.5*T),_=y.yaw+Math.min(1,T*1.55)*2.86-1.23;h.material.opacity=b*.87,h.position.set(y.x,0,y.z);for(let v=0;v<=a;v++){const w=v/a,P=_-(1-w)*A*2.54,L=Math.sin(P),F=Math.cos(P),O=.82+b*1.83,B=O-.41*w*b,q=1.4-(w-.55)*.62;l.set([L*B,q-.22*w,F*B,L*O,q,F*O],v*6)}o.attributes.position.needsUpdate=!0,x.position.copy(h.position),x.material.opacity=b;for(let v=0;v<d;v++){const w=_-v/d*A*2.7,P=1.2+b*(1+.52*Math.sin(v*113));g.set([Math.sin(w)*P,1.31+.52*Math.sin(v*94+T*3)+T*.2,Math.cos(w)*P],v*3)}m.attributes.position.needsUpdate=!0}return{group:i,update:f}}const Ai=new N,Lr=new N,Ir=new N,Wo=new N,Xo=(i,t)=>1-Math.exp(-i*t);class bg{constructor(t,e){this.settings=e;const n=this.renderer=new t1({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});n.shadowMap.type=Cl,this.camera=new hn(56,1,.055,230),this.actors=Array.from({length:5},(r,s)=>A1(s)),this.time=0,this.spin=0,this.yaw=0,this.pitch=.23,this.arm=4,this.fx=yg(),this.loadStage(),this.resize()}resize(){const t=innerWidth,e=innerHeight,n=this.settings.quality;this.renderer.setPixelRatio(Math.min(devicePixelRatio,[.72,1,1.5][n],Math.sqrt([96e4,21e5,41e5][n]/(t*e)))),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.shadowMap.enabled=n>0}loadStage(){const t=this.stage=new Uc,e=(l,c,u,h,d)=>{const m=new Na(l,c);m.position.set(u,h,d),t.add(m)};t.add(new eh(14083834,9599337,1.58)),e(16766371,2.7,3,5,4),e(10539007,3.7,-3,3,-3),e(16756060,2,2,2,-4);const n=document.createElement("canvas");n.width=n.height=128;const r=n.getContext("2d"),s=r.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,"#02060aff"),s.addColorStop(.4,"#050710ab"),s.addColorStop(1,"#070d1600"),r.fillStyle=s,r.fillRect(0,0,128,128);const o=new bn({map:new Jl(n),transparent:!0,depthWrite:!1}),a=new Ne(new ti(2.6,1.6),o);a.rotation.x=-Math.PI/2,t.add(a),this.blobs=this.actors.map(()=>a.clone()),this.trail=new Kl(new ec(.075),new bn({color:16742453,transparent:!0,opacity:.73}),70),this.trail.frustumCulled=!1,this.matrix=new Vt,this.light=new Ua(16750152,3.1,4.5),this.face=new Ua(12639998,2.5,5)}show(t){this.g&&this.close(),this.preview=t,this.spin=-.34,this.resize();for(const[e,n]of this.actors.entries())n.root.removeFromParent(),n.root.visible=e===t,e===t&&(n.root.position.set(0,0,0),this.stage.add(n.root))}portrait(t){const{camera:e,stage:n,preview:r}=this,s=this.actors[r],o=r===4?2.25:1.84;this.time+=t,s.update(t,{time:this.time,speed:0,action:"idle",phase:0}),s.root.rotation.y=this.spin+Math.sin(this.time*.43)*.068;const a=innerWidth/innerHeight<1.15;e.fov=31,e.position.set(0,o*.57,o*(a?3.3:2.58)),e.lookAt(0,o*.49,0),e.setViewOffset(innerWidth,innerHeight,innerWidth*(a?.22:.17),-innerHeight*.045,innerWidth,innerHeight),this.renderer.render(n,e)}open(t){this.close(),this.resize(),this.g=t,this.scene=new Uc,this.camera.clearViewOffset(),this.port=Mg(this.scene,t.map,this.settings.quality);for(let e=0;e<5;e++){const n=this.actors[e].root;n.rotation.y=t.actors[e].yaw,this.scene.add(n,this.blobs[e]),this.blobs[e].scale.set(.65,.68,1)}this.scene.add(this.trail,this.light,this.face,this.fx.group),this.follow(t.me),this.frame(0,t.me)}close(){this.port&&(this.port.dispose?.(),this.port=null);for(const t of this.actors)t.root.removeFromParent();this.g=null,this.scene=null}follow(t){this.viewer=t,this.yaw=t.yaw,this.pitch=.24,this.arm=3.3,this.shake=0,this.camera.fov=60}look(t,e){this.yaw-=t*.00265*this.settings.sensitivity,this.pitch=xh(this.pitch+e*.00245*this.settings.sensitivity,-.25,1.11)}frame(t,e){const{g:n,camera:r,actors:s}=this;this.viewer!==e&&this.follow(e),this.time+=t;for(let p=0;p<5;p++){const f=n.actors[p],M=s[p].root,E=this.blobs[p];if(M.visible=!vh(f)&&f.hidden===-1,E.visible=M.visible&&f.state!=="carried",!M.visible)continue;const y=f.state==="carried",S=y?n.hunter:f,T=f.vault?Math.sin(f.phase*Math.PI)*1.17:y?1.65:f.state==="bound"?.15+Math.cos(this.time*3)*.04:0;M.position.set(S.x,T,S.z),f.state==="bound"&&(M.position.z-=.96),y&&(M.position.x+=Math.cos(S.yaw)*.38,M.position.z-=Math.sin(S.yaw)*.38);const b=S.yaw-M.rotation.y;M.rotation.y+=Math.atan2(Math.sin(b),Math.cos(b))*(t?Xo(t,y?33:18):1),E.position.copy(M.position),E.position.y=.032,s[p].update(t,{time:this.time+p*.78,speed:f.speed,action:f.action,phase:f.phase})}const o=n.hunter;if(this.light.position.set(o.x+.35,o.action==="attack"?1.76:1.12,o.z+.15),this.light.intensity=3+Math.sin(this.time*9)*.21+(o.attack>0?9:0),this.trail.count=0,e===o)for(const[p,f]of n.tracks.entries()){if(this.trail.count>=70)break;const M=.6+Math.sin(p*13)*.29;this.matrix.makeScale(M,M*1.8,M),this.matrix.setPosition(f.x,.09+.07*Math.sin(p+this.time*3),f.z),this.trail.setMatrixAt(this.trail.count++,this.matrix)}this.trail.instanceMatrix.needsUpdate=!0;const a=e===n.hunter||e.state==="carried",l=e.state==="down"||e.crouch,c=a?1.76:l?1.14:1.53,u=e.state==="carried"?o:e;Lr.set(u.x,c+(u.vault?Math.sin(u.phase*Math.PI)*.48:0),u.z);const h=Math.sin(this.yaw),d=Math.cos(this.yaw),m=a?.54:.37,g=(a?4.55:4.06)+(e.sprint?.3:0);Wo.set(-h*Math.cos(this.pitch),Math.sin(this.pitch),-d*Math.cos(this.pitch)),Ir.copy(Lr).addScaledVector(Wo,g),Ir.x-=d*m,Ir.z+=h*m;const x=Math.max(.16,n.map.trace(Lr,Ir,.18)*g-.17);this.arm=Math.min(x,this.arm+(g-this.arm)*Xo(t,7)),r.position.lerpVectors(Lr,Ir,this.arm/g),r.position.y=Math.max(.44,r.position.y),this.shake=Math.max(0,this.shake-t*3),this.settings.shake&&this.shake>0&&(r.position.y+=Math.sin(this.time*97)*this.shake*.12,r.position.x+=Math.cos(this.time*63)*this.shake*.08),Ai.copy(r.position).addScaledVector(Wo,-5),r.lookAt(Ai),r.fov+=((e.sprint||e.dash>0?65:59)-r.fov)*Xo(t,6),r.updateProjectionMatrix(),r.updateMatrixWorld(),this.arm<(a?1.85:1.46)&&(s[e.id].root.visible=!1),this.face.position.copy(r.position).lerp(Lr,.58),this.fx.update(n,this.time),this.port.update(t,this.time,r),this.renderer.render(this.scene,r)}screen(t,e=2.6){Ai.set(t.x,e,t.z).project(this.camera);const n=Ai.z>1||Ai.z<-1;let r=Ai.x,s=-Ai.y;if(n&&(r=-r,s=.85),n||Math.abs(r)>.93||Math.abs(s)>.77){const o=Math.max(Math.abs(r)/.93,Math.abs(s)/.77,n?.01:1);return r/=o,s/=o,{x:(1+r)*50,y:(1+s)*50,edge:!0}}return{x:(1+r)*50,y:(1+s)*50,edge:!1}}}export{bg as World};
