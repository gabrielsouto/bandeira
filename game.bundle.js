var BandeiraView=(()=>{var El=Object.defineProperty;var Nd=Object.getOwnPropertyDescriptor;var Ud=Object.getOwnPropertyNames;var Fd=Object.prototype.hasOwnProperty;var Od=(i,e)=>{for(var t in e)El(i,t,{get:e[t],enumerable:!0})},Bd=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Ud(e))!Fd.call(i,s)&&s!==t&&El(i,s,{get:()=>e[s],enumerable:!(n=Nd(e,s))||n.enumerable});return i};var zd=i=>Bd(El({},"__esModule",{value:!0}),i);var K_={};Od(K_,{create:()=>$_});var vu=0,rc=1,_u=2;var Wi=1,yu=2,Fs=3,Ri=0,Ht=1,dt=2,Xi=0,Os=1,oc=2,ac=3,lc=4,qi=5;var Yi=100,Mu=101,Su=102,bu=103,Eu=104,Hr=200,Pn=201,wu=202,Tu=203,kr=204,Gr=205,Au=206,Ru=207,Cu=208,Pu=209,Iu=210,Lu=211,Du=212,Nu=213,Uu=214,Oo=0,Bo=1,zo=2,ys=3,Ho=4,ko=5,Go=6,Vo=7,_a=0,Fu=1,Ou=2,Yn=0,cc=1,hc=2,uc=3,fc=4,dc=5,pc=6,mc=7;var gc=300,Zi=301,Bs=302,ya=303,Ma=304,Mi=1e3,Vn=1001,Wo=1002,Bt=1003,Bu=1004;var Vr=1005;var Ct=1006,Sa=1007;var Kt=1008;var an=1009,xc=1010,vc=1011,zs=1012,ba=1013,Mn=1014,In=1015,jt=1016,Ea=1017,wa=1018,Ji=1020,_c=35902,yc=35899,Mc=1021,Sc=1022,Hn=1023,ri=1026,ai=1027,$i=1028,Ta=1029,Ci=1030,Aa=1031;var Ra=1033,Wr=33776,Xr=33777,qr=33778,Yr=33779,Ca=35840,Pa=35841,Ia=35842,La=35843,Da=36196,Na=37492,Ua=37496,Fa=37488,Oa=37489,Zr=37490,Ba=37491,za=37808,Ha=37809,ka=37810,Ga=37811,Va=37812,Wa=37813,Xa=37814,qa=37815,Ya=37816,Za=37817,Ja=37818,$a=37819,Ka=37820,ja=37821,Qa=36492,el=36494,tl=36495,nl=36283,il=36284,Jr=36285,sl=36286;var cr=2300,Xo=2301,Uo=2302,Jl=2303,$l=2400,Kl=2401,jl=2402;var zu=3200;var $r=0,Hu=1,li="",bt="srgb",hr="srgb-linear",ur="linear",St="srgb";var Fo=7680;var ku=519,Gu=512,Vu=513,Wu=514,bc=515,Xu=516,qu=517,Ec=518,wc=519,Tc=35044,ci=35048;var Ac="300 es",Tn=2e3,Ms=2001;function Hd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function kd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yu(){let i=fr("canvas");return i.style.display="block",i}var Oh={},Ss=null;function dr(...i){let e="THREE."+i.shift();Ss?Ss("log",e,...i):console.log(e,...i)}function Zu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function et(...i){i=Zu(i);let e="THREE."+i.shift();if(Ss)Ss("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function nt(...i){i=Zu(i);let e="THREE."+i.shift();if(Ss)Ss("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function sr(...i){let e=i.join(" ");e in Oh||(Oh[e]=!0,et(...i))}function Ju(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var $u={[Oo]:Oo,[zo]:Go,[Ho]:Ho,[ys]:ko,[Bo]:Bo,[Go]:zo,[Vo]:Vo,[ko]:ys},Wn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bh=1234567,rr=Math.PI/180,bs=180/Math.PI;function hi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function Rc(i,e){return(i%e+e)%e}function Gd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Vd(i,e,t){return i!==e?(t-i)/(e-i):0}function or(i,e,t){return(1-t)*i+t*e}function Wd(i,e,t,n){return or(i,e,1-Math.exp(-t*n))}function Xd(i,e=1){return e-Math.abs(Rc(i,e*2)-e)}function qd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Yd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Zd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Jd(i,e){return i+Math.random()*(e-i)}function $d(i){return i*(.5-Math.random())}function Kd(i){i!==void 0&&(Bh=i);let e=Bh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jd(i){return i*rr}function Qd(i){return i*bs}function ep(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function tp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Cc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function np(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:et("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function rl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pc(i,e){if(e.constructor===Float32Array)return i;let t=rl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ic(i,e){if(e.constructor===Float32Array)return i;let t=rl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var kn={DEG2RAD:rr,RAD2DEG:bs,generateUUID:hi,clamp:ft,euclideanModulo:Rc,mapLinear:Gd,inverseLerp:Vd,lerp:or,damp:Wd,pingpong:Xd,smoothstep:qd,smootherstep:Yd,randInt:Zd,randFloat:Jd,randFloatSpread:$d,seededRandom:Kd,degToRad:jd,radToDeg:Qd,isPowerOfTwo:ep,ceilPowerOfTwo:tp,floorPowerOfTwo:Cc,setQuaternionFromProperEuler:np,normalize:Ic,denormalize:Pc},Oc=class Oc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Oc.prototype.isVector2=!0;var we=Oc,vn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),S=Math.sin(_);g=Math.sin(g*_)/S,a=Math.sin(a*_)/S,l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+x*a}else{l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+x*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bc=class Bc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wl.copy(this).projectOnVector(e),this.sub(wl)}reflect(e){return this.sub(wl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bc.prototype.isVector3=!0;var D=Bc,wl=new D,zh=new vn,zc=class zc{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],_=s[1],S=s[4],y=s[7],T=s[2],E=s[5],v=s[8];return r[0]=o*x+a*_+l*T,r[3]=o*m+a*S+l*E,r[6]=o*g+a*y+l*v,r[1]=c*x+h*_+u*T,r[4]=c*m+h*S+u*E,r[7]=c*g+h*y+u*v,r[2]=f*x+d*_+p*T,r[5]=f*m+d*S+p*E,r[8]=f*g+d*y+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return sr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tl.makeScale(e,t)),this}rotate(e){return sr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tl.makeRotation(-e)),this}translate(e,t){return sr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};zc.prototype.isMatrix3=!0;var st=zc,Tl=new st,Hh=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kh=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ip(){let i={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===St&&(s.r=si(s.r),s.g=si(s.g),s.b=si(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hr]:{primaries:e,whitePoint:n,transfer:ur,toXYZ:Hh,fromXYZ:kh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:n,transfer:St,toXYZ:Hh,fromXYZ:kh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),i}var gt=ip();function si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ts,qo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ts===void 0&&(ts=fr("canvas")),ts.width=e.width,ts.height=e.height;let s=ts.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=si(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(si(t[n]/255)*255):t[n]=si(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sp=0,Es=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Al(s[o].image)):r.push(Al(s[o]))}else r=Al(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var rp=0,Rl=new D,fn=class i extends Wn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Vn,s=Vn,r=Ct,o=Kt,a=Hn,l=an,c=i.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=hi(),this.name="",this.source=new Es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rl).x}get height(){return this.source.getSize(Rl).y}get depth(){return this.source.getSize(Rl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mi:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case Wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mi:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case Wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=gc;fn.DEFAULT_ANISOTROPY=1;var Hc=class Hc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(d+1)/2,T=(g+1)/2,E=(h+f)/4,v=(u+x)/4,b=(p+m)/4;return S>y&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=E/n,r=v/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=b/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hc.prototype.isVector4=!0;var ct=Hc,Yo=class extends Wn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Es(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zt=class extends Yo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ws=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},pr=class extends zt{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new ws(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Zo=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var va=class va{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new va().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ns.setFromMatrixColumn(e,0).length(),r=1/ns.setFromMatrixColumn(e,1).length(),o=1/ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(op,e,ap)}lookAt(e,t,n){let s=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),gi.crossVectors(n,pn),gi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),gi.crossVectors(n,pn)),gi.normalize(),lo.crossVectors(pn,gi),s[0]=gi.x,s[4]=lo.x,s[8]=pn.x,s[1]=gi.y,s[5]=lo.y,s[9]=pn.y,s[2]=gi.z,s[6]=lo.z,s[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],_=n[3],S=n[7],y=n[11],T=n[15],E=s[0],v=s[4],b=s[8],U=s[12],A=s[1],P=s[5],B=s[9],I=s[13],C=s[2],k=s[6],W=s[10],H=s[14],de=s[3],X=s[7],ie=s[11],ue=s[15];return r[0]=o*E+a*A+l*C+c*de,r[4]=o*v+a*P+l*k+c*X,r[8]=o*b+a*B+l*W+c*ie,r[12]=o*U+a*I+l*H+c*ue,r[1]=h*E+u*A+f*C+d*de,r[5]=h*v+u*P+f*k+d*X,r[9]=h*b+u*B+f*W+d*ie,r[13]=h*U+u*I+f*H+d*ue,r[2]=p*E+x*A+m*C+g*de,r[6]=p*v+x*P+m*k+g*X,r[10]=p*b+x*B+m*W+g*ie,r[14]=p*U+x*I+m*H+g*ue,r[3]=_*E+S*A+y*C+T*de,r[7]=_*v+S*P+y*k+T*X,r[11]=_*b+S*B+y*W+T*ie,r[15]=_*U+S*I+y*H+T*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],_=l*d-c*f,S=a*d-c*u,y=a*f-l*u,T=o*d-c*h,E=o*f-l*h,v=o*u-a*h;return t*(x*_-m*S+g*y)-n*(p*_-m*T+g*E)+s*(p*S-x*T+g*v)-r*(p*y-x*E+m*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],_=t*a-n*o,S=t*l-s*o,y=t*c-r*o,T=n*l-s*a,E=n*c-r*a,v=s*c-r*l,b=h*x-u*p,U=h*m-f*p,A=h*g-d*p,P=u*m-f*x,B=u*g-d*x,I=f*g-d*m,C=_*I-S*B+y*P+T*A-E*U+v*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/C;return e[0]=(a*I-l*B+c*P)*k,e[1]=(s*B-n*I-r*P)*k,e[2]=(x*v-m*E+g*T)*k,e[3]=(f*E-u*v-d*T)*k,e[4]=(l*A-o*I-c*U)*k,e[5]=(t*I-s*A+r*U)*k,e[6]=(m*y-p*v-g*S)*k,e[7]=(h*v-f*y+d*S)*k,e[8]=(o*B-a*A+c*b)*k,e[9]=(n*A-t*B-r*b)*k,e[10]=(p*E-x*y+g*_)*k,e[11]=(u*y-h*E-d*_)*k,e[12]=(a*U-o*P-l*b)*k,e[13]=(t*P-n*U+s*b)*k,e[14]=(x*S-p*T-m*_)*k,e[15]=(h*T-u*S+f*_)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,x=o*h,m=o*u,g=a*u,_=l*c,S=l*h,y=l*u,T=n.x,E=n.y,v=n.z;return s[0]=(1-(x+g))*T,s[1]=(d+y)*T,s[2]=(p-S)*T,s[3]=0,s[4]=(d-y)*E,s[5]=(1-(f+g))*E,s[6]=(m+_)*E,s[7]=0,s[8]=(p+S)*v,s[9]=(m-_)*v,s[10]=(1-(f+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ns.set(s[0],s[1],s[2]).length(),a=ns.set(s[4],s[5],s[6]).length(),l=ns.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Nn.copy(this);let c=1/o,h=1/a,u=1/l;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=u,Nn.elements[9]*=u,Nn.elements[10]*=u,t.setFromRotationMatrix(Nn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Tn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Tn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ms)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Tn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Tn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ms)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};va.prototype.isMatrix4=!0;var it=va,ns=new D,Nn=new it,op=new D(0,0,0),ap=new D(1,1,1),gi=new D,lo=new D,pn=new D,Gh=new it,Vh=new vn,Xn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vh.setFromEuler(this),this.setFromQuaternion(Vh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lp=0,Wh=new D,is=new vn,jn=new it,co=new D,Zs=new D,cp=new D,hp=new vn,Xh=new D(1,0,0),qh=new D(0,1,0),Yh=new D(0,0,1),Zh={type:"added"},up={type:"removed"},ss={type:"childadded",child:null},Cl={type:"childremoved",child:null},_t=class i extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new Xn,n=new vn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new st}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(Xh,e)}rotateY(e){return this.rotateOnAxis(qh,e)}rotateZ(e){return this.rotateOnAxis(Yh,e)}translateOnAxis(e,t){return Wh.copy(e).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xh,e)}translateY(e){return this.translateOnAxis(qh,e)}translateZ(e){return this.translateOnAxis(Yh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?co.copy(e):co.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Zs,co,this.up):jn.lookAt(co,Zs,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),is.setFromRotationMatrix(jn),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zh),ss.child=e,this.dispatchEvent(ss),ss.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(up),Cl.child=e,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zh),ss.child=e,this.dispatchEvent(ss),ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,e,cp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,hp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};_t.DEFAULT_UP=new D(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dt=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}},fp={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},ho={h:0,s:0,l:0};function Pl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=gt.workingColorSpace){if(e=Rc(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Pl(o,r,e+1/3),this.g=Pl(o,r,e),this.b=Pl(o,r,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=bt){function n(r){r!==void 0&&parseFloat(r)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=Ku[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=si(e.r),this.g=si(e.g),this.b=si(e.b),this}copyLinearToSRGB(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return gt.workingToColorSpace(rn.copy(this),e),Math.round(ft(rn.r*255,0,255))*65536+Math.round(ft(rn.g*255,0,255))*256+Math.round(ft(rn.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(rn.copy(this),t);let n=rn.r,s=rn.g,r=rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=bt){gt.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,s=rn.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(ho);let n=or(xi.h,ho.h,t),s=or(xi.s,ho.s,t),r=or(xi.l,ho.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Ie;Ie.NAMES=Ku;var gr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ie(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},On=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Un=new D,Qn=new D,Il=new D,ei=new D,rs=new D,os=new D,Jh=new D,Ll=new D,Dl=new D,Nl=new D,Ul=new ct,Fl=new ct,Ol=new ct,ii=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Un.subVectors(e,t),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Un.subVectors(s,t),Qn.subVectors(n,t),Il.subVectors(e,t);let o=Un.dot(Un),a=Un.dot(Qn),l=Un.dot(Il),c=Qn.dot(Qn),h=Qn.dot(Il),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ei.x),l.addScaledVector(o,ei.y),l.addScaledVector(a,ei.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ul.setScalar(0),Fl.setScalar(0),Ol.setScalar(0),Ul.fromBufferAttribute(e,t),Fl.fromBufferAttribute(e,n),Ol.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ul,r.x),o.addScaledVector(Fl,r.y),o.addScaledVector(Ol,r.z),o}static isFrontFacing(e,t,n,s){return Un.subVectors(n,t),Qn.subVectors(e,t),Un.cross(Qn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),Un.cross(Qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;rs.subVectors(s,n),os.subVectors(r,n),Ll.subVectors(e,n);let l=rs.dot(Ll),c=os.dot(Ll);if(l<=0&&c<=0)return t.copy(n);Dl.subVectors(e,s);let h=rs.dot(Dl),u=os.dot(Dl);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(rs,o);Nl.subVectors(e,r);let d=rs.dot(Nl),p=os.dot(Nl);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(os,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Jh.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(Jh,a);let g=1/(m+x+f);return o=x*g,a=f*g,t.copy(n).addScaledVector(rs,o).addScaledVector(os,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},An=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Fn):Fn.fromBufferAttribute(r,o),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),uo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uo.copy(n.boundingBox)),uo.applyMatrix4(e.matrixWorld),this.union(uo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Js),fo.subVectors(this.max,Js),as.subVectors(e.a,Js),ls.subVectors(e.b,Js),cs.subVectors(e.c,Js),vi.subVectors(ls,as),_i.subVectors(cs,ls),Ni.subVectors(as,cs);let t=[0,-vi.z,vi.y,0,-_i.z,_i.y,0,-Ni.z,Ni.y,vi.z,0,-vi.x,_i.z,0,-_i.x,Ni.z,0,-Ni.x,-vi.y,vi.x,0,-_i.y,_i.x,0,-Ni.y,Ni.x,0];return!Bl(t,as,ls,cs,fo)||(t=[1,0,0,0,1,0,0,0,1],!Bl(t,as,ls,cs,fo))?!1:(po.crossVectors(vi,_i),t=[po.x,po.y,po.z],Bl(t,as,ls,cs,fo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ti=[new D,new D,new D,new D,new D,new D,new D,new D],Fn=new D,uo=new An,as=new D,ls=new D,cs=new D,vi=new D,_i=new D,Ni=new D,Js=new D,fo=new D,po=new D,Ui=new D;function Bl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ui.fromArray(i,r);let a=s.x*Math.abs(Ui.x)+s.y*Math.abs(Ui.y)+s.z*Math.abs(Ui.z),l=e.dot(Ui),c=t.dot(Ui),h=n.dot(Ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ft=new D,mo=new we,dp=0,Ot=class extends Wn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Tc,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=e!==void 0?rl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mo.fromBufferAttribute(this,t),mo.applyMatrix3(e),this.setXY(t,mo.x,mo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Pc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ic(e,this.array)}};var xr=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var vr=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Fe=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},pp=new An,$s=new D,zl=new D,Si=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):pp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$s.subVectors(e,this.center);let t=$s.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector($s,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($s.copy(e.center).add(zl)),this.expandByPoint($s.copy(e.center).sub(zl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mp=0,wn=new it,Hl=new _t,hs=new D,mn=new An,Ks=new An,qt=new D,lt=class i extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hd(e)?vr:xr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return Hl.lookAt(e),Hl.updateMatrix(),this.applyMatrix4(Hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Fe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ks.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(mn.min,Ks.min),mn.expandByPoint(qt),qt.addVectors(mn.max,Ks.max),mn.expandByPoint(qt)):(mn.expandByPoint(Ks.min),mn.expandByPoint(Ks.max))}mn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(qt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qt.fromBufferAttribute(a,c),l&&(hs.fromBufferAttribute(e,c),qt.add(hs)),s=Math.max(s,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ot(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)a[U]=new D,l[U]=new D;let h=new D,u=new D,f=new D,d=new we,p=new we,x=new we,m=new D,g=new D;function _(U,A,P){c[U]=c[A]=c[P]=1,h.fromBufferAttribute(n,U),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,P),d.fromBufferAttribute(r,U),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,P),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let B=1/(p.x*x.y-x.x*p.y);isFinite(B)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(B),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(B),a[U].add(m),a[A].add(m),a[P].add(m),l[U].add(g),l[A].add(g),l[P].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let U=0,A=S.length;U<A;++U){let P=S[U],B=P.start,I=P.count;for(let C=B,k=B+I;C<k;C+=3)_(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let y=new D,T=new D,E=new D,v=new D;function b(U){E.fromBufferAttribute(s,U),v.copy(E);let A=a[U];y.copy(A),y.sub(E.multiplyScalar(E.dot(A))).normalize(),T.crossVectors(v,A);let B=T.dot(l[U])<0?-1:1;o.setXYZW(U,y.x,y.y,y.z,B)}for(let U=0,A=n.count;U<A;++U)c[U]&&b(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new Ot(f,h,u)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_r=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Tc,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=$h(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=$h(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function $h(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=hi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var un=new D,As=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?rl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){dr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){dr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Pc(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ic(e,this.data.array)}},kl=new D,gp=new D,xp=new st,gn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=kl.subVectors(n,t).cross(gp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(kl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xp.getNormalMatrix(e),s=this.coplanarPoint(kl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vp=0,Bn=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=Os,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kr,this.blendDst=Gr,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fo,this.stencilZFail=Fo,this.stencilZPass=Fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new gn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new we().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new we().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Rs=class extends Bn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},us,js=new D,fs=new D,ds=new D,ps=new we,Qs=new we,ju=new it,go=new D,er=new D,xo=new D,Kh=new we,Gl=new we,jh=new we,yr=class extends _t{constructor(e=new Rs){if(super(),this.isSprite=!0,this.type="Sprite",us===void 0){us=new lt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _r(t,5);us.setIndex([0,1,2,0,2,3]),us.setAttribute("position",new As(n,3,0,!1)),us.setAttribute("uv",new As(n,2,3,!1))}this.geometry=us,this.material=e,this.center=new we(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&nt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fs.setFromMatrixScale(this.matrixWorld),ju.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ds.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fs.multiplyScalar(-ds.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;vo(go.set(-.5,-.5,0),ds,o,fs,s,r),vo(er.set(.5,-.5,0),ds,o,fs,s,r),vo(xo.set(.5,.5,0),ds,o,fs,s,r),Kh.set(0,0),Gl.set(1,0),jh.set(1,1);let a=e.ray.intersectTriangle(go,er,xo,!1,js);if(a===null&&(vo(er.set(-.5,.5,0),ds,o,fs,s,r),Gl.set(0,1),a=e.ray.intersectTriangle(go,xo,er,!1,js),a===null))return;let l=e.ray.origin.distanceTo(js);l<e.near||l>e.far||t.push({distance:l,point:js.clone(),uv:ii.getInterpolation(js,go,er,xo,Kh,Gl,jh,new we),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function vo(i,e,t,n,s,r){ps.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Qs.x=r*ps.x-s*ps.y,Qs.y=s*ps.x+r*ps.y):Qs.copy(ps),i.copy(e),i.x+=Qs.x,i.y+=Qs.y,i.applyMatrix4(ju)}var ni=new D,Vl=new D,_o=new D,yo=new D,Jo=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Vl.copy(e).add(t).multiplyScalar(.5),_o.copy(t).sub(e).normalize(),yo.copy(this.origin).sub(Vl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(_o),a=yo.dot(this.direction),l=-yo.dot(_o),c=yo.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Vl).addScaledVector(_o,f),d}intersectSphere(e,t){if(e.radius<0)return null;ni.subVectors(e.center,this.origin);let n=ni.dot(this.direction),s=ni.dot(ni)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=n.x-o.x,_=n.y-o.y,S=n.z-o.z,y=Math.abs(l),T=Math.abs(c),E=Math.abs(h),v,b,U,A,P,B,I,C,k,W,H,de;if(y>=T&&y>=E?(U=l,B=u,k=p,de=g,l>=0?(v=c,b=h,A=f,P=d,I=x,C=m,W=_,H=S):(v=h,b=c,A=d,P=f,I=m,C=x,W=S,H=_)):T>=E?(U=c,B=f,k=x,de=_,c>=0?(v=h,b=l,A=d,P=u,I=m,C=p,W=S,H=g):(v=l,b=h,A=u,P=d,I=p,C=m,W=g,H=S)):(U=h,B=d,k=m,de=S,h>=0?(v=l,b=c,A=u,P=f,I=p,C=x,W=g,H=_):(v=c,b=l,A=f,P=u,I=x,C=p,W=_,H=g)),U===0)return null;let X=v/U,ie=b/U,ue=1/U,be=A-X*B,Le=P-ie*B,te=I-X*k,oe=C-ie*k,pe=W-X*de,Se=H-ie*de,ce=pe*oe-Se*te,Re=be*Se-Le*pe,qe=te*Le-oe*be;if(s){if(ce<0||Re<0||qe<0)return null}else if((ce<0||Re<0||qe<0)&&(ce>0||Re>0||qe>0))return null;let We=ce+Re+qe;if(We===0)return null;let je=ue*(ce*B+Re*k+qe*de);return(We>0?je<0:je>0)?null:this.at(je/We,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},on=class extends Bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=_a,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qh=new it,Fi=new Jo,Mo=new Si,eu=new D,So=new D,bo=new D,Eo=new D,Wl=new D,wo=new D,tu=new D,To=new D,Je=class extends _t{constructor(e=new lt,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){wo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Wl.fromBufferAttribute(u,e),o?wo.addScaledVector(Wl,h):wo.addScaledVector(Wl.sub(t),h))}t.add(wo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(r),Fi.copy(e.ray).recast(e.near),!(Mo.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(Mo,eu)===null||Fi.origin.distanceToSquared(eu)>(e.far-e.near)**2))&&(Qh.copy(r).invert(),Fi.copy(e.ray).applyMatrix4(Qh),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,T=S;y<T;y+=3){let E=a.getX(y),v=a.getX(y+1),b=a.getX(y+2);s=Ao(this,g,e,n,c,h,u,E,v,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let _=a.getX(m),S=a.getX(m+1),y=a.getX(m+2);s=Ao(this,o,e,n,c,h,u,_,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,T=S;y<T;y+=3){let E=y,v=y+1,b=y+2;s=Ao(this,g,e,n,c,h,u,E,v,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let _=m,S=m+1,y=m+2;s=Ao(this,o,e,n,c,h,u,_,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function _p(i,e,t,n,s,r,o,a){let l;if(e.side===Ht?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ri,a),l===null)return null;To.copy(a),To.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(To);return c<t.near||c>t.far?null:{distance:c,point:To.clone(),object:i}}function Ao(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,So),i.getVertexPosition(l,bo),i.getVertexPosition(c,Eo);let h=_p(i,e,t,n,So,bo,Eo,tu);if(h){let u=new D;ii.getBarycoord(tu,So,bo,Eo,u),s&&(h.uv=ii.getInterpolatedAttribute(s,a,l,c,u,new we)),r&&(h.uv1=ii.getInterpolatedAttribute(r,a,l,c,u,new we)),o&&(h.normal=ii.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};ii.getNormal(So,bo,Eo,f.normal),h.face=f,h.barycoord=u}return h}var bi=class extends fn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Bt,h=Bt,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dn=class extends Ot{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ms=new it,nu=new it,Ro=[],iu=new An,yp=new it,tr=new Je,nr=new Si,Rt=class extends Je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ms),iu.copy(e.boundingBox).applyMatrix4(ms),this.boundingBox.union(iu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ms),nr.copy(e.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(nr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nr.copy(this.boundingSphere),nr.applyMatrix4(n),e.ray.intersectsSphere(nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ms),nu.multiplyMatrices(n,ms),tr.matrixWorld=nu,tr.raycast(e,Ro);for(let o=0,a=Ro.length;o<a;o++){let l=Ro[o];l.instanceId=r,l.object=this,t.push(l)}Ro.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new dn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new bi(new Float32Array(s*this.count),s,this.count,$i,In));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Oi=new Si,Mp=new we(.5,.5),Co=new D,Ei=class{constructor(e=new gn,t=new gn,n=new gn,s=new gn,r=new gn,o=new gn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],_=r[12],S=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-o,d-h,g-p,T-_).normalize(),s[1].setComponents(c+o,d+h,g+p,T+_).normalize(),s[2].setComponents(c+a,d+u,g+x,T+S).normalize(),s[3].setComponents(c-a,d-u,g-x,T-S).normalize(),n)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,d-f,g-m,T-y).normalize();else if(s[4].setComponents(c-l,d-f,g-m,T-y).normalize(),t===Tn)s[5].setComponents(c+l,d+f,g+m,T+y).normalize();else if(t===Ms)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(e){Oi.center.set(0,0,0);let t=Mp.distanceTo(e.center);return Oi.radius=.7071067811865476+t,Oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Co.x=s.normal.x>0?e.max.x:e.min.x,Co.y=s.normal.y>0?e.max.y:e.min.y,Co.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Co)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},su=new it,$o=class i{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];su.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ei),n[s].setFromProjectionMatrix(su,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ei),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Mr=class extends fn{constructor(e=[],t=Zi,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yt=class extends fn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zn=class extends fn{constructor(e,t,n=Mn,s,r,o,a=Bt,l=Bt,c,h=ri,u=1){if(h!==ri&&h!==ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Es(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Sr=class extends zn{constructor(e,t=Mn,n=Zi,s,r,o=Bt,a=Bt,l,c=ri){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},br=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ht=class i extends lt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(u,2));function p(x,m,g,_,S,y,T,E,v,b,U){let A=y/v,P=T/b,B=y/2,I=T/2,C=E/2,k=v+1,W=b+1,H=0,de=0,X=new D;for(let ie=0;ie<W;ie++){let ue=ie*P-I;for(let be=0;be<k;be++){let Le=be*A-B;X[x]=Le*_,X[m]=ue*S,X[g]=C,c.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[g]=E>0?1:-1,h.push(X.x,X.y,X.z),u.push(be/v),u.push(1-ie/b),H+=1}}for(let ie=0;ie<b;ie++)for(let ue=0;ue<v;ue++){let be=f+ue+k*ie,Le=f+ue+k*(ie+1),te=f+(ue+1)+k*(ie+1),oe=f+(ue+1)+k*ie;l.push(be,Le,oe),l.push(Le,te,oe),de+=6}a.addGroup(d,de,U),d+=de,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Cs=class i extends lt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,p=n*2+r,x=s+1,m=new D,g=new D;for(let _=0;_<=p;_++){let S=0,y=0,T=0,E=0;if(_<=n){let U=_/n,A=U*Math.PI/2;y=-h-e*Math.cos(A),T=e*Math.sin(A),E=-e*Math.cos(A),S=U*u}else if(_<=n+r){let U=(_-n)/r;y=-h+U*t,T=e,E=0,S=u+U*f}else{let U=(_-n-r)/n,A=U*Math.PI/2;y=h+e*Math.sin(A),T=e*Math.cos(A),E=e*Math.sin(A),S=u+f+U*u}let v=Math.max(0,Math.min(1,S/d)),b=0;_===0?b=.5/s:_===p&&(b=-.5/s);for(let U=0;U<=s;U++){let A=U/s,P=A*Math.PI*2,B=Math.sin(P),I=Math.cos(P);g.x=-T*I,g.y=y,g.z=T*B,a.push(g.x,g.y,g.z),m.set(-T*I,E,T*B),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+b,v)}if(_>0){let U=(_-1)*x;for(let A=0;A<s;A++){let P=U+A,B=U+A+1,I=_*x+A,C=_*x+A+1;o.push(P,B,I),o.push(B,C,I)}}}this.setIndex(o),this.setAttribute("position",new Fe(a,3)),this.setAttribute("normal",new Fe(l,3)),this.setAttribute("uv",new Fe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Er=class i extends lt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new D,h=new we;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Fe(o,3)),this.setAttribute("normal",new Fe(a,3)),this.setAttribute("uv",new Fe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ut=class i extends lt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],m=n/2,g=0;_(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(f,3)),this.setAttribute("uv",new Fe(d,2));function _(){let y=new D,T=new D,E=0,v=(t-e)/n;for(let b=0;b<=r;b++){let U=[],A=b/r,P=A*(t-e)+e;for(let B=0;B<=s;B++){let I=B/s,C=I*l+a,k=Math.sin(C),W=Math.cos(C);T.x=P*k,T.y=-A*n+m,T.z=P*W,u.push(T.x,T.y,T.z),y.set(k,v,W).normalize(),f.push(y.x,y.y,y.z),d.push(I,1-A),U.push(p++)}x.push(U)}for(let b=0;b<s;b++)for(let U=0;U<r;U++){let A=x[U][b],P=x[U+1][b],B=x[U+1][b+1],I=x[U][b+1];(e>0||U!==0)&&(h.push(A,P,I),E+=3),(t>0||U!==r-1)&&(h.push(P,B,I),E+=3)}c.addGroup(g,E,0),g+=E}function S(y){let T=p,E=new we,v=new D,b=0,U=y===!0?e:t,A=y===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),p++;let P=p;for(let B=0;B<=s;B++){let C=B/s*l+a,k=Math.cos(C),W=Math.sin(C);v.x=U*W,v.y=m*A,v.z=U*k,u.push(v.x,v.y,v.z),f.push(0,A,0),E.x=k*.5+.5,E.y=W*.5*A+.5,d.push(E.x,E.y),p++}for(let B=0;B<s;B++){let I=T+B,C=P+B;y===!0?h.push(C,C+1,I):h.push(C+1,C,I),b+=3}c.addGroup(g,b,y===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ps=class i extends ut{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ko=class i extends lt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Fe(r,3)),this.setAttribute("normal",new Fe(r.slice(),3)),this.setAttribute("uv",new Fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let S=new D,y=new D,T=new D;for(let E=0;E<t.length;E+=3)d(t[E+0],S),d(t[E+1],y),d(t[E+2],T),l(S,y,T,_)}function l(_,S,y,T){let E=T+1,v=[];for(let b=0;b<=E;b++){v[b]=[];let U=_.clone().lerp(y,b/E),A=S.clone().lerp(y,b/E),P=E-b;for(let B=0;B<=P;B++)B===0&&b===E?v[b][B]=U:v[b][B]=U.clone().lerp(A,B/P)}for(let b=0;b<E;b++)for(let U=0;U<2*(E-b)-1;U++){let A=Math.floor(U/2);U%2===0?(f(v[b][A+1]),f(v[b+1][A]),f(v[b][A])):(f(v[b][A+1]),f(v[b+1][A+1]),f(v[b+1][A]))}}function c(_){let S=new D;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(_),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){let _=new D;for(let S=0;S<r.length;S+=3){_.x=r[S+0],_.y=r[S+1],_.z=r[S+2];let y=m(_)/2/Math.PI+.5,T=g(_)/Math.PI+.5;o.push(y,1-T)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){let S=o[_+0],y=o[_+2],T=o[_+4],E=Math.max(S,y,T),v=Math.min(S,y,T);E>.9&&v<.1&&(S<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,S){let y=_*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function p(){let _=new D,S=new D,y=new D,T=new D,E=new we,v=new we,b=new we;for(let U=0,A=0;U<r.length;U+=9,A+=6){_.set(r[U+0],r[U+1],r[U+2]),S.set(r[U+3],r[U+4],r[U+5]),y.set(r[U+6],r[U+7],r[U+8]),E.set(o[A+0],o[A+1]),v.set(o[A+2],o[A+3]),b.set(o[A+4],o[A+5]),T.copy(_).add(S).add(y).divideScalar(3);let P=m(T);x(E,A+0,_,P),x(v,A+2,S,P),x(b,A+4,y,P)}}function x(_,S,y,T){T<0&&_.x===1&&(o[S]=_.x-1),y.x===0&&y.z===0&&(o[S]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var _n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new we:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new it;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ft(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ft(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Is=class extends _n{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new we){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},jo=class extends Is{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Lc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ru=new D,ou=new D,Xl=new Lc,ql=new Lc,Yl=new Lc,Ls=class extends _n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ou.subVectors(s[0],s[1]).add(s[0]),c=ou);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ru.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ru),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Xl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,m),ql.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,m),Yl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Xl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ql.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Yl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Xl.calc(l),ql.calc(l),Yl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function au(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Sp(i,e){let t=1-i;return t*t*e}function bp(i,e){return 2*(1-i)*i*e}function Ep(i,e){return i*i*e}function ar(i,e,t,n){return Sp(i,e)+bp(i,t)+Ep(i,n)}function wp(i,e){let t=1-i;return t*t*t*e}function Tp(i,e){let t=1-i;return 3*t*t*i*e}function Ap(i,e){return 3*(1-i)*i*i*e}function Rp(i,e){return i*i*i*e}function lr(i,e,t,n,s){return wp(i,e)+Tp(i,t)+Ap(i,n)+Rp(i,s)}var wr=class extends _n{constructor(e=new we,t=new we,n=new we,s=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new we){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lr(e,s.x,r.x,o.x,a.x),lr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qo=class extends _n{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lr(e,s.x,r.x,o.x,a.x),lr(e,s.y,r.y,o.y,a.y),lr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tr=class extends _n{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new we){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ea=class extends _n{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ar=class extends _n{constructor(e=new we,t=new we,n=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new we){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ar(e,s.x,r.x,o.x),ar(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rr=class extends _n{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ar(e,s.x,r.x,o.x),ar(e,s.y,r.y,o.y),ar(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cr=class extends _n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(au(a,l.x,c.x,h.x,u.x),au(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new we().fromArray(s))}return this}},ta=Object.freeze({__proto__:null,ArcCurve:jo,CatmullRomCurve3:Ls,CubicBezierCurve:wr,CubicBezierCurve3:Qo,EllipseCurve:Is,LineCurve:Tr,LineCurve3:ea,QuadraticBezierCurve:Ar,QuadraticBezierCurve3:Rr,SplineCurve:Cr}),na=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ta[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ta[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Pr=class extends na{constructor(e){super(),this.type="Path",this.currentPoint=new we,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Tr(this.currentPoint.clone(),new we(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ar(this.currentPoint.clone(),new we(e,t),new we(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new wr(this.currentPoint.clone(),new we(e,t),new we(n,s),new we(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Cr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Is(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ds=class extends Pr{constructor(e){super(e),this.uuid=hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Pr().fromJSON(s))}return this}};function Cp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Qu(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Np(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ir(r,o,t,a,l,c,0),o}function Qu(i,e,t,n,s){let r;if(s===Xp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=lu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=lu(o/n|0,i[o],i[o+1],r);return r&&Ns(r,r.next)&&(Dr(r),r=r.next),r}function Bi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ns(t,t.next)||Lt(t.prev,t,t.next)===0)){if(Dr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ir(i,e,t,n,s,r,o){if(!i)return;!o&&r&&zp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Ip(i,n,s,r):Pp(i)){e.push(l.i,i.i,c.i),Dr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Lp(Bi(i),e),Ir(i,e,t,n,s,r,2)):o===2&&Dp(i,e,t,n,s,r):Ir(Bi(i),e,t,n,s,r,1);break}}}function Pp(i){let e=i.prev,t=i,n=i.next;if(Lt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&ir(s,a,r,l,o,c,p.x,p.y)&&Lt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ip(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Lt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),x=Math.max(a,l,c),m=Math.max(h,u,f),g=Ql(d,p,e,t,n),_=Ql(x,m,e,t,n),S=i.prevZ,y=i.nextZ;for(;S&&S.z>=g&&y&&y.z<=_;){if(S.x>=d&&S.x<=x&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&ir(a,h,l,u,c,f,S.x,S.y)&&Lt(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&ir(a,h,l,u,c,f,y.x,y.y)&&Lt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=g;){if(S.x>=d&&S.x<=x&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&ir(a,h,l,u,c,f,S.x,S.y)&&Lt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&ir(a,h,l,u,c,f,y.x,y.y)&&Lt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Lp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ns(n,s)&&tf(n,t,t.next,s)&&Lr(n,s)&&Lr(s,n)&&(e.push(n.i,t.i,s.i),Dr(t),Dr(t.next),t=i=s),t=t.next}while(t!==i);return Bi(t)}function Dp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Gp(o,a)){let l=nf(o,a);o=Bi(o,o.next),l=Bi(l,l.next),Ir(o,e,t,n,s,r,0),Ir(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Np(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Qu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(kp(c))}s.sort(Up);for(let r=0;r<s.length;r++)t=Fp(s[r],t);return t}function Up(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Fp(i,e){let t=Op(i,e);if(!t)return e;let n=nf(t,i);return Bi(n,n.next),Bi(t,t.next)}function Op(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Ns(i,t))return t;do{if(Ns(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&ef(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Lr(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Bp(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Bp(i,e){return Lt(i.prev,i,e.prev)<0&&Lt(e.next,i,i.next)<0}function zp(i,e,t,n){let s=i;do s.z===0&&(s.z=Ql(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Hp(s)}function Hp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Ql(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function kp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ef(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ir(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&ef(i,e,t,n,s,r,o,a)}function Gp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Vp(i,e)&&(Lr(i,e)&&Lr(e,i)&&Wp(i,e)&&(Lt(i.prev,i,e.prev)||Lt(i,e.prev,e))||Ns(i,e)&&Lt(i.prev,i,i.next)>0&&Lt(e.prev,e,e.next)>0)}function Lt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ns(i,e){return i.x===e.x&&i.y===e.y}function tf(i,e,t,n){let s=Io(Lt(i,e,t)),r=Io(Lt(i,e,n)),o=Io(Lt(t,n,i)),a=Io(Lt(t,n,e));return!!(s!==r&&o!==a||s===0&&Po(i,t,e)||r===0&&Po(i,n,e)||o===0&&Po(t,i,n)||a===0&&Po(t,e,n))}function Po(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Io(i){return i>0?1:i<0?-1:0}function Vp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&tf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Lr(i,e){return Lt(i.prev,i,i.next)<0?Lt(i,e,i.next)>=0&&Lt(i,i.prev,e)>=0:Lt(i,e,i.prev)<0||Lt(i,i.next,e)<0}function Wp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function nf(i,e){let t=ec(i.i,i.x,i.y),n=ec(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function lu(i,e,t,n){let s=ec(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Dr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ec(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var tc=class{static triangulate(e,t,n=2){return Cp(e,t,n)}},xn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];cu(e),hu(n,e);let o=e.length;t.forEach(cu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,hu(n,t[l]);let a=tc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function cu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function hu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Nr=class i extends lt{constructor(e=new Ds([new we(.5,.5),new we(-.5,.5),new we(-.5,-.5),new we(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Fe(s,3)),this.setAttribute("uv",new Fe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:qp,S,y=!1,T,E,v,b;if(g){S=g.getSpacedPoints(h),y=!0,f=!1;let me=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,me),E=new D,v=new D,b=new D}f||(m=0,d=0,p=0,x=0);let U=a.extractPoints(c),A=U.shape,P=U.holes;if(!xn.isClockWise(A)){A=A.reverse();for(let me=0,Te=P.length;me<Te;me++){let Pe=P[me];xn.isClockWise(Pe)&&(P[me]=Pe.reverse())}}function I(me){let Pe=10000000000000001e-36,Be=me[0];for(let J=1;J<=me.length;J++){let j=J%me.length,le=me[j],_e=le.x-Be.x,De=le.y-Be.y,Z=_e*_e+De*De,N=Math.max(Math.abs(le.x),Math.abs(le.y),Math.abs(Be.x),Math.abs(Be.y)),Me=Pe*N*N;if(Z<=Me){me.splice(j,1),J--;continue}Be=le}}I(A),P.forEach(I);let C=P.length,k=A;for(let me=0;me<C;me++){let Te=P[me];A=A.concat(Te)}function W(me,Te,Pe){return Te||nt("ExtrudeGeometry: vec does not exist"),me.clone().addScaledVector(Te,Pe)}let H=A.length;function de(me,Te,Pe){let Be,J,j,le=me.x-Te.x,_e=me.y-Te.y,De=Pe.x-me.x,Z=Pe.y-me.y,N=le*le+_e*_e,Me=le*Z-_e*De;if(Math.abs(Me)>Number.EPSILON){let ae=Math.sqrt(N),ze=Math.sqrt(De*De+Z*Z),z=Te.x-_e/ae,xe=Te.y+le/ae,fe=Pe.x-Z/ze,Ce=Pe.y+De/ze,R=((fe-z)*Z-(Ce-xe)*De)/(le*Z-_e*De);Be=z+le*R-me.x,J=xe+_e*R-me.y;let M=Be*Be+J*J;if(M<=2)return new we(Be,J);j=Math.sqrt(M/2)}else{let ae=!1;le>Number.EPSILON?De>Number.EPSILON&&(ae=!0):le<-Number.EPSILON?De<-Number.EPSILON&&(ae=!0):Math.sign(_e)===Math.sign(Z)&&(ae=!0),ae?(Be=-_e,J=le,j=Math.sqrt(N)):(Be=le,J=_e,j=Math.sqrt(N/2))}return new we(Be/j,J/j)}let X=[];for(let me=0,Te=k.length,Pe=Te-1,Be=me+1;me<Te;me++,Pe++,Be++)Pe===Te&&(Pe=0),Be===Te&&(Be=0),X[me]=de(k[me],k[Pe],k[Be]);let ie=[],ue,be=X.concat();for(let me=0,Te=C;me<Te;me++){let Pe=P[me];ue=[];for(let Be=0,J=Pe.length,j=J-1,le=Be+1;Be<J;Be++,j++,le++)j===J&&(j=0),le===J&&(le=0),ue[Be]=de(Pe[Be],Pe[j],Pe[le]);ie.push(ue),be=be.concat(ue)}let Le;if(m===0)Le=xn.triangulateShape(k,P);else{let me=[],Te=[];for(let Pe=0;Pe<m;Pe++){let Be=Pe/m,J=d*Math.cos(Be*Math.PI/2),j=p*Math.sin(Be*Math.PI/2)+x;for(let le=0,_e=k.length;le<_e;le++){let De=W(k[le],X[le],j);Re(De.x,De.y,-J),Be===0&&me.push(De)}for(let le=0,_e=C;le<_e;le++){let De=P[le];ue=ie[le];let Z=[];for(let N=0,Me=De.length;N<Me;N++){let ae=W(De[N],ue[N],j);Re(ae.x,ae.y,-J),Be===0&&Z.push(ae)}Be===0&&Te.push(Z)}}Le=xn.triangulateShape(me,Te)}let te=Le.length,oe=p+x;for(let me=0;me<H;me++){let Te=f?W(A[me],be[me],oe):A[me];y?(v.copy(T.normals[0]).multiplyScalar(Te.x),E.copy(T.binormals[0]).multiplyScalar(Te.y),b.copy(S[0]).add(v).add(E),Re(b.x,b.y,b.z)):Re(Te.x,Te.y,0)}for(let me=1;me<=h;me++)for(let Te=0;Te<H;Te++){let Pe=f?W(A[Te],be[Te],oe):A[Te];y?(v.copy(T.normals[me]).multiplyScalar(Pe.x),E.copy(T.binormals[me]).multiplyScalar(Pe.y),b.copy(S[me]).add(v).add(E),Re(b.x,b.y,b.z)):Re(Pe.x,Pe.y,u/h*me)}for(let me=m-1;me>=0;me--){let Te=me/m,Pe=d*Math.cos(Te*Math.PI/2),Be=p*Math.sin(Te*Math.PI/2)+x;for(let J=0,j=k.length;J<j;J++){let le=W(k[J],X[J],Be);Re(le.x,le.y,u+Pe)}for(let J=0,j=P.length;J<j;J++){let le=P[J];ue=ie[J];for(let _e=0,De=le.length;_e<De;_e++){let Z=W(le[_e],ue[_e],Be);y?Re(Z.x,Z.y+S[h-1].y,S[h-1].x+Pe):Re(Z.x,Z.y,u+Pe)}}}pe(),Se();function pe(){let me=s.length/3;if(f){let Te=0,Pe=H*Te;for(let Be=0;Be<te;Be++){let J=Le[Be];qe(J[2]+Pe,J[1]+Pe,J[0]+Pe)}Te=h+m*2,Pe=H*Te;for(let Be=0;Be<te;Be++){let J=Le[Be];qe(J[0]+Pe,J[1]+Pe,J[2]+Pe)}}else{for(let Te=0;Te<te;Te++){let Pe=Le[Te];qe(Pe[2],Pe[1],Pe[0])}for(let Te=0;Te<te;Te++){let Pe=Le[Te];qe(Pe[0]+H*h,Pe[1]+H*h,Pe[2]+H*h)}}n.addGroup(me,s.length/3-me,0)}function Se(){let me=s.length/3,Te=0;ce(k,Te),Te+=k.length;for(let Pe=0,Be=P.length;Pe<Be;Pe++){let J=P[Pe];ce(J,Te),Te+=J.length}n.addGroup(me,s.length/3-me,1)}function ce(me,Te){let Pe=me.length;for(;--Pe>=0;){let Be=Pe,J=Pe-1;J<0&&(J=me.length-1);for(let j=0,le=h+m*2;j<le;j++){let _e=H*j,De=H*(j+1),Z=Te+Be+_e,N=Te+J+_e,Me=Te+J+De,ae=Te+Be+De;We(Z,N,Me,ae)}}}function Re(me,Te,Pe){l.push(me),l.push(Te),l.push(Pe)}function qe(me,Te,Pe){je(me),je(Te),je(Pe);let Be=s.length/3,J=_.generateTopUV(n,s,Be-3,Be-2,Be-1);Qe(J[0]),Qe(J[1]),Qe(J[2])}function We(me,Te,Pe,Be){je(me),je(Te),je(Be),je(Te),je(Pe),je(Be);let J=s.length/3,j=_.generateSideWallUV(n,s,J-6,J-3,J-2,J-1);Qe(j[0]),Qe(j[1]),Qe(j[3]),Qe(j[1]),Qe(j[2]),Qe(j[3])}function je(me){s.push(l[me*3+0]),s.push(l[me*3+1]),s.push(l[me*3+2])}function Qe(me){r.push(me.x),r.push(me.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Yp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ta[s.type]().fromJSON(s)),new i(n,e.options)}},qp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new we(r,o),new we(a,l),new we(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new we(o,1-l),new we(c,1-u),new we(f,1-p),new we(x,1-g)]:[new we(a,1-l),new we(h,1-u),new we(d,1-p),new we(m,1-g)]}};function Yp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var qn=class i extends Ko{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Nt=class i extends lt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let _=g*f-o;for(let S=0;S<c;S++){let y=S*u-r;p.push(y,-_,0),x.push(0,0,1),m.push(S/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let S=_+c*g,y=_+c*(g+1),T=_+1+c*(g+1),E=_+1+c*g;d.push(S,y,E),d.push(y,T,E)}this.setIndex(d),this.setAttribute("position",new Fe(p,3)),this.setAttribute("normal",new Fe(x,3)),this.setAttribute("uv",new Fe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ur=class i extends lt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new D,p=new we;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let _=g+m,S=_,y=_+n+1,T=_+n+2,E=_+1;a.push(S,y,E),a.push(y,T,E)}}this.setIndex(a),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Rn=class i extends lt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,f=new D,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let _=[],S=g/n,y=o+S*a,T=e*Math.cos(y),E=Math.sqrt(e*e-T*T),v=0;g===0&&o===0?v=.5/t:g===n&&l===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){let U=b/t,A=s+U*r;u.x=-E*Math.cos(A),u.y=T,u.z=E*Math.sin(A),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(U+v,1-S),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let S=h[g][_+1],y=h[g][_],T=h[g+1][_],E=h[g+1][_+1];(g!==0||o>0)&&d.push(S,y,E),(g!==n-1||l<Math.PI)&&d.push(y,T,E)}this.setIndex(d),this.setAttribute("position",new Fe(p,3)),this.setAttribute("normal",new Fe(x,3)),this.setAttribute("uv",new Fe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cn=class i extends lt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new D,d=new D,p=new D;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let _=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,_=(s+1)*(x-1)+m-1,S=(s+1)*(x-1)+m,y=(s+1)*x+m;l.push(g,_,y),l.push(_,S,y)}this.setIndex(l),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Fr=class i extends lt{constructor(e=new Rr(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new we,h=new D,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(f,3)),this.setAttribute("uv",new Fe(d,2));function x(){for(let S=0;S<t;S++)m(S);m(r===!1?t:0),_(),g()}function m(S){h=e.getPointAt(S/t,h);let y=o.normals[S],T=o.binormals[S];for(let E=0;E<=s;E++){let v=E/s*Math.PI*2,b=Math.sin(v),U=-Math.cos(v);l.x=U*y.x+b*T.x,l.y=U*y.y+b*T.y,l.z=U*y.z+b*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let S=1;S<=t;S++)for(let y=1;y<=s;y++){let T=(s+1)*(S-1)+(y-1),E=(s+1)*S+(y-1),v=(s+1)*S+y,b=(s+1)*(S-1)+y;p.push(T,E,b),p.push(E,v,b)}}function _(){for(let S=0;S<=t;S++)for(let y=0;y<=s;y++)c.x=S/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ta[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var zi=class extends Bn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ie(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Ki(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(uu(s))s.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(uu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=Ki(i[t]);for(let s in n)e[s]=n[s]}return e}function uu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Zp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Dc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var sf={clone:Ki,merge:ln},Jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yt=class extends Bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jp,this.fragmentShader=$p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=Zp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new we().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new st().fromArray(s.value);break;case"m4":this.uniforms[n].value=new it().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ia=class extends yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Hi=class extends Bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$r,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Pt=class extends Bn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$r,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=_a,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sa=class extends Bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ra=class extends Bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Lo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var wi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oa=class extends wi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$l,endingEnd:$l}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kl:r=e,a=2*t-n;break;case jl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kl:o=e,l=2*n-t;break;case jl:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,S=(-1-d)*m+(1.5+d)*x+.5*p,y=d*m-d*x;for(let T=0;T!==a;++T)r[T]=g*o[h+T]+_*o[c+T]+S*o[l+T]+y*o[u+T];return r}},aa=class extends wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},la=class extends wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ca=class extends wi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=d*f+p*2,_=u[g],S=u[g+1],y=e*f+p*2,T=h[y],E=h[y+1],v=jp(n,t,_,T,s);r[p]=rf(v,x,S,E,m)}return r}};function rf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Kp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function jp(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=rf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Kp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gs(t,this.TimeBufferType),this.values=gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gs(e.times,Array),values:gs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Lo(e.settings)&&(n.settings={inTangents:gs(e.settings.inTangents,Array),outTangents:gs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new la(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ca(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case cr:t=this.InterpolantFactoryMethodDiscrete;break;case Xo:t=this.InterpolantFactoryMethodLinear;break;case Uo:t=this.InterpolantFactoryMethodSmooth;break;case Jl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cr;case this.InterpolantFactoryMethodLinear:return Xo;case this.InterpolantFactoryMethodSmooth:return Uo;case this.InterpolantFactoryMethodBezier:return Jl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Lo(this.settings)&&(fu(this.settings.inTangents,e),fu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Lo(this.settings)&&(du(this.settings.inTangents,e),du(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){nt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){nt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&kd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){nt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Uo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Lo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function fu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function du(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=Xo;var Ti=class extends yn{constructor(e,t,n){super(e,t,n)}};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=cr;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};ha.prototype.ValueTypeName="color";var ua=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};ua.prototype.ValueTypeName="number";var fa=class extends wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)vn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Or=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new fa(this.times,this.values,this.getValueSize(),e)}};Or.prototype.ValueTypeName="quaternion";Or.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends yn{constructor(e,t,n){super(e,t,n)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=cr;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var da=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};da.prototype.ValueTypeName="vector";var pa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},of=new pa,ma=class{constructor(e){this.manager=e!==void 0?e:of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ma.DEFAULT_MATERIAL_NAME="__DEFAULT";var Br=class extends _t{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},zr=class extends Br{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Zl=new it,pu=new D,mu=new D,ga=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;pu.setFromMatrixPosition(e.matrixWorld),t.position.copy(pu),mu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Zl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ms||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Do=new D,No=new vn,Gn=new D,oi=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Do,No,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,No,Gn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Do,No,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,No,Gn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},yi=new D,gu=new we,xu=new we,$t=class extends oi{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bs*2*Math.atan(Math.tan(rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yi.x,yi.y).multiplyScalar(-e/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-e/yi.z)}getViewSize(e,t){return this.getViewBounds(e,gu,xu),t.subVectors(xu,gu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ki=class extends oi{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nc=class extends ga{constructor(){super(new ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gi=class extends Br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new nc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Vi=class extends lt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var xs=-90,vs=1,Us=class extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(xs,vs,e,t);s.layers=this.layers,this.add(s);let r=new $t(xs,vs,e,t);r.layers=this.layers,this.add(r);let o=new $t(xs,vs,e,t);o.layers=this.layers,this.add(o);let a=new $t(xs,vs,e,t);a.layers=this.layers,this.add(a);let l=new $t(xs,vs,e,t);l.layers=this.layers,this.add(l);let c=new $t(xs,vs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ms)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},xa=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Nc="\\[\\]\\.:\\/",Qp=new RegExp("["+Nc+"]","g"),Uc="[^"+Nc+"]",em="[^"+Nc.replace("\\.","")+"]",tm=/((?:WC+[\/:])*)/.source.replace("WC",Uc),nm=/(WCOD+)?/.source.replace("WCOD",em),im=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uc),sm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uc),rm=new RegExp("^"+tm+nm+im+sm+"$"),om=["material","materials","bones","map"],ic=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qp,"")}static parseTrackName(e){let t=rm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);om.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=ic;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q_=new Float32Array(1);var kc=class kc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};kc.prototype.isMatrix2=!0;var sc=kc;function Fc(i,e,t,n){let s=am(n);switch(t){case Mc:return i*e;case $i:return i*e/s.components*s.byteLength;case Ta:return i*e/s.components*s.byteLength;case Ci:return i*e*2/s.components*s.byteLength;case Aa:return i*e*2/s.components*s.byteLength;case Sc:return i*e*3/s.components*s.byteLength;case Hn:return i*e*4/s.components*s.byteLength;case Ra:return i*e*4/s.components*s.byteLength;case Wr:case Xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qr:case Yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pa:case La:return Math.max(i,16)*Math.max(e,8)/4;case Ca:case Ia:return Math.max(i,8)*Math.max(e,8)/2;case Da:case Na:case Fa:case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ua:case Zr:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ha:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ka:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case qa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case $a:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ka:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ja:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Qa:case el:case tl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case nl:case il:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Jr:case sl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function am(i){switch(i){case an:case xc:return{byteLength:1,components:1};case zs:case vc:case jt:return{byteLength:2,components:1};case Ea:case wa:return{byteLength:2,components:4};case Mn:case ba:case In:return{byteLength:4,components:1};case _c:case yc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Rf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function fm(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pm=`#ifdef USE_ALPHAHASH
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
#endif`,mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_m=`#ifdef USE_AOMAP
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
#endif`,ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mm=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tm=`#ifdef USE_IRIDESCENCE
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
#endif`,Am=`#ifdef USE_BUMPMAP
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Fm=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Om=`vec3 transformedNormal = objectNormal;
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
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qm=`#ifdef USE_GRADIENTMAP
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
}`,eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ig=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,sg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,hg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ug=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,fg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,dg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sg=`#if defined( USE_POINTS_UV )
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
#endif`,bg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Eg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ag=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`#ifdef USE_MORPHTARGETS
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
#endif`,Cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ig=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ug=`#ifdef USE_NORMALMAP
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
#endif`,Fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Og=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,$g=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Kg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,jg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qg=`#ifdef USE_SKINNING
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
#endif`,e0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t0=`#ifdef USE_SKINNING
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
#endif`,n0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o0=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,a0=`#ifdef USE_TRANSMISSION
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,u0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,f0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d0=`uniform sampler2D t2D;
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`#include <common>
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
}`,_0=`#if DEPTH_PACKING == 3200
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
}`,y0=`#define DISTANCE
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
}`,M0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`uniform float scale;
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
}`,w0=`uniform vec3 diffuse;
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
}`,T0=`#include <common>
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
}`,A0=`uniform vec3 diffuse;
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
}`,R0=`#define LAMBERT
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
}`,C0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,P0=`#define MATCAP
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
}`,I0=`#define MATCAP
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
}`,L0=`#define NORMAL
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
}`,D0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,N0=`#define PHONG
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
}`,U0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,F0=`#define STANDARD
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
}`,O0=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,B0=`#define TOON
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
}`,z0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,H0=`uniform float size;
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
}`,k0=`uniform vec3 diffuse;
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
}`,G0=`#include <common>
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
}`,V0=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,W0=`uniform float rotation;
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
}`,X0=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:dm,alphahash_pars_fragment:pm,alphamap_fragment:mm,alphamap_pars_fragment:gm,alphatest_fragment:xm,alphatest_pars_fragment:vm,aomap_fragment:_m,aomap_pars_fragment:ym,batching_pars_vertex:Mm,batching_vertex:Sm,begin_vertex:bm,beginnormal_vertex:Em,bsdfs:wm,iridescence_fragment:Tm,bumpmap_pars_fragment:Am,clipping_planes_fragment:Rm,clipping_planes_pars_fragment:Cm,clipping_planes_pars_vertex:Pm,clipping_planes_vertex:Im,color_fragment:Lm,color_pars_fragment:Dm,color_pars_vertex:Nm,color_vertex:Um,common:Fm,defaultnormal_vertex:Om,displacementmap_pars_vertex:Bm,displacementmap_vertex:zm,emissivemap_fragment:Hm,emissivemap_pars_fragment:km,colorspace_fragment:Gm,colorspace_pars_fragment:Vm,envmap_fragment:Wm,envmap_common_pars_fragment:Xm,envmap_pars_fragment:qm,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:sg,envmap_vertex:Zm,fog_vertex:Jm,fog_pars_vertex:$m,fog_fragment:Km,fog_pars_fragment:jm,gradientmap_pars_fragment:Qm,lightmap_pars_fragment:eg,lights_lambert_fragment:tg,lights_lambert_pars_fragment:ng,lights_pars_begin:ig,lights_toon_fragment:rg,lights_toon_pars_fragment:og,lights_phong_fragment:ag,lights_phong_pars_fragment:lg,lights_physical_fragment:cg,lights_physical_pars_fragment:hg,lights_fragment_begin:ug,lights_fragment_maps:fg,lights_fragment_end:dg,lightprobes_pars_fragment:pg,logdepthbuf_fragment:mg,logdepthbuf_pars_fragment:gg,logdepthbuf_pars_vertex:xg,logdepthbuf_vertex:vg,map_fragment:_g,map_pars_fragment:yg,map_particle_fragment:Mg,map_particle_pars_fragment:Sg,metalnessmap_fragment:bg,metalnessmap_pars_fragment:Eg,morphinstance_vertex:wg,morphcolor_vertex:Tg,morphnormal_vertex:Ag,morphtarget_pars_vertex:Rg,morphtarget_vertex:Cg,normal_fragment_begin:Pg,normal_fragment_maps:Ig,normal_pars_fragment:Lg,normal_pars_vertex:Dg,normal_vertex:Ng,normalmap_pars_fragment:Ug,clearcoat_normal_fragment_begin:Fg,clearcoat_normal_fragment_maps:Og,clearcoat_pars_fragment:Bg,iridescence_pars_fragment:zg,opaque_fragment:Hg,packing:kg,premultiplied_alpha_fragment:Gg,project_vertex:Vg,dithering_fragment:Wg,dithering_pars_fragment:Xg,roughnessmap_fragment:qg,roughnessmap_pars_fragment:Yg,shadowmap_pars_fragment:Zg,shadowmap_pars_vertex:Jg,shadowmap_vertex:$g,shadowmask_pars_fragment:Kg,skinbase_vertex:jg,skinning_pars_vertex:Qg,skinning_vertex:e0,skinnormal_vertex:t0,specularmap_fragment:n0,specularmap_pars_fragment:i0,tonemapping_fragment:s0,tonemapping_pars_fragment:r0,transmission_fragment:o0,transmission_pars_fragment:a0,uv_pars_fragment:l0,uv_pars_vertex:c0,uv_vertex:h0,worldpos_vertex:u0,background_vert:f0,background_frag:d0,backgroundCube_vert:p0,backgroundCube_frag:m0,cube_vert:g0,cube_frag:x0,depth_vert:v0,depth_frag:_0,distance_vert:y0,distance_frag:M0,equirect_vert:S0,equirect_frag:b0,linedashed_vert:E0,linedashed_frag:w0,meshbasic_vert:T0,meshbasic_frag:A0,meshlambert_vert:R0,meshlambert_frag:C0,meshmatcap_vert:P0,meshmatcap_frag:I0,meshnormal_vert:L0,meshnormal_frag:D0,meshphong_vert:N0,meshphong_frag:U0,meshphysical_vert:F0,meshphysical_frag:O0,meshtoon_vert:B0,meshtoon_frag:z0,points_vert:H0,points_frag:k0,shadow_vert:G0,shadow_frag:V0,sprite_vert:W0,sprite_frag:X0},He={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Jn={basic:{uniforms:ln([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:ln([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:ln([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:ln([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:ln([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new Ie(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:ln([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:ln([He.points,He.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:ln([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:ln([He.common,He.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:ln([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:ln([He.sprite,He.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:ln([He.common,He.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:ln([He.lights,He.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Jn.physical={uniforms:ln([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var ol={r:0,b:0,g:0},q0=new it,Cf=new st;Cf.set(-1,0,0,0,1,0,0,0,1);function Y0(i,e,t,n,s,r){let o=new Ie(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){let y=_.backgroundBlurriness>0;S=e.get(S,y)}return S}function p(_){let S=!1,y=d(_);y===null?m(o,a):y&&y.isColor&&(m(y,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,S){let y=d(S);y&&y.isCubeTexture?(c===void 0&&(c=new Je(new ht(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:Ki(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(q0.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Cf),c.material.toneMapped=gt.getTransfer(y.colorSpace)!==St,(h!==y||u!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Je(new Nt(2,2),new yt({name:"BackgroundMaterial",uniforms:Ki(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=gt.getTransfer(y.colorSpace)!==St,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,S){_.getRGB(ol,Dc(i)),t.buffers.color.setClear(ol.r,ol.g,ol.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,S=1){o.set(_),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:p,addToRenderList:x,dispose:g}}function Z0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(P,B,I,C,k){let W=!1,H=u(P,C,I,B);r!==H&&(r=H,c(r.object)),W=d(P,C,I,k),W&&p(P,C,I,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,y(P,B,I,C),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,B,I,C){let k=C.wireframe===!0,W=n[B.id];W===void 0&&(W={},n[B.id]=W);let H=P.isInstancedMesh===!0?P.id:0,de=W[H];de===void 0&&(de={},W[H]=de);let X=de[I.id];X===void 0&&(X={},de[I.id]=X);let ie=X[k];return ie===void 0&&(ie=f(l()),X[k]=ie),ie}function f(P){let B=[],I=[],C=[];for(let k=0;k<t;k++)B[k]=0,I[k]=0,C[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:I,attributeDivisors:C,object:P,attributes:{},index:null}}function d(P,B,I,C){let k=r.attributes,W=B.attributes,H=0,de=I.getAttributes();for(let X in de)if(de[X].location>=0){let ue=k[X],be=W[X];if(be===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(be=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(be=P.instanceColor)),ue===void 0||ue.attribute!==be||be&&ue.data!==be.data)return!0;H++}return r.attributesNum!==H||r.index!==C}function p(P,B,I,C){let k={},W=B.attributes,H=0,de=I.getAttributes();for(let X in de)if(de[X].location>=0){let ue=W[X];ue===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(ue=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(ue=P.instanceColor));let be={};be.attribute=ue,ue&&ue.data&&(be.data=ue.data),k[X]=be,H++}r.attributes=k,r.attributesNum=H,r.index=C}function x(){let P=r.newAttributes;for(let B=0,I=P.length;B<I;B++)P[B]=0}function m(P){g(P,0)}function g(P,B){let I=r.newAttributes,C=r.enabledAttributes,k=r.attributeDivisors;I[P]=1,C[P]===0&&(i.enableVertexAttribArray(P),C[P]=1),k[P]!==B&&(i.vertexAttribDivisor(P,B),k[P]=B)}function _(){let P=r.newAttributes,B=r.enabledAttributes;for(let I=0,C=B.length;I<C;I++)B[I]!==P[I]&&(i.disableVertexAttribArray(I),B[I]=0)}function S(P,B,I,C,k,W,H){H===!0?i.vertexAttribIPointer(P,B,I,k,W):i.vertexAttribPointer(P,B,I,C,k,W)}function y(P,B,I,C){x();let k=C.attributes,W=I.getAttributes(),H=B.defaultAttributeValues;for(let de in W){let X=W[de];if(X.location>=0){let ie=k[de];if(ie===void 0&&(de==="instanceMatrix"&&P.instanceMatrix&&(ie=P.instanceMatrix),de==="instanceColor"&&P.instanceColor&&(ie=P.instanceColor)),ie!==void 0){let ue=ie.normalized,be=ie.itemSize,Le=e.get(ie);if(Le===void 0)continue;let te=Le.buffer,oe=Le.type,pe=Le.bytesPerElement,Se=oe===i.INT||oe===i.UNSIGNED_INT||ie.gpuType===ba;if(ie.isInterleavedBufferAttribute){let ce=ie.data,Re=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,qe=ie.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let We=0;We<X.locationSize;We++)g(X.location+We,ce.meshPerAttribute);P.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let We=0;We<X.locationSize;We++)m(X.location+We);i.bindBuffer(i.ARRAY_BUFFER,te);for(let We=0;We<X.locationSize;We++)S(X.location+We,be/X.locationSize,oe,ue,Re*pe,(qe+be/X.locationSize*We)*pe,Se)}else{if(ie.isInstancedBufferAttribute){for(let ce=0;ce<X.locationSize;ce++)g(X.location+ce,ie.meshPerAttribute);P.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ce=0;ce<X.locationSize;ce++)m(X.location+ce);i.bindBuffer(i.ARRAY_BUFFER,te);for(let ce=0;ce<X.locationSize;ce++)S(X.location+ce,be/X.locationSize,oe,ue,be*pe,be/X.locationSize*ce*pe,Se)}}else if(H!==void 0){let ue=H[de];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(X.location,ue);break;case 3:i.vertexAttrib3fv(X.location,ue);break;case 4:i.vertexAttrib4fv(X.location,ue);break;default:i.vertexAttrib1fv(X.location,ue)}}}}_()}function T(){U();for(let P in n){let B=n[P];for(let I in B){let C=B[I];for(let k in C){let W=C[k];for(let H in W)h(W[H].object),delete W[H];delete C[k]}}delete n[P]}}function E(P){if(n[P.id]===void 0)return;let B=n[P.id];for(let I in B){let C=B[I];for(let k in C){let W=C[k];for(let H in W)h(W[H].object),delete W[H];delete C[k]}}delete n[P.id]}function v(P){for(let B in n){let I=n[B];for(let C in I){let k=I[C];if(k[P.id]===void 0)continue;let W=k[P.id];for(let H in W)h(W[H].object),delete W[H];delete k[P.id]}}}function b(P){for(let B in n){let I=n[B],C=P.isInstancedMesh===!0?P.id:0,k=I[C];if(k!==void 0){for(let W in k){let H=k[W];for(let de in H)h(H[de].object),delete H[de];delete k[W]}delete I[C],Object.keys(I).length===0&&delete n[B]}}}function U(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function J0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function $0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Hn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let b=v===jt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==an&&v!==In&&!b&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(et("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:y,maxSamples:T,samples:E}}function K0(i){let e=this,t=null,n=0,s=!1,r=!1,o=new gn,a=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,S=_*4,y=g.clippingState||null;l.value=y,y=h(p,f,S,d);for(let T=0;T!==S;++T)y[T]=t[T];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,y=d;S!==x;++S,y+=4)o.copy(u[S]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Qr=class extends zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Mr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ht(5,5,5),r=new yt({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:Xi});r.uniforms.tEquirect.value=t;let o=new Je(s,r),a=t.minFilter;return t.minFilter===Kt&&(t.minFilter=Ct),new Us(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},af=256,j0=3,Q0=20,Pf=256,If=16,ex=3,tx=new D,nx=new Ie,ks=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Us(1,10,null),this._boxMesh=new Je(new ht(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=tx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(nx));let m=new Us(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(af,Cc(e))}_fromTexture(e,t){e.mapping===Zi||e.mapping===Bs?this._setSize(e.image.length===0?af:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=lf(e,!1,!1),n=Math.log2(e)-j0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Zi||e.mapping===Bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=hf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ix(),this._integrationMaterial=sx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/If);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-ex)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Pf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function lf(i,e,t){return new Qr(i,{minFilter:Kt,generateMipmaps:e,type:jt,colorSpace:hr,depthBuffer:t})}function eo(i,e,t){return new yt({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:Ht,blending:Xi,depthTest:!1,depthWrite:!1})}function ix(){return eo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function sx(){return eo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:If}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function rx(){return eo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Q0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function cf(){return eo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function hf(){return eo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ox(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===ya||d===Ma)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new Qr(p.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===ya||d===Ma,x=d===Zi||d===Bs;if(p||x){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new ks(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return p&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new ks(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===ya?f.mapping=Zi:d===Ma&&(f.mapping=Bs),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function ax(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&sr("WebGLRenderer: "+n+" extension not supported."),s}}}function lx(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.array.length:m.array.length/3-1,S=m.count>=65535?vr:xr,y=new S(Math.ceil(_/3)*6,1),T=y.array;if(x!==null){let v=x.array;g=x.version;for(let b=0,U=0;b<_;b+=3){let A=v[b+0],P=v[b+1],B=v[b+2];T[U++]=A,T[U++]=P,T[U++]=P,T[U++]=B,T[U++]=B,T[U++]=A}}else{g=m.version;for(let v=0,b=0;v<_;v+=3){let U=v+0,A=v+1,P=v+2;T[b++]=U,T[b++]=A,T[b++]=A,T[b++]=P,T[b++]=P,T[b++]=U}}y.version=g;let E=r.get(p);E&&e.remove(E),r.set(p,y)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function cx(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function hx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:nt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ux(i,e,t){let n=new WeakMap,s=new ct;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let U=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",U)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let y=a.attributes.position.count*S,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*T*4*u),v=new ws(E,y,T,u);v.type=In,v.needsUpdate=!0;let b=S*4;for(let A=0;A<u;A++){let P=m[A],B=g[A],I=_[A],C=y*T*4*A;for(let k=0;k<P.count;k++){let W=k*b;d===!0&&(s.fromBufferAttribute(P,k),E[C+W+0]=s.x,E[C+W+1]=s.y,E[C+W+2]=s.z,E[C+W+3]=0),p===!0&&(s.fromBufferAttribute(B,k),E[C+W+4]=s.x,E[C+W+5]=s.y,E[C+W+6]=s.z,E[C+W+7]=0),x===!0&&(s.fromBufferAttribute(I,k),E[C+W+8]=s.x,E[C+W+9]=s.y,E[C+W+10]=s.z,E[C+W+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new we(y,T)},n.set(a,f),a.addEventListener("dispose",U)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function fx(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var dx={[cc]:"LINEAR_TONE_MAPPING",[hc]:"REINHARD_TONE_MAPPING",[uc]:"CINEON_TONE_MAPPING",[fc]:"ACES_FILMIC_TONE_MAPPING",[pc]:"AGX_TONE_MAPPING",[mc]:"NEUTRAL_TONE_MAPPING",[dc]:"CUSTOM_TONE_MAPPING"};function px(i,e,t,n,s,r){let o=new zt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new lt;h.setAttribute("position",new Fe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Fe([0,2,0,0,2,0],2));let u=new ia({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Je(h,u),d=new ki(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,S=[],y=!1;this.setSize=function(T,E){o.setSize(T,E),a!==null&&a.setSize(T,E),l!==null&&l.setSize(T,E);for(let v=0;v<S.length;v++){let b=S[v];b.setSize&&b.setSize(T,E)}},this.setEffects=function(T){S=T,y=S.length>0&&S[0].isRenderPass===!0;let E=o.width,v=o.height;S.length>0&&a===null&&(a=new zt(E,v,{type:jt,depthBuffer:!1,stencilBuffer:!1}),l=new zt(E,v,{type:jt,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&S.some(U=>U.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new zn(E,v),r===!0&&(c.format=ai,c.type=Ji)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let U=0;U<S.length;U++){let A=S[U];A.setSize&&A.setSize(E,v),b&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(T,E){if(m||T.toneMapping===Yn&&S.length===0)return!1;if(_=E,E!==null){let v=E.width,b=E.height;(o.width!==v||o.height!==b)&&this.setSize(v,b)}return y===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=Yn,!0},this.hasRenderPass=function(){return y},this.end=function(T,E){T.toneMapping=g,m=!0;let v=o,b=a;for(let U=0;U<S.length;U++){let A=S[U];A.enabled!==!1&&(A.render(T,b,v,E),A.needsSwap!==!1&&(v=b,b=b===a?l:a))}if(p!==T.outputColorSpace||x!==T.toneMapping){p=T.outputColorSpace,x=T.toneMapping,u.defines={},gt.getTransfer(p)===St&&(u.defines.SRGB_TRANSFER="");let U=dx[x];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(_),T.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Lf=new fn,Df=new zn(1,1),Nf=new Sr(1),Uf=new ws,Ff=new Zo,Of=new Mr,uf=[],ff=[],df=new Float32Array(16),pf=new Float32Array(9),mf=new Float32Array(4);function Gs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=uf[s];if(r===void 0&&(r=new Float32Array(s),uf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function cl(i,e){let t=ff[e];t===void 0&&(t=new Int32Array(e),ff[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function mx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function _x(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,n))return;mf.set(n),i.uniformMatrix2fv(this.addr,!1,mf),Gt(t,n)}}function yx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,n))return;pf.set(n),i.uniformMatrix3fv(this.addr,!1,pf),Gt(t,n)}}function Mx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,n))return;df.set(n),i.uniformMatrix4fv(this.addr,!1,df),Gt(t,n)}}function Sx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function Ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function Tx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function Rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function Cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function hl(i){return i.version===0&&(i.compareFunction=wc,i.needsUpdate=!0),i}function Px(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=hl(Df):r=Lf,t.setTexture2D(e||r,s)}function Ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ff,s)}function Lx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=hl(Nf):r=Of,t.setTextureCube(e||r,s)}function Dx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Uf,s)}function Nx(i){switch(i){case 5126:return mx;case 35664:return gx;case 35665:return xx;case 35666:return vx;case 35674:return _x;case 35675:return yx;case 35676:return Mx;case 5124:case 35670:return Sx;case 35667:case 35671:return bx;case 35668:case 35672:return Ex;case 35669:case 35673:return wx;case 5125:return Tx;case 36294:return Ax;case 36295:return Rx;case 36296:return Cx;case 35678:case 36198:case 36298:case 36306:case 35682:return Px;case 35679:case 36299:case 36307:return Ix;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Dx}}function Ux(i,e){i.uniform1fv(this.addr,e)}function Fx(i,e){let t=Gs(e,this.size,2);i.uniform2fv(this.addr,t)}function Ox(i,e){let t=Gs(e,this.size,3);i.uniform3fv(this.addr,t)}function Bx(i,e){let t=Gs(e,this.size,4);i.uniform4fv(this.addr,t)}function zx(i,e){let t=Gs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Hx(i,e){let t=Gs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function kx(i,e){let t=Gs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Gx(i,e){i.uniform1iv(this.addr,e)}function Vx(i,e){i.uniform2iv(this.addr,e)}function Wx(i,e){i.uniform3iv(this.addr,e)}function Xx(i,e){i.uniform4iv(this.addr,e)}function qx(i,e){i.uniform1uiv(this.addr,e)}function Yx(i,e){i.uniform2uiv(this.addr,e)}function Zx(i,e){i.uniform3uiv(this.addr,e)}function Jx(i,e){i.uniform4uiv(this.addr,e)}function $x(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=hl(Df):o=Lf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Kx(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ff,r[o])}function jx(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=hl(Nf):o=Of;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Qx(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Uf,r[o])}function ev(i){switch(i){case 5126:return Ux;case 35664:return Fx;case 35665:return Ox;case 35666:return Bx;case 35674:return zx;case 35675:return Hx;case 35676:return kx;case 5124:case 35670:return Gx;case 35667:case 35671:return Vx;case 35668:case 35672:return Wx;case 35669:case 35673:return Xx;case 5125:return qx;case 36294:return Yx;case 36295:return Zx;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return $x;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return jx;case 36289:case 36303:case 36311:case 36292:return Qx}}var Wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Nx(t.type)}},Xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ev(t.type)}},qc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Gc=/(\w+)(\])?(\[|\.)?/g;function gf(i,e){i.seq.push(e),i.map[e.id]=e}function tv(i,e,t){let n=i.name,s=n.length;for(Gc.lastIndex=0;;){let r=Gc.exec(n),o=Gc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){gf(t,c===void 0?new Wc(a,i,e):new Xc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new qc(a),gf(t,u)),t=u}}}var Hs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);tv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function xf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var nv=37297,iv=0;function sv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var vf=new st;function rv(i){gt._getMatrix(vf,gt.workingColorSpace,i);let e=`mat3( ${vf.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case ur:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function _f(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+sv(i.getShaderSource(e),a)}else return r}function ov(i,e){let t=rv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var av={[cc]:"Linear",[hc]:"Reinhard",[uc]:"Cineon",[fc]:"ACESFilmic",[pc]:"AgX",[mc]:"Neutral",[dc]:"Custom"};function lv(i,e){let t=av[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var al=new D;function cv(){gt.getLuminanceCoefficients(al);let i=al.x.toFixed(4),e=al.y.toFixed(4),t=al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jr).join(`
`)}function uv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function fv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function jr(i){return i!==""}function yf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Mf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yc(i){return i.replace(dv,pv)}function pv(i,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yc(t)}var mv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sf(i){return i.replace(mv,gv)}function gv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bf(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var xv={[Wi]:"SHADOWMAP_TYPE_PCF",[Fs]:"SHADOWMAP_TYPE_VSM"};function vv(i){return xv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _v={[Bs]:"ENVMAP_MODE_REFRACTION"};function yv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":_v[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Mv={[_a]:"ENVMAP_BLENDING_MULTIPLY",[Fu]:"ENVMAP_BLENDING_MIX",[Ou]:"ENVMAP_BLENDING_ADD"};function Sv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Mv[i.combine]||"ENVMAP_BLENDING_NONE"}function bv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=vv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=yv(t),u=Sv(t),f=hv(t),d=uv(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(jr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(jr).join(`
`),m.length>0&&(m+=`
`)):(x=[bf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jr).join(`
`),m=[bf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yn?"#define TONE_MAPPING":"",t.toneMapping!==Yn?ot.tonemapping_pars_fragment:"",t.toneMapping!==Yn?lv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,ov("linearToOutputTexel",t.outputColorSpace),cv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jr).join(`
`)),o=Yc(o),o=yf(o,t),o=Mf(o,t),a=Yc(a),a=yf(a,t),a=Mf(a,t),o=Sf(o),a=Sf(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+o,S=g+m+a,y=xf(s,s.VERTEX_SHADER,_),T=xf(s,s.FRAGMENT_SHADER,S);s.attachShader(p,y),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(A){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(y)||"",I=s.getShaderInfoLog(T)||"",C=P.trim(),k=B.trim(),W=I.trim(),H=!0,de=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,T);else{let X=_f(s,y,"vertex"),ie=_f(s,T,"fragment");nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+C+`
`+X+`
`+ie)}else C!==""?et("WebGLProgram: Program Info Log:",C):(k===""||W==="")&&(de=!1);de&&(A.diagnostics={runnable:H,programLog:C,vertexShader:{log:k,prefix:x},fragmentShader:{log:W,prefix:m}})}s.deleteShader(y),s.deleteShader(T),v=new Hs(s,p),b=fv(s,p)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(p,nv)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=iv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}var Ev=0,Zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Jc(e),t.set(e,n)),n}},Jc=class{constructor(e){this.id=Ev++,this.code=e,this.usedTimes=0}};function wv(i){return i===Ci||i===Zr||i===Jr}function Tv(i,e,t,n,s,r){let o=new mr,a=new Zc,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,b,U,A,P,B){let I=A.fog,C=P.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,H=e.get(v.envMap||k,W),de=f[v.type],X=n.precision;v.precision!==null&&(X=n.getMaxPrecision(v.precision),X!==v.precision&&et("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));let ie=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,ue=ie!==void 0?ie.length:0,be=0;C.morphAttributes.position!==void 0&&(be=1),C.morphAttributes.normal!==void 0&&(be=2),C.morphAttributes.color!==void 0&&(be=3);let Le,te,oe,pe;if(de){let Oe=Jn[de];Le=Oe.vertexShader,te=Oe.fragmentShader}else{Le=v.vertexShader,te=v.fragmentShader;let Oe=a.getVertexShaderStage(v),xt=a.getFragmentShaderStage(v);a.update(v,Oe,xt),oe=Oe.id,pe=xt.id}let Se=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),Re=P.isInstancedMesh===!0,qe=P.isBatchedMesh===!0,We=!!v.map,je=!!v.matcap,Qe=!!H,me=Qe&&H.isPMREMTexture===!0,Te=!!v.aoMap,Pe=!!v.lightMap,Be=!!v.bumpMap&&v.wireframe===!1,J=!!v.normalMap,j=!!v.displacementMap,le=!!v.emissiveMap,_e=!!v.metalnessMap,De=!!v.roughnessMap,Z=v.anisotropy>0,N=v.clearcoat>0,Me=v.diffuseRoughness>0,ae=v.dispersion>0,ze=v.retroreflectivity>0,z=v.iridescence>0,xe=v.sheen>0,fe=v.transmission>0,Ce=Z&&!!v.anisotropyMap,R=N&&!!v.clearcoatMap,M=N&&!!v.clearcoatNormalMap,q=N&&!!v.clearcoatRoughnessMap,F=Me&&!!v.diffuseRoughnessMap,O=z&&!!v.iridescenceMap,V=z&&!!v.iridescenceThicknessMap,ne=xe&&!!v.sheenColorMap,Y=xe&&!!v.sheenRoughnessMap,Q=!!v.specularMap,ge=!!v.specularColorMap,L=!!v.specularIntensityMap,se=fe&&!!v.transmissionMap,ee=fe&&!!v.thicknessMap,Ee=!!v.gradientMap,ye=!!v.alphaMap,he=v.alphaTest>0,ke=!!v.alphaHash,Ke=!!v.extensions,Ae=Yn;v.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(Ae=i.toneMapping);let Ve=me?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,tt={shaderID:de,shaderType:v.type,shaderName:v.name,vertexShader:Le,fragmentShader:te,defines:v.defines,customVertexShaderID:oe,customFragmentShaderID:pe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:qe,batchingColor:qe&&P._colorsTexture!==null,instancing:Re,instancingColor:Re&&P.instanceColor!==null,instancingMorph:Re&&P.morphTexture!==null,outputColorSpace:Se===null?i.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:We,matcap:je,envMap:Qe,envMapMode:Qe&&H.mapping,envMapPMREM:me,envMapMaxLod:me?Ve.length-1:null,envMapSize:me?Ve[0].width:null,aoMap:Te,lightMap:Pe,bumpMap:Be,normalMap:J,displacementMap:j,emissiveMap:le,normalMapObjectSpace:J&&v.normalMapType===Hu,normalMapTangentSpace:J&&v.normalMapType===$r,packedNormalMap:J&&v.normalMapType===$r&&wv(v.normalMap.format),metalnessMap:_e,roughnessMap:De,anisotropy:Z,anisotropyMap:Ce,clearcoat:N,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:q,diffuseRoughness:Me,diffuseRoughnessMap:F,dispersion:ae,retroreflection:ze,iridescence:z,iridescenceMap:O,iridescenceThicknessMap:V,sheen:xe,sheenColorMap:ne,sheenRoughnessMap:Y,specularMap:Q,specularColorMap:ge,specularIntensityMap:L,transmission:fe,transmissionMap:se,thicknessMap:ee,gradientMap:Ee,opaque:v.transparent===!1&&v.blending===Os&&v.alphaToCoverage===!1,alphaMap:ye,alphaTest:he,alphaHash:ke,combine:v.combine,mapUv:We&&d(v.map.channel),aoMapUv:Te&&d(v.aoMap.channel),lightMapUv:Pe&&d(v.lightMap.channel),bumpMapUv:Be&&d(v.bumpMap.channel),normalMapUv:J&&d(v.normalMap.channel),displacementMapUv:j&&d(v.displacementMap.channel),emissiveMapUv:le&&d(v.emissiveMap.channel),metalnessMapUv:_e&&d(v.metalnessMap.channel),roughnessMapUv:De&&d(v.roughnessMap.channel),anisotropyMapUv:Ce&&d(v.anisotropyMap.channel),clearcoatMapUv:R&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:F&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:O&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:V&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:Y&&d(v.sheenRoughnessMap.channel),specularMapUv:Q&&d(v.specularMap.channel),specularColorMapUv:ge&&d(v.specularColorMap.channel),specularIntensityMapUv:L&&d(v.specularIntensityMap.channel),transmissionMapUv:se&&d(v.transmissionMap.channel),thicknessMapUv:ee&&d(v.thicknessMap.channel),alphaMapUv:ye&&d(v.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(J||Z),vertexNormals:!!C.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!C.attributes.uv&&(We||ye),fog:!!I,useFog:v.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||C.attributes.normal===void 0&&J===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ce,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:be,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:B.filter(Oe=>Oe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ae,decodeVideoTexture:We&&v.map.isVideoTexture===!0&&gt.getTransfer(v.map.colorSpace)===St,decodeVideoTextureEmissive:le&&v.emissiveMap.isVideoTexture===!0&&gt.getTransfer(v.emissiveMap.colorSpace)===St,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===dt,flipSided:v.side===Ht,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ke&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&v.extensions.multiDraw===!0||qe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return tt.vertexUv1s=l.has(1),tt.vertexUv2s=l.has(2),tt.vertexUv3s=l.has(3),l.clear(),tt}function x(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let U in v.defines)b.push(U),b.push(v.defines[U]);return v.isRawShaderMaterial===!1&&(m(b,v),g(b,v),b.push(i.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function m(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function g(v,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let b=f[v.type],U;if(b){let A=Jn[b];U=sf.clone(A.uniforms)}else U=v.uniforms;return U}function S(v,b){let U=h.get(b);return U!==void 0?++U.usedTimes:(U=new bv(i,b,v,s),c.push(U),h.set(b,U)),U}function y(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){a.remove(v)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:S,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:E}}function Av(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Rv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ef(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function wf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,x,m,g){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},i[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=o(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=m,_.group=g),e++,_}function l(f,d,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let S=a(f,d,p,x,m,g);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):t.push(S)}function c(f,d,p,x,m,g){let _=a(f,d,p,x,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function h(f,d){t.length>1&&t.sort(f||Rv),n.length>1&&n.sort(d||Ef),s.length>1&&s.sort(d||Ef)}function u(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Cv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new wf,i.set(n,[o])):s>=r.length?(o=new wf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Pv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Ie};break;case"SpotLight":t={position:new D,direction:new D,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Iv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Lv=0;function Dv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Nv(i){let e=new Pv,t=Iv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new it,o=new it;function a(c){let h=0,u=0,f=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,_=0,S=0,y=0,T=0,E=0,v=0,b=0,U=0,A=0;c.sort(Dv);for(let B=0,I=c.length;B<I;B++){let C=c[B],k=C.color,W=C.intensity,H=C.distance,de=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ci?de=C.shadow.map.texture:de=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=k.r*W,u+=k.g*W,f+=k.b*W;else if(C.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(C.sh.coefficients[X],W);A++}else if(C.isSunLight){let X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ie=C.shadow,ue=t.get(C);ue.shadowIntensity=ie.intensity,ue.shadowBias=ie.bias,ue.shadowNormalBias=ie.normalBias,ue.shadowRadius=ie.radius,ue.shadowMapSize.copy(ie.mapSize).multiply(ie.getFrameExtents()),n.sunShadow[p]=ue,n.sunShadowMap[p]=de;let be=ie.getViewportCount();for(let Le=0;Le<be;Le++)n.sunShadowMatrix[x+Le]=ie.getMatrix(Le),n.sunShadowCascade[x+Le]=ie._cascadeData[Le];x+=be,p++}n.sun[d]=X,d++}else if(C.isDirectionalLight){let X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ie=C.shadow,ue=t.get(C);ue.shadowIntensity=ie.intensity,ue.shadowBias=ie.bias,ue.shadowNormalBias=ie.normalBias,ue.shadowRadius=ie.radius,ue.shadowMapSize=ie.mapSize,n.directionalShadow[m]=ue,n.directionalShadowMap[m]=de,n.directionalShadowMatrix[m]=C.shadow.matrix,T++}n.directional[m]=X,m++}else if(C.isSpotLight){let X=e.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(k).multiplyScalar(W),X.distance=H,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[_]=X;let ie=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,ie.updateMatrices(C),C.castShadow&&U++),n.spotLightMatrix[_]=ie.matrix,C.castShadow){let ue=t.get(C);ue.shadowIntensity=ie.intensity,ue.shadowBias=ie.bias,ue.shadowNormalBias=ie.normalBias,ue.shadowRadius=ie.radius,ue.shadowMapSize=ie.mapSize,n.spotShadow[_]=ue,n.spotShadowMap[_]=de,v++}_++}else if(C.isRectAreaLight){let X=e.get(C);X.color.copy(k).multiplyScalar(W),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[S]=X,S++}else if(C.isPointLight){let X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){let ie=C.shadow,ue=t.get(C);ue.shadowIntensity=ie.intensity,ue.shadowBias=ie.bias,ue.shadowNormalBias=ie.normalBias,ue.shadowRadius=ie.radius,ue.shadowMapSize=ie.mapSize,ue.shadowCameraNear=ie.camera.near,ue.shadowCameraFar=ie.camera.far,n.pointShadow[g]=ue,n.pointShadowMap[g]=de,n.pointShadowMatrix[g]=C.shadow.matrix,E++}n.point[g]=X,g++}else if(C.isHemisphereLight){let X=e.get(C);X.skyColor.copy(C.color).multiplyScalar(W),X.groundColor.copy(C.groundColor).multiplyScalar(W),n.hemi[y]=X,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.sunLength!==d||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==S||P.hemiLength!==y||P.numSunShadows!==p||P.numDirectionalShadows!==T||P.numPointShadows!==E||P.numSpotShadows!==v||P.numSpotMaps!==b||P.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=S,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+b-U,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=A,P.sunLength=d,P.directionalLength=m,P.pointLength=g,P.spotLength=_,P.rectAreaLength=S,P.hemiLength=y,P.numSunShadows=p,P.numDirectionalShadows=T,P.numPointShadows=E,P.numSpotShadows=v,P.numSpotMaps=b,P.numLightProbes=A,n.version=Lv++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let y=c[_];if(y.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),f++}else if(y.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Tf(i){let e=new Nv(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Uv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Tf(i),e.set(s,[a])):r>=o.length?(a=new Tf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Fv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ov=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Bv=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],zv=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Af=new it,Kr=new D,Vc=new D;function Hv(i,e,t){let n=new Ei,s=new we,r=new we,o=new ct,a=new sa,l=new ra,c={},h=t.maxTextureSize,u={[Ri]:Ht,[Ht]:Ri,[dt]:dt},f=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:Fv,fragmentShader:Ov}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new lt;p.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Je(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wi;let g=this.type;this.render=function(E,v,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===yu&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wi);let U=i.getRenderTarget(),A=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Xi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let I=g!==this.type;I&&v.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(k=>k.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,k=E.length;C<k;C++){let W=E[C],H=W.shadow;if(H===void 0){et("WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let de=H.getFrameExtents();s.multiply(de),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/de.x),s.x=r.x*de.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/de.y),s.y=r.y*de.y,H.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||I===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Fs){if(W.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new zt(s.x,s.y,{format:Ci,type:jt,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),H.map.texture.name=W.name+".shadowMap",H.map.depthTexture=new zn(s.x,s.y,In),H.map.depthTexture.name=W.name+".shadowMapDepth",H.map.depthTexture.format=ri,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Bt,H.map.depthTexture.magFilter=Bt}else W.isPointLight?(H.map=new Qr(s.x),H.map.depthTexture=new Sr(s.x,Mn)):(H.map=new zt(s.x,s.y),H.map.depthTexture=new zn(s.x,s.y,Mn)),H.map.depthTexture.name=W.name+".shadowMap",H.map.depthTexture.format=ri,this.type===Wi?(H.map.depthTexture.compareFunction=X?Ec:bc,H.map.depthTexture.minFilter=Ct,H.map.depthTexture.magFilter=Ct):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Bt,H.map.depthTexture.magFilter=Bt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let ie=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();W.isPointLight!==!0&&H.updateMatrices(W,b);let ue=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let be=0;be<ie;be++){let Le=H.getCamera(be);if(W.isPointLight){let te=H.camera,oe=H.matrix,pe=W.distance||te.far;pe!==te.far&&(te.far=pe,te.updateProjectionMatrix()),Kr.setFromMatrixPosition(W.matrixWorld),te.position.copy(Kr),Vc.copy(te.position),Vc.add(Bv[be]),te.up.copy(zv[be]),te.lookAt(Vc),te.updateMatrixWorld(),oe.makeTranslation(-Kr.x,-Kr.y,-Kr.z),Af.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Af,te.coordinateSystem,te.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,be),i.clear();else{be===0&&(i.setRenderTarget(H.map),i.clear());let te=H.getViewport(be);o.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),B.viewport(o)}n=H.getFrustum(be),y(v,b,Le,W,ue,this.type)}H.isPointLightShadow!==!0&&this.type===Fs&&_(H,b),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(U,A,P)};function _(E,v){let b=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new zt(s.x,s.y,{format:Ci,type:jt}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(v,null,b,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(v,null,b,d,x,null)}function S(E,v,b,U){let A=null,P=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)A=P;else if(A=b.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let B=A.uuid,I=v.uuid,C=c[B];C===void 0&&(C={},c[B]=C);let k=C[I];k===void 0&&(k=A.clone(),C[I]=k,v.addEventListener("dispose",T)),A=k}if(A.visible=v.visible,A.wireframe=v.wireframe,U===Fs?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:u[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let B=i.properties.get(A);B.light=b}return A}function y(E,v,b,U,A,P){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&P===Fs)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let C=e.update(E),k=E.material;if(Array.isArray(k)){let W=C.groups;for(let H=0,de=W.length;H<de;H++){let X=W[H],ie=k[X.materialIndex];if(ie&&ie.visible){let ue=S(E,ie,U,P);E.onBeforeShadow(i,E,v,b,C,ue,X),i.renderBufferDirect(b,null,C,ue,E,X),E.onAfterShadow(i,E,v,b,C,ue,X)}}}else if(k.visible){let W=S(E,k,U,P);E.onBeforeShadow(i,E,v,b,C,W,null),i.renderBufferDirect(b,null,C,W,E,null),E.onAfterShadow(i,E,v,b,C,W,null)}}let I=E.children;for(let C=0,k=I.length;C<k;C++)y(I[C],v,b,U,A,P)}function T(E){E.target.removeEventListener("dispose",T);for(let b in c){let U=c[b],A=E.target.uuid;A in U&&(U[A].dispose(),delete U[A])}}}function kv(i,e){function t(){let L=!1,se=new ct,ee=null,Ee=new ct(0,0,0,0);return{setMask:function(ye){ee!==ye&&!L&&(i.colorMask(ye,ye,ye,ye),ee=ye)},setLocked:function(ye){L=ye},setClear:function(ye,he,ke,Ke,Ae){Ae===!0&&(ye*=Ke,he*=Ke,ke*=Ke),se.set(ye,he,ke,Ke),Ee.equals(se)===!1&&(i.clearColor(ye,he,ke,Ke),Ee.copy(se))},reset:function(){L=!1,ee=null,Ee.set(-1,0,0,0)}}}function n(){let L=!1,se=!1,ee=null,Ee=null,ye=null;return{setReversed:function(he){if(se!==he){let ke=e.get("EXT_clip_control");he?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),se=he;let Ke=ye;ye=null,this.setClear(Ke)}},getReversed:function(){return se},setTest:function(he){he?ce(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(he){ee!==he&&!L&&(i.depthMask(he),ee=he)},setFunc:function(he){if(se&&(he=$u[he]),Ee!==he){switch(he){case Oo:i.depthFunc(i.NEVER);break;case Bo:i.depthFunc(i.ALWAYS);break;case zo:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case Ho:i.depthFunc(i.EQUAL);break;case ko:i.depthFunc(i.GEQUAL);break;case Go:i.depthFunc(i.GREATER);break;case Vo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=he}},setLocked:function(he){L=he},setClear:function(he){ye!==he&&(ye=he,se&&(he=1-he),i.clearDepth(he))},reset:function(){L=!1,ee=null,Ee=null,ye=null,se=!1}}}function s(){let L=!1,se=null,ee=null,Ee=null,ye=null,he=null,ke=null,Ke=null,Ae=null;return{setTest:function(Ve){L||(Ve?ce(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(Ve){se!==Ve&&!L&&(i.stencilMask(Ve),se=Ve)},setFunc:function(Ve,tt,Oe){(ee!==Ve||Ee!==tt||ye!==Oe)&&(i.stencilFunc(Ve,tt,Oe),ee=Ve,Ee=tt,ye=Oe)},setOp:function(Ve,tt,Oe){(he!==Ve||ke!==tt||Ke!==Oe)&&(i.stencilOp(Ve,tt,Oe),he=Ve,ke=tt,Ke=Oe)},setLocked:function(Ve){L=Ve},setClear:function(Ve){Ae!==Ve&&(i.clearStencil(Ve),Ae=Ve)},reset:function(){L=!1,se=null,ee=null,Ee=null,ye=null,he=null,ke=null,Ke=null,Ae=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,S=null,y=null,T=null,E=null,v=null,b=new Ie(0,0,0),U=0,A=!1,P=null,B=null,I=null,C=null,k=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,de=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=de>=1):X.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=de>=2);let ie=null,ue={},be=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),te=new ct().fromArray(be),oe=new ct().fromArray(Le);function pe(L,se,ee,Ee){let ye=new Uint8Array(4),he=i.createTexture();i.bindTexture(L,he),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<ee;ke++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(se+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return he}let Se={};Se[i.TEXTURE_2D]=pe(i.TEXTURE_2D,i.TEXTURE_2D,1),Se[i.TEXTURE_CUBE_MAP]=pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[i.TEXTURE_2D_ARRAY]=pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Se[i.TEXTURE_3D]=pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(i.DEPTH_TEST),o.setFunc(ys),Be(!1),J(rc),ce(i.CULL_FACE),Te(Xi);function ce(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Re(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function qe(L,se){return f[L]!==se?(i.bindFramebuffer(L,se),f[L]=se,L===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=se),L===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=se),!0):!1}function We(L,se){let ee=p,Ee=!1;if(L){ee=d.get(se),ee===void 0&&(ee=[],d.set(se,ee));let ye=L.textures;if(ee.length!==ye.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let he=0,ke=ye.length;he<ke;he++)ee[he]=i.COLOR_ATTACHMENT0+he;ee.length=ye.length,Ee=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(ee)}function je(L){return x!==L?(i.useProgram(L),x=L,!0):!1}let Qe={[Yi]:i.FUNC_ADD,[Mu]:i.FUNC_SUBTRACT,[Su]:i.FUNC_REVERSE_SUBTRACT};Qe[bu]=i.MIN,Qe[Eu]=i.MAX;let me={[Hr]:i.ZERO,[Pn]:i.ONE,[wu]:i.SRC_COLOR,[kr]:i.SRC_ALPHA,[Iu]:i.SRC_ALPHA_SATURATE,[Cu]:i.DST_COLOR,[Au]:i.DST_ALPHA,[Tu]:i.ONE_MINUS_SRC_COLOR,[Gr]:i.ONE_MINUS_SRC_ALPHA,[Pu]:i.ONE_MINUS_DST_COLOR,[Ru]:i.ONE_MINUS_DST_ALPHA,[Lu]:i.CONSTANT_COLOR,[Du]:i.ONE_MINUS_CONSTANT_COLOR,[Nu]:i.CONSTANT_ALPHA,[Uu]:i.ONE_MINUS_CONSTANT_ALPHA};function Te(L,se,ee,Ee,ye,he,ke,Ke,Ae,Ve){if(L===Xi){m===!0&&(Re(i.BLEND),m=!1);return}if(m===!1&&(ce(i.BLEND),m=!0),L!==qi){if(L!==g||Ve!==A){if((_!==Yi||T!==Yi)&&(i.blendEquation(i.FUNC_ADD),_=Yi,T=Yi),Ve)switch(L){case Os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oc:i.blendFunc(i.ONE,i.ONE);break;case ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:nt("WebGLState: Invalid blending: ",L);break}else switch(L){case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ac:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lc:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",L);break}S=null,y=null,E=null,v=null,b.set(0,0,0),U=0,g=L,A=Ve}return}ye=ye||se,he=he||ee,ke=ke||Ee,(se!==_||ye!==T)&&(i.blendEquationSeparate(Qe[se],Qe[ye]),_=se,T=ye),(ee!==S||Ee!==y||he!==E||ke!==v)&&(i.blendFuncSeparate(me[ee],me[Ee],me[he],me[ke]),S=ee,y=Ee,E=he,v=ke),(Ke.equals(b)===!1||Ae!==U)&&(i.blendColor(Ke.r,Ke.g,Ke.b,Ae),b.copy(Ke),U=Ae),g=L,A=!1}function Pe(L,se){L.side===dt?Re(i.CULL_FACE):ce(i.CULL_FACE);let ee=L.side===Ht;se&&(ee=!ee),Be(ee),L.blending===Os&&L.transparent===!1?Te(Xi):Te(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let Ee=L.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),le(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Be(L){P!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),P=L)}function J(L){L!==vu?(ce(i.CULL_FACE),L!==B&&(L===rc?i.cullFace(i.BACK):L===_u?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),B=L}function j(L){L!==I&&(H&&i.lineWidth(L),I=L)}function le(L,se,ee){L?(ce(i.POLYGON_OFFSET_FILL),(C!==se||k!==ee)&&(C=se,k=ee,o.getReversed()&&(se=-se,ee=-ee),i.polygonOffset(se,ee))):Re(i.POLYGON_OFFSET_FILL)}function _e(L){L?ce(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function De(L){L===void 0&&(L=i.TEXTURE0+W-1),ie!==L&&(i.activeTexture(L),ie=L)}function Z(L,se,ee){ee===void 0&&(ie===null?ee=i.TEXTURE0+W-1:ee=ie);let Ee=ue[ee];Ee===void 0&&(Ee={type:void 0,texture:void 0},ue[ee]=Ee),(Ee.type!==L||Ee.texture!==se)&&(ie!==ee&&(i.activeTexture(ee),ie=ee),i.bindTexture(L,se||Se[L]),Ee.type=L,Ee.texture=se)}function N(){let L=ue[ie];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Me(){try{i.compressedTexImage2D(...arguments)}catch(L){nt("WebGLState:",L)}}function ae(){try{i.compressedTexImage3D(...arguments)}catch(L){nt("WebGLState:",L)}}function ze(){try{i.texSubImage2D(...arguments)}catch(L){nt("WebGLState:",L)}}function z(){try{i.texSubImage3D(...arguments)}catch(L){nt("WebGLState:",L)}}function xe(){try{i.compressedTexSubImage2D(...arguments)}catch(L){nt("WebGLState:",L)}}function fe(){try{i.compressedTexSubImage3D(...arguments)}catch(L){nt("WebGLState:",L)}}function Ce(){try{i.texStorage2D(...arguments)}catch(L){nt("WebGLState:",L)}}function R(){try{i.texStorage3D(...arguments)}catch(L){nt("WebGLState:",L)}}function M(){try{i.texImage2D(...arguments)}catch(L){nt("WebGLState:",L)}}function q(){try{i.texImage3D(...arguments)}catch(L){nt("WebGLState:",L)}}function F(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function O(L,se){u[L]!==se&&(i.pixelStorei(L,se),u[L]=se)}function V(L){te.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),te.copy(L))}function ne(L){oe.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),oe.copy(L))}function Y(L,se){let ee=c.get(se);ee===void 0&&(ee=new WeakMap,c.set(se,ee));let Ee=ee.get(L);Ee===void 0&&(Ee=i.getUniformBlockIndex(se,L.name),i.uniformBlockBinding(se,Ee,Ee),ee.set(L,Ee))}function Q(L,se,ee){let ye=c.get(se).get(L);l[ye]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,ye,ee),l[ye]=ee)}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ie=null,ue={},f={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,S=null,y=null,T=null,E=null,v=null,b=new Ie(0,0,0),U=0,A=!1,P=null,B=null,I=null,C=null,k=null,te.set(0,0,i.canvas.width,i.canvas.height),oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:Re,bindFramebuffer:qe,drawBuffers:We,useProgram:je,setBlending:Te,setMaterial:Pe,setFlipSided:Be,setCullFace:J,setLineWidth:j,setPolygonOffset:le,setScissorTest:_e,activeTexture:De,bindTexture:Z,unbindTexture:N,compressedTexImage2D:Me,compressedTexImage3D:ae,texImage2D:M,texImage3D:q,pixelStorei:O,getParameter:F,updateUBOMapping:Y,uniformBlockBinding:Q,texStorage2D:Ce,texStorage3D:R,texSubImage2D:ze,texSubImage3D:z,compressedTexSubImage2D:xe,compressedTexSubImage3D:fe,scissor:V,viewport:ne,reset:ge}}function Gv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new we,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return m?new OffscreenCanvas(R,M):fr("canvas")}function _(R,M,q){let F=1,O=Ce(R);if((O.width>q||O.height>q)&&(F=q/Math.max(O.width,O.height)),F<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let V=Math.floor(F*O.width),ne=Math.floor(F*O.height);f===void 0&&(f=g(V,ne));let Y=M?g(V,ne):f;return Y.width=V,Y.height=ne,Y.getContext("2d").drawImage(R,0,0,V,ne),et("WebGLRenderer: Texture has been resized from ("+O.width+"x"+O.height+") to ("+V+"x"+ne+")."),Y}else return"data"in R&&et("WebGLRenderer: Image in DataTexture is too big ("+O.width+"x"+O.height+")."),R;return R}function S(R){return R.generateMipmaps}function y(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(R,M,q,F,O,V=!1){if(R!==null){if(i[R]!==void 0)return i[R];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ne;F&&(ne=e.get("EXT_texture_norm16"),ne||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=M;if(M===i.RED&&(q===i.FLOAT&&(Y=i.R32F),q===i.HALF_FLOAT&&(Y=i.R16F),q===i.UNSIGNED_BYTE&&(Y=i.R8),q===i.UNSIGNED_SHORT&&ne&&(Y=ne.R16_EXT),q===i.SHORT&&ne&&(Y=ne.R16_SNORM_EXT)),M===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(Y=i.R8UI),q===i.UNSIGNED_SHORT&&(Y=i.R16UI),q===i.UNSIGNED_INT&&(Y=i.R32UI),q===i.BYTE&&(Y=i.R8I),q===i.SHORT&&(Y=i.R16I),q===i.INT&&(Y=i.R32I)),M===i.RG&&(q===i.FLOAT&&(Y=i.RG32F),q===i.HALF_FLOAT&&(Y=i.RG16F),q===i.UNSIGNED_BYTE&&(Y=i.RG8),q===i.UNSIGNED_SHORT&&ne&&(Y=ne.RG16_EXT),q===i.SHORT&&ne&&(Y=ne.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(Y=i.RG8UI),q===i.UNSIGNED_SHORT&&(Y=i.RG16UI),q===i.UNSIGNED_INT&&(Y=i.RG32UI),q===i.BYTE&&(Y=i.RG8I),q===i.SHORT&&(Y=i.RG16I),q===i.INT&&(Y=i.RG32I)),M===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),q===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),q===i.UNSIGNED_INT&&(Y=i.RGB32UI),q===i.BYTE&&(Y=i.RGB8I),q===i.SHORT&&(Y=i.RGB16I),q===i.INT&&(Y=i.RGB32I)),M===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),q===i.UNSIGNED_INT&&(Y=i.RGBA32UI),q===i.BYTE&&(Y=i.RGBA8I),q===i.SHORT&&(Y=i.RGBA16I),q===i.INT&&(Y=i.RGBA32I)),M===i.RGB&&(q===i.UNSIGNED_SHORT&&ne&&(Y=ne.RGB16_EXT),q===i.SHORT&&ne&&(Y=ne.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),M===i.RGBA){let Q=V?ur:gt.getTransfer(O);q===i.FLOAT&&(Y=i.RGBA32F),q===i.HALF_FLOAT&&(Y=i.RGBA16F),q===i.UNSIGNED_BYTE&&(Y=Q===St?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&ne&&(Y=ne.RGBA16_EXT),q===i.SHORT&&ne&&(Y=ne.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function v(R,M){let q;return R?M===null||M===Mn||M===Ji?q=i.DEPTH24_STENCIL8:M===In?q=i.DEPTH32F_STENCIL8:M===zs&&(q=i.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Mn||M===Ji?q=i.DEPTH_COMPONENT24:M===In?q=i.DEPTH_COMPONENT32F:M===zs&&(q=i.DEPTH_COMPONENT16),q}function b(R,M){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==Bt&&R.minFilter!==Ct?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function U(R){let M=new WeakRef(R);n.get(R).__ref=M,p.add(M),x.register(R,M,M)}function A(R){let M=n.get(R).__ref;M!==void 0&&(p.delete(M),x.unregister(M))}function P(R){I(R.target)}function B(R){C(R.target)}function I(R){R.removeEventListener("dispose",P),A(R),W(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function C(R){R.removeEventListener("dispose",B),A(R),de(R)}function k(){for(let R of p){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?C(M):I(M))}p.clear(),u.clear()}function W(R){let M=n.get(R);if(M.__webglInit===void 0)return;let q=R.source,F=d.get(q);if(F){let O=F[M.__cacheKey];O.usedTimes--,O.usedTimes===0&&H(R),Object.keys(F).length===0&&d.delete(q)}n.remove(R)}function H(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let q=R.source,F=d.get(q);delete F[M.__cacheKey],o.memory.textures--}function de(R){let M=n.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let q=R.depthTexture;if(q&&q.renderTarget===R&&I(q),R.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(M.__webglFramebuffer[O]))for(let V=0;V<M.__webglFramebuffer[O].length;V++)i.deleteFramebuffer(M.__webglFramebuffer[O][V]);else i.deleteFramebuffer(M.__webglFramebuffer[O]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[O])}else{if(Array.isArray(M.__webglFramebuffer))for(let O=0;O<M.__webglFramebuffer.length;O++)i.deleteFramebuffer(M.__webglFramebuffer[O]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let O=0;O<M.__webglColorRenderbuffer.length;O++)M.__webglColorRenderbuffer[O]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[O]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let F=R.textures;for(let O=0,V=F.length;O<V;O++){let ne=n.get(F[O]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(F[O])}n.remove(R)}let X=0;function ie(){X=0}function ue(){return X}function be(R){X=R}function Le(){let R=X;return R>=s.maxTextures&&et("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,R}function te(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function oe(R,M){let q=n.get(R);if(R.isVideoTexture&&xe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&q.__version!==R.version){let F=R.image;if(F===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(F.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{Pe(q,R,M);return}}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+M)}function pe(R,M){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){Pe(q,R,M);return}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+M)}function Se(R,M){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){Pe(q,R,M);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+M)}function ce(R,M){let q=n.get(R);if(R.version>0&&q.__version!==R.version){Be(q,R,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+M)}let Re={[Mi]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[Wo]:i.MIRRORED_REPEAT},qe={[Bt]:i.NEAREST,[Bu]:i.NEAREST_MIPMAP_NEAREST,[Vr]:i.NEAREST_MIPMAP_LINEAR,[Ct]:i.LINEAR,[Sa]:i.LINEAR_MIPMAP_NEAREST,[Kt]:i.LINEAR_MIPMAP_LINEAR},We={[Gu]:i.NEVER,[wc]:i.ALWAYS,[Vu]:i.LESS,[bc]:i.LEQUAL,[Wu]:i.EQUAL,[Ec]:i.GEQUAL,[Xu]:i.GREATER,[qu]:i.NOTEQUAL};function je(R,M){if(M.type===In&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Ct||M.magFilter===Sa||M.magFilter===Vr||M.magFilter===Kt||M.minFilter===Ct||M.minFilter===Sa||M.minFilter===Vr||M.minFilter===Kt)&&et("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Re[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Re[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Re[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,qe[M.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,qe[M.minFilter]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,We[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Bt||M.minFilter!==Vr&&M.minFilter!==Kt||M.type===In&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Qe(R,M){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",P),U(M));let F=M.source,O=d.get(F);O===void 0&&(O={},d.set(F,O));let V=te(M);if(V!==R.__cacheKey){O[V]===void 0&&(O[V]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),O[V].usedTimes++;let ne=O[R.__cacheKey];ne!==void 0&&(O[R.__cacheKey].usedTimes--,ne.usedTimes===0&&H(M)),R.__cacheKey=V,R.__webglTexture=O[V].texture}return q}function me(R,M,q){return Math.floor(Math.floor(R/q)/M)}function Te(R,M,q,F){let V=R.updateRanges;if(V.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,q,F,M.data);else{V.sort((L,se)=>L.start-se.start);let ne=0;for(let L=1;L<V.length;L++){let se=V[ne],ee=V[L],Ee=se.start+se.count,ye=me(ee.start,M.width,4),he=me(se.start,M.width,4);ee.start<=Ee+1&&ye===he&&me(ee.start+ee.count-1,M.width,4)===ye?se.count=Math.max(se.count,ee.start+ee.count-se.start):(++ne,V[ne]=ee)}V.length=ne+1;let Y=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let L=0,se=V.length;L<se;L++){let ee=V[L],Ee=Math.floor(ee.start/4),ye=Math.ceil(ee.count/4),he=Ee%M.width,ke=Math.floor(Ee/M.width),Ke=ye,Ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(i.TEXTURE_2D,0,he,ke,Ke,Ae,q,F,M.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function Pe(R,M,q){let F=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(F=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(F=i.TEXTURE_3D);let O=Qe(R,M),V=M.source;t.bindTexture(F,R.__webglTexture,i.TEXTURE0+q);let ne=n.get(V);if(V.version!==ne.__version||O===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let Ae=gt.getPrimaries(gt.workingColorSpace),Ve=M.colorSpace===li?null:gt.getPrimaries(M.colorSpace),tt=M.colorSpace===li||Ae===Ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let Q=_(M.image,!1,s.maxTextureSize);Q=fe(M,Q);let ge=r.convert(M.format,M.colorSpace),L=r.convert(M.type),se=E(M.internalFormat,ge,L,M.normalized,M.colorSpace,M.isVideoTexture);je(F,M);let ee,Ee=M.mipmaps,ye=M.isVideoTexture!==!0,he=ne.__version===void 0||O===!0,ke=V.dataReady,Ke=b(M,Q);if(M.isDepthTexture)se=v(M.format===ai,M.type),he&&(ye?t.texStorage2D(i.TEXTURE_2D,1,se,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,se,Q.width,Q.height,0,ge,L,null));else if(M.isDataTexture)if(Ee.length>0){ye&&he&&t.texStorage2D(i.TEXTURE_2D,Ke,se,Ee[0].width,Ee[0].height);for(let Ae=0,Ve=Ee.length;Ae<Ve;Ae++)ee=Ee[Ae],ye?ke&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,ee.width,ee.height,ge,L,ee.data):t.texImage2D(i.TEXTURE_2D,Ae,se,ee.width,ee.height,0,ge,L,ee.data);M.generateMipmaps=!1}else ye?(he&&t.texStorage2D(i.TEXTURE_2D,Ke,se,Q.width,Q.height),ke&&Te(M,Q,ge,L)):t.texImage2D(i.TEXTURE_2D,0,se,Q.width,Q.height,0,ge,L,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ye&&he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,se,Ee[0].width,Ee[0].height,Q.depth);for(let Ae=0,Ve=Ee.length;Ae<Ve;Ae++)if(ee=Ee[Ae],M.format!==Hn)if(ge!==null)if(ye){if(ke)if(M.layerUpdates.size>0){let tt=Fc(ee.width,ee.height,M.format,M.type);for(let Oe of M.layerUpdates){let xt=ee.data.subarray(Oe*tt/ee.data.BYTES_PER_ELEMENT,(Oe+1)*tt/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,Oe,ee.width,ee.height,1,ge,xt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,0,ee.width,ee.height,Q.depth,ge,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ae,se,ee.width,ee.height,Q.depth,0,ee.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?ke&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,0,ee.width,ee.height,Q.depth,ge,L,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ae,se,ee.width,ee.height,Q.depth,0,ge,L,ee.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ye&&he&&t.texStorage2D(i.TEXTURE_2D,Ke,se,Ee[0].width,Ee[0].height);for(let Ae=0,Ve=Ee.length;Ae<Ve;Ae++)ee=Ee[Ae],M.format!==Hn?ge!==null?ye?ke&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ae,0,0,ee.width,ee.height,ge,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,Ae,se,ee.width,ee.height,0,ee.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?ke&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,ee.width,ee.height,ge,L,ee.data):t.texImage2D(i.TEXTURE_2D,Ae,se,ee.width,ee.height,0,ge,L,ee.data)}else if(M.isDataArrayTexture)if(ye){if(he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,se,Q.width,Q.height,Q.depth),ke)if(M.layerUpdates.size>0){let Ae=Fc(Q.width,Q.height,M.format,M.type);for(let Ve of M.layerUpdates){let tt=Q.data.subarray(Ve*Ae/Q.data.BYTES_PER_ELEMENT,(Ve+1)*Ae/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ve,Q.width,Q.height,1,ge,L,tt)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ge,L,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,se,Q.width,Q.height,Q.depth,0,ge,L,Q.data);else if(M.isData3DTexture)ye?(he&&t.texStorage3D(i.TEXTURE_3D,Ke,se,Q.width,Q.height,Q.depth),ke&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ge,L,Q.data)):t.texImage3D(i.TEXTURE_3D,0,se,Q.width,Q.height,Q.depth,0,ge,L,Q.data);else if(M.isFramebufferTexture){if(he)if(ye)t.texStorage2D(i.TEXTURE_2D,Ke,se,Q.width,Q.height);else{let Ae=Q.width,Ve=Q.height;for(let tt=0;tt<Ke;tt++)t.texImage2D(i.TEXTURE_2D,tt,se,Ae,Ve,0,ge,L,null),Ae>>=1,Ve>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let Ae=i.canvas;if(Ae.hasAttribute("layoutsubtree")||Ae.setAttribute("layoutsubtree","true"),Q.parentNode!==Ae){Ae.appendChild(Q),u.add(M),Ae.onpaint=Ve=>{let tt=Ve.changedElements;for(let Oe of u)tt.includes(Oe.image)&&(Oe.needsUpdate=!0)},Ae.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{let tt=i.RGBA,Oe=i.RGBA,xt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,tt,Oe,xt,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(ye&&he){let Ae=Ce(Ee[0]);t.texStorage2D(i.TEXTURE_2D,Ke,se,Ae.width,Ae.height)}for(let Ae=0,Ve=Ee.length;Ae<Ve;Ae++)ee=Ee[Ae],ye?ke&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,ge,L,ee):t.texImage2D(i.TEXTURE_2D,Ae,se,ge,L,ee);M.generateMipmaps=!1}else if(ye){if(he){let Ae=Ce(Q);t.texStorage2D(i.TEXTURE_2D,Ke,se,Ae.width,Ae.height)}ke&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,L,Q)}else t.texImage2D(i.TEXTURE_2D,0,se,ge,L,Q);S(M)&&M.mipmapsAutoUpdate===!0&&y(F),ne.__version=V.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Be(R,M,q){if(M.image.length!==6)return;let F=Qe(R,M),O=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+q);let V=n.get(O);if(O.version!==V.__version||F===!0){t.activeTexture(i.TEXTURE0+q);let ne=gt.getPrimaries(gt.workingColorSpace),Y=M.colorSpace===li?null:gt.getPrimaries(M.colorSpace),Q=M.colorSpace===li||ne===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ge=M.isCompressedTexture||M.image[0].isCompressedTexture,L=M.image[0]&&M.image[0].isDataTexture,se=[];for(let Oe=0;Oe<6;Oe++)!ge&&!L?se[Oe]=_(M.image[Oe],!0,s.maxCubemapSize):se[Oe]=L?M.image[Oe].image:M.image[Oe],se[Oe]=fe(M,se[Oe]);let ee=se[0],Ee=r.convert(M.format,M.colorSpace),ye=r.convert(M.type),he=E(M.internalFormat,Ee,ye,M.normalized,M.colorSpace),ke=M.isVideoTexture!==!0,Ke=V.__version===void 0||F===!0,Ae=O.dataReady,Ve=b(M,ee);je(i.TEXTURE_CUBE_MAP,M);let tt;if(M.isDepthTexture){if(he=v(M.format===ai,M.type),Ke)if(ke)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,he,ee.width,ee.height);else for(let Oe=0;Oe<6;Oe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,he,ee.width,ee.height,0,Ee,ye,null)}else if(ge){ke&&Ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,he,ee.width,ee.height);for(let Oe=0;Oe<6;Oe++){tt=se[Oe].mipmaps;for(let xt=0;xt<tt.length;xt++){let Wt=tt[xt];M.format!==Hn?Ee!==null?ke?Ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,xt,0,0,Wt.width,Wt.height,Ee,Wt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,xt,he,Wt.width,Wt.height,0,Wt.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,xt,0,0,Wt.width,Wt.height,Ee,ye,Wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,xt,he,Wt.width,Wt.height,0,Ee,ye,Wt.data)}}}else{if(tt=M.mipmaps,ke&&Ke){tt.length>0&&Ve++;let Oe=Ce(se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,he,Oe.width,Oe.height)}for(let Oe=0;Oe<6;Oe++)if(L){ke?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,se[Oe].width,se[Oe].height,Ee,ye,se[Oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,he,se[Oe].width,se[Oe].height,0,Ee,ye,se[Oe].data);for(let xt=0;xt<tt.length;xt++){let pi=tt[xt].image[Oe].image;ke?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,xt+1,0,0,pi.width,pi.height,Ee,ye,pi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,xt+1,he,pi.width,pi.height,0,Ee,ye,pi.data)}}else{ke?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,Ee,ye,se[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,he,Ee,ye,se[Oe]);for(let xt=0;xt<tt.length;xt++){let Wt=tt[xt];ke?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,xt+1,0,0,Ee,ye,Wt.image[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,xt+1,he,Ee,ye,Wt.image[Oe])}}}S(M)&&M.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),V.__version=O.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function J(R,M,q,F,O,V){let ne=r.convert(q.format,q.colorSpace),Y=r.convert(q.type),Q=E(q.internalFormat,ne,Y,q.normalized,q.colorSpace),ge=n.get(M),L=n.get(q);if(L.__renderTarget=M,!ge.__hasExternalTextures){let se=Math.max(1,M.width>>V),ee=Math.max(1,M.height>>V);O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?t.texImage3D(O,V,Q,se,ee,M.depth,0,ne,Y,null):t.texImage2D(O,V,Q,se,ee,0,ne,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),z(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,F,O,L.__webglTexture,0,ze(M)):(O===i.TEXTURE_2D||O>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&O<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,F,O,L.__webglTexture,V),t.bindFramebuffer(i.FRAMEBUFFER,null)}function j(R,M,q){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let F=M.depthTexture,O=F&&F.isDepthTexture?F.type:null,V=v(M.stencilBuffer,O),ne=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;z(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze(M),V,M.width,M.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze(M),V,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,V,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,R)}else{let F=M.textures;for(let O=0;O<F.length;O++){let V=F[O],ne=r.convert(V.format,V.colorSpace),Y=r.convert(V.type),Q=E(V.internalFormat,ne,Y,V.normalized,V.colorSpace);z(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze(M),Q,M.width,M.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze(M),Q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Q,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function le(R,M,q){let F=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let O=n.get(M.depthTexture);O.__renderTarget=M;let V=F?M.depthTexture.image[0]:M.depthTexture.image;(!O.__webglTexture||V.width!==M.width||V.height!==M.height)&&(V.width=M.width,V.height=M.height,M.depthTexture.needsUpdate=!0),F?ce(M.depthTexture,0):oe(M.depthTexture,0);let ne=O.__webglTexture,Y=ze(M),Q=F?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,ge=M.depthTexture.format===ai?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===ri)z(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,Q,ne,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ge,Q,ne,0);else if(M.depthTexture.format===ai)z(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,Q,ne,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ge,Q,ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _e(R){let M=n.get(R),q=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let F=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),F){let O=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,F.removeEventListener("dispose",O)};F.addEventListener("dispose",O),M.__depthDisposeCallback=O}M.__boundDepthTexture=F}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(q)for(let F=0;F<6;F++)le(M.__webglFramebuffer[F],R,F);else R.texture.mipmaps.length>0?le(M.__webglFramebuffer[0],R,0):le(M.__webglFramebuffer,R,0);else if(q){M.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[F]),M.__webglDepthbuffer[F]===void 0)M.__webglDepthbuffer[F]=i.createRenderbuffer(),j(M.__webglDepthbuffer[F],R,!1);else{let O=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=M.__webglDepthbuffer[F];i.bindRenderbuffer(i.RENDERBUFFER,V),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,V)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),j(M.__webglDepthbuffer,R,!1);else{let O=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,V),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,V)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(R,M,q){let F=n.get(R);M!==void 0&&J(F.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&_e(R)}function Z(R){let M=R.texture,q=n.get(R),F=n.get(M);R.addEventListener("dispose",B),U(R);let O=R.textures,V=R.isWebGLCubeRenderTarget===!0,ne=O.length>1;if(ne||(F.__webglTexture===void 0&&(F.__webglTexture=i.createTexture()),F.__version=M.version,o.memory.textures++),V){q.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0){q.__webglFramebuffer[Y]=[];for(let Q=0;Q<M.mipmaps.length;Q++)q.__webglFramebuffer[Y][Q]=i.createFramebuffer()}else q.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(M.mipmaps.length>0){q.__webglFramebuffer=[];for(let Y=0;Y<M.mipmaps.length;Y++)q.__webglFramebuffer[Y]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(ne)for(let Y=0,Q=O.length;Y<Q;Y++){let ge=n.get(O[Y]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&z(R)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Y=0;Y<O.length;Y++){let Q=O[Y];q.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[Y]);let ge=r.convert(Q.format,Q.colorSpace),L=r.convert(Q.type),se=E(Q.internalFormat,ge,L,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),ee=ze(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,se,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,q.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),j(q.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(V){t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture),je(i.TEXTURE_CUBE_MAP,M);for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)J(q.__webglFramebuffer[Y][Q],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Q);else J(q.__webglFramebuffer[Y],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);S(M)?y(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(ne){for(let Y=0,Q=O.length;Y<Q;Y++){let ge=O[Y],L=n.get(ge),se=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(se=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,L.__webglTexture),je(se,ge),J(q.__webglFramebuffer,R,ge,i.COLOR_ATTACHMENT0+Y,se,0),S(ge)&&y(se)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Y=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,F.__webglTexture),je(Y,M),M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)J(q.__webglFramebuffer[Q],R,M,i.COLOR_ATTACHMENT0,Y,Q);else J(q.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,Y,0);S(M)?y(Y):M.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&_e(R)}function N(R){let M=R.textures;for(let q=0,F=M.length;q<F;q++){let O=M[q];if(S(O)&&O.mipmapsAutoUpdate===!0){let V=T(R),ne=n.get(O).__webglTexture;t.bindTexture(V,ne),y(V),t.unbindTexture()}}}let Me=[];function ae(R){if(R.samples>0){if(z(R)===!1){let M=R.textures,q=R.width,F=R.height,O=i.COLOR_BUFFER_BIT,V=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=n.get(R),Y=M.length>1;if(Y)for(let ge=0;ge<M.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let ge=0;ge<M.length;ge++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(O|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(O|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ne.__webglColorRenderbuffer[ge]);let L=n.get(M[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,q,F,0,0,q,F,O,i.NEAREST),l===!0&&(Me.length=0,Me.push(i.COLOR_ATTACHMENT0+ge),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Me.push(V),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let ge=0;ge<M.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,ne.__webglColorRenderbuffer[ge]);let L=n.get(M[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,L,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ze(R){return Math.min(s.maxSamples,R.samples)}function z(R){let M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function xe(R){let M=o.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function fe(R,M){let q=R.colorSpace,F=R.format,O=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==hr&&q!==li&&(gt.getTransfer(q)===St?(F!==Hn||O!==an)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",q)),M}function Ce(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Le,this.resetTextureUnits=ie,this.getTextureUnits=ue,this.setTextureUnits=be,this.setTexture2D=oe,this.setTexture2DArray=pe,this.setTexture3D=Se,this.setTextureCube=ce,this.rebindTextures=De,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=J,this.useMultisampledRTT=z,this.dispose=k}function Vv(i,e){function t(n,s=li){let r,o=gt.getTransfer(s);if(n===an)return i.UNSIGNED_BYTE;if(n===Ea)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xc)return i.BYTE;if(n===vc)return i.SHORT;if(n===zs)return i.UNSIGNED_SHORT;if(n===ba)return i.INT;if(n===Mn)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===jt)return i.HALF_FLOAT;if(n===Mc)return i.ALPHA;if(n===Sc)return i.RGB;if(n===Hn)return i.RGBA;if(n===ri)return i.DEPTH_COMPONENT;if(n===ai)return i.DEPTH_STENCIL;if(n===$i)return i.RED;if(n===Ta)return i.RED_INTEGER;if(n===Ci)return i.RG;if(n===Aa)return i.RG_INTEGER;if(n===Ra)return i.RGBA_INTEGER;if(n===Wr||n===Xr||n===qr||n===Yr)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ca||n===Pa||n===Ia||n===La)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ca)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===La)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Da||n===Na||n===Ua||n===Fa||n===Oa||n===Zr||n===Ba)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Da||n===Na)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ua)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fa)return r.COMPRESSED_R11_EAC;if(n===Oa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Zr)return r.COMPRESSED_RG11_EAC;if(n===Ba)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===za||n===Ha||n===ka||n===Ga||n===Va||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===ja)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===za)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ha)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ka)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ga)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Va)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wa)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xa)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qa)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ya)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Za)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ja)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$a)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ka)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ja)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qa||n===el||n===tl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Qa)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nl||n===il||n===Jr||n===sl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Wv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xv=`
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

}`,$c=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new br(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yt({vertexShader:Wv,fragmentShader:Xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new Nt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kc=class extends Wn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new $c,g={},_=t.getContextAttributes(),S=null,y=null,T=[],E=[],v=new we,b=null,U=null,A=new $t;A.viewport=new ct;let P=new $t;P.viewport=new ct;let B=[A,P],I=new xa,C=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let oe=T[te];return oe===void 0&&(oe=new Ts,T[te]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(te){let oe=T[te];return oe===void 0&&(oe=new Ts,T[te]=oe),oe.getGripSpace()},this.getHand=function(te){let oe=T[te];return oe===void 0&&(oe=new Ts,T[te]=oe),oe.getHandSpace()};function W(te){let oe=E.indexOf(te.inputSource);if(oe===-1)return;let pe=T[oe];pe!==void 0&&(pe.update(te.inputSource,te.frame,c||o),pe.dispatchEvent({type:te.type,data:te.inputSource}))}function H(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",de);for(let te=0;te<T.length;te++){let oe=E[te];oe!==null&&(E[te]=null,T[te].disconnect(oe))}C=null,k=null,m.reset();for(let te in g)delete g[te];if(e.setRenderTarget(S),d=null,f=null,u=null,s=null,y=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(v.width,v.height,!1),U!==null){let te=U.camera;te.fov=U.fov,te.zoom=U.zoom,te.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",H),s.addEventListener("inputsourceschange",de),_.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Se=null,ce=null;_.depth&&(ce=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=_.stencil?ai:ri,Se=_.stencil?Ji:Mn);let Re={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Re),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new zt(f.textureWidth,f.textureHeight,{format:Hn,type:an,depthTexture:new zn(f.textureWidth,f.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let pe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new zt(d.framebufferWidth,d.framebufferHeight,{format:Hn,type:an,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Le.setContext(s),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function de(te){for(let oe=0;oe<te.removed.length;oe++){let pe=te.removed[oe],Se=E.indexOf(pe);Se>=0&&(E[Se]=null,T[Se].disconnect(pe))}for(let oe=0;oe<te.added.length;oe++){let pe=te.added[oe],Se=E.indexOf(pe);if(Se===-1){for(let Re=0;Re<T.length;Re++)if(Re>=E.length){E.push(pe),Se=Re;break}else if(E[Re]===null){E[Re]=pe,Se=Re;break}if(Se===-1)break}let ce=T[Se];ce&&ce.connect(pe)}}function X(te,oe){oe===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(oe.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let oe=te.near,pe=te.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),I.near=P.near=A.near=oe,I.far=P.far=A.far=pe,(C!==I.near||k!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),C=I.near,k=I.far),I.layers.mask=te.layers.mask|6,A.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;let Se=te.parent,ce=I.cameras;X(I,Se);for(let Re=0;Re<ce.length;Re++)X(ce[Re],Se);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),U===null&&te.isPerspectiveCamera&&(U={camera:te,fov:te.fov,zoom:te.zoom}),ie(te,I,Se)};function ie(te,oe,pe){pe===null?te.matrix.copy(oe.matrixWorld):(te.matrix.copy(pe.matrixWorld),te.matrix.invert(),te.matrix.multiply(oe.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(oe.projectionMatrix),te.projectionMatrixInverse.copy(oe.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=bs*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(te){l=te,f!==null&&(f.fixedFoveation=te),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=te)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(te){return g[te]};let ue=null;function be(te,oe){if(h=oe.getViewerPose(c||o),p=oe,h!==null){let pe=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Se=!1;pe.length!==I.cameras.length&&(I.cameras.length=0,Se=!0);for(let We=0;We<pe.length;We++){let je=pe[We],Qe=null;if(d!==null)Qe=d.getViewport(je);else{let Te=u.getViewSubImage(f,je);Qe=Te.viewport,We===0&&(e.setRenderTargetTextures(y,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(y))}let me=B[We];me===void 0&&(me=new $t,me.layers.enable(We),me.viewport=new ct,B[We]=me),me.matrix.fromArray(je.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(je.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),We===0&&(I.matrix.copy(me.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Se===!0&&I.cameras.push(me)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let We=u.getDepthInformation(pe[0]);We&&We.isValid&&We.texture&&m.init(We,s.renderState)}if(ce&&ce.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let We=0;We<pe.length;We++){let je=pe[We].camera;if(je){let Qe=g[je];Qe||(Qe=new br,g[je]=Qe);let me=u.getCameraImage(je);Qe.sourceTexture=me}}}}for(let pe=0;pe<T.length;pe++){let Se=E[pe],ce=T[pe];Se!==null&&ce!==void 0&&ce.update(Se,oe,c||o)}ue&&ue(te,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),p=null}let Le=new Rf;Le.setAnimationLoop(be),this.setAnimationLoop=function(te){ue=te},this.dispose=function(){}}},qv=new it,Bf=new st;Bf.set(-1,0,0,0,1,0,0,0,1);function Yv(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Dc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,S,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ht&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ht&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),S=_.envMap,y=_.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(qv.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Bf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=S*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ht&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Zv(i,e,t,n){let s={},r={};function o(_,S){let y=S.program;n.uniformBlockBinding(_,y,s[_.id])}function a(_,S){let y=s[_.id];y===void 0&&(p(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",m));let T=S.program;n.updateUBOMapping(_,T);let E=e.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){let S=i.createBuffer(),y=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(_){let S=s[_.id],y=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,v=y.length;E<v;E++){let b=y[E];if(Array.isArray(b))for(let U=0,A=b.length;U<A;U++)h(b[U],E,U,T);else h(b,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,S,y,T){if(f(_,S,y,T)===!0){let E=_.__offset,v=_.value;if(Array.isArray(v)){let b=0;for(let U=0;U<v.length;U++){let A=v[U],P=x(A,!0);u(A,_.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,_.__data)}}function u(_,S,y){typeof _=="number"||typeof _=="boolean"?S[y]=_:_.isMatrix3?(S[y]=_.elements[0],S[y+1]=_.elements[1],S[y+2]=_.elements[2],S[y+3]=0,S[y+4]=_.elements[3],S[y+5]=_.elements[4],S[y+6]=_.elements[5],S[y+7]=0,S[y+8]=_.elements[6],S[y+9]=_.elements[7],S[y+10]=_.elements[8],S[y+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-y),y):_.toArray(S,y)}function f(_,S,y,T){let E=_.value,v=S+"_"+y;if(Array.isArray(E)){T[v]===void 0&&(T[v]=[]);let b=T[v],U=!1;for(let A=0;A<E.length;A++)d(E[A],b,A)===!0&&(U=!0);return U}return d(E,T,v)}function d(_,S,y){if(S[y]===void 0)return typeof _=="number"||typeof _=="boolean"?S[y]=_:ArrayBuffer.isView(_)?S[y]=_.slice():S[y]=_.clone(),!0;{let T=S[y];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return S[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){let S=_.uniforms,y=0,T=16;for(let v=0,b=S.length;v<b;v++){let U=Array.isArray(S[v])?S[v]:[S[v]];for(let A=0,P=U.length;A<P;A++){let B=U[A],I=Array.isArray(B.value)?B.value:[B.value],C=Array.isArray(S[v])||Array.isArray(B.value),k=y;for(let H=0,de=I.length;H<de;H++){let X=I[H],ie=x(X,C),ue=y%T,be=ue%ie.boundary,Le=ue+be;y+=be,Le!==0&&T-Le<ie.storage&&(y+=T-Le),H===0&&(k=y),y+=ie.storage}let W=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new W((y-k)/Float32Array.BYTES_PER_ELEMENT),B.__offset=k}}let E=y%T;return E>0&&(y+=T-E),_.__size=y,_.__cache={},this}function x(_,S){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):et("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let S=_.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var Jv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zn=null;function $v(){return Zn===null&&(Zn=new bi(Jv,16,16,Ci,jt),Zn.name="DFG_LUT",Zn.minFilter=Ct,Zn.magFilter=Ct,Zn.wrapS=Vn,Zn.wrapT=Vn,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}var ll=class{constructor(e={}){let{canvas:t=Yu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=an}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=d,m=new Set([Ra,Aa,Ta]),g=new Set([an,Mn,zs,Ji,Ea,wa]),_=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},T=null,E=null,v=[],b=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,B=null,I=null,C=null,k=null;this._outputColorSpace=bt;let W=0,H=0,de=null,X=-1,ie=null,ue=new ct,be=new ct,Le=null,te=new Ie(0),oe=0,pe=t.width,Se=t.height,ce=1,Re=null,qe=null,We=new ct(0,0,pe,Se),je=new ct(0,0,pe,Se),Qe=!1,me=new Ei,Te=new $o,Pe=!1,Be=!1,J=new it,j=new D,le=new ct,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function Z(){return de===null?ce:1}let N=n;function Me(w,G){return t.getContext(w,G)}let ae,ze,z,xe,fe,Ce,R,M,q,F,O,V,ne,Y,Q,ge,L,se,ee,Ee,ye,he,ke;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ve,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),N===null){let G="webgl2";if(N=Me(G,w),N===null)throw Me(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(w){throw t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),nt("WebGLRenderer: "+w.message),w}function Ke(){ae=new ax(N),ae.init(),ye=new Vv(N,ae),ze=new $0(N,ae,e,ye),z=new kv(N,ae),ze.reversedDepthBuffer&&f&&z.buffers.depth.setReversed(!0),I=N.createFramebuffer(),C=N.createFramebuffer(),k=N.createFramebuffer(),xe=new hx(N),fe=new Av,Ce=new Gv(N,ae,z,fe,ze,ye,xe),R=new ox(A),M=new fm(N),he=new Z0(N,M),q=new lx(N,M,xe,he),F=new fx(N,q,M,he,xe),se=new ux(N,ze,Ce),Q=new K0(fe),O=new Tv(A,R,ae,ze,he,Q),V=new Yv(A,fe),ne=new Cv,Y=new Uv(ae),L=new Y0(A,R,z,F,p,l),ge=new Hv(A,F,ze),ke=new Zv(N,xe,ze,z),ee=new J0(N,ae,xe),Ee=new cx(N,ae,xe),xe.programs=O.programs,A.capabilities=ze,A.extensions=ae,A.properties=fe,A.renderLists=ne,A.shadowMap=ge,A.state=z,A.info=xe}x!==an&&(U=new px(x,t.width,t.height,a,s,r));let Ae=new Kc(A,N);this.xr=Ae,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=ae.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ae.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(w){w!==void 0&&(ce=w,this.setSize(pe,Se,!1))},this.getSize=function(w){return w.set(pe,Se)},this.setSize=function(w,G,re=!0){if(Ae.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=w,Se=G,t.width=Math.floor(w*ce),t.height=Math.floor(G*ce),re===!0&&(t.style.width=w+"px",t.style.height=G+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,w,G)},this.getDrawingBufferSize=function(w){return w.set(pe*ce,Se*ce).floor()},this.setDrawingBufferSize=function(w,G,re){pe=w,Se=G,ce=re,t.width=Math.floor(w*re),t.height=Math.floor(G*re),this.setViewport(0,0,w,G)},this.setEffects=function(w){if(x===an){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let G=0;G<w.length;G++)if(w[G].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ue)},this.getViewport=function(w){return w.copy(We)},this.setViewport=function(w,G,re,$){w.isVector4?We.set(w.x,w.y,w.z,w.w):We.set(w,G,re,$),z.viewport(ue.copy(We).multiplyScalar(Z()).round())},this.getScissor=function(w){return w.copy(je)},this.setScissor=function(w,G,re,$){w.isVector4?je.set(w.x,w.y,w.z,w.w):je.set(w,G,re,$),z.scissor(be.copy(je).multiplyScalar(Z()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(w){z.setScissorTest(Qe=w)},this.setOpaqueSort=function(w){Re=w},this.setTransparentSort=function(w){qe=w},this.getClearColor=function(w){return w.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(w=!0,G=!0,re=!0){let $=0;if(w){let K=!1;if(de!==null){let Ue=de.texture.format;K=m.has(Ue)}if(K){let Ue=de.texture.type,Xe=g.has(Ue),Ne=L.getClearColor(),Ge=L.getClearAlpha(),$e=Ne.r,at=Ne.g,pt=Ne.b;Xe?(_[0]=$e,_[1]=at,_[2]=pt,_[3]=Ge,N.clearBufferuiv(N.COLOR,0,_)):(S[0]=$e,S[1]=at,S[2]=pt,S[3]=Ge,N.clearBufferiv(N.COLOR,0,S))}else $|=N.COLOR_BUFFER_BIT}G&&($|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&($|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&N.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),B=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),L.dispose(),ne.dispose(),Y.dispose(),Ce.dispose(),fe.dispose(),R.dispose(),F.dispose(),q.dispose(),he.dispose(),ke.dispose(),O.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",Ah),Ae.removeEventListener("sessionend",Rh),Ii.stop()};function Ve(w){w.preventDefault(),dr("WebGLRenderer: Context Lost."),P=!0}function tt(){dr("WebGLRenderer: Context Restored."),P=!1;let w=xe.autoReset,G=ge.enabled,re=ge.autoUpdate,$=ge.needsUpdate,K=ge.type;Ke(),xe.autoReset=w,ge.enabled=G,ge.autoUpdate=re,ge.needsUpdate=$,ge.type=K}function Oe(w){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function xt(w){let G=w.target;G.removeEventListener("dispose",xt),Wt(G)}function Wt(w){pi(w),fe.remove(w)}function pi(w){let G=fe.get(w).programs;G!==void 0&&(G.forEach(function(re){O.releaseProgram(re)}),w.isShaderMaterial&&O.releaseShaderCache(w))}this.renderBufferDirect=function(w,G,re,$,K,Ue){G===null&&(G=_e);let Xe=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ne=Id(w,G,re,$,K);z.setMaterial($,Xe);let Ge=re.index,$e=1;if($.wireframe===!0){if(Ge=q.getWireframeAttribute(re),Ge===void 0)return;$e=2}let at=re.drawRange,pt=re.attributes.position,Ye=at.start*$e,mt=(at.start+at.count)*$e;Ue!==null&&(Ye=Math.max(Ye,Ue.start*$e),mt=Math.min(mt,(Ue.start+Ue.count)*$e)),Ge!==null?(Ye=Math.max(Ye,0),mt=Math.min(mt,Ge.count)):pt!=null&&(Ye=Math.max(Ye,0),mt=Math.min(mt,pt.count));let Ut=mt-Ye;if(Ut<0||Ut===1/0)return;he.setup(K,$,Ne,re,Ge);let wt,Et=ee;if(Ge!==null&&(wt=M.get(Ge),Et=Ee,Et.setIndex(wt)),K.isMesh)$.wireframe===!0?(z.setLineWidth($.wireframeLinewidth*Z()),Et.setMode(N.LINES)):Et.setMode(N.TRIANGLES);else if(K.isLine){let tn=$.linewidth;tn===void 0&&(tn=1),z.setLineWidth(tn*Z()),K.isLineSegments?Et.setMode(N.LINES):K.isLineLoop?Et.setMode(N.LINE_LOOP):Et.setMode(N.LINE_STRIP)}else K.isPoints?Et.setMode(N.POINTS):K.isSprite&&Et.setMode(N.TRIANGLES);if(K.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))Et.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let tn=K._multiDrawStarts,Ze=K._multiDrawCounts,hn=K._multiDrawCount,Mt=Ge?M.get(Ge).bytesPerElement:1,Li=fe.get($).currentProgram.getUniforms();for(let nn=0;nn<hn;nn++)Li.setValue(N,"_gl_DrawID",nn),Et.render(tn[nn]/Mt,Ze[nn])}else if(K.isInstancedMesh)Et.renderInstances(Ye,Ut,K.count);else if(re.isInstancedBufferGeometry){let tn=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Ze=Math.min(re.instanceCount,tn);Et.renderInstances(Ye,Ut,Ze)}else Et.render(Ye,Ut)};function Th(w,G,re,$){B!==null&&w.isNodeMaterial&&B.setObject($,w),Pe===!0&&Q.setState(w,re,!1),w.transparent===!0&&w.side===dt&&w.forceSinglePass===!1?(w.side=Ht,w.needsUpdate=!0,Ys(w,G,$),w.side=Ri,w.needsUpdate=!0,Ys(w,G,$),w.side=dt):Ys(w,G,$)}this.compile=function(w,G,re=null){re===null&&(re=w),B!==null&&B.renderStart(w,G,re),E=Y.get(re),E.init(G),b.push(E),re.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(E.pushLight(K),K.castShadow&&E.pushShadow(K))}),w!==re&&w.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(E.pushLight(K),K.castShadow&&E.pushShadow(K))}),E.setupLights(),B!==null&&B.updateLights(E.state.lightsArray),Be=this.localClippingEnabled,Pe=Q.init(this.clippingPlanes,Be),Pe===!0&&Q.setGlobalState(this.clippingPlanes,G),B!==null&&ge.render(E.state.shadowsArray,re,G);let $=new Set;return w.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ue=K.material;if(Ue)if(Array.isArray(Ue))for(let Xe=0;Xe<Ue.length;Xe++){let Ne=Ue[Xe];Th(Ne,re,G,K),$.add(Ne)}else Th(Ue,re,G,K),$.add(Ue)}),E=b.pop(),B!==null&&B.renderEnd(),$},this.compileAsync=function(w,G,re=null){let $=this.compile(w,G,re);return new Promise(K=>{function Ue(){if($.forEach(function(Xe){let Ge=fe.get(Xe).currentProgram;(Ge===void 0||Ge.isReady())&&$.delete(Xe)}),$.size===0){K(w);return}setTimeout(Ue,10)}ae.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Sl=null;function Cd(w){Sl&&Sl(w)}function Ah(){Ii.stop()}function Rh(){Ii.start()}let Ii=new Rf;Ii.setAnimationLoop(Cd),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(w){Sl=w,Ae.setAnimationLoop(w),w===null?Ii.stop():Ii.start()},Ae.addEventListener("sessionstart",Ah),Ae.addEventListener("sessionend",Rh),this.render=function(w,G){if(G!==void 0&&G.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;B!==null&&B.renderStart(w,G);let re=Ae.enabled===!0&&Ae.isPresenting===!0,$=U!==null&&(de===null||re)&&U.begin(A,de);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera(G),G=Ae.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,G,de),E=Y.get(w,b.length),E.init(G),E.state.textureUnits=Ce.getTextureUnits(),b.push(E),J.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Te.setFromArrayCamera(G):me.setFromProjectionMatrix(J,Tn,G.reversedDepth),Be=this.localClippingEnabled,Pe=Q.init(this.clippingPlanes,Be),T=ne.get(w,v.length),T.init(),v.push(T),this.info.render.frame++,Ae.enabled===!0&&Ae.isPresenting===!0){let Xe=A.xr.getDepthSensingMesh();Xe!==null&&bl(Xe,G,-1/0,A.sortObjects)}bl(w,G,0,A.sortObjects),T.finish(),B!==null&&B.updateLights(E.state.lightsArray),A.sortObjects===!0&&T.sort(Re,qe),De=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,De&&L.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),Pe===!0&&Q.beginShadows();let K=E.state.shadowsArray;if(ge.render(K,w,G),Pe===!0&&Q.endShadows(),($&&U.hasRenderPass())===!1){let Xe=T.opaque,Ne=T.transmissive;if(E.setupLights(),G.isArrayCamera){let Ge=G.cameras;if(Ne.length>0)for(let $e=0,at=Ge.length;$e<at;$e++){let pt=Ge[$e];Ph(Xe,Ne,w,pt)}De&&L.render(w);for(let $e=0,at=Ge.length;$e<at;$e++){let pt=Ge[$e];Ch(T,w,pt,pt.viewport)}}else Ne.length>0&&Ph(Xe,Ne,w,G),De&&L.render(w),Ch(T,w,G)}de!==null&&H===0&&(Ce.updateMultisampleRenderTarget(de),Ce.updateRenderTargetMipmap(de)),$&&U.end(A),w.isScene===!0&&w.onAfterRender(A,w,G),he.resetDefaultState(),X=-1,ie=null,b.pop(),b.length>0?(E=b[b.length-1],Ce.setTextureUnits(E.state.textureUnits),Pe===!0&&Q.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,B!==null&&B.renderEnd()};function bl(w,G,re,$){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)re=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let Xe=G.isArrayCamera?Te:me;if(!w.frustumCulled||w.intersectsFrustum(Xe)){$&&le.setFromMatrixPosition(w.matrixWorld).applyMatrix4(J);let Ne=F.update(w),Ge=w.material;Ge.visible&&T.push(w,Ne,Ge,re,le.z,null,G)}}else if(w.isMesh||w.isLine||w.isPoints){let Xe=G.isArrayCamera?Te:me;if(!w.frustumCulled||w.intersectsFrustum(Xe)){let Ne=F.update(w),Ge=w.material;if($&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),le.copy(w.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),le.copy(Ne.boundingSphere.center)),le.applyMatrix4(w.matrixWorld).applyMatrix4(J)),Array.isArray(Ge)){let $e=Ne.groups;for(let at=0,pt=$e.length;at<pt;at++){let Ye=$e[at],mt=Ge[Ye.materialIndex];mt&&mt.visible&&T.push(w,Ne,mt,re,le.z,Ye,G)}}else Ge.visible&&T.push(w,Ne,Ge,re,le.z,null,G)}}}let Ue=w.children;for(let Xe=0,Ne=Ue.length;Xe<Ne;Xe++)bl(Ue[Xe],G,re,$)}function Ch(w,G,re,$){let{opaque:K,transmissive:Ue,transparent:Xe}=w;E.setupLightsView(re),Pe===!0&&Q.setGlobalState(A.clippingPlanes,re),$&&z.viewport(ue.copy($)),K.length>0&&oo(K,G,re),Ue.length>0&&oo(Ue,G,re),Xe.length>0&&oo(Xe,G,re),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function Ph(w,G,re,$){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[$.id]===void 0){let Ye=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[$.id]=new zt(1,1,{generateMipmaps:!0,type:Ye?jt:an,minFilter:Kt,samples:Math.max(4,ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let Ue=E.state.transmissionRenderTarget[$.id],Xe=$.viewport||ue;Ue.setSize(Xe.z*A.transmissionResolutionScale,Xe.w*A.transmissionResolutionScale);let Ne=A.getRenderTarget(),Ge=A.getActiveCubeFace(),$e=A.getActiveMipmapLevel();A.setRenderTarget(Ue),A.getClearColor(te),oe=A.getClearAlpha(),oe<1&&A.setClearColor(16777215,.5),A.clear(),De&&L.render(re);let at=A.toneMapping;A.toneMapping=Yn;let pt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),E.setupLightsView($),Pe===!0&&Q.setGlobalState(A.clippingPlanes,$),oo(w,re,$),Ce.updateMultisampleRenderTarget(Ue),Ce.updateRenderTargetMipmap(Ue),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let mt=0,Ut=G.length;mt<Ut;mt++){let wt=G[mt],{object:Et,geometry:tn,material:Ze,group:hn}=wt;if(Ze.side===dt&&Et.layers.test($.layers)){let Mt=Ze.side;Ze.side=Ht,Ze.needsUpdate=!0,Ih(Et,re,$,tn,Ze,hn),Ze.side=Mt,Ze.needsUpdate=!0,Ye=!0}}Ye===!0&&(Ce.updateMultisampleRenderTarget(Ue),Ce.updateRenderTargetMipmap(Ue))}A.setRenderTarget(Ne,Ge,$e),A.setClearColor(te,oe),pt!==void 0&&($.viewport=pt),A.toneMapping=at}function oo(w,G,re){let $=G.isScene===!0?G.overrideMaterial:null;for(let K=0,Ue=w.length;K<Ue;K++){let Xe=w[K],{object:Ne,geometry:Ge,group:$e}=Xe,at=Xe.material;at.allowOverride===!0&&$!==null&&(at=$),Ne.layers.test(re.layers)&&Ih(Ne,G,re,Ge,at,$e)}}function Ih(w,G,re,$,K,Ue){B!==null&&K.isNodeMaterial&&B.setObject(w,K),w.onBeforeRender(A,G,re,$,K,Ue),w.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),K.onBeforeRender(A,G,re,$,w,Ue),K.transparent===!0&&K.side===dt&&K.forceSinglePass===!1?(K.side=Ht,K.needsUpdate=!0,A.renderBufferDirect(re,G,$,K,w,Ue),K.side=Ri,K.needsUpdate=!0,A.renderBufferDirect(re,G,$,K,w,Ue),K.side=dt):A.renderBufferDirect(re,G,$,K,w,Ue),w.onAfterRender(A,G,re,$,K,Ue)}function Lh(w){let G=0;for(let re of w)re.texture!==null&&G++;return G}function Ys(w,G,re){G.isScene!==!0&&(G=_e);let $=fe.get(w),K=E.state.lights,Ue=E.state.shadowsArray,Xe=K.state.version,Ne=O.getParameters(w,K.state,Ue,G,re,E.state.lightProbeGridArray),Ge=O.getProgramCacheKey(Ne),$e=$.programs;$.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?G.environment:null,$.fog=G.fog;let at=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;$.envMap=R.get(w.envMap||$.environment,at),$.envMapRotation=$.environment!==null&&w.envMap===null?G.environmentRotation:w.envMapRotation,$e===void 0&&(w.addEventListener("dispose",xt),$e=new Map,$.programs=$e,$.programVariants=new Map);let pt=$e.get(Ge);if(pt!==void 0){if($.currentProgram===pt&&$.lightsStateVersion===Xe)return Nh(w,Ne),pt}else Ne.uniforms=O.getUniforms(w),B!==null&&w.isNodeMaterial&&B.build(w,re,Ne),w.onBeforeCompile(Ne,A),pt=O.acquireProgram(Ne,Ge),$e.set(Ge,pt),$.uniforms=Ne.uniforms;let Ye=$.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ye.clippingPlanes=Q.uniform),Nh(w,Ne),$.needsLights=Dd(w),$.lightsStateVersion=Xe,$.needsLights&&(Ye.ambientLightColor.value=K.state.ambient,Ye.lightProbe.value=K.state.probe,Ye.sunLights.value=K.state.sun,Ye.sunLightShadows.value=K.state.sunShadow,Ye.directionalLights.value=K.state.directional,Ye.directionalLightShadows.value=K.state.directionalShadow,Ye.spotLights.value=K.state.spot,Ye.spotLightShadows.value=K.state.spotShadow,Ye.rectAreaLights.value=K.state.rectArea,Ye.ltc_1.value=K.state.rectAreaLTC1,Ye.ltc_2.value=K.state.rectAreaLTC2,Ye.pointLights.value=K.state.point,Ye.pointLightShadows.value=K.state.pointShadow,Ye.hemisphereLights.value=K.state.hemi,Ye.sunShadowMatrix.value=K.state.sunShadowMatrix,Ye.sunShadowCascade.value=K.state.sunShadowCascade,Ye.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ye.spotLightMatrix.value=K.state.spotLightMatrix,Ye.spotLightMap.value=K.state.spotLightMap,Ye.pointShadowMatrix.value=K.state.pointShadowMatrix),$.numLightProbeGrids=Lh(E.state.lightProbeGridArray),$.currentProgram=pt,$.uniformsList=null,pt}function Pd(w,G,re,$,K){let Ue=fe.get(w),Xe=Ue.currentProgram.id+","+$+","+K,Ne=Ue.programVariants.get(Xe);return Ne===void 0?(Ne=Ys(w,G,re),Ue.programVariants.set(Xe,Ne)):(Ue.currentProgram=Ne,Ue.uniformsList=null,Ue.outputColorSpace=$,Ue.toneMapping=K),Ne}function Dh(w){if(w.uniformsList===null){let G=w.currentProgram.getUniforms();w.uniformsList=Hs.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function Nh(w,G){let re=fe.get(w);re.outputColorSpace=G.outputColorSpace,re.batching=G.batching,re.batchingColor=G.batchingColor,re.instancing=G.instancing,re.instancingColor=G.instancingColor,re.instancingMorph=G.instancingMorph,re.skinning=G.skinning,re.morphTargets=G.morphTargets,re.morphNormals=G.morphNormals,re.morphColors=G.morphColors,re.morphTargetsCount=G.morphTargetsCount,re.numClippingPlanes=G.numClippingPlanes,re.numIntersection=G.numClipIntersection,re.vertexAlphas=G.vertexAlphas,re.vertexTangents=G.vertexTangents,re.toneMapping=G.toneMapping}function Id(w,G,re,$,K){G.isScene!==!0&&(G=_e),Ce.resetTextureUnits();let Ue=G.fog,Xe=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?G.environment:null,Ne=de===null?A.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:gt.workingColorSpace,Ge=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,$e=R.get($.envMap||Xe,Ge),at=$.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,pt=!!re.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ye=!!re.morphAttributes.position,mt=!!re.morphAttributes.normal,Ut=!!re.morphAttributes.color,wt=Yn;$.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(wt=A.toneMapping);let Et=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,tn=Et!==void 0?Et.length:0,Ze=fe.get($),hn=E.state.lights;if(Pe===!0&&(Be===!0||w!==ie)){let It=w===ie&&$.id===X;Q.setState($,w,It)}let Mt=!1,Li=!1;$.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==hn.state.version||K.isBatchedMesh&&Ze.batching===!1||!K.isBatchedMesh&&Ze.batching===!0||K.isBatchedMesh&&Ze.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ze.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ze.instancing===!1||!K.isInstancedMesh&&Ze.instancing===!0||K.isSkinnedMesh&&Ze.skinning===!1||!K.isSkinnedMesh&&Ze.skinning===!0||K.isInstancedMesh&&Ze.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ze.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ze.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ze.instancingMorph===!1&&K.morphTexture!==null||Ze.envMap!==$e||$.fog===!0&&Ze.fog!==Ue||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==Q.numPlanes||Ze.numIntersection!==Q.numIntersection)||Ze.vertexAlphas!==at||Ze.vertexTangents!==pt||Ze.morphTargets!==Ye||Ze.morphNormals!==mt||Ze.morphColors!==Ut||Ze.morphTargetsCount!==tn||Ze.numLightProbeGrids!==Lh(E.state.lightProbeGridArray)?Mt=!0:(Ze.outputColorSpace!==Ne||Ze.toneMapping!==wt)&&(Li=!0):(Mt=!0,Ze.__version=$.version);let nn=Ze.currentProgram;(Mt===!0||Li===!0)&&(nn=Li===!0?Pd($,G,K,Ne,wt):Ys($,G,K),B&&$.isNodeMaterial&&B.onUpdateProgram($,nn,Ze));let ao=!1,mi=!1,Di=!1,vt=nn.getUniforms(),Jt=Ze.uniforms;if(z.useProgram(nn.program)&&(ao=!0,mi=!0,Di=!0),$.id!==X&&(X=$.id,mi=!0),ao||ie!==w){z.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),vt.setValue(N,"projectionMatrix",w.projectionMatrix),vt.setValue(N,"viewMatrix",w.matrixWorldInverse);let Xt=vt.map.cameraPosition;Xt!==void 0&&Xt.setValue(N,j.setFromMatrixPosition(w.matrixWorld)),ze.logarithmicDepthBuffer&&vt.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&vt.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),ie!==w&&(ie=w,mi=!0,Di=!0)}if(Ze.needsLights&&(hn.state.sunShadowMap.length>0&&vt.setValue(N,"sunShadowMap",hn.state.sunShadowMap,Ce),hn.state.directionalShadowMap.length>0&&vt.setValue(N,"directionalShadowMap",hn.state.directionalShadowMap,Ce),hn.state.spotShadowMap.length>0&&vt.setValue(N,"spotShadowMap",hn.state.spotShadowMap,Ce),hn.state.pointShadowMap.length>0&&vt.setValue(N,"pointShadowMap",hn.state.pointShadowMap,Ce)),K.isSkinnedMesh){vt.setOptional(N,K,"bindMatrix"),vt.setOptional(N,K,"bindMatrixInverse");let It=K.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),vt.setValue(N,"boneTexture",It.boneTexture,Ce))}K.isBatchedMesh&&(vt.setOptional(N,K,"batchingTexture"),vt.setValue(N,"batchingTexture",K._matricesTexture,Ce),vt.setOptional(N,K,"batchingIdTexture"),vt.setValue(N,"batchingIdTexture",K._indirectTexture,Ce),vt.setOptional(N,K,"batchingColorTexture"),K._colorsTexture!==null&&vt.setValue(N,"batchingColorTexture",K._colorsTexture,Ce));let Dn=re.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&se.update(K,re,nn),(mi||Ze.receiveShadow!==K.receiveShadow)&&(Ze.receiveShadow=K.receiveShadow,vt.setValue(N,"receiveShadow",K.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&G.environment!==null&&(Jt.envMapIntensity.value=G.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=$v()),mi){if(vt.setValue(N,"toneMappingExposure",A.toneMappingExposure),Ze.needsLights&&Ld(Jt,Di),Ue&&$.fog===!0&&V.refreshFogUniforms(Jt,Ue),V.refreshMaterialUniforms(Jt,$,ce,Se,E.state.transmissionRenderTarget[w.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let It=y,Xt=0;for(let Kn of E.state.lightProbeGridArray)Kn.texture!==null&&(It.textures[Xt]=Kn.texture,It.min[Xt]=Kn.boundingBox.min,It.max[Xt]=Kn.boundingBox.max,It.resolution[Xt]=Kn.resolution,Xt++);for(let Kn in It)It[Kn].length=Xt;Jt.probesSH.value=It.textures,Jt.probesMin.value=It.min,Jt.probesMax.value=It.max,Jt.probesResolution.value=It.resolution}Hs.upload(N,Dh(Ze),Jt,Ce)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Hs.upload(N,Dh(Ze),Jt,Ce),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&vt.setValue(N,"center",K.center),vt.setValue(N,"modelViewMatrix",K.modelViewMatrix),vt.setValue(N,"normalMatrix",K.normalMatrix),vt.setValue(N,"modelMatrix",K.matrixWorld),$.uniformsGroups!==void 0){let It=$.uniformsGroups;for(let Xt=0,Kn=It.length;Xt<Kn;Xt++){let Fh=It[Xt];ke.update(Fh,nn),ke.bind(Fh,nn)}}return nn}function Ld(w,G){w.ambientLightColor.needsUpdate=G,w.lightProbe.needsUpdate=G,w.sunLights.needsUpdate=G,w.sunLightShadows.needsUpdate=G,w.directionalLights.needsUpdate=G,w.directionalLightShadows.needsUpdate=G,w.pointLights.needsUpdate=G,w.pointLightShadows.needsUpdate=G,w.spotLights.needsUpdate=G,w.spotLightShadows.needsUpdate=G,w.rectAreaLights.needsUpdate=G,w.hemisphereLights.needsUpdate=G}function Dd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(w,G,re){let $=fe.get(w);$.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),fe.get(w.texture).__webglTexture=G,fe.get(w.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:re,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,G){let re=fe.get(w);re.__webglFramebuffer=G,re.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(w,G=0,re=0){de=w,W=G,H=re;let $=null,K=!1,Ue=!1;if(w){let Ne=fe.get(w);if(Ne.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(N.FRAMEBUFFER,Ne.__webglFramebuffer),ue.copy(w.viewport),be.copy(w.scissor),Le=w.scissorTest,z.viewport(ue),z.scissor(be),z.setScissorTest(Le),X=-1;return}else if(Ne.__webglFramebuffer===void 0)Ce.setupRenderTarget(w);else if(Ne.__hasExternalTextures)Ce.rebindTextures(w,fe.get(w.texture).__webglTexture,fe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let at=w.depthTexture;if(Ne.__boundDepthTexture!==at){if(at!==null&&fe.has(at)&&(w.width!==at.image.width||w.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(w)}}let Ge=w.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Ue=!0);let $e=fe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray($e[G])?$=$e[G][re]:$=$e[G],K=!0):w.samples>0&&Ce.useMultisampledRTT(w)===!1?$=fe.get(w).__webglMultisampledFramebuffer:Array.isArray($e)?$=$e[re]:$=$e,ue.copy(w.viewport),be.copy(w.scissor),Le=w.scissorTest}else ue.copy(We).multiplyScalar(ce).floor(),be.copy(je).multiplyScalar(ce).floor(),Le=Qe;if(re!==0&&($=I),z.bindFramebuffer(N.FRAMEBUFFER,$)&&z.drawBuffers(w,$),z.viewport(ue),z.scissor(be),z.setScissorTest(Le),K){let Ne=fe.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ne.__webglTexture,re)}else if(Ue){let Ne=G;for(let Ge=0;Ge<w.textures.length;Ge++){let $e=fe.get(w.textures[Ge]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ge,$e.__webglTexture,re,Ne)}}else if(w!==null&&re!==0){let Ne=fe.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ne.__webglTexture,re)}X=-1};function Uh(w){let G=fe.get(w);return(G.__readFormat!==w.format||G.__readType!==w.type)&&(G.__readFormat=w.format,G.__readType=w.type,G.__formatReadable=ze.textureFormatReadable(w.format),G.__typeReadable=ze.textureTypeReadable(w.type)),G}this.readRenderTargetPixels=function(w,G,re,$,K,Ue,Xe,Ne=0){if(!(w&&w.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ge=Ge[Xe],Array.isArray(Ge)&&(Ge=Ge[0])),Ge){z.bindFramebuffer(N.FRAMEBUFFER,Ge);try{let $e=w.textures[Ne],at=$e.format,pt=$e.type;w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ne);let Ye=Uh($e);if(Ye.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=w.width-$&&re>=0&&re<=w.height-K&&N.readPixels(G,re,$,K,ye.convert(at),ye.convert(pt),Ue)}finally{let $e=de!==null?fe.get(de).__webglFramebuffer:null;z.bindFramebuffer(N.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(w,G,re,$,K,Ue,Xe,Ne=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ge=Ge[Xe],Array.isArray(Ge)&&(Ge=Ge[0])),Ge)if(G>=0&&G<=w.width-$&&re>=0&&re<=w.height-K){z.bindFramebuffer(N.FRAMEBUFFER,Ge);let $e=w.textures[Ne],at=$e.format,pt=$e.type;w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ne);let Ye=Uh($e);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,mt),N.bufferData(N.PIXEL_PACK_BUFFER,Ue.byteLength,N.STREAM_READ),N.readPixels(G,re,$,K,ye.convert(at),ye.convert(pt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Ut=de!==null?fe.get(de).__webglFramebuffer:null;z.bindFramebuffer(N.FRAMEBUFFER,Ut);let wt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ju(N,wt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,mt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ue),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(mt),N.deleteSync(wt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,G=null,re=0){let $=Math.pow(2,-re),K=Math.floor(w.image.width*$),Ue=Math.floor(w.image.height*$),Xe=G!==null?G.x:0,Ne=G!==null?G.y:0;Ce.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,re,0,0,Xe,Ne,K,Ue),z.unbindTexture()},this.copyTextureToTexture=function(w,G,re=null,$=null,K=0,Ue=0){let Xe,Ne,Ge,$e,at,pt,Ye,mt,Ut,wt=w.isCompressedTexture?w.mipmaps[Ue]:w.image;if(re!==null)Xe=re.max.x-re.min.x,Ne=re.max.y-re.min.y,Ge=re.isBox3?re.max.z-re.min.z:1,$e=re.min.x,at=re.min.y,pt=re.isBox3?re.min.z:0;else{let vt=Math.pow(2,-K);Xe=Math.floor(wt.width*vt),Ne=Math.floor(wt.height*vt),w.isDataArrayTexture?Ge=wt.depth:w.isData3DTexture?Ge=Math.floor(wt.depth*vt):Ge=1,$e=0,at=0,pt=0}$!==null?(Ye=$.x,mt=$.y,Ut=$.z):(Ye=0,mt=0,Ut=0);let Et=ye.convert(G.format),tn=ye.convert(G.type),Ze;G.isData3DTexture?(Ce.setTexture3D(G,0),Ze=N.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ce.setTexture2DArray(G,0),Ze=N.TEXTURE_2D_ARRAY):(Ce.setTexture2D(G,0),Ze=N.TEXTURE_2D),z.activeTexture(N.TEXTURE0),z.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,G.flipY),z.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),z.pixelStorei(N.UNPACK_ALIGNMENT,G.unpackAlignment);let hn=z.getParameter(N.UNPACK_ROW_LENGTH),Mt=z.getParameter(N.UNPACK_IMAGE_HEIGHT),Li=z.getParameter(N.UNPACK_SKIP_PIXELS),nn=z.getParameter(N.UNPACK_SKIP_ROWS),ao=z.getParameter(N.UNPACK_SKIP_IMAGES);z.pixelStorei(N.UNPACK_ROW_LENGTH,wt.width),z.pixelStorei(N.UNPACK_IMAGE_HEIGHT,wt.height),z.pixelStorei(N.UNPACK_SKIP_PIXELS,$e),z.pixelStorei(N.UNPACK_SKIP_ROWS,at),z.pixelStorei(N.UNPACK_SKIP_IMAGES,pt);let mi=w.isDataArrayTexture||w.isData3DTexture,Di=G.isDataArrayTexture||G.isData3DTexture;if(w.isDepthTexture){let vt=fe.get(w),Jt=fe.get(G),Dn=fe.get(vt.__renderTarget),It=fe.get(Jt.__renderTarget);z.bindFramebuffer(N.READ_FRAMEBUFFER,Dn.__webglFramebuffer),z.bindFramebuffer(N.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Xt=0;Xt<Ge;Xt++)mi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,fe.get(w).__webglTexture,K,pt+Xt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,fe.get(G).__webglTexture,Ue,Ut+Xt)),N.blitFramebuffer($e,at,$e+Xe,at+Ne,Ye,mt,Ye+Xe,mt+Ne,N.DEPTH_BUFFER_BIT,N.NEAREST);z.bindFramebuffer(N.READ_FRAMEBUFFER,null),z.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(K!==0||w.isRenderTargetTexture||fe.has(w)){let vt=fe.get(w),Jt=fe.get(G);z.bindFramebuffer(N.READ_FRAMEBUFFER,C),z.bindFramebuffer(N.DRAW_FRAMEBUFFER,k);for(let Dn=0;Dn<Ge;Dn++)mi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,vt.__webglTexture,K,pt+Dn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,vt.__webglTexture,K),Di?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Jt.__webglTexture,Ue,Ut+Dn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Jt.__webglTexture,Ue),K!==0?N.blitFramebuffer($e,at,$e+Xe,at+Ne,Ye,mt,Ye+Xe,mt+Ne,N.COLOR_BUFFER_BIT,N.NEAREST):Di?N.copyTexSubImage3D(Ze,Ue,Ye,mt,Ut+Dn,$e,at,Xe,Ne):N.copyTexSubImage2D(Ze,Ue,Ye,mt,$e,at,Xe,Ne);z.bindFramebuffer(N.READ_FRAMEBUFFER,null),z.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Di?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(Ze,Ue,Ye,mt,Ut,Xe,Ne,Ge,Et,tn,wt.data):G.isCompressedArrayTexture?N.compressedTexSubImage3D(Ze,Ue,Ye,mt,Ut,Xe,Ne,Ge,Et,wt.data):N.texSubImage3D(Ze,Ue,Ye,mt,Ut,Xe,Ne,Ge,Et,tn,wt):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ue,Ye,mt,Xe,Ne,Et,tn,wt.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ue,Ye,mt,wt.width,wt.height,Et,wt.data):N.texSubImage2D(N.TEXTURE_2D,Ue,Ye,mt,Xe,Ne,Et,tn,wt);z.pixelStorei(N.UNPACK_ROW_LENGTH,hn),z.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Mt),z.pixelStorei(N.UNPACK_SKIP_PIXELS,Li),z.pixelStorei(N.UNPACK_SKIP_ROWS,nn),z.pixelStorei(N.UNPACK_SKIP_IMAGES,ao),Ue===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&N.generateMipmap(Ze),z.unbindTexture()},this.initRenderTarget=function(w){fe.get(w).__webglFramebuffer===void 0&&Ce.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ce.setTextureCube(w,0):w.isData3DTexture?Ce.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ce.setTexture2DArray(w,0):Ce.setTexture2D(w,0),z.unbindTexture()},this.resetState=function(){W=0,H=0,de=null,z.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};function zf(i){let e=new Rt(new ht(1,1,1),new Pt,4096),t=new Rt(new ht(1,1,1),new on,1024),n=new _t,s=new Ie;for(let u of[e,t])u.frustumCulled=!1,u.count=0,u.instanceMatrix.setUsage(ci),i.add(u);function r(u,f,d,p,x,m,g,_=!1,S=0){let y=_?t:e;y.count>=y.instanceMatrix.count||(n.rotation.y=S,n.position.set(u,f,d),n.scale.set(p,x,m),n.updateMatrix(),y.setMatrixAt(y.count,n.matrix),y.setColorAt(y.count++,s.set(g)))}function o(u,f,d){let p=u.a??(u.flip?Math.PI:0),x=Math.cos(p),m=Math.sin(p),g=u.dog?1:.73,_=u.col,S=u.down>0,y=(T,E,v,b,U,A)=>r(f+(x*T-m*v)*g,(S?.45:1)*E*g+.2,d+(m*T+x*v)*g,b*g,U*g*(S?.45:1),A*g,_,!1,-p);y(0,2.1,0,4.6,1.8,1.8),y(2,3.2,0,1.7,1.55,1.7),y(2.9,2.95,0,.9,.65,1.15),y(-2.45,2.8,0,.65,u.dog?1.5:2.4,.65);for(let T of[-1,1])for(let E of[-1,1])y(T*1.45+.26*Math.sin(u.anim*2+T*E),.86,E*.63,.63,1.6,.63)}function a(u,f,d){let p=d?4.7:3.3;r(u,3.8,f,p,p*.83,p,"#bd8754"),r(u,3.82,f,p*.22,p*.85,p+.05,"#e9c896")}function l(u,f){let d=u.a.dx,p=u.a.dy,x=u.lanes*8+2,m=u.hx-p*x,g=u.hy+d*x,_=-Math.atan2(p,d);c.push([m,g]),r(m,8,g,.8,16,.8,"#5a6669"),r((m+u.hx)/2,16,(g+u.hy)/2,1,.7,x+1,"#65767a",!1,_),r(u.hx,14,u.hy,1.5,5.9,3,"#26343a",!1,_);for(let[S,y]of["r","y","g"].entries()){let T=f===y?{r:"#ff5454",y:"#ffd147",g:"#53ef89"}[y]:"#46504c";r(u.hx-.81*d,15.65-1.65*S,u.hy-.81*p,.24,1.3,1.4,T,f===y,_)}}let c=[],h=[e.material,t.material];return{pet:o,parcel:a,signal:l,poles:c,samples:u=>[[h[0],{}],[h[1],{glow:7}]].map(([f,d],p)=>{let x=new Rt([e,t][p].geometry,u.realize(f,d),1);return x.setColorAt(0,new Ie),x}),dress(u){e.material=u?u.realize(h[0]):h[0],t.material=u?u.realize(h[1],{glow:7}):h[1],e.castShadow=e.receiveShadow=!!u},begin(){e.count=t.count=c.length=0},finish(){for(let u of[e,t])u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0)}}}function Kv(){let i=[[0,0,0],[.27,.16,-.08],[.29,.22,0],[.27,.16,.08],[.65,.045,-.095],[.66,.1,0],[.65,.045,.095],[1,-.22,0]],e=new lt;return e.setAttribute("position",new Fe(i.flat(),3)),e.setIndex([0,2,1,0,3,2,1,2,4,4,2,5,2,3,6,2,6,5,4,5,7,5,6,7]),e.computeVertexNormals(),e}function Hf(i,e,t){let n={box:new ht,trunk:new ut(.38,.56,1,8),leaf:Kv(),poste:new ut(.38,.56,1,8),braco:new ht,canopy:new Ps(1,1,8)},s=new Pt({flatShading:!0}),r=s.clone();r.side=dt;let o=new _t,a=new Ie,l=new Map,c=[];function h(d,p,x,m,g,_,S,y,T=0,E=0){o.position.set(p,x,m),o.scale.set(g,_,S),o.rotation.set(0,T,E),o.updateMatrix(),l.has(d)||l.set(d,[]),l.get(d).push([o.matrix.clone(),y])}function u(d,p,x){let m=23+x%11,g=.07+x%4*.015;h("trunk",d,m/2,p,1.9,m,1.9,"#94744e",0,g);for(let _=0;_<8;_++){let S=m*(.51+(_*7+x)%9*.021);h("leaf",d-m*.5*Math.sin(g),m-.12,p,S,S,S,["#438356","#589451","#317b57","#73a356"][(x+_)%4],x+_*Math.PI/4)}}function f(){for(let d of c)i.remove(d),d.dispose();c.length=0,l.clear();for(let d=2;d<e.H-2;d++)for(let p=2;p<e.W-2;p++){if(!e.onCoast(p,d))continue;let x=e.get(p,d),m=p*16+8,g=d*16+8,_=p*37+d*19;if(x===5){u(m,g,_);continue}if(x!==0)continue;let S=d===3||d===e.H-4,y=p===3||p===e.W-4;if(!(S&&p%12===5||y&&d%12===5))continue;h("trunk",m,3.8,g,.54,7.6,.54,"#9f7952"),h("canopy",m,8,g,5.4,2.9,5.4,_%3?"#ef8559":"#eab854",_);let T=S?0:Math.PI/2,E=m+(S?8:0),v=g+(S?0:8);h("box",E,1.9,v,6.7,.6,2.25,"#b77e52",T),h("box",E+(S?0:.88),3,v+(S?.88:0),6.7,1.75,.45,"#ac704b",T);for(let b of[-1,1])h("box",E+(S?b*2.1:0),.9,v+(S?0:b*2.1),.65,1.8,1.6,"#50605d",T)}for(let d of t)d.r>46||(h("poste",d.x,9,d.y,.8,18,.8,"#566363"),h("braco",d.x,18,d.y+1.1,.7,.7,2.8,"#566363"),h("braco",d.x,17.8,d.y+2.7,1.45,.65,2.3,"#fff0be"));for(let[d,p]of l){let x=new Rt(n[d],d==="leaf"?r:s,p.length);p.forEach(([m,g],_)=>{x.setMatrixAt(_,m),x.setColorAt(_,a.set(g))}),x.castShadow=!0,x.receiveShadow=!0,x.userData.keep=d!=="poste"&&d!=="braco",i.add(x),c.push(x)}l.clear()}return f(),f}function jc(i){let e=new Yt(i);return e.colorSpace=bt,e.magFilter=Bt,e.minFilter=Ct,e.generateMipmaps=!1,e}function kf(i,e,t,n,s){let r=t.width,o=t.height,a={value:new ct(-1,-1,-1,-1)},l="attribute float blockId; varying float id;",c="varying float id; uniform vec4 hiddenBlocks; bool blocked(){return any(lessThan(abs(vec4(id)-hiddenBlocks),vec4(.25)));}",h={hiddenBlocks:a,atlas:{value:jc(t)},localMap:{value:jc(n)},size:{value:new we(r,o)},mapRegion:{value:new ct},night:{value:0},sea:{value:new Ie("#58aaa6")}},u=new yt({uniforms:h,vertexShader:l+`varying vec2 world;
      void main(){id=blockId;vec4 p=modelMatrix*vec4(position,1.);world=p.xz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:c+`uniform sampler2D atlas,localMap; uniform vec2 size; uniform vec4 mapRegion;
      uniform float night; uniform vec3 sea; varying vec2 world;
      bool inside(vec2 uv){return all(greaterThanEqual(uv,vec2(0.)))&&all(lessThan(uv,vec2(1.)));}
      void main(){if(blocked())discard;vec2 base=world/size;vec2 local=(world-mapRegion.xy)/mapRegion.zw;
        vec3 c=inside(base)?texture2D(atlas,vec2(base.x,1.-base.y)).rgb:sea;
        c*=mix(vec3(1.),vec3(.20,.23,.34),night);
        if(inside(local))c=texture2D(localMap,vec2(local.x,1.-local.y)).rgb;
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`});u.defaultAttributeValues.blockId=[0];let f=new Je(new Nt(13e3,13e3).rotateX(-Math.PI/2),u);f.position.set(r/2,0,o/2),i.add(f);let d=new zi({color:"#433d36",opacity:.32,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),p=new Je(f.geometry,d);p.position.copy(f.position),p.receiveShadow=!0,i.add(p);let x=Hf(i,e,s),m=new Float32Array(e.W*e.H),g=["#e1b497","#a8c4be","#b18c85","#d3be9f","#9eaf92","#92b6c2","#deab87","#a1aaa8"],_=[],S=[],y=[],T=[],E=[],v=[],b=new Uint16Array(e.W*e.H),U=0;function A(oe,pe,Se,ce,Re,qe,We){for(let[je,Qe,me]of[[oe,0,0],[pe,qe,0],[Se,qe,We],[oe,0,0],[Se,qe,We],[ce,0,We]])E.push(U),_.push(...je),S.push(Re.r,Re.g,Re.b),y.push(Qe,me)}function P(oe,pe){U++;let Se=oe.x0*16,ce=oe.y0*16,Re=(oe.x1+1)*16,qe=(oe.y1+1)*16,We=new Ie(g[oe.color%g.length]),je=We.clone().multiplyScalar(1.08),Qe=We.clone().multiplyScalar(.75);A([Se,0,ce],[Re,0,ce],[Re,pe,ce],[Se,pe,ce],je,Re-Se,pe),A([Re,0,qe],[Se,0,qe],[Se,pe,qe],[Re,pe,qe],We,Re-Se,pe);let me=We.clone().multiplyScalar(1.16);A([Se,0,qe],[Se,0,ce],[Se,pe,ce],[Se,pe,qe],me,qe-ce,pe),A([Re,0,ce],[Re,0,qe],[Re,pe,qe],[Re,pe,ce],Qe,qe-ce,pe);for(let Te of[[Se,pe,ce],[Se,pe,qe],[Re,pe,qe],[Se,pe,ce],[Re,pe,qe],[Re,pe,ce]])T.push(...Te),v.push(U);for(let Te=oe.y0;Te<=oe.y1;Te++)for(let Pe=oe.x0;Pe<=oe.x1;Pe++)m[Pe+Te*e.W]=pe,b[Pe+Te*e.W]=U}for(let oe of e.buildings)P(oe,12+8*((oe.color+3*oe.style)%6));let B=new yt({side:dt,vertexColors:!0,uniforms:{night:h.night,hiddenBlocks:a},vertexShader:l+"varying vec3 tint;varying vec2 meters;void main(){id=blockId;tint=color;meters=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:c+`varying vec3 tint;varying vec2 meters;uniform float night;
      void main(){if(blocked())discard;vec2 pane=fract(meters/vec2(10.,8.));vec2 cell=floor(meters/vec2(10.,8.));
        float windowMask=step(.18,pane.x)*step(pane.x,.77)*step(.28,pane.y)*step(pane.y,.82);
        vec3 plaster=tint*(.76+.24*step(.09,pane.y));
        float light=step(.47,fract(sin(dot(cell,vec2(11.3,46.8)))*3162.18));
        if(meters.y<7.)windowMask=step(.10,pane.x)*step(pane.x,.90)*step(.08,pane.y);
        float sill=step(.20,pane.y)*step(pane.y,.27)*step(.12,pane.x)*step(pane.x,.84);
        plaster=mix(plaster,plaster*1.28,sill);
        vec3 glass=mix(vec3(.075,.16,.19),vec3(.85,.58,.24),night*light);
        gl_FragColor=vec4(mix(plaster*(1.-.78*night),glass,windowMask),1.);
        #include <colorspace_fragment>
      }`});function I(){let oe=new lt;oe.setAttribute("blockId",new Fe(E,1)),oe.setAttribute("position",new Fe(_,3)),oe.setAttribute("color",new Fe(S,3)),oe.setAttribute("uv",new Fe(y,2));let pe=new lt;pe.setAttribute("position",new Fe(T,3)),pe.setAttribute("blockId",new Fe(v,1));let Se=new Je(oe,B),ce=new Je(pe,u);Se.castShadow=ce.castShadow=!0,i.add(Se,ce),_.length=S.length=y.length=T.length=E.length=v.length=0}I();let C=[];for(let oe=0;oe<e.H;oe++)for(let pe=0;pe<e.W;pe++)e.get(pe,oe)===5&&!e.onCoast(pe,oe)&&C.push([pe,oe]);let k=new Rt(new qn(1,0),new Pt({flatShading:!0}),C.length),W=new Rt(new ut(1.1,1.5,1,7),new Pt({color:"#896543"}),C.length),H=new _t;function de(){C.forEach(([oe,pe],Se)=>{let ce=e.get(oe,pe)===5?1:0,Re=12+(oe*7+pe*19)%7;H.position.set(16*oe+8,Re*.28,16*pe+8),H.scale.set(ce,Re*.56*ce,ce),H.updateMatrix(),W.setMatrixAt(Se,H.matrix),H.position.y=Re*.8,H.scale.set(7*ce,Re*.47*ce,7.2*ce),H.updateMatrix(),k.setMatrixAt(Se,H.matrix),k.setColorAt(Se,new Ie((oe+pe)%3?"#4a8058":"#65905e"))}),k.instanceMatrix.needsUpdate=W.instanceMatrix.needsUpdate=!0}de(),W.castShadow=k.castShadow=!0,i.add(W,k);let X=e.places.filter(oe=>oe.kind!=="casa").length,ie=n.width,ue=n.height;function be(oe,pe,Se){if(e.places.length!==X){let ce=e.places.find(Re=>Re.kind==="casa");if(ce){let Re=ce.tile(0,1),qe=ce.tile(2,2);P({x0:Math.min(Re.x,qe.x),x1:Math.max(Re.x,qe.x),y0:Math.min(Re.y,qe.y),y1:Math.max(Re.y,qe.y),color:3},12),I(),de(),x(),h.atlas.value.needsUpdate=!0}X=e.places.length}(ie!==n.width||ue!==n.height)&&(h.localMap.value.dispose(),h.localMap.value=jc(n),ie=n.width,ue=n.height),h.localMap.value.needsUpdate=!0,h.mapRegion.value.set(oe,pe,ie,ue),h.night.value=Se,d.opacity=.32*(1-Se),p.visible=Se<.99}function Le(oe,pe,Se,ce=0){let Re=[];for(let qe=.06;qe<=1.08;qe+=.05){let We=oe+(Se.x-oe)*qe,je=pe+(Se.z-pe)*qe,Qe=Math.floor(We/16),me=Math.floor(je/16);if(Qe<0||me<0||Qe>=e.W||me>=e.H)continue;let Te=Qe+me*e.W;m[Te]>ce+(Se.y-ce)*qe&&b[Te]&&!Re.includes(b[Te])&&Re.push(b[Te])}a.value.set(Re[0]??-1,Re[1]??-1,Re[2]??-1,Re[3]??-1)}function te(){a.value.set(-1,-1,-1,-1)}return{sync:be,clearSight:Le,showAll:te,height(oe,pe){return m[Math.floor(pe/16)*e.W+Math.floor(oe/16)]||0}}}function Qt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new lt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Gf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let p=Gf(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Gf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Ot(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let x=h.getComponent(f,p);a.setComponent(f+u,p,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function qf(i){let e=i.x-i.addressPoint[0],t=i.z-i.addressPoint[1],n=Math.hypot(e,t),s=e/n,r=t/n;return{angle:Math.atan2(s,r),project([o,a]){return o-=i.x,a-=i.z,[o*r-a*s,o*s+a*r]}}}function Yf(i,e){let t=i.points.map(r=>e.project(r)),n=t.map(r=>r[0]),s=t.map(r=>r[1]);return{left:Math.min(...n),right:Math.max(...n),front:Math.max(...s),back:Math.min(...s)}}function jv(i,e,t){let n=null,s=1/0;for(let[r,o]of i.entries()){let a=Yf(o,e),l=(a.left+a.right)/2,c=a.right-a.left,h=a.front-a.back;if(c<6||c>16||h<9||h>29||a.front>-7||a.front<-25)continue;let u=Math.abs(l-t);u<3.2&&u<s&&(s=u,n={index:r,b:a})}return n}function Zf(i){let e=i.stops.find(s=>s.street==="Rua Ibituruna");if(!e)return null;let t=qf(e),n=[3.1,31.1].map((s,r)=>jv(i.buildings,t,s)||{index:-1,b:{left:s-5.1,right:s+5.1,front:r?-18.7:-17.7,back:-35.2}});return{stop:e,frame:t,houses:n}}function ul(i){let e=Zf(i);return new Set(e?e.houses.map(t=>t.index).filter(t=>t>=0):[])}function Vf(){let i=[];function e(s,r){let o=s.index?s.toNonIndexed():s;o!==s&&s.dispose(),o.deleteAttribute("uv"),o.computeVertexNormals();let a=new Ie(r),l=o.attributes.position.count,c=new Float32Array(l*3);for(let h=0;h<l;h++)a.toArray(c,3*h);o.setAttribute("color",new Ot(c,3)),i.push(o)}function t(s,r,o,a,l,c,h){e(new ht(a,l,c).translate(s,r,o),h)}function n(s,r,o,a){let l=new lt;l.setAttribute("position",new Fe([...s,...r,...o],3)),e(l,a)}return{box:t,face:n,finish(){let s=Qt(i);i.forEach(o=>o.dispose());let r=new Je(s,new Pt({vertexColors:!0,side:dt}));return r.castShadow=!0,r.receiveShadow=!0,r}}}function Jf(i,e,t,n,s){let{left:r,right:o,front:a,back:l}=e,c=(r+o)/2,h=Math.min((o-r)*.48,(a-l)*.41),u=[r,t,a],f=[o,t,a],d=[o,t,l],p=[r,t,l],x=[c,t+n,a-h],m=[c,t+n,l+h];for(let[g,_,S]of[[u,f,x],[f,d,m],[f,m,x],[d,p,m],[p,u,x],[p,x,m]])i.face(g,_,S,s)}function Wf(i,e){let{left:t,right:n,front:s,back:r}=e,o=n-t,a=(n+t)/2,l="#e7e0d3",c="#f6efdf",h="#404847",u="#56696c",f=i.box;f(a,3.8,(s+r)/2,o,7.6,s-r,l),Jf(i,e,7.6,1.7,"#a95e3a"),f(a,7.53,s,o+.44,.3,.55,c),f(a,3.65,s,o+.16,.24,.28,c);for(let p of[t+.18,n-.18])f(p,3.7,s+.09,.32,7.3,.24,c);let d=3;for(let p=0;p<d;p++){let x=t+(p+.5)*o/d;for(let m of[1.82,5.68])f(x,m,s+.1,1.65,2.27,.18,c),f(x,m,s+.21,1.26,1.98,.12,u),f(x,m,s+.29,.08,2,.04,c),f(x,m+.32,s+.29,1.23,.085,.04,c);f(x,4.5,s+.35,1.85,.14,.72,c),f(x,5.18,s+.7,1.85,.08,.07,h);for(let m=-3;m<=3;m++)f(x+m*.26,4.84,s+.7,.045,.67,.05,h)}}function Qv(i,e,t,n){let s=t-e,r=(t+e)/2,o="#f7bc17",a="#373c37",l=i.box,c=7.65,h=s*.49,u=2.85;for(let f=0;f<=48;f++){let d=e+s*f/48,p=Math.abs(d-r)<h/2?u:.24;l(d,(p+c)/2,n,.055,c-p,.1,o)}for(let f=0;f<=40;f++){let d=.24+(c-.24)*f/40;if(d>=u)l(r,d,n,s,.047,.095,o);else for(let p of[-1,1])l(r+p*(s+h)/4,d,n,(s-h)/2,.047,.095,o)}for(let f=0;f<=8;f++){let d=e+s*f/8,p=Math.abs(d-r)<h/2-.02?u:0;l(d,(p+c)/2,n,.115,c-p,.17,o)}for(let f of[3.06,5.35,c])l(r,f,n,s,.14,.18,o);for(let f=0;f<4;f++){let d=e+s*(f+.23)/4,p=f%2?6.9:5.3;i.face([d,p,n+.1],[d+s*.15,p-1.65,n+.1],[d,p-1.65,n+.1],o)}for(let f=0;f<=12;f++)l(e+s*f/12,3.15,n-2.4,.09,.13,4.9,a);for(let f of[e+.15,t-.15])l(f,1.55,n-4.8,.12,3.1,.12,a),l(f,1.55,n,.12,3.1,.12,a);for(let f of[-1,1]){let d=r+f*(h/2+1);l(d,.24,n+2.7,2,.48,1.3,o),l(d,.56,n+2.4,1.55,.19,.94,"#846243")}}function Xf(i,e,t,n,s){e.name=s,e.userData.keep=!0,e.rotation.y=n.angle,e.position.set(t.x,0,t.z),i.add(e)}function $f(i,e,t){let n=Zf(e);if(n){let d=function(m,g,_,S){t([[[m,_],[g,_],[g,S],[m,S]].map(([y,T])=>[n.stop.x+y*f+T*u,n.stop.z-y*u+T*f])])},l=Vf(),[c,h]=n.houses.map(m=>m.b);Wf(l,c),Wf(l,h),Qv(l,c.right,h.left,Math.max(c.front,h.front)+.12),Xf(i,l.finish(),n.stop,n.frame,"Pensi \xB7 Ibituruna");let u=Math.sin(n.frame.angle),f=Math.cos(n.frame.angle);for(let m of[c,h])d(m.left,m.right,m.back,m.front);let p=Math.max(c.front,h.front)+.12,x=(h.left-c.right)*.255;d(c.right,c.right+x,p-.1,p+.1),d(h.left-x,h.left,p-.1,p+.1)}let s=e.stops.find(l=>l.street==="Rua Campos Sales");if(!s)return;let r=qf(s),o=Vf(),a=0;for(let l of e.buildings){let c=Yf(l,r),h=(c.left+c.right)/2,u=(c.front+c.back)/2;Math.min(Math.abs(h+4),Math.abs(h+15.3))>2.25||Math.abs(u+23.4)>4||c.right-c.left>14||(Jf(o,c,l.height+.06,2.05,"#a35f3f"),a++)}a&&Xf(i,o.finish(),s,r,"Instituto Agostinho Moreira \xB7 coberturas")}function e_(i){let e=new Yt(i);return e.colorSpace=bt,e.anisotropy=4,e}var t_=new ut(.07,.09,1,6),n_=new Pt({color:"#566569"});function Qc(i,e,t,n,s,r=4){let o=new Je(t_,n_);o.scale.y=r,o.position.set(n,r/2,s),i.add(o);let a=document.createElement("canvas");a.width=512,a.height=72;let l=a.getContext("2d");l.fillStyle=t,l.fillRect(0,0,512,72),l.strokeStyle="#f5efd6",l.lineWidth=3,l.strokeRect(5,5,502,62),l.fillStyle="#fff9df",l.textAlign="center",l.textBaseline="middle",l.font="bold 33px Arial",l.fillText(e,256,37,480);let c=new yr(new Rs({map:e_(a)}));c.scale.set(5.3,.75,1),c.position.set(n,r,s),i.add(c)}function eh(i,e){let t=new Yt(i);return t.colorSpace=bt,t.magFilter=Ct,t.minFilter=e?Ct:Kt,t.generateMipmaps=!e,t.anisotropy=e?1:4,t}var jf="attribute float buildingId; varying float id;",Qf=`varying float id; uniform vec4 hiddenIds;
  bool hidden(){return any(lessThan(abs(vec4(id)-hiddenIds),vec4(0.25)));}`;function i_(i,e,t){let n={hiddenIds:t,atlas:{value:eh(i,!1)},localFrame:{value:eh(e,!0)},dimensions:{value:new we(i.width,i.height)},region:{value:new ct(0,0,1,1)},darkness:{value:0},outsideWater:{value:0}},s=new yt({uniforms:n,side:dt,vertexShader:jf+`varying vec2 world;
      void main(){
        id=buildingId;
        vec4 p=modelMatrix*vec4(position,1.);
        world=p.xz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:Qf+`uniform sampler2D atlas,localFrame;
      uniform vec2 dimensions; uniform vec4 region; uniform float darkness,outsideWater; varying vec2 world;
      bool contains(vec2 p){return all(greaterThanEqual(p,vec2(0.)))&&all(lessThan(p,vec2(1.)));}
      void main(){
        if(hidden()) discard;
        vec2 uv=world/dimensions;
        vec3 c=mix(vec3(.24,.27,.23),vec3(.055,.24,.28),outsideWater);
        if(contains(uv)) c=texture2D(atlas,vec2(uv.x,1.-uv.y)).rgb;
        c*=mix(vec3(1.),vec3(.20,.23,.34),darkness);
        vec2 local=(world-region.xy)/region.zw;
        if(contains(local)) c=texture2D(localFrame,vec2(local.x,1.-local.y)).rgb;
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`});return s.defaultAttributeValues.buildingId=[0],s}function Kf(i,e,t){let n=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){let[o,a]=t[s],[l,c]=t[r];a>e!=c>e&&i<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n}function s_(i,e){let t=[],n=[],s=[],r=[],o=[],a=[],l=new Map,c=32,h=["#eed5ad","#dcac90","#aac3b5","#d9c9ad","#dca488","#a7bec6","#e5d8bc","#c3baac"].map(m=>new Ie(m)),u=m=>(m-i.originX)*i.geoScale,f=m=>(m-i.originZ)*i.geoScale;i.geo.buildings.forEach((m,g)=>{let _=m.points;if(_.length<3)return;let S=g+1,y=m.height*i.geoScale,T=_.map(B=>B[0]),E=_.map(B=>B[1]),v=m.holes||[],b={id:S,pts:_,holes:v,h:y,replaced:e.has(g)};for(let B=Math.floor(Math.min(...T)/c);B<=Math.floor(Math.max(...T)/c);B++)for(let I=Math.floor(Math.min(...E)/c);I<=Math.floor(Math.max(...E)/c);I++){let C=B+","+I;l.has(C)||l.set(C,[]),l.get(C).push(b)}if(b.replaced)return;let U=h[g%h.length];for(let B of[_,...v])for(let I=0;I<B.length;I++){let[C,k]=B[I],[W,H]=B[(I+1)%B.length],de=Math.hypot(C-W,k-H);if(de<.05)continue;let X=.84+.14*Math.abs((W-C)/de),ie=[[u(C),0,f(k),0,0],[u(W),0,f(H),de,0],[u(W),y,f(H),de,m.height],[u(C),y,f(k),0,m.height]];for(let ue of[0,1,2,0,2,3]){let[be,Le,te,oe,pe]=ie[ue];t.push(be,Le,te),s.push(oe,pe),r.push(S),n.push(U.r*X,U.g*X,U.b*X)}}let A=B=>B.map(([I,C])=>new we(I,C)),P=_.concat(...v);for(let B of xn.triangulateShape(A(_),v.map(A)))for(let I of B)o.push(u(P[I][0]),y,f(P[I][1])),a.push(S)});function d(m,g){let _=new lt;return _.setAttribute("position",new Fe(m,3)),_.setAttribute("buildingId",new Fe(g,1)),_.computeBoundingSphere(),_}let p=d(t,r);p.setAttribute("color",new Fe(n,3)),p.setAttribute("uv",new Fe(s,2));function x(m,g){let _=m/i.geoScale+i.originX,S=g/i.geoScale+i.originZ,y=l.get(Math.floor(_/c)+","+Math.floor(S/c)),T=null;if(y)for(let E of y)(!T||T.h<E.h)&&Kf(_,S,E.pts)&&!E.holes.some(v=>Kf(_,S,v))&&(T=E);return T}return{walls:p,roofs:d(o,a),at:x}}function r_(i,e){if(!e?.length)return;let t=new Pt({color:"#846a50"}),n=new Pt({flatShading:!0}),s=new Rt(new ut(.2,.31,1,7),t,e.length),r=new Rt(new qn(1,1),n,e.length),o=new _t,a=["#577955","#68814f","#537458","#6b8759"].map(l=>new Ie(l));e.forEach(([l,c],h)=>{let u=5.1+h%7*.55,f=u*.37;o.position.set(l,u*.34,c),o.rotation.y=h,o.scale.set(1,u*.68,1),o.updateMatrix(),s.setMatrixAt(h,o.matrix),o.position.y=u*.78,o.scale.set(f,u*.34,f*.92),o.updateMatrix(),r.setMatrixAt(h,o.matrix),r.setColorAt(h,a[h%a.length])}),s.castShadow=r.castShadow=!0,i.add(s,r)}function o_(i,e,t){let n=[],s=[],r=.16*i.geoScale;for(let c of i.geo.sidewalks){let h=c.map(f=>f.map(([d,p])=>{let x=i.project(d,p);return new we(x.x,x.y)})),u=h.flat();for(let f of xn.triangulateShape(h[0],h.slice(1)))for(let d of f){let p=u[d];n.push(p.x,r,p.y)}for(let f of h)for(let d=0;d<f.length;d++){let p=f[d],x=f[(d+1)%f.length];s.push(p.x,0,p.y,x.x,0,x.y,x.x,r,x.y,p.x,0,p.y,x.x,r,x.y,p.x,r,p.y)}}function o(c,h){let u=new lt;u.setAttribute("position",new Fe(c,3));let f=new Je(u,h);return e.add(f),f}let a=o(n,t);return o(s,new Pt({color:"#a69a81",side:dt})).geometry.computeVertexNormals(),a}function a_(i,e){let t=[],n=[],s=new Ie("#dcd9c8"),r=new Ie("#ebc463");e.markings((c,h,u,f,d,p,x,m,g)=>{let _=g?r:s,S=[[d,x],[p,x],[p,m],[d,m]];for(let y of[0,1,2,0,2,3]){let[T,E]=S[y];t.push(c+u*T-f*E,.12,h+f*T+u*E),n.push(_.r,_.g,_.b)}});let o=new lt;o.setAttribute("position",new Fe(t,3)),o.setAttribute("color",new Fe(n,3));let a=new on({vertexColors:!0,side:dt});o.computeVertexNormals();let l=new Je(o,a);return l.userData={keep:!0,roads:!0},i.add(l),a}function l_(i,e,t){let n=e.geo.trees.slice(),s=new Set,r=e.geo.parks.find(u=>u.name==="Pra\xE7a Afonso Pena");if(r){let u=r.points.reduce((f,d)=>d[1]>f[1]?d:f);Qc(i,r.name,"#316b55",u[0],u[1],2.85)}let o=new Set(["Rua Haddock Lobo","Rua Bar\xE3o de Ub\xE1","Rua Campos Sales","Rua Ibituruna","Rua Afonso Pena","Rua Doutor Satamini"]),a=e.realGraph,l=[];for(let u of a.edges){if(!u.road.name||u.from.arms<3||u.length<78)continue;let f=u.angles[0],d=Math.cos(f),p=Math.sin(f),x=u.road.width/2+5,m=u.from.radius+17,g=u.from.x+d*m-p*x,_=u.from.y+p*m+d*x;if(t.at(g,_)||e.tileAtPx(g,_)===e.T.ROAD)continue;let S=g/e.geoScale+e.originX,y=_/e.geoScale+e.originZ;if(o.has(u.road.name)&&!s.has(u.road.name)?(s.add(u.road.name),Qc(i,u.road.name,"#205677",S,y,3.05)):n.some(T=>Math.hypot(T[0]-S,T[1]-y)<12)||n.push([S,y]),u.road.oneway||u.from.id<u.to.id)for(let T=52;T<u.length-14;T+=135){let E=a.pointAt(u,T),v=(u.road.oneway?Math.min(u.road.width/2,7):u.road.width/4)+4.4,b=E.x-Math.sin(E.a)*v,U=E.y+Math.cos(E.a)*v;!t.at(b,U)&&e.tileAtPx(b,U)!==e.T.ROAD&&l.push([b/e.geoScale+e.originX,U/e.geoScale+e.originZ,E.a])}}r_(i,n);let c=new _t;function h(u,f,d,p,x,m){let g=new Rt(new ht(u,f,d),new Pt({color:m}),l.length);l.forEach(([_,S,y],T)=>{c.rotation.y=-y,c.position.set(_+Math.sin(y)*x,p,S-Math.cos(y)*x),c.updateMatrix(),g.setMatrixAt(T,c.matrix)}),g.castShadow=!0,i.add(g)}return h(.14,5.8,.14,2.9,0,"#59665f"),h(.12,.12,1.45,5.77,.66,"#64706b"),h(.45,.16,.77,5.7,1.35,"#d9cfb2"),l}function ed(i,e,t,n,s){let r={value:new ct(-1,-1,-1,-1)},o=i_(t,n,r),a=o.uniforms,l=new Je(new Nt(t.width+14e3,t.height+14e3).rotateX(-Math.PI/2),o);l.position.set(t.width/2,0,t.height/2),i.add(l);let c=new zi({color:2698800,opacity:.29,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),h=new Je(l.geometry,c);h.position.copy(l.position),h.receiveShadow=!0,i.add(h);let u=o_(e,i,o),f=a_(i,e.realGraph),d=new Je(u.geometry,c);d.receiveShadow=!0,i.add(d);let p=s_(e,ul(e.geo)),x=new Je(p.roofs,o);x.castShadow=!0,i.add(x);let m=new yt({uniforms:{hiddenIds:r,darkness:a.darkness},side:dt,vertexColors:!0,vertexShader:jf+`varying vec3 tint;varying vec2 meters;
      void main(){id=buildingId;tint=color;meters=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:Qf+`uniform float darkness;varying vec3 tint;varying vec2 meters;
      void main(){if(hidden())discard;
        vec2 p=fract(meters/vec2(3.25+mod(floor(id+.5),3.)*.37,3.05));
        float ground=1.-step(3.05,meters.y);
        float low=mix(.32,.06,ground);
        float win=step(.19,p.x)*step(p.x,.8)*step(low,p.y)*step(p.y,.82);
        vec3 glass=mix(vec3(.073,.135,.15),vec3(.14,.235,.25),p.y);
        vec3 wall=tint*mix(.90,1.,step(.055,p.y));
        wall=mix(wall,tint*.65,ground*.36);
        wall=mix(wall,vec3(.82,.76,.63),step(.15,p.x)*step(p.x,.84)*step(low-.05,p.y)*step(p.y,low));
        glass=mix(glass,tint*.7,1.-step(.018,abs(p.x-.495)));
        gl_FragColor=vec4(mix(wall,glass,win)*mix(vec3(1.),vec3(.23,.27,.36),darkness),1.);
        #include <colorspace_fragment>
      }`}),g=new Je(p.walls,m);g.castShadow=!0,i.add(g);let _=new Dt;_.position.set(-e.originX*e.geoScale,0,-e.originZ*e.geoScale),_.scale.setScalar(e.geoScale),i.add(_);let S=l_(_,e,p);$f(_,e.geo,e.addObstacle);let y=n.width,T=n.height,E=e.places.length;function v(A,P,B){(y!==n.width||T!==n.height)&&(a.localFrame.value.dispose(),a.localFrame.value=eh(n,!0),y=n.width,T=n.height),E!==e.places.length&&(E=e.places.length,a.atlas.value.needsUpdate=!0),a.localFrame.value.needsUpdate=!0,a.region.value.set(A,P,y,T),a.darkness.value=B,f.color.setRGB(1-B*.68,1-B*.65,1-B*.58),a.outsideWater.value=typeof Veh<"u"&&Veh.job==="barcas"?1:0,c.opacity=.29*(1-B),h.visible=B<.99}function b(A,P,B,I=0,C=!1){let k=[],W=B.x-A,H=B.z-P,de=B.y-I;for(let X=.06;X<=1;X+=.045){let ie=p.at(A+W*X,P+H*X);if(!(!ie||ie.h<=I+de*X)){if(C||ie.replaced||!k.includes(ie.id)&&k.length===4){let ue=Math.max(.04,X-.07);B.set(A+W*ue,C?B.y:I+de*ue,P+H*ue);break}k.includes(ie.id)||k.push(ie.id)}}r.value.set(k[0]??-1,k[1]??-1,k[2]??-1,k[3]??-1)}function U(A,P){let B=Math.floor(A/16),I=Math.floor(P/16);return B<0||I<0||B>=e.W||I>=e.H?0:p.at(A,P)?.h??e.heightMap?.[I*e.W+B]??0}return{sync:v,clearSight:b,height:U,fixtures:S}}var td=[[-18,3.8],[-16.8,5.65],[-13.5,6.35],[5,6.35],[10.5,5.75],[14.6,4.05],[18.2,1.65],[20.3,.18]];function Vs(i,e,t){let n=[...i.map(([l,c])=>[l,-c]),...i.slice().reverse().map(([l,c])=>[l,c])],s=[],r=[],o=n.length;for(let[l,c]of[[0,e],[1,t]])for(let[h,u]of n)s.push(h*c,l,u*c);for(let l=0;l<o;l++){let c=(l+1)%o;r.push(l,o+l,c,c,o+l,o+c),l>0&&l<o-1&&r.push(o,o+l+1,o+l,0,l,l+1)}let a=new lt;return a.setAttribute("position",new Fe(s,3)),a.setIndex(r),a.computeVertexNormals(),a}function fl(i,e,t){let n=new ht,s=(...h)=>t(i,n,...h),r=(h,u,f,d,p=1,x=1)=>t(i,h,0,u,0,p,f,x,d),o=Vs(td,1,1);r(Vs(td,.86,1),-.24,1.45,"#173851"),r(o,1.2,.72,e),r(o,1.92,.48,"#fff1ce",.97,.92),r(o,2.4,.08,"#b98350",.93,.83);let a=[[-9,3.6],[-8.2,4.95],[6.1,4.95],[8.3,3.5]];r(Vs(a,1,.88),2.48,2.85,"#24495a"),r(Vs(a,.9,.9),5.33,.48,"#fff2d3"),s(-1.5,5.84,0,10,.25,5.2,"#297991");for(let h of[-4.2,.55])s(h,6.08,0,3.6,.42,3.1,"#234856"),s(h-.16,6.34,-.32,2.6,.12,2,"#71adb7");let l=[[5,4.1],[8.5,4.1],[11.5,2.7]];r(Vs(l,1,.89),2.5,3.5,"#285571"),r(Vs(l,.87,.84),6,.48,"#f7ead6"),s(6.9,6.39,0,1.2,.32,5.7,e);for(let h of[-1,1]){s(-12.9,2.95,h*3.55,5.4,.8,1.35,"#edb276"),s(-12.9,3.55,h*4.15,5.4,1.2,.42,"#fff1cd"),s(-4,3.45,h*5.87,21.8,.32,.34,"#fff2d8");for(let u of[-14,-6,2,6])s(u,2.97,h*5.87,.35,.9,.35,"#ccd4c8");for(let u of[-6.7,-2,3])s(u,3.66,h*4.73,.36,2.05,.42,"#e5dfbf")}let c=new Cn(.98,.34,6,16).rotateX(-Math.PI/2);for(let h of[-2.5,2.5])t(i,c,-6.55,5.99,h,1,1,1,"#f56331"),s(-6.55,6.29,h+.93,.52,.18,.55,"#fff2d4"),s(-6.55,6.29,h-.93,.52,.18,.55,"#fff2d4");s(13.5,2.82,0,2.3,.7,1.55,"#354951");for(let h of[-1.75,1.75])s(12,2.78,h,.83,.62,.83,"#394f57")}var c_=new Hi({vertexColors:!0,roughness:.72,flatShading:!0}),h_=new ht(1,1,1),nd=new ut(1,1,1,12).rotateX(Math.PI/2),u_="#ffc125",th=new Map;function id(i,e,t,n,s){let r=document.createElement("canvas");r.width=256,r.height=80;let o=r.getContext("2d");o.fillStyle=e,o.fillRect(0,0,256,80),o.font="bold 58px Arial",o.fillStyle=t,o.textAlign="center",o.textBaseline="middle",o.fillText(i,128,43);let a=new Yt(r);return a.colorSpace=bt,new Je(new Nt(n,s),new on({map:a}))}function f_(){let i=new lt,e=[[-6.8,4,-4.45],[-6.8,4,4.45],[4.6,4,4.45],[4.6,4,-4.45],[-3.9,7.25,-3.6],[-3.9,7.25,3.6],[1.9,7.25,3.6],[1.9,7.25,-3.6]],t=[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]],n=[],s=[];return t.forEach(([r,o,a,l],c)=>{let h=new Ie(["#54818e","#385764","#8ab7c2","#466773","#587481"][c]);for(let u of[r,o,a,r,a,l])n.push(...e[u]),s.push(h.r,h.g,h.b)}),i.setAttribute("position",new Fe(n,3)),i.setAttribute("color",new Fe(s,3)),i.computeVertexNormals(),i}function d_(i,e){let t=[];function n(a,l,c,h,u,f,d,p){let x=a.clone().toNonIndexed();x.deleteAttribute("uv"),x.scale(u,f,d).translate(l,c,h);let m=new Ie(p),g=[];for(let _=0;_<x.attributes.position.count;_++)g.push(m.r,m.g,m.b);x.setAttribute("color",new Fe(g,3)),t.push(x)}let s=(...a)=>n(h_,...a);s(0,1.8,0,19,1.4,8.9,"#29373c"),s(0,3.1,0,20.2,2.6,9.3,i),s(7.25,4.15,0,5.5,.6,9.05,i),s(-8.15,4.1,0,3.65,.55,9,i),t.push(f_());let r=new Ie(i).lerp(new Ie("#cfdae0"),.075);s(-1,7.3,0,6.2,.43,7.5,r);for(let a of[-1,1]){s(-1.05,5.55,a*4.07,.52,2.76,.52,i),s(-.5,3.6,a*4.68,18.8,.56,.12,e?"#224959":i),s(.8,3.95,a*4.72,.85,.18,.18,"#39484a"),s(2.1,4.75,a*4.98,.98,.58,.93,i);for(let l of[-6.45,6.15])n(nd,l,1.85,a*4.38,1.85,1.85,1.12,"#263136"),n(nd,l,1.85,a*4.99,1.02,1.02,.15,"#b6b9af");s(-10.18,3.45,a*3.28,.26,1,2.35,"#bc3e32"),s(10.18,3.45,a*3.28,.26,1,2.2,"#fff0bc")}s(-10.22,2.18,0,.38,.5,8.7,"#515a59"),s(10.2,2.55,0,.28,.67,4.1,"#34454b"),e&&s(-1,8.03,0,2.45,1.36,4,"#ffdc6a");let o=Qt(t);return t.forEach(a=>a.dispose()),o}function sd(i=u_,e=!1){let t=i+e;th.has(t)||th.set(t,d_(i,e));let n=new Dt,s=new Je(th.get(t),c_);if(s.castShadow=!0,s.receiveShadow=!0,n.add(s),e){let r=id("T\xC1XI","#ffde72","#202a28",3.85,1.3);r.rotation.y=-Math.PI/2,r.position.set(-2.24,8.05,0),n.add(r);let o=id("BND 0001","#f5f0dc","#304551",3.35,.95);o.rotation.y=-Math.PI/2,o.position.set(-10.13,3.25,0),n.add(o)}return n}var Ws=new ht(1,1,1),p_=new ut(.5,.5,1,12).rotateX(Math.PI/2),nh=new Map;function sh(i){return nh.has(i)||nh.set(i,new Pt({color:i,flatShading:!0})),nh.get(i)}function Pi(i,e,t,n,s,r,o,a,l){let c=new Je(e,sh(l));return c.position.set(t,n,s),c.scale.set(r,o,a),i.add(c),c}function dl(i){let e=i.children.map(n=>{n.updateMatrix();let s=n.geometry.toNonIndexed().applyMatrix4(n.matrix);s.deleteAttribute("uv");let r=n.material.color,o=[];for(let a=0;a<s.attributes.position.count;a++)o.push(r.r,r.g,r.b);return s.setAttribute("color",new Fe(o,3)),s}),t=Qt(e);i.clear(),i.add(new Je(t,new Pt({vertexColors:!0}))),e.forEach(n=>n.dispose())}var ih=new Map;function rd(i,e){let t=e?"viatura":i.art,n=[t,i.body,i.bag].join(":");if(ih.has(n))return ih.get(n).clone();let s=i.body,r=new Dt,o=(...l)=>Pi(r,Ws,...l),a=(l,c,h,u)=>Pi(r,p_,l,c,h,u,u,1.1,"#242c32");if(["car","taxi","escola","viatura"].includes(t)){if(r=sd(s,t==="taxi"),t==="escola"&&o(0,7.9,0,5,1.1,3,"#e95a43"),t==="viatura")for(let l of[-1,1])o(-1,7.9,l*1.7,2.3,1,3.3,l===1?"#437cff":"#fa4451")}else if(t==="moto"||t==="bike"){let l=t==="bike",c=l?3.2:3.6;for(let h of[-4.8,4.8])a(h,c*.5,0,c);o(0,2.3,0,9,l?.65:1.8,l?.7:2.4,s),o(-.3,3.8,0,3.8,1,2.3,"#30343a"),o(.8,5.6,0,2,3.5,2.4,"#345979"),o(1.2,8,0,2.3,2.2,2.3,"#e9e9ce"),o(3.2,4.8,0,1.2,.55,4.3,"#3d434b"),i.bag&&o(-3.5,5.1,0,3.8,3.7,3.6,typeof i.bag=="string"?i.bag:s),dl(r)}else if(t==="helicoptero"){o(-5,3.3,0,13,1,1.4,s),o(-10.2,5,0,2,4.2,1.1,s),o(2.4,4.8,0,10,5.6,6.4,s),o(5.75,5.45,0,4,3.35,6.65,"#3e6273");for(let c of[-1,1])o(1,1,c*3.4,11,.65,.65,"#455465"),o(1,2,c*2.8,1,2.8,.6,"#455465");o(1,8.3,0,1.1,2,1.1,"#485459"),dl(r);let l=o(1,9.4,0,32,.29,1.1,"#455361");l.name="rotor"}else if(t==="barca")fl(r,s,Pi),dl(r);else{let l=t==="vlt",c=t==="onibus",h=t==="ambulancia",u=l?30:c?24:21,f=l?8.7:9.4,d=l?8:c?10:8.8;o(0,2.2,0,u,2,f,s),o(0,d*.57,0,u-.5,d*.64,f,s),o(u/2-1,d*.69,0,2,d*.35,f+.08,"#365366");for(let p of[-1,1]){let x=p*(f/2+.05);if(c||l)for(let m=-u/2+2.5;m<u/2-1;m+=3.9)o(m,d*.7,x,3.1,d*.3,.18,"#3e6172");else o(u/2-4,d*.7,x,3.8,d*.31,.2,"#3e6172"),o(-2,4,x,u*.65,.9,.18,h?"#da4e50":"#d8dace");for(let m of[-u*.31,u*.31])a(m,1.55,p*f*.46,3.1);h&&(o(-3,6.1,x,4,1.1,.3,"#e64d48"),o(-3,6.1,x,1.1,3.7,.3,"#e64d48"))}o(0,d,0,u-.5,.75,f-.2,l?"#ced7d6":s),h&&o(5,d+.7,0,2,1,5,"#f55f60"),l&&o(0,d+.45,0,2,1,f,"#495466"),dl(r)}return ih.set(n,r),r.clone()}function od(){let i=new Dt;for(let e of[-1,1])Pi(i,Ws,e*.66,1.7,0,1,3.2,1.1,"#384a59");return Pi(i,Ws,0,4.4,0,2.7,2.8,1.65,"#fff"),Pi(i,Ws,0,6.7,0,1.9,1.9,1.7,"#c89870"),Pi(i,Ws,0,7.5,0,2,.66,1.8,"#333"),Pi(i,Ws,1.65,4.4,0,.64,2.5,.85,"#c89870"),i}function ad(i,e,t,n,s){i.children[0].rotation.x=.42*Math.sin(n*2.4),i.children[1].rotation.x=-i.children[0].rotation.x,i.children[2].material=sh(e),i.children[4].material=sh(t),i.children[5].position.y=s?6:4.4,i.children[5].rotation.z=s?.55+.26*Math.sin(n*3):0}var rh=new it,to=class i{constructor(e){e=e||{},this.zNear=e.webGL===!0?-1:0,this.zFar=1,this.vertices={near:[new D,new D,new D,new D],far:[new D,new D,new D,new D]},e.projectionMatrix!==void 0&&this.setFromProjectionMatrix(e.projectionMatrix,e.maxFar||1e4),e.reversedDepth===!0&&(this.zNear=1,this.zFar=0)}setFromProjectionMatrix(e,t){let n=this.zNear,s=this.zFar,r=e.elements[11]===0;return rh.copy(e).invert(),this.vertices.near[0].set(1,1,n),this.vertices.near[1].set(1,-1,n),this.vertices.near[2].set(-1,-1,n),this.vertices.near[3].set(-1,1,n),this.vertices.near.forEach(function(o){o.applyMatrix4(rh)}),this.vertices.far[0].set(1,1,s),this.vertices.far[1].set(1,-1,s),this.vertices.far[2].set(-1,-1,s),this.vertices.far[3].set(-1,1,s),this.vertices.far.forEach(function(o){o.applyMatrix4(rh);let a=Math.abs(o.z);r?o.z*=Math.min(t/a,1):o.multiplyScalar(Math.min(t/a,1))}),this.vertices}split(e,t){for(;e.length>t.length;)t.push(new i);t.length=e.length;let n=this.vertices.near[0].z,s=this.vertices.far[0].z;for(let r=0;r<e.length;r++){let o=t[r];if(r===0)for(let a=0;a<4;a++)o.vertices.near[a].copy(this.vertices.near[a]);else{let a=(e[r-1]*s-n)/(s-n);for(let l=0;l<4;l++)o.vertices.near[l].lerpVectors(this.vertices.near[l],this.vertices.far[l],a)}if(r===e.length-1)for(let a=0;a<4;a++)o.vertices.far[a].copy(this.vertices.far[a]);else{let a=(e[r]*s-n)/(s-n);for(let l=0;l<4;l++)o.vertices.far[l].lerpVectors(this.vertices.near[l],this.vertices.far[l],a)}}}toSpace(e,t){for(let n=0;n<4;n++)t.vertices.near[n].copy(this.vertices.near[n]).applyMatrix4(e),t.vertices.far[n].copy(this.vertices.far[n]).applyMatrix4(e)}};var oh={lights_fragment_begin:`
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

		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );

		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );

		// Iridescence F0 approximation
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );

	}

#endif

#ifdef STANDARD

	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );

	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;

	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )

		// Multi-scattering energy compensation for direct lighting
		// Based on "Practical Multiple Scattering Compensation for Microfacet Models"
		// https://blog.selfshadow.com/publications/turquin/ms_comp_final.pdf

		// Energy of the single-scattering lobe in a white furnace ( F0 = F90 = 1 )
		float EssMs = material.dfg.x + material.dfg.y;

		// Compensate for the energy lost to multiple scattering, tinting the added term by F0 ( equation 16 )
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );

	#endif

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

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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

  		// spot lights are ordered [shadows with maps, shadows without maps, maps without shadows, none]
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

#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )

	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {

		sunLight = sunLights[ i ];

		getSunLightInfo( sunLight, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct ) && defined( USE_CSM ) && defined( CSM_CASCADES )

	DirectionalLight directionalLight;
	float linearDepth = (vViewPosition.z) / (shadowFar - cameraNear);
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif

	#if defined( USE_SHADOWMAP ) && defined( CSM_FADE )
		vec2 cascade;
		float cascadeCenter;
		float closestEdge;
		float margin;
		float csmx;
		float csmy;

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

			directionalLight = directionalLights[ i ];
			getDirectionalLightInfo( directionalLight, directLight );

			#if ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
				// NOTE: Depth gets larger away from the camera.
				// cascade.x is closer, cascade.y is further
				cascade = CSM_cascades[ i ];
				cascadeCenter = ( cascade.x + cascade.y ) / 2.0;
				closestEdge = linearDepth < cascadeCenter ? cascade.x : cascade.y;
				margin = 0.25 * pow( closestEdge, 2.0 );
				csmx = cascade.x - margin / 2.0;
				csmy = cascade.y + margin / 2.0;
				if( linearDepth >= csmx && ( linearDepth < csmy || UNROLLED_LOOP_INDEX == CSM_CASCADES - 1 ) ) {

					float dist = min( linearDepth - csmx, csmy - linearDepth );
					float ratio = clamp( dist / margin, 0.0, 1.0 );

					vec3 prevColor = directLight.color;
					directionalLightShadow = directionalLightShadows[ i ];
					directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;

					bool shouldFadeLastCascade = UNROLLED_LOOP_INDEX == CSM_CASCADES - 1 && linearDepth > cascadeCenter;
					directLight.color = mix( prevColor, directLight.color, shouldFadeLastCascade ? ratio : 1.0 );

					ReflectedLight prevLight = reflectedLight;
					RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

					bool shouldBlend = UNROLLED_LOOP_INDEX != CSM_CASCADES - 1 || UNROLLED_LOOP_INDEX == CSM_CASCADES - 1 && linearDepth < cascadeCenter;
					float blendRatio = shouldBlend ? ratio : 1.0;

					reflectedLight.directDiffuse = mix( prevLight.directDiffuse, reflectedLight.directDiffuse, blendRatio );
					reflectedLight.directSpecular = mix( prevLight.directSpecular, reflectedLight.directSpecular, blendRatio );
					reflectedLight.indirectDiffuse = mix( prevLight.indirectDiffuse, reflectedLight.indirectDiffuse, blendRatio );
					reflectedLight.indirectSpecular = mix( prevLight.indirectSpecular, reflectedLight.indirectSpecular, blendRatio );

				}
			#endif

		}
		#pragma unroll_loop_end
	#elif defined (USE_SHADOWMAP)

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

			directionalLight = directionalLights[ i ];
			getDirectionalLightInfo( directionalLight, directLight );

			#if ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )

				directionalLightShadow = directionalLightShadows[ i ];
				if(linearDepth >= CSM_cascades[UNROLLED_LOOP_INDEX].x && linearDepth < CSM_cascades[UNROLLED_LOOP_INDEX].y) directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;

				if(linearDepth >= CSM_cascades[UNROLLED_LOOP_INDEX].x && (linearDepth < CSM_cascades[UNROLLED_LOOP_INDEX].y || UNROLLED_LOOP_INDEX == CSM_CASCADES - 1)) RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

			#endif

		}
		#pragma unroll_loop_end

	#elif ( NUM_DIR_LIGHT_SHADOWS > 0 )
		// note: no loop here - all CSM lights are in fact one light only
		getDirectionalLightInfo( directionalLights[0], directLight );
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	#endif

	#if ( NUM_DIR_LIGHTS > NUM_DIR_LIGHT_SHADOWS)
		// compute the lights not casting shadows (if any)

		#pragma unroll_loop_start
		for ( int i = NUM_DIR_LIGHT_SHADOWS; i < NUM_DIR_LIGHTS; i ++ ) {

			directionalLight = directionalLights[ i ];

			getDirectionalLightInfo( directionalLight, directLight );

			RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

		}
		#pragma unroll_loop_end

	#endif

#endif


#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct ) && !defined( USE_CSM ) && !defined( CSM_CASCADES )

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

	#ifdef USE_LIGHT_PROBES_GRID

		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );

	#endif

#endif

#if defined( RE_IndirectSpecular )

	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );

#endif
`,lights_pars_begin:`
#if defined( USE_CSM ) && defined( CSM_CASCADES )
uniform vec2 CSM_cascades[CSM_CASCADES];
uniform float cameraNear;
uniform float shadowFar;
#endif
	`+ot.lights_pars_begin};var ld=new it,ah=new to({webGL:!0}),ui=new D,m_=new D,no=new An,lh=[],ch=[],hh=new it,cd=new it,g_=new D(0,1,0),pl=class{constructor(e){this.camera=e.camera,this.parent=e.parent,this.cascades=e.cascades||3,this.maxFar=e.maxFar||1e5,this.mode=e.mode||"practical",this.shadowMapSize=e.shadowMapSize||2048,this.shadowBias=e.shadowBias||1e-6,this.lightDirection=e.lightDirection||new D(1,-1,1).normalize(),this.lightIntensity=e.lightIntensity||3,this.lightNear=e.lightNear||1,this.lightFar=e.lightFar||2e3,this.lightMargin=e.lightMargin||200,this.customSplitsCallback=e.customSplitsCallback,this.fade=!1,this.mainFrustum=new to({webGL:!0}),this.frustums=[],this.breaks=[],this.lights=[],this.shaders=new Map,this._createLights(),this.updateFrustums(),this._injectInclude()}_createLights(){for(let e=0;e<this.cascades;e++){let t=new Gi(16777215,this.lightIntensity);t.castShadow=!0,t.shadow.mapSize.width=this.shadowMapSize,t.shadow.mapSize.height=this.shadowMapSize,t.shadow.camera.near=this.lightNear,t.shadow.camera.far=this.lightFar,t.shadow.bias=this.shadowBias,this.parent.add(t),this.parent.add(t.target),this.lights.push(t)}}_initCascades(){let e=this.camera;e.updateProjectionMatrix(),this.mainFrustum.setFromProjectionMatrix(e.projectionMatrix,this.maxFar),this.mainFrustum.split(this.breaks,this.frustums)}_updateShadowBounds(){let e=this.frustums;for(let t=0;t<e.length;t++){let s=this.lights[t].shadow.camera,r=this.frustums[t],o=r.vertices.near,a=r.vertices.far,l=a[0],c;l.distanceTo(a[2])>l.distanceTo(o[2])?c=a[2]:c=o[2];let h=l.distanceTo(c);if(this.fade){let u=this.camera,f=Math.max(u.far,this.maxFar),d=r.vertices.far[0].z/(f-u.near),p=.25*Math.pow(d,2)*(f-u.near);h+=p}s.left=-h/2,s.right=h/2,s.top=h/2,s.bottom=-h/2,s.updateProjectionMatrix()}}_getBreaks(){let e=this.camera,t=Math.min(e.far,this.maxFar);switch(this.breaks.length=0,this.mode){case"uniform":n(this.cascades,e.near,t,this.breaks);break;case"logarithmic":s(this.cascades,e.near,t,this.breaks);break;case"practical":r(this.cascades,e.near,t,.5,this.breaks);break;case"custom":this.customSplitsCallback===void 0&&console.error("CSM: Custom split scheme callback not defined."),this.customSplitsCallback(this.cascades,e.near,t,this.breaks);break}function n(o,a,l,c){for(let h=1;h<o;h++)c.push((a+(l-a)*h/o)/l);c.push(1)}function s(o,a,l,c){for(let h=1;h<o;h++)c.push(a*(l/a)**(h/o)/l);c.push(1)}function r(o,a,l,c,h){lh.length=0,ch.length=0,s(o,a,l,ch),n(o,a,l,lh);for(let u=1;u<o;u++)h.push(kn.lerp(lh[u-1],ch[u-1],c));h.push(1)}}update(){let e=this.camera,t=this.frustums;hh.lookAt(m_,this.lightDirection,g_),cd.copy(hh).invert();for(let n=0;n<t.length;n++){let s=this.lights[n],r=s.shadow.camera,o=(r.right-r.left)/this.shadowMapSize,a=(r.top-r.bottom)/this.shadowMapSize;ld.multiplyMatrices(cd,e.matrixWorld),t[n].toSpace(ld,ah);let l=ah.vertices.near,c=ah.vertices.far;no.makeEmpty();for(let h=0;h<4;h++)no.expandByPoint(l[h]),no.expandByPoint(c[h]);no.getCenter(ui),ui.z=no.max.z+this.lightMargin,ui.x=Math.floor(ui.x/o)*o,ui.y=Math.floor(ui.y/a)*a,ui.applyMatrix4(hh),s.position.copy(ui),s.target.position.copy(ui),s.target.position.x+=this.lightDirection.x,s.target.position.y+=this.lightDirection.y,s.target.position.z+=this.lightDirection.z}}_injectInclude(){ot.lights_fragment_begin=oh.lights_fragment_begin,ot.lights_pars_begin=oh.lights_pars_begin}setupMaterial(e){e.defines=e.defines||{},e.defines.USE_CSM=1,e.defines.CSM_CASCADES=this.cascades,this.fade&&(e.defines.CSM_FADE="");let t=[],n=this,s=this.shaders;e.onBeforeCompile=function(r){let o=Math.min(n.camera.far,n.maxFar);n._getExtendedBreaks(t),r.uniforms.CSM_cascades={value:t},r.uniforms.cameraNear={value:n.camera.near},r.uniforms.shadowFar={value:o},s.set(e,r)},s.set(e,null)}_updateUniforms(){let e=Math.min(this.camera.far,this.maxFar);this.shaders.forEach(function(n,s){if(n!==null){let r=n.uniforms;this._getExtendedBreaks(r.CSM_cascades.value),r.cameraNear.value=this.camera.near,r.shadowFar.value=e}!this.fade&&"CSM_FADE"in s.defines?(delete s.defines.CSM_FADE,s.needsUpdate=!0):this.fade&&!("CSM_FADE"in s.defines)&&(s.defines.CSM_FADE="",s.needsUpdate=!0)},this)}_getExtendedBreaks(e){for(;e.length<this.breaks.length;)e.push(new we);e.length=this.breaks.length;for(let t=0;t<this.cascades;t++){let n=this.breaks[t],s=this.breaks[t-1]||0;e[t].x=s,e[t].y=n}}updateFrustums(){this._getBreaks(),this._initCascades(),this._updateShadowBounds(),this._updateUniforms()}remove(){for(let e=0;e<this.lights.length;e++)this.parent.remove(this.lights[e].target),this.parent.remove(this.lights[e])}dispose(){let e=this.shaders;e.forEach(function(t,n){delete n.onBeforeCompile,delete n.defines.USE_CSM,delete n.defines.CSM_CASCADES,delete n.defines.CSM_FADE,t!==null&&(delete t.uniforms.CSM_cascades,delete t.uniforms.cameraNear,delete t.uniforms.shadowFar),n.needsUpdate=!0}),e.clear()}};var x_=new ki(-1,1,1,-1,0,1),uh=class extends lt{constructor(){super(),this.setAttribute("position",new Fe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Fe([0,2,0,0,2,0],2))}},v_=new uh,Xs=class{constructor(e){this._mesh=new Je(v_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,x_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var io=512,fh=7,dh=`
  precision highp float;varying vec2 vUv;
  float h1(vec2 p,float P){p=mod(p,P);vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  float vn(vec2 p,float P){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(h1(i,P),h1(i+vec2(1,0),P),f.x),mix(h1(i+vec2(0,1),P),h1(i+1.,P),f.x),f.y);}
  float fbm(vec2 p,float P){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p*P,P);a*=.5;P*=2.;p+=.0;}return s/.97;}
  vec2 cells(vec2 p,float P){vec2 i=floor(p*P),f=fract(p*P);float a=9.,b=9.;
    for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),o=vec2(h1(i+g,P),h1(i+g+57.,P));
      float d=length(g+o-f);if(d<a){b=a;a=d;}else b=min(b,d);}return vec2(a,b);}
  float crack(vec2 p,float P){vec2 q=p+.05*vec2(fbm(p,8.),fbm(p+.37,8.));vec2 c=cells(q,P);
    return (1.-smoothstep(.0,.045,c.y-c.x))*smoothstep(.45,.62,fbm(p+.2,4.));}
  // devolve altura e uma varia\xE7\xE3o por pe\xE7a (tijolo, pedra, placa)
  vec2 shape(vec2 p){
    #if LAYER==0
    vec2 c=cells(p,96.);return vec2(.5+.22*(1.-c.x)*h1(floor(p*96.),96.)+.22*fbm(p,16.)-.5*crack(p,3.),c.x);
    #elif LAYER==1
    vec2 g=p*6.,f=abs(fract(g)-.5);float e=smoothstep(.5,.455,max(f.x,f.y)),id=h1(floor(g),6.);
      return vec2(e*(.62+.12*id+.14*fbm(p,24.)-.25*crack(p,4.)),id);
    #elif LAYER==2
    return vec2(.55+.25*fbm(p,12.)+.12*vn(p*150.,150.)-.35*crack(p,2.)-.3*smoothstep(.1,.04,cells(p,22.).x),fbm(p+.5,6.));
    #elif LAYER==3
    float row=floor(p.y*24.);vec2 g=vec2(p.x*10.+.5*mod(row,2.),p.y*24.);vec2 f=abs(fract(g)-.5);
      float e=smoothstep(.5,.465,f.x)*smoothstep(.5,.41,f.y),id=h1(vec2(mod(floor(g.x),10.),row),240.);
      return vec2(e*(.6+.15*id+.22*fbm(p,30.))+(1.-e)*.12*fbm(p,60.),id*e+(1.-e)*2.);
    #elif LAYER==4
    float s=smoothstep(.62,.7,vn(p*vec2(6.,120.),120.))*smoothstep(.5,.6,fbm(p+.1,5.));
      return vec2(.6-.12*s-.3*smoothstep(.6,.72,fbm(p,7.)),fbm(p,7.));
    #else
    return vec2(.35+.4*fbm(p,10.)+.25*vn(p*vec2(120.,60.),120.),fbm(p+.3,5.));
    #endif
  }
`,__="void main(){gl_FragColor=vec4(fbm(vUv,4.),fbm(vUv+.31,9.),fbm(vUv+.57,17.),vn(vUv*128.,128.));}",y_="void main(){gl_FragColor=vec4(shape(vUv),0.,1.);}",M_=`uniform sampler2D tShape;uniform int layer;
  void main(){
    vec2 s=texture2D(tShape,vUv).rg;float h=s.x,id=s.y;vec3 col;
    if(layer==0)col=mix(vec3(.045,.046,.05),vec3(.105,.103,.1),h)*mix(.8,1.2,fbm(vUv+.6,5.));
    else if(layer==1)col=mix(vec3(.10,.095,.085),vec3(.30,.285,.26)*(.78+.4*id),smoothstep(.15,.5,h));
    else if(layer==2)col=vec3(.50,.49,.47)*(.62+.6*h)*(.85+.25*id);
    else if(layer==3)col=id>1.5?vec3(.30,.28,.25):mix(vec3(.17,.085,.062),vec3(.31,.175,.125),id)*(.65+.55*h);
    else if(layer==4)col=mix(vec3(.62),vec3(.19,.085,.04),smoothstep(.6,.72,id));
    else col=mix(vec3(.085,.080,.045),vec3(.065,.105,.034),smoothstep(.35,.55,id))*(.5+h);
    gl_FragColor=vec4(sqrt(col),h);
  }`,S_=`precision highp float;varying vec2 vUv;uniform sampler2D tShape;uniform int layer;
  float at(vec2 o){return texture2D(tShape,vUv+o/${io}.).r;}
  void main(){
    vec2 s=texture2D(tShape,vUv).rg;float h=s.x,rough=.95,around=0.;
    if(layer==0)rough=.92-.12*h;else if(layer==1)rough=.86;else if(layer==2)rough=.88;else if(layer==3)rough=.9;
    else if(layer==4)rough=mix(.38,.9,smoothstep(.6,.72,s.y))+.15*(.6-h);
    for(int i=0;i<8;i++){float a=float(i)*.785;around+=at(vec2(cos(a),sin(a))*5.);}
    float ao=clamp(1.-1.6*max(around/8.-h,0.),.25,1.);
    gl_FragColor=vec4(clamp(vec2(at(vec2(1.,0.))-at(vec2(-1.,0.)),at(vec2(0.,1.))-at(vec2(0.,-1.)))*1.6,-1.,1.)*.5+.5,rough,ao);
  }`;async function hd(i,e){let t={wrapS:Mi,wrapT:Mi},n=new zt(io,io,{type:jt,depthBuffer:!1,...t}),s=(x,m={})=>new yt({defines:m,uniforms:{layer:{value:0},tShape:{value:n.texture}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:x}),r=[s(dh+__,{LAYER:6}),s(dh+M_,{LAYER:6}),s(S_)];for(let x=0;x<6;x++)r.push(s(dh+y_,{LAYER:x}));let[o,a,l,...c]=r;for(let x of r)await e(x);let h=[0,1].map(()=>new pr(io,io,fh,{depthBuffer:!1,minFilter:Kt,magFilter:Ct,...t,anisotropy:Math.min(8,i.capabilities.getMaxAnisotropy())})),u=new Xs,f=(x,m,g)=>{u.material=x,x.uniforms.layer.value=g,i.setRenderTarget(m,g),u.render(i)},[d,p]=h;for(let x=0;x<fh;x++){let m=i.getRenderTarget();d.texture.generateMipmaps=p.texture.generateMipmaps=x===fh-1,x===6?(f(o,d,x),f(o,p,x)):(u.material=c[x],i.setRenderTarget(n),u.render(i),f(a,d,x),f(l,p,x)),i.setRenderTarget(m),await new Promise(g=>setTimeout(g,0))}u.dispose(),n.dispose();for(let x of r)x.dispose();return h.map(x=>x.texture)}var cn=8,Tt={asphalt:0,paving:1,plaster:2,brick:3,metal:4,soil:5},rt={uLevel:{value:1},uTime:{value:0},uPbr:{value:0},uDusk:{value:0},uWet:{value:0},uNight:{value:0},uRain:{value:0},uTexA:{value:null},uTexB:{value:null},uLamps:{value:null},uWorld:{value:new we(1,1)},uFogColor:{value:new Ie},uFogDensity:{value:0},uFogFall:{value:.01},uBeamP:{value:Array.from({length:cn},()=>new ct)},uBeamD:{value:Array.from({length:cn},()=>new ct(1,0,0,.9))},uBeamC:{value:Array.from({length:cn},()=>new D)}},ud=null;async function fd(i,e){if(rt.uTexA.value)return;let[t,n]=await(ud??(ud=hd(i,e)));rt.uTexA.value=t,rt.uTexB.value=n}var b_=`
  uniform float uLevel,uTime,uPbr,uDusk,uWet,uNight,uRain,uFogDensity,uFogFall;
  uniform vec3 uFogColor; uniform vec2 uWorld;
  uniform highp sampler2DArray uTexA,uTexB; uniform sampler2D uLamps;
  uniform vec4 uBeamP[${cn}],uBeamD[${cn}]; uniform vec3 uBeamC[${cn}];
  varying vec3 vWP,vWN;
  float hash1(float n){return fract(sin(n*12.9898)*43758.5453);}
  float hash2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  vec4 cloud(vec2 p){return texture(uTexA,vec3(p,6.));}
  // Neblina com altura, na cor do c\xE9u perto do horizonte.
  float fogAt(vec3 p){
    vec3 v=p-cameraPosition;float d=length(v),k=uFogFall,dy=v.y*k;
    float h=exp(-max(cameraPosition.y,0.)*k)*(abs(dy)<.001?1.:(1.-exp(-dy))/dy);
    return 1.-exp(-uFogDensity*h*d);
  }
  // Postes, letreiros e vitrines ficam somados num mapa visto de cima.
  vec3 lampsAt(vec3 p,vec3 n){
    vec3 e=texture2D(uLamps,(p.xz+n.xz*9.)/uWorld).rgb;
    return e*(p.y<24.?1.:exp((24.-p.y)/15.))*(.72+.28*n.y);
  }
  vec3 beamsAt(vec3 p,vec3 n){
    vec3 sum=vec3(0.);
    for(int i=0;i<${cn};i++){
      if(uBeamP[i].w<=0.)continue;
      vec3 v=p-uBeamP[i].xyz;float d=length(v)+.01;v/=d;
      float c=smoothstep(uBeamD[i].w,mix(uBeamD[i].w,1.,.55),dot(v,uBeamD[i].xyz));
      float reach=uBeamP[i].w;
      sum+=uBeamC[i]*c*(.3+.7*max(dot(n,-v),0.))/(1.+d*d/(reach*reach))*smoothstep(1.5,5.,d);
    }
    return sum;
  }
  vec3 axisT(vec3 n){return abs(n.y)>.7?vec3(1.,0.,0.):normalize(vec3(n.z,0.,-n.x));}
  vec2 planar(vec3 p,vec3 n){return abs(n.y)>.7?p.xz:vec2(dot(p,axisT(n)),p.y);}
  // Os quatro mapas de um material v\xEAm da mesma altura: cor, relevo, rugosidade e oclus\xE3o.
  void surface(float layer,vec2 uv,vec3 n,float bump,out vec3 col,out vec3 nn,out float rough,out float ao){
    vec4 a=texture(uTexA,vec3(uv,layer)),b=texture(uTexB,vec3(uv,layer));
    col=a.rgb*a.rgb;rough=b.b;ao=b.a;
    vec2 d=(b.rg*2.-1.)*bump;
    vec3 t=axisT(n),s=abs(n.y)>.7?vec3(0.,0.,1.):vec3(0.,1.,0.);
    nn=normalize(n-t*d.x-s*d.y);
  }
`,E_=`
  vec4 wp_=vec4(transformed,1.);vec3 wn_=objectNormal;
  #ifdef USE_INSTANCING
    mat3 im_=mat3(instanceMatrix);wp_=instanceMatrix*wp_;
    wn_=im_*(wn_/vec3(dot(im_[0],im_[0]),dot(im_[1],im_[1]),dot(im_[2],im_[2])));
  #endif
  vWP=(modelMatrix*wp_).xyz;vWN=normalize(mat3(modelMatrix)*wn_);
`,mh=null;function dd(i){mh=i}function Zt(i,e={},{uniforms:t={},vertexPars:n="",vertex:s="",pars:r="",body:o="",final:a="",ambient:l="1."}={}){let c=new Hi({roughness:.8,metalness:0,...e}),h=f=>{Object.assign(f.uniforms,rt,t),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP,vWN;
`+n).replace("#include <fog_vertex>",`#include <fog_vertex>
`+E_+s),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
`+b_+r).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        vec3 N=normalize(inverseTransformDirection(normal,viewMatrix));
        vec3 glow=vec3(0.);float cavity=1.;
        ${o}
        normal=normalize((viewMatrix*vec4(N,0.)).xyz);nonPerturbedNormal=normal;
        totalEmissiveRadiance+=glow;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        float open_=cavity*(${l});
        reflectedLight.indirectDiffuse*=open_;reflectedLight.indirectSpecular*=open_;
        if(uNight>0.)reflectedLight.directDiffuse+=(lampsAt(vWP,N)+beamsAt(vWP,N))*material.diffuseColor*uNight;`).replace("#include <opaque_fragment>",`
        ${a}
        const vec3 LUM=vec3(.2126,.7152,.0722);
        float sky_=dot(reflectedLight.indirectDiffuse+reflectedLight.indirectSpecular,LUM)/max(dot(outgoingLight,LUM),1e-4);
        float fog_=fogAt(vWP);
        outgoingLight=mix(outgoingLight,uFogColor,fog_);
        #ifdef OPAQUE
          // o alfa guarda quanto da luz vem do c\xE9u: a oclus\xE3o s\xF3 escurece essa parte
          diffuseColor.a=clamp(sky_,0.,1.)*(1.-fog_);
        #endif
        gl_FragColor=vec4(outgoingLight,diffuseColor.a);`)};mh&&mh.setupMaterial(c);let u=c.onBeforeCompile;return c.onBeforeCompile=(f,d)=>{u.call(c,f,d),h(f)},c.customProgramCacheKey=()=>"real:"+i,c}var ph=new Map;function so(i,{glow:e=0,rough:t=.75}={}){let n=i.uuid+e;if(ph.has(n))return ph.get(n);let s=e>0,r=Zt("legado"+(s?"-luz":""),{color:i.color?.clone()??"#fff",map:i.map||null,vertexColors:i.vertexColors,flatShading:!!i.flatShading&&!s,side:i.side,transparent:i.transparent,opacity:i.opacity,depthWrite:i.depthWrite,roughness:t},{uniforms:{uGlow:{value:e}},pars:"uniform float uGlow;",body:s?"glow=diffuseColor.rgb*mix(.35,uGlow,uNight);diffuseColor.rgb*=.1;":"if(uPbr>0.){float g=cloud(vWP.xz*.05+vWP.y*.07).r;diffuseColor.rgb*=.5*mix(.72,1.12,g);roughnessFactor=mix(roughnessFactor,.45,uWet*.6);}"});return i.color&&(r.color=i.color),ph.set(n,r),r}var ro=new D;function Ln(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ro.copy(e),ro[n]=0,ro.normalize();let c=.5*o/(o+a),h=1-ro.angleTo(i)/l;return Math.sign(ro[t])===1?h*c:a/(o+a)+c+c*(1-h)}var fi=class i extends ht{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new D,c=new D,h=new D(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,x=new D,m=.5/o;for(let g=0,_=0;g<u.length;g+=3,_+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),d[_+0]=Ln(x,c,"z","y",r,n),d[_+1]=1-Ln(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[_+0]=1-Ln(x,c,"z","y",r,n),d[_+1]=1-Ln(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[_+0]=1-Ln(x,c,"x","z",r,e),d[_+1]=Ln(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[_+0]=1-Ln(x,c,"x","z",r,e),d[_+1]=1-Ln(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[_+0]=1-Ln(x,c,"x","y",r,e),d[_+1]=1-Ln(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[_+0]=Ln(x,c,"x","y",r,e),d[_+1]=1-Ln(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Sn=96;function ji(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function ml(i){let e=i.map(([n,s,r,o,a,l,c])=>{let h=new ht(o,a,l);return c&&h.rotateX(c),h.translate(n,s,r)}),t=Qt(e);return e.forEach(n=>n.dispose()),t}function w_(){let i=[[0,-.5,.5,1,.07,1],[0,.5,.97,1,.05,.06]];for(let s=0;s<=8;s++)i.push([-.49+s*.1225,0,.97,.018,1,.035]);for(let s of[-.49,.49])i.push([s,.5,.5,.02,.05,1],[s,0,.5,.02,1,.035]);let e=new Ls(Array.from({length:9},(s,r)=>new D(r/8,-.09*(r/8)*(1-r/8),0))),t=new Rn(1.5,10,5,0,Math.PI*2,0,1).rotateX(1.9).translate(0,3.4,0),n=T_();return{janela:ml([[-.5,0,.12,.07,1.05,.34],[.5,0,.12,.07,1.05,.34],[0,.5,.12,1.05,.06,.34],[0,0,-.05,.045,1,.12],[0,.17,-.05,1,.03,.12],[0,-.53,.28,1.2,.06,.95]]),friso:new ht(1,1,1).translate(0,0,.5),ar:Qt([new fi(3.3,2.3,1.9,1,.2).translate(0,0,1),new ut(.8,.8,.12,14).rotateX(Math.PI/2).translate(.5,0,1.98)].map(qs)),varanda:ml(i),cano:Qt([new ut(.36,.36,1,8,1).translate(0,.5,.5)].map(qs)),toldo:ml([[0,0,.5,1,.035,1.1,.42],[0,-.26,1,1,.16,.03]]),placa:new ht(1,1,1),poste:Qt([new ut(.34,.62,36,9).translate(0,18,0),new ht(5.6,.4,.4).translate(0,34.6,0),new ut(1,1.15,1.6,10).translate(0,.8,0),new ut(.22,.3,10,7).rotateX(Math.PI/2-.12).translate(0,26.3,4.6),new fi(1.5,.62,3.4,1,.25).translate(0,26.7,10),new ht(1.3,2,.9).translate(0,7,.5)].map(qs)),lampada:new Rn(1,8,4).scale(.62,.22,1.45).translate(0,26.36,10),fio:new Fr(e,10,62e-5,3),caixa:Qt([new ut(4.2,3.7,5.6,14).translate(0,5.4,0),new ut(2.4,4.3,1,14).translate(0,8.7,0)].map(qs)),apoio:ml([[-2.4,1.3,-2.4,.7,2.6,.7],[2.4,1.3,-2.4,.7,2.6,.7],[-2.4,1.3,2.4,.7,2.6,.7],[2.4,1.3,2.4,.7,2.6,.7]]),antena:Qt([new ut(.09,.13,9,5).translate(0,4.5,0),t,new ht(3.6,.1,.1).translate(0,8.3,0),new ht(2.6,.1,.1).translate(0,7.5,0)].map(qs)),tronco:new ut(.55,1,1,8).translate(0,.5,0),folhas:n,lixeira:Qt([new ut(1.05,.85,3,12).translate(0,3.1,0),new ut(1.2,1.2,.4,12).translate(0,4.7,0),new ut(.18,.18,2,6).translate(0,1,0)].map(qs))}}function qs(i){let e=i.index?i.toNonIndexed():i;for(let t of Object.keys(e.attributes))["position","normal","uv"].includes(t)||e.deleteAttribute(t);return e}function T_(){let i=ji(91),e=[],t=new D;for(let n=0;n<34;n++){let s=i()*6.283,r=i()*1.7-.7,o=Math.sqrt(1-Math.min(1,r*r)),a=.62+.3*i();t.set(o*Math.cos(s),r*.8,o*Math.sin(s));let l=new Nt(1.05,1.05).rotateZ(i()*6).rotateY(s+1.57+(i()-.5)*1.6).rotateX((i()-.5)*1.2).translate(t.x*a,t.y*a,t.z*a),c=l.attributes.normal,h=l.attributes.position;for(let u=0;u<4;u++)t.fromBufferAttribute(h,u).normalize(),c.setXYZ(u,t.x,t.y*.8+.35,t.z);e.push(l)}return Qt(e)}function A_(){let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d"),t=ji(5);for(let s=0;s<190;s++){let r=t()*6.28,o=Math.sqrt(t())*100,a=15+t()*16,l=.55+t()*.6;e.save(),e.translate(128+o*Math.cos(r),128+o*Math.sin(r)),e.rotate(t()*6.28),e.fillStyle=`rgb(${l*92|0},${l*128|0},${l*58|0})`,e.beginPath(),e.ellipse(0,0,a,a*.42,0,0,7),e.fill(),e.strokeStyle="rgba(20,35,14,.45)",e.lineWidth=1.4,e.beginPath(),e.moveTo(-a,0),e.lineTo(a,0),e.stroke(),e.restore()}let n=new Yt(i);return n.colorSpace=bt,n.anisotropy=4,n}var R_=["PADARIA","FARM\xC1CIA","LANCHES","HOTEL","BAR DO Z\xC9","A\xC7A\xCD","PASTEL","CHAVEIRO","MERCADINHO","PIZZARIA","SAL\xC3O","\xD3TICA","PET SHOP","LIVRARIA","BOTECO","CAF\xC9","POSTO","OFICINA","LAVA JATO","RECARGA"],gh={posto:16,oficina:17,lavajato:18,recarga:19},xh=["#ffb84a","#ff4a35","#ffe2b0","#4fe0e6"];function C_(){let i=document.createElement("canvas");i.width=2048,i.height=2048;let e=i.getContext("2d");e.textAlign="center",e.textBaseline="middle",R_.forEach((n,s)=>{let r=s>=16?["#ff4a35","#ffb84a","#4fe0e6","#4fe0e6"][s-16]:xh[(s*7+(s>>2))%4],o=s%3===1||s>=16,a=(l,c,h,u,f)=>{e.save(),e.beginPath(),e.rect(l,c,h,u),e.clip(),e.fillStyle=o?r:"#0b0c10",e.fillRect(l,c,h,u);let d=o?r==="#ff4a35"?"#fff3dc":"#1b120a":r;if(e.strokeStyle=d,e.lineWidth=5,o||e.strokeRect(l+9,c+9,h-18,u-18),e.fillStyle=d,f){let p=n.length,x=Math.min(h*.92,(u-30)/p);e.font=`900 ${x*.92}px Arial`,[...n].forEach((m,g)=>e.fillText(m,l+h/2,c+u/2+(g-(p-1)/2)*x))}else e.font=`900 ${u*.66}px Arial`,e.fillText(n,l+h/2,c+u*.53,h-44);e.restore()};a(s%2*512,Math.floor(s/2)*204.8,512,102.4*1.25,!1),a(1024+s%10*102.4,Math.floor(s/10)*1024,102.4,1024*.62,!0)});let t=new Yt(i);return t.colorSpace=bt,t.anisotropy=8,t}function xl(i,e){return e?[.5+i%10*.05,1-Math.floor(i/10)*.5-.31,.05,.31]:[i%2*.25,1-Math.floor(i/2)*.1-.0625,.25,.0625]}function P_(){let i=(t,n,s,r={})=>Zt("peca-"+t,r.params||{},{pars:r.pars||"",uniforms:r.uniforms||{},body:`
    if(uPbr>0.){vec3 c,n;float r,a;surface(${n}.,planar(vWP,N)*${s.size||".12"},N,${s.bump||".5"},c,n,r,a);
      N=n;cavity=a;roughnessFactor=r;diffuseColor.rgb*=c*${s.gain||"1.3"}*mix(.72,1.12,cloud(planar(vWP,N)*.013).g);
      roughnessFactor=mix(roughnessFactor,roughnessFactor*.6,uWet*max(N.y,.2));}
    ${r.body||""}`,ambient:"mix(.6,1.,smoothstep(0.,70.,vWP.y))"}),e=C_();return{janela:i("janela",Tt.plaster,{gain:"1.5",bump:".15"}),friso:i("friso",Tt.plaster,{}),ar:i("ar",Tt.metal,{gain:"1.1"}),varanda:i("varanda",Tt.metal,{}),cano:i("cano",Tt.metal,{gain:"1."}),toldo:i("toldo",Tt.plaster,{gain:"1.4",bump:".15"},{params:{side:dt}}),placa:Zt("placa",{},{uniforms:{uSigns:{value:e}},vertexPars:"attribute vec4 slot;varying vec3 vSign;varying vec4 vSlot;",vertex:"vSign=position;vSlot=slot;",pars:"uniform sampler2D uSigns;varying vec3 vSign;varying vec4 vSlot;",body:`vec2 q=vSign.xy+.5;if(vSign.z<0.)q.x=1.-q.x;
        bool face=abs(vSign.z)>.47&&max(abs(vSign.x),abs(vSign.y))<.485;
        diffuseColor.rgb=vec3(.06);roughnessFactor=.5;
        if(face){vec3 t=texture2D(uSigns,vSlot.xy+q*vSlot.zw).rgb;diffuseColor.rgb=t*.55;roughnessFactor=.3;
          float tubes=.86+.14*cos(q.x*28.);glow=t*tubes*mix(uDusk*.25,2.1,uNight);}`}),poste:i("poste",Tt.metal,{gain:".9"}),lampada:Zt("lampada",{},{body:"diffuseColor.rgb=vec3(.7);glow=vec3(1.,.60,.25)*(uNight*13.+(1.-uNight)*uDusk*.6);"}),fio:Zt("fio",{roughness:.6}),caixa:i("caixa",Tt.plaster,{gain:"1.4",bump:".1"}),apoio:i("apoio",Tt.plaster,{}),antena:i("antena",Tt.metal,{}),tronco:i("tronco",Tt.soil,{gain:"2.2",size:".2",bump:"1.2"}),folhas:Zt("folhas",{map:A_(),alphaTest:.42,side:dt},{body:`N=normalize(vWN);roughnessFactor=.6;
      if(uPbr<1.)diffuseColor.rgb=vec3(.10,.22,.07);else diffuseColor.rgb*=.75*mix(.6,1.2,cloud(vWP.xz*.03).g);`}),lixeira:i("lixeira",Tt.metal,{gain:"1."})}}var I_={janela:[270,7e3,0,0],friso:[420,2600,1,0],ar:[240,1200,0,0],varanda:[420,2200,1,1],cano:[300,1200,0,0],toldo:[380,700,1,1],placa:[760,1500,1,1],poste:[800,420,1,1],lampada:[1300,1100,0,1],fio:[460,700,0,0],caixa:[620,420,1,0],apoio:[420,320,1,0],antena:[420,320,0,0],tronco:[620,900,1,1],folhas:[620,900,1,1],lixeira:[300,160,1,1]},gl=class{constructor(e,t){this.fill=t,this.cells=new Map,this.batches={},this.key="",this.count=0;let n=w_(),s=P_(),r=new Ie("#fff");for(let[o,[a,l,c,h]]of Object.entries(I_)){let u=new Rt(n[o],s[o],l);u.instanceMatrix.setUsage(ci),u.setColorAt(0,r),u.instanceColor.setUsage(ci),o==="placa"&&u.geometry.setAttribute("slot",new dn(new Float32Array(l*4),4)),u.name=o,u.count=0,u.frustumCulled=!1,u.castShadow=!!c,u.receiveShadow=!0,u.userData.mirror=!!h,e.add(u),this.batches[o]={mesh:u,reach:a,max:l}}}forget(){this.cells.clear(),this.key=""}cell(e,t){let n=e+","+t;if(!this.cells.has(n)){let s={};this.fill(e,t,(r,o,a,l)=>(s[r]??(s[r]=[])).push([o,a,l])),this.cells.set(n,s)}return this.cells.get(n)}update(e,t){let n=Math.floor(e/Sn),s=Math.floor(t/Sn),r=n+","+s;if(r===this.key)return;this.key=r;let o=Math.ceil(1300/Sn),a=[];for(let l=-o;l<=o;l++)for(let c=-o;c<=o;c++)a.push([Math.max(0,Math.hypot(l,c)-.7)*Sn,n+l,s+c]);a.sort((l,c)=>l[0]-c[0]);for(let l of Object.values(this.batches))l.mesh.count=0;for(let[l,c,h]of a){let u=this.cell(c,h);for(let f in u){let{mesh:d,reach:p,max:x}=this.batches[f];if(!(l>p))for(let[m,g,_]of u[f]){if(d.count>=x)break;m.toArray(d.instanceMatrix.array,d.count*16),g.toArray(d.instanceColor.array,d.count*3),_&&d.geometry.attributes.slot.array.set(_,d.count*4),d.count++}}}this.count=0;for(let{mesh:l}of Object.values(this.batches)){this.count+=l.count,l.visible=l.count>0;for(let c of[l.instanceMatrix,l.instanceColor,l.geometry.attributes.slot])c&&(c.clearUpdateRanges(),c.addUpdateRange(0,l.count*c.itemSize),c.needsUpdate=!0)}}};var En=13,en=17,L_=13,bn=(i,e=0,t=0)=>{let n=Math.imul(i|0,374761393)^Math.imul(e|0,668265263)^Math.imul(t|0,2147483647);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296};function D_(i){let e=[];if(i.geo){let t=ul(i.geo),n=([s,r])=>[(s-i.originX)*i.geoScale,(r-i.originZ)*i.geoScale];i.geo.buildings.forEach((s,r)=>{s.points.length>2&&e.push({rings:[s.points,...s.holes||[]].map(o=>o.map(n)),h:s.height*i.geoScale,seed:r+1,replaced:t.has(r)})})}else{for(let n of i.buildings)e.push(pd(n,en+En*(1+(n.color*7+n.style*5+n.x0*3+n.y0)%8)+4,n.x0*131+n.y0));let t=i.places.find(n=>n.kind==="casa");if(t){let n=t.tile(0,1),s=t.tile(2,2);e.push(pd({x0:Math.min(n.x,s.x),x1:Math.max(n.x,s.x),y0:Math.min(n.y,s.y),y1:Math.max(n.y,s.y)},en+5,77))}}return e}function pd(i,e,t){let n=i.x0*16,s=i.y0*16,r=(i.x1+1)*16,o=(i.y1+1)*16;return{rings:[[[n,s],[r,s],[r,o],[n,o]]],h:e,seed:t}}var N_=i=>i.reduce((e,[t,n],s)=>{let[r,o]=i[(s+1)%i.length];return e+t*o-r*n},0);function md(i,e,t){let n=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){let[o,a]=t[s],[l,c]=t[r];a>e!=c>e&&i<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n}var vl=class{constructor(e){this.city=e,this.list=D_(e),this.bins=new Map;for(let t of this.list){let n=t.rings[0].map(a=>a[0]),s=t.rings[0].map(a=>a[1]);t.box=[Math.min(...n),Math.min(...s),Math.max(...n),Math.max(...s)];for(let a=Math.floor(t.box[0]/Sn);a<=Math.floor(t.box[2]/Sn);a++)for(let l=Math.floor(t.box[1]/Sn);l<=Math.floor(t.box[3]/Sn);l++){let c=a+","+l;this.bins.has(c)||this.bins.set(c,[]),this.bins.get(c).push(t)}let r=a=>bn(t.seed,a),o=Math.floor(r(1)*4);t.style=o,t.layer=[Tt.plaster,Tt.brick,Tt.plaster,Tt.brick][o],r(9)<.25&&(t.layer=Tt.plaster),t.ww=[.46,.4,.74,.52][o],t.wh=[.56,.6,.5,.52][o],t.tint=new Ie(t.layer===Tt.brick?["#fff","#ffd9c6","#d9d2cc"][Math.floor(r(2)*3)]:["#e8d9bf","#cfd6d2","#d8b79f","#b9c4cb","#c9c1ae","#a9b5a6","#e3c79b","#b58f80"][Math.floor(r(2)*8)]),t.flat=new Ie(["#b4533c","#c9995c","#4f7d86","#7c8894","#9a4a40","#c7b08a","#5b7a68","#8c6b7d"][Math.floor(r(3)*8)])}}at(e,t){let n=null;for(let s of this.bins.get(Math.floor(e/Sn)+","+Math.floor(t/Sn))||[])(!n||s.h>n.h)&&e>=s.box[0]&&e<=s.box[2]&&t>=s.box[1]&&t<=s.box[3]&&md(e,t,s.rings[0])&&!s.rings.slice(1).some(r=>md(e,t,r))&&(n=s);return n}walls(e){return e.walls||(e.walls=[],e.rings.forEach((t,n)=>{let s=N_(t)>0!=(n===0);for(let r=0;r<t.length;r++){let o=t[r],a=t[(r+1)%t.length];s&&([o,a]=[a,o]);let l=Math.hypot(a[0]-o[0],a[1]-o[1]);if(l<.2)continue;let c=[(a[0]-o[0])/l,(a[1]-o[1])/l],h=Math.max(1,Math.round(l/L_));e.walls.push({b:e,a:o,c:a,L:l,t:c,n:[c[1],-c[0]],bays:h,bw:l/h,seed:Math.floor(bn(e.seed,n*97+r)*1e6)})}})),e.walls}shop(e,t){if(e.L<9||e.b.h<en)return 3;let n=bn(e.seed,t,7);return n<.34?0:n<.72?1:n<.86?2:3}free(e,t,n=6){let s=(t+.5)*e.bw,r=this.at(e.a[0]+e.t[0]*s+e.n[0]*n,e.a[1]+e.t[1]*s+e.n[1]*n);return r?r.h:0}};function U_(i,e,t,n){if(t){let o=t.map(([c,h,u])=>[(c-i.originX)*i.geoScale,(h-i.originZ)*i.geoScale,-u+Math.PI]),a=(c,h)=>i.tileAtPx(c,h)!==1&&!n.at(c,h)&&!o.some(u=>Math.hypot(u[0]-c,u[1]-h)<62),l=1;for(let c of i.realGraph.edges)if(!(!c.road.oneway&&c.from.id>=c.to.id))for(let h=34;h<c.length-10;h+=96,l=-l)for(let u of[l,-l]){let f=i.realGraph.pointAt(c,h),p=(c.road.width/2+4.4)*u-(c.road.oneway?0:c.road.width/4),x=f.x-Math.sin(f.a)*p,m=f.y+Math.cos(f.a)*p;if(a(x,m)){o.push([x,m,-f.a+(u>0?Math.PI:0)]);break}}return o}let s=new Set(i.ys.map(o=>o*16-3)),r=e.filter(o=>o.r<=46).map(o=>[o.x,o.y,s.has(o.y)?0:Math.PI/2]);for(let o=0;o<i.NX;o++)for(let a=0;a<i.NY;a++){let l=(i.xs[o]+i.wx[o])*16+3,c=(i.ys[a]+i.wy[a])*16+3;i.tileAtPx(l,c)===2&&r.push([l,c,Math.PI])}return r}var F_=`
  float s=vWall.x,bw=vWall.y,top=vWall.z,seed=floor(vLook.w*997.+.5)/97.,y=vWP.y;
  vec3 T=axisT(N),V=normalize(vWP-cameraPosition);
  float inward=max(-dot(V,N),.12);
  vec2 slide=vec2(dot(V,T),V.y)/inward;
  float bay=floor(s/bw),ds=fract(s/bw)*bw,fl=floor((y-${en}.)/${En}.),dy=y-${en}.-fl*${En}.;
  bool shop=y<${en}.;
  vec2 mid=vec2(bw*.5,${En}.*.5),half_=vec2(bw*vLook.y,${En}.*vLook.z)*.5,q=vec2(ds,dy);
  float id=hash2(vec2(bay+seed*61.,fl+seed*17.)),kind=3.;
  bool has=(fl+1.)*${En}.+${en}.<top-1.;
  if(shop){
    fl=-1.;q=vec2(ds,y);int k=int(floor(vShop+.5)+bay);
    kind=floor(texelFetch(uShops,ivec2(k%1024,k/1024),0).r*255.+.5);
    half_=kind==2.?vec2(2.6,5.4):vec2(bw*.44,5.9);mid=vec2(bw*.5,kind==2.?5.4:6.4);has=kind<2.5;
  }
  if(bw<6.)has=false;
  float px=length(fwidth(vWP));
  vec2 e=half_-abs(q-mid);
  float open=has?clamp(min(e.x,e.y)/max(px,.05)+.5,0.,1.):0.;
  // a janela fica recuada: a lateral do v\xE3o aparece quando se olha de lado
  float deep=shop?2.2:1.5;vec2 p=q-mid+slide*deep*smoothstep(3.,.8,px);
  vec2 g=half_-abs(p);float pane=clamp(min(g.x,g.y)/max(px,.05)+.5,0.,1.)*open;
  float side_=open*(1.-pane);
  vec3 col=mix(vFlat,vFlat*.92,step(.5,fract(s*.02)));float rough=.85;vec3 nn=N;
  if(uPbr>0.){
    vec2 uv=vec2(s,y)/4.4;float layer=shop&&top>40.&&fract(seed)>.4?${Tt.plaster}.:vLook.x;
    vec3 a,b;float r,ao;surface(layer,uv/(layer==${Tt.brick}.?2.1:4.),N,layer==${Tt.brick}.?.9:.55,a,nn,r,ao);
    col=a*vTint;rough=r;cavity=ao;
    float big=cloud(vec2(s,y)*.0045+seed).r,mid_=cloud(vec2(s,y)*.021+seed*3.).g;
    col*=mix(.55,1.12,smoothstep(.3,.7,big))*mix(.78,1.1,mid_);
    // escorrido embaixo das janelas e sujeira perto do ch\xE3o
    float drip=cloud(vec2(s*.05,y*.0035)+seed).b;
    float under=has&&!shop?smoothstep(0.,-3.5,q.y-mid.y+half_.y)*step(abs(q.x-mid.x),half_.x+.5):0.;
    col*=1.-.45*smoothstep(.5,.72,drip)-.22*under*drip;
    col*=mix(.45,1.,smoothstep(0.,6.+7.*mid_,y));
    col=mix(col,col*vec3(.8,.5,.34),smoothstep(.66,.8,drip)*smoothstep(top-20.,top,y)*.7);
    rough*=mix(1.,.75,uWet*smoothstep(12.,0.,y));
  }else if(shop)col*=.8;
  col=mix(col,col*.42,side_);
  vec3 glass=vec3(.05,.065,.07);
  if(pane>0.){
    bool steel=shop&&kind<.5;
    if(steel){
      float rib=sin(q.y*9.);vec3 c=vec3(.33,.35,.36)*(.8+.5*id);float r=.5,ao;vec3 a=vec3(1.),n2=N;
      if(uPbr>0.){surface(${Tt.metal}.,vec2(s,y)/8.8,N,.3,a,n2,r,ao);c*=a*1.7;c*=mix(.35,1.,smoothstep(0.,4.,y));
        // picha\xE7\xE3o
        float tag=smoothstep(.035,.0,abs(cloud(vec2(s,y)*.03+id).g-.5))*step(.55,id)*smoothstep(10.,7.,y);c=mix(c,vec3(.03,.04,.06),tag*.8);}
      col=mix(col,c*(.75+.25*rib),pane);nn=normalize(mix(nn,normalize(N+vec3(0.,.35*cos(q.y*9.)*smoothstep(.5,.1,px),0.)),pane));rough=mix(rough,r,pane);
    }else{
      // dentro da sala: caixa com fundo, teto e paredes
      vec3 room=vec3(half_*vec2(1.12,1.05),shop?16.:11.);
      vec3 d=vec3(slide,1.),o=vec3(clamp(p,-half_,half_),0.);
      vec3 far_=(sign(d)*room-o)/(abs(d)+1e-4)*sign(d)*sign(d);far_=abs((sign(d)*vec3(room.xy,room.z)-o)/(d+sign(d)*1e-4));
      float t=min(min(far_.x,far_.y),far_.z);vec3 at=o+d*t;
      float back=step(far_.z,min(far_.x,far_.y)+.001),ceil_=step(far_.y,min(far_.x,far_.z))*step(0.,d.y);
      float shade=mix(.42,.85,back)*(1.-at.z/room.z*.35)+ceil_*.5;
      vec3 things=vec3(1.);
      if(shop){float along=back>.5?at.x:at.z;float shelf=step(.16,fract(at.y*.7))*step(.14,fract(along*1.3));float hue=hash2(floor(vec2(along*1.3+bay*9.+back*31.,at.y*.7)));
        vec3 good=hue<.25?vec3(.8,.32,.18):hue<.6?vec3(.85,.72,.55):hue<.8?vec3(.38,.42,.36):vec3(.9,.6,.25);
        things=ceil_>.5||at.y<-half_.y*.95?vec3(.7,.6,.5):mix(vec3(.28,.2,.14),mix(vec3(.5,.38,.26),good,.6)*(.15+.6*hash1(hue*77.)),shelf)*mix(.7,1.,back);}
      else things=mix(vec3(1.),vec3(.35,.28,.24),back*step(at.y,-half_.y*.1)*step(.3,fract(at.x*.21+id*7.)));
      float curtain=shop?0.:step(half_.x*(1.-.55*hash1(id*91.)),abs(p.x))*.8;
      float blind=shop?0.:step(half_.y*(1.-1.4*hash1(id*37.)*step(.5,id)),p.y);
      vec3 lamp=id>.93?vec3(.5,.85,1.):mix(vec3(1.,.63,.30),vec3(1.,.78,.5),hash1(id*17.));
      float lit=shop?1.:step(.54,hash1(id*53.));
      float power=shop?mix(uDusk*.5,1.9,uNight):mix(uDusk*step(.8,hash1(id*53.))*.55,1.5*lit*(.35+.9*hash1(id*71.)),uNight);
      vec3 inside=lamp*things*shade*power;inside=mix(inside,lamp*power*.42,max(curtain,blind));
      glow=inside*pane*smoothstep(9.,2.,px)+lamp*power*.3*pane*smoothstep(2.,9.,px);
      vec3 cloth=mix(glass,vec3(.35,.32,.28)*.4,max(curtain,blind)*.7);
      col=mix(col,uPbr>0.?cloth:vec3(.10,.17,.20),pane);
      nn=normalize(mix(nn,normalize(N+(vec3(hash1(id*3.),hash1(id*5.),hash1(id*7.))-.5)*.035),pane));
      rough=mix(rough,.09,pane);metalnessFactor=mix(metalnessFactor,.35,pane);cavity=mix(cavity,1.,pane);
    }
  }
  if(y>top-2.4)col*=.82;
  diffuseColor.rgb=col;roughnessFactor=rough;N=nn;
`,O_=`
  vec3 q3;float yard=0.,paint=0.,road=0.,pave=0.,green=0.,sand=0.,water=0.;
  vec2 w=vWP.xz,uv=w/uWorld;vec2 m=w/4.4;
  bool in_=all(greaterThan(uv,vec2(0.)))&&all(lessThan(uv,vec2(1.)));
  #ifdef MARKING
    vec3 a=vColor.rgb;road=1.;paint=1.;float near=0.;
  #else
    vec3 a=in_?texture2D(uAtlas,vec2(uv.x,1.-uv.y)).rgb:uOutside;
    #ifdef ROOF
      a=textureLod(uAtlas,vec2(uv.x,1.-uv.y),0.).rgb;
    #endif
    q3=sqrt(a);float lum=dot(q3,vec3(.3333)),span=max(q3.r,max(q3.g,q3.b))-min(q3.r,min(q3.g,q3.b));
    float near=smoothstep(.36,.47,dot(sqrt(textureLod(uAtlas,vec2(uv.x,1.-uv.y),3.6).rgb),vec3(.3333)));
    road=1.-smoothstep(.36,.44,lum);
    if(uTyped>0.&&in_){float t=texelFetch(uTiles,ivec2(w/16.),0).r*255.;
      if(abs(t-1.)<.5){paint=smoothstep(.40,.58,lum);road=1.;}
      if(abs(t-6.)<.5){yard=1.;road=0.;}} // p\xE1tio de posto, oficina ou lava jato
    water=(1.-road)*(1.-yard)*smoothstep(.10,.18,q3.b-q3.r);
    green=(1.-road)*(1.-yard)*(1.-water)*smoothstep(-.005,.012,q3.g-q3.r);
    sand=(1.-road)*(1.-yard)*(1.-water)*(1.-green)*smoothstep(.31,.36,q3.r-q3.b);
    pave=(1.-road)*(1.-yard)*(1.-water)*(1.-green)*(1.-sand)*smoothstep(.03,.06,q3.r-q3.b)*smoothstep(.55,.66,lum);
    #ifdef ROOF
      paint=0.;road=0.;pave=0.;green=0.;sand=0.;water=0.;near=0.;
    #endif
  #endif
  float other=max(0.,1.-road-pave-green-sand-water);
  vec3 col=a;float rough=.85,wetness=0.;
  if(uPbr>0.){
    vec3 c,n,sumN=vec3(0.);float r,o;col=vec3(0.);rough=0.;cavity=0.;
    #define ADD(k,layer,size,gain,bump) if(k>.003){surface(float(layer),m/size,N,bump,c,n,r,o);col+=c*(gain)*k;sumN+=n*k;rough+=r*k;cavity+=o*k;}
    float spot=cloud(m/47.).r,mott=cloud(m/13.).g,patch_=smoothstep(.56,.575,cloud(floor(m/vec2(3.7,5.3))/31.).a);
    ADD(road,0,3.,mix(.72,1.2,spot)*mix(.8,1.15,mott)*mix(1.,.62,patch_),.55)
    ADD(pave,1,2.4,mix(.6,1.08,spot)*mix(.8,1.1,mott),.8)
    ADD(sand,2,4.,vec3(1.0,.80,.54)*mix(.8,1.1,mott),.7)
    #ifndef MARKING
      float bare=uTyped>0.?0.:smoothstep(.42,.55,cloud(m/29.+.4).r);
      ADD(green*(1.-bare),5,3.,vec3(1.),.9)
      ADD(green*bare,2,4.,vec3(.42,.41,.38),.6)
      ADD(other,2,4.,(a*1.1+.03),.4)
    #endif
    if(water>.003){col+=vec3(.012,.035,.045)*water;sumN+=N*water;rough+=.06*water;cavity+=water;}
    N=normalize(sumN+N*.001);
    float wear=smoothstep(.30,.62,cloud(m/5.).b+.25*cloud(m*1.7).a);
    col=mix(col,a*.62*mix(.75,1.,mott),paint*mix(.35,.95,wear));
    // \xF3leo no meio da faixa e tampas
    col*=1.-.35*road*smoothstep(.6,.75,cloud(m/6.+.7).g);
    col*=mix(1.,.55,near*road*(1.-paint)*mott);
  }
  float puddle=0.;
  if(uWet>0.&&uPbr>0.){
    float n0=cloud(m/21.).g*.62+cloud(m/6.5+.3).r*.38;
    #ifdef ROOF
      float flat_=0.;
    #else
      float flat_=road+pave*.7+other*.6;
    #endif
    // a po\xE7a cresce e encolhe com a \xE1gua no ch\xE3o
    float dry=(1.-uWet)*.2;puddle=smoothstep(.475+dry,.555+dry,n0+near*road*.085-pave*.05)*flat_*smoothstep(0.,.15,uWet);
    float damp=(flat_*.9+green*.4)*uWet;
    col*=mix(1.,.42,max(damp,puddle)*(1.-water));
    rough=mix(rough,.34,damp);rough=mix(rough,.05,puddle);
    N=normalize(mix(N,vec3(0.,1.,0.),puddle*.96));
    wetness=max(damp*.55,puddle);
  }
  if(water>0.){
    vec2 k=w*.045;float t=uTime*.35;
    vec2 d=vec2(cloud(k*.21+t*.021).r-cloud(k*.21-t*.017+.4).r,cloud(k*.19+.6-t*.02).r-cloud(k*.23+.1+t*.018).r)+.35*vec2(cloud(k+t*.06).g-.5,cloud(k-t*.05+.5).g-.5);
    N=normalize(mix(N,normalize(vec3(d.x*.42,1.,d.y*.42)),water));wetness=max(wetness,water);
  }
  if(uRain>0.&&wetness>.3){
    // gotas: an\xE9is que abrem e somem em c\xE9lulas fixas
    vec2 push_=vec2(0.);
    for(int i=0;i<2;i++){
      vec2 cell=w*(i==0?.36:.55)+float(i)*7.3,id=floor(cell),f=fract(cell)-.5;
      float h=hash2(id+float(i)*31.),t=fract(uTime*(1.1+.7*h)+h*9.);vec2 c=(vec2(hash2(id+3.),hash2(id+8.))-.5)*.4;
      float d=length(f-c),ring=sin((d-t*.42)*46.)*smoothstep(.09,0.,abs(d-t*.42))*(1.-t);
      push_+=normalize(f-c+1e-4)*ring;
    }
    float close=smoothstep(170.,30.,distance(vWP,cameraPosition));
    N=normalize(N+vec3(push_.x,0.,push_.y)*.3*close*uRain*max(puddle,.25+water*.5));
  }
  #ifndef ROOF
  #ifndef MARKING
    vec2 loc=(w-uRegion.xy)/uRegion.zw;
    if(all(greaterThan(loc,vec2(0.)))&&all(lessThan(loc,vec2(1.)))){
      vec4 over=texture2D(uSurface,vec2(loc.x,1.-loc.y));
      vec2 fade=smoothstep(vec2(0.),vec2(.04),loc)*smoothstep(vec2(1.),vec2(.96),loc);
      float k=over.a*fade.x*fade.y;vec3 ink=over.rgb;
      col=mix(col,ink*.55,k);glow+=ink*k*mix(.0,.34,max(uNight,uDusk*.4));rough=mix(rough,.5,k);
    }
  #endif
  #endif
  diffuseColor.rgb=col;roughnessFactor=rough;
`,B_=`
  #ifndef ROOF
  if(uMirror>0.&&wetness>.02){
    vec3 V=normalize(cameraPosition-vWP);float nv=max(dot(vec3(0.,1.,0.),V),.02);
    vec4 r4=uMirrorMatrix*vec4(vWP.x,0.,vWP.z,1.);vec2 ruv=r4.xy/r4.w;
    float spread=smoothstep(.05,.5,roughnessFactor),far_=distance(vWP,cameraPosition);
    ruv+=N.xz*vec2(.07,.13)*(1.-.4*spread);
    vec3 sum=vec3(0.);float total=0.;
    // no ch\xE3o s\xF3 \xFAmido, o reflexo borra e estica na dire\xE7\xE3o de quem olha
    for(int i=0;i<8;i++){
      float k=(float(i)-1.5)*spread*.04;float weight=exp(-float(i)*.22);
      vec3 tap=textureLod(uMirrorMap,clamp(ruv+vec2(0.,k),.002,.998),spread*3.4+.3*water).rgb;
      sum+=min(tap,vec3(9.))*weight;total+=weight;
    }
    float fresnel=.02+.98*pow(1.-nv,5.);
    float strength=clamp(mix(fresnel*.95+.075,fresnel*.98+.09,1.-spread),0.,.9)*wetness;
    vec3 seen=sum/total;
    outgoingLight=(outgoingLight-reflectedLight.indirectSpecular*wetness)*(1.-strength*.6)+seen*strength;
  }
  #endif
`;function gd(i,e,t,n,s,r,o){let a=new Dt;i.add(a);let l=new vl(e),c=U_(e,s,r,l);rt.uWorld.value.set(t.width,t.height);let h=(J,j)=>{let le=new Yt(J);return le.colorSpace=bt,le.generateMipmaps=j,le.minFilter=j?Kt:Ct,le.anisotropy=j?8:1,le},u=new bi(new Uint8Array(e.tiles),e.W,e.H,$i);u.needsUpdate=!0,u.unpackAlignment=1;let f={uAtlas:{value:h(t,!0)},uSurface:{value:h(n,!1)},uRegion:{value:new ct(0,0,1,1)},uTiles:{value:u},uTyped:{value:e.geo?0:1},uOutside:{value:new Ie(e.geo?"#3a4037":"#58aaa6")},...o},d="uniform sampler2D uAtlas,uSurface,uTiles,uMirrorMap;uniform vec4 uRegion;uniform float uTyped,uMirror;uniform vec3 uOutside;uniform mat4 uMirrorMatrix;",p=(J,j,le={})=>Zt(J,le,{uniforms:f,pars:j+d,body:O_,final:B_,ambient:".85"}),x=p("chao",""),m=new Je(new Nt(13e3,13e3).rotateX(-Math.PI/2),x);m.position.set(t.width/2,0,t.height/2),m.receiveShadow=!0,m.userData.floor=!0,a.add(m);let g=p("faixa",`#define MARKING
`,{vertexColors:!0,side:dt}),_=p("telhado",`#define ROOF
`,{side:dt});if(!e.geo){let J=[],j=[],_e=(Z,N)=>{let Me=e.get(Z,N);return Me!==1&&Me!==4};for(let Z=2;Z<e.H-2;Z++)for(let N=2;N<e.W-2;N++){if(e.get(N,Z)!==2)continue;let Me=N*16,ae=Z*16;J.push(Me,.55,ae,Me,.55,ae+16,Me+16,.55,ae+16,Me,.55,ae,Me+16,.55,ae+16,Me+16,.55,ae);for(let[ze,z,xe,fe]of[[0,-1,[Me+16,ae],[Me,ae]],[0,1,[Me,ae+16],[Me+16,ae+16]],[-1,0,[Me,ae],[Me,ae+16]],[1,0,[Me+16,ae+16],[Me+16,ae]]])_e(N+ze,Z+z)||j.push(xe[0],0,xe[1],fe[0],0,fe[1],fe[0],.55,fe[1],xe[0],0,xe[1],fe[0],.55,fe[1],xe[0],.55,xe[1])}let De=(Z,N)=>{let Me=new lt;Me.setAttribute("position",new Fe(Z,3)),Me.computeVertexNormals();let ae=new Je(Me,N);ae.receiveShadow=!0,ae.userData.floor=!0,a.add(ae)};De(J,x),De(j,Zt("meio-fio",{side:dt},{body:`diffuseColor.rgb=vec3(.42,.40,.36);if(uPbr>0.){vec3 c,n;float r,a;surface(${Tt.plaster}.,planar(vWP,N)/9.,N,.6,c,n,r,a);N=n;diffuseColor.rgb=c*.62*mix(.6,1.1,cloud(vWP.xz*.02).g)*(1.-.35*uWet);roughnessFactor=mix(r,.4,uWet);}`}))}let S=new Uint8Array(1024*64),y=1,T=new bi(S,1024,64,$i),E=Zt("parede",{},{uniforms:{uShops:{value:T}},vertexPars:"attribute vec4 wall,look;attribute vec3 tint,flatTint;attribute float shop;varying vec4 vWall,vLook;varying vec3 vTint,vFlat;varying float vShop;",vertex:"vWall=wall;vLook=look;vTint=tint;vFlat=flatTint;vShop=shop;",pars:"uniform sampler2D uShops;varying vec4 vWall,vLook;varying vec3 vTint,vFlat;varying float vShop;",body:F_,ambient:"mix(.5,1.,smoothstep(0.,80.,vWP.y))"}),v=[];function b(){for(let j of v)a.remove(j),j.geometry.dispose();v=[],y=1;let J=new Map;for(let j of l.list){if(j.replaced)continue;let le=Math.floor(j.box[0]/512)+","+Math.floor(j.box[1]/512);J.has(le)||J.set(le,{position:[],normal:[],wall:[],look:[],tint:[],flatTint:[],shop:[],roof:[]});let _e=J.get(le),De=bn(j.seed,5);for(let Me of l.walls(j)){let ae=y;for(let z=0;z<Me.bays;z++)S[y++]=l.free(Me,z)>12?3:l.shop(Me,z);let ze=[[Me.a,0,0],[Me.c,j.h,Me.L],[Me.c,0,Me.L],[Me.a,0,0],[Me.a,j.h,0],[Me.c,j.h,Me.L]];for(let[[z,xe],fe,Ce]of ze)_e.position.push(z,fe,xe),_e.normal.push(Me.n[0],0,Me.n[1]),_e.wall.push(Ce,Me.bw,j.h,Me.L),_e.look.push(j.layer,j.ww,j.wh,De),_e.tint.push(j.tint.r,j.tint.g,j.tint.b),_e.flatTint.push(j.flat.r,j.flat.g,j.flat.b),_e.shop.push(ae)}let Z=Me=>Me.map(([ae,ze])=>new we(ae,ze)),N=j.rings.flat();for(let Me of xn.triangulateShape(Z(j.rings[0]),j.rings.slice(1).map(Z)))for(let ae of Me)_e.roof.push(N[ae][0],j.h-1.2,N[ae][1])}if(y>S.length)throw Error("vitrines demais");T.needsUpdate=!0;for(let j of J.values()){let le=new lt,_e=new lt;for(let[N,Me]of[["position",3],["normal",3],["wall",4],["look",4],["tint",3],["flatTint",3],["shop",1]])le.setAttribute(N,new Fe(j[N],Me));_e.setAttribute("position",new Fe(j.roof,3)),_e.setAttribute("normal",new Fe(new Float32Array(j.roof.length).map((N,Me)=>Me%3===1?1:0),3));let De=new Je(le,E),Z=new Je(_e,_);De.castShadow=Z.castShadow=De.receiveShadow=Z.receiveShadow=!0,Z.userData.floor=!0,a.add(De,Z),v.push(De,Z)}}let U=new _t,A=new it,P=new D,B=new D(0,1,0),I=new D,C=new D,k=J=>new Ie(J),W=["#d8d6cf","#3b3f44","#6b4a33","#8b9296"].map(k),H=k("#5b6166"),de=k("#2b2f33"),X=k("#fff"),ie=["#a33a2b","#2f5d4a","#c79a3a","#31506e"].map(k),ue=[];if(e.geo)for(let[J,j]of e.geo.trees){let le=e.project(J,j);ue.push([le.x,le.y])}else for(let J=0;J<e.H;J++)for(let j=0;j<e.W;j++)e.get(j,J)===5&&!e.onCoast(j,J)&&ue.push([j*16+8,J*16+8]);let be=[];c.forEach((J,j)=>{let le=c.map((_e,De)=>[Math.hypot(J[0]-_e[0],J[1]-_e[1]),De]).filter(([_e,De])=>De>j&&_e>20&&_e<270&&(e.geo||J[0]===c[De][0]||J[1]===c[De][1])).sort((_e,De)=>_e[0]-De[0]).slice(0,2);for(let[_e,De]of le){let Z=c[De],N=!0;for(let Me=.1;Me<1&&N;Me+=.1)N=!l.at(J[0]+(Z[0]-J[0])*Me,J[1]+(Z[1]-J[1])*Me);N&&be.push([J,Z,_e])}});let Le=(J,j,le,_e)=>Math.floor(J/Sn)===le&&Math.floor(j/Sn)===_e;function te(J,j,le){let _e=(Z,N,Me,ae,ze,z,xe,fe,Ce,R)=>{U.position.set(N,Me,ae),U.rotation.set(0,ze,0),U.scale.set(z,xe,fe),U.updateMatrix(),le(Z,U.matrix.clone(),Ce,R)};for(let[Z,N,Me]of c)Le(Z,N,J,j)&&(_e("poste",Z,0,N,Me,1,1,1,H),_e("lampada",Z,0,N,Me,1,1,1,X),bn(Z,N)<.5&&_e("lixeira",Z+(Me?0:3),.4,N+(Me?3:0),Me,1,1,1,k("#c96a28")));for(let[Z,N,Me]of be)if(Le(Z[0],Z[1],J,j))for(let ae=0;ae<3;ae++){let ze=(ae-1)*2.4,z=Math.cos(Z[2])*ze,xe=-Math.sin(Z[2])*ze;_e("fio",Z[0]+z,34.9,Z[1]+xe,-Math.atan2(N[1]-Z[1],N[0]-Z[0]),Me,Me*(1+ae*.12),Me,de)}for(let[Z,N]of ue){if(!Le(Z,N,J,j)||!e.geo&&e.get(Math.floor(Z/16),Math.floor(N/16))!==5)continue;let Me=bn(Z,N,3),ae=22+Me*13,ze=Me*50;_e("tronco",Z,0,N,ze,1+Me*.5,ae*.62,1+Me*.5,k("#8d7a66")),_e("folhas",Z,ae*.78,N,ze,ae*.4,ae*.36,ae*.4,k(["#ffffff","#dfeccf","#fff2cf"][Math.floor(Me*3)])),_e("folhas",Z+Math.cos(ze)*ae*.2,ae*.62,N+Math.sin(ze)*ae*.2,ze+2,ae*.27,ae*.24,ae*.27,X)}for(let Z of e.places){let N=gh[Z.kind];if(N===void 0||!Le(Z.cx,Z.cy,J,j))continue;let Me=e.geo||Z.side==="left"||Z.side==="right"?Z.cx:(Z.x0+.4)*16,ae=e.geo?Z.cy:Z.side==="left"||Z.side==="right"?(Z.y0+.4)*16:Z.cy,ze=e.geo?oe(Me,ae):[Me,ae];for(let z of[0,Math.PI/2])_e("placa",ze[0],z?21.4:27.6,ze[1],z,22,5.5,1.6,X,xl(N,!1));_e("cano",ze[0],0,ze[1],0,1.6,19,1.6,H)}let De=new Set;for(let Z of l.bins.get(J+","+j)||[]){if(Z.replaced||De.has(Z))continue;De.add(Z);let N=(Z.box[0]+Z.box[2])/2,Me=(Z.box[1]+Z.box[3])/2;if(Le(N,Me,J,j)&&l.at(N,Me)===Z&&Z.h>en+8&&Math.min(Z.box[2]-Z.box[0],Z.box[3]-Z.box[1])>36){let ae=Z.box[0]+8,ze=Z.box[1]+8;(l.at(ae-5,ze-5)===Z||!e.geo)&&(_e("caixa",ae,Z.h-.4,ze,0,1,1,1,k(bn(Z.seed,20)<.6?"#2f66a8":"#b9b2a4")),_e("apoio",ae,Z.h-1,ze,0,1,1,1,k("#a9a298")),_e("antena",ae+9,Z.h-1,ze,Z.seed,1,1,1,H))}for(let ae of l.walls(Z)){let ze=(ae.a[0]+ae.c[0])/2,z=(ae.a[1]+ae.c[1])/2;if(!Le(ze,z,J,j))continue;P.set(ae.t[0],0,ae.t[1]),I.set(ae.n[0],0,ae.n[1]),P.crossVectors(B,I),A.makeBasis(P,B,I);let xe=(V,ne,Y,Q,ge,L,se,ee=0,Ee,ye=0)=>{let he=A.clone();ye&&he.multiply(new it().makeRotationY(ye)),he.scale(C.set(Q,ge,L)),he.setPosition(ae.a[0]+ae.t[0]*ne+ae.n[0]*ee,Y,ae.a[1]+ae.t[1]*ne+ae.n[1]*ee),le(V,he,se,Ee)},fe=ji(ae.seed),Ce=W[Z.seed%4],R=Z.layer===Tt.brick?k("#cfc6b4"):Z.tint,M=[];for(let V=0;V<ae.bays;V++)M.push(l.free(ae,V));if(!M.some(V=>V<Z.h-6))continue;let F=Math.min(...M);xe("friso",ae.L/2,Z.h-.6,ae.L+1.2,2,1.3,R,-.1),F<en&&(xe("friso",ae.L/2,en-.4,ae.L+.5,1.1,1.1,R,-.1),xe("friso",ae.L/2,.9,ae.L,1.8,.4,k("#6d6a64")));let O=Math.floor((Z.h-1-en)/En);if(Z.style===2)for(let V=1;V<=O;V++)F<en+V*En&&xe("friso",ae.L/2,en+V*En-.4,ae.L+.2,.8,.55,R);if(ae.L>20&&fe()<.7&&xe("cano",1.6,0,1,Z.h-2,1,k(fe()<.5?"#8b8f90":"#7a4d38"),.25),!(ae.bw<6))for(let V=0;V<ae.bays;V++){let ne=(V+.5)*ae.bw;for(let ge=0;ge<O;ge++){let L=en+(ge+.5)*En,se=fe(),ee=fe();if(M[V]>L-En*.5)continue;let Ee=Z.wh*En,ye=Z.ww*ae.bw;xe("janela",ne,L,ye,Ee,1,Ce),Z.style===3&&se<.8&&ae.bw>9?xe("varanda",ne,L-Ee*.5+1.9,ae.bw*.86,4,4.6,k("#77706a"),.05):ee<.2&&xe("ar",ne+(ee<.1?1:-1)*ye*.12,L-Ee*.5-1.6,1,1,1,k("#cfcdc6"))}if(M[V]>12)continue;let Y=l.shop(ae,V),Q=bn(ae.seed,V,11);if(Y===1&&Q<.45&&xe("toldo",ne,13.4,ae.bw*.9,4,6,ie[Math.floor(Q*8.8)%4]),Y<2&&Q>.25&&xe("placa",ne,14.7,Math.min(ae.bw*.94,13.5),3.3,1,X,Y===1&&Q<.45?.7:.8,xl(Math.floor(bn(ae.seed,V,12)*16),!1)),Z.h>en+En*2&&bn(ae.seed,V,13)<.17){let ge=Math.min(24,Z.h-en-6);xe("placa",V*ae.bw+.8,en+3+ge/2,ge*.165,ge,.9,X,2.8,xl(Math.floor(bn(ae.seed,V,14)*16),!0),Math.PI/2)}}}}}function oe(J,j){for(let le=8;le<60;le+=6)for(let _e=0;_e<6.28;_e+=.52){let De=J+le*Math.cos(_e),Z=j+le*Math.sin(_e);if(!l.at(De,Z)&&e.tileAtPx(De,Z)!==1)return[De,Z]}return[J,j]}let pe=new gl(a,te),Se=new Rt(new ht(1,1,1).translate(0,.5,0),Zt("silhueta",{},{body:`
    diffuseColor.rgb=vec3(.16,.17,.19);
    if(abs(N.y)<.5){vec2 g=planar(vWP,N)/vec2(15.,14.),c=fract(g)-.5;float on=step(.74,hash2(floor(g)))*step(max(abs(c.x)*1.5,abs(c.y)*1.7),.5);
      glow=mix(vec3(1.,.62,.3),vec3(.8,.9,1.),step(.93,hash2(floor(g)+5.)))*on*(uNight*1.3+uDusk*(1.-uNight)*.35);}`}),420),ce=ji(2026);for(let J=0;J<420;J++){let j=ce()*Math.PI*2,le=t.width/2+500+ce()*900,_e=t.height/2+500+ce()*900,De=70+ce()*ce()*330;U.position.set(t.width/2+le*Math.cos(j)*1.15,0,t.height/2+_e*Math.sin(j)*1.15),U.rotation.set(0,ce()*.4,0),U.scale.set(50+ce()*70,De,50+ce()*70),U.updateMatrix(),Se.setMatrixAt(J,U.matrix)}Se.frustumCulled=!1,a.add(Se);let Re=[];for(let J=0;J<=180;J++){let j=J*Math.PI/90,le=230+190*Math.sin(j*3+1)+130*Math.sin(j*7)+60*Math.sin(j*17+2);Re.push([Math.cos(j),Math.max(90,le),Math.sin(j)])}let qe=[];for(let J=0;J<180;J++){let j=Math.max(t.width,t.height)*.5+2100,le=Re[J],_e=Re[J+1];for(let[De,Z]of[[le,0],[_e,0],[_e,_e[1]],[le,0],[_e,_e[1]],[le,le[1]]])qe.push(t.width/2+De[0]*(j+Z*1.4),Z,t.height/2+De[2]*(j+Z*1.4))}let We=new lt;We.setAttribute("position",new Fe(qe,3)),We.computeVertexNormals();let je=new Je(We,Zt("morro",{side:dt},{body:"diffuseColor.rgb=vec3(.03,.05,.03)*mix(.6,1.3,cloud(vWP.xy*.002).g);"}));je.frustumCulled=!1,a.add(je);let Qe=new zt(Math.min(2048,Math.ceil(t.width/2)),Math.min(2048,Math.ceil(t.height/2)),{type:jt,depthBuffer:!1,generateMipmaps:!1});rt.uLamps.value=Qe.texture;let me=c.map(([J,j,le])=>[J+Math.sin(le)*10,j+Math.cos(le)*10]);function Te(J){let j=[];for(let[ze,z]of me)j.push([ze,z,130,1,.63,.34,1]);for(let ze of l.list)if(!ze.replaced)for(let z of l.walls(ze))for(let xe=0;xe<z.bays;xe++){if(l.shop(z,xe)!==1||z.bw<6||l.free(z,xe)>12)continue;let fe=(xe+.5)*z.bw;if(j.push([z.a[0]+z.t[0]*fe+z.n[0]*7,z.a[1]+z.t[1]*fe+z.n[1]*7,34,.62,.4,.19,0]),bn(z.seed,xe,15)<.3){let Ce=k(xh[Math.floor(bn(z.seed,xe,12)*4)]);j.push([z.a[0]+z.t[0]*fe+z.n[0]*14,z.a[1]+z.t[1]*fe+z.n[1]*14,48,Ce.r*.3,Ce.g*.3,Ce.b*.3,0])}}for(let ze of e.places)gh[ze.kind]!==void 0&&j.push([ze.cx,ze.cy,110,.75,.72,.62,0]);let le=new Vi;le.setAttribute("position",new Fe([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0],3)),le.setAttribute("spot",new dn(new Float32Array(j.flatMap(ze=>ze.slice(0,3))),3)),le.setAttribute("ink",new dn(new Float32Array(j.flatMap(ze=>ze.slice(3))),4)),le.instanceCount=j.length;let _e=new yt({uniforms:{uWorld:rt.uWorld},depthTest:!1,depthWrite:!1,transparent:!0,blending:qi,blendSrc:Pn,blendDst:Pn,blendSrcAlpha:Pn,blendDstAlpha:Pn,side:dt,vertexShader:"attribute vec3 spot;attribute vec4 ink;uniform vec2 uWorld;varying vec2 p;varying vec4 c;varying float r;void main(){p=position.xy;c=ink;r=spot.z;gl_Position=vec4((spot.xy+position.xy*spot.z)/uWorld*2.-1.,0.,1.);}",fragmentShader:"varying vec2 p;varying vec4 c;varying float r;void main(){float d=length(p)*r,h=r*.24;float e=pow(h*h/(d*d+h*h),1.5)*smoothstep(1.,.6,length(p));gl_FragColor=vec4(c.rgb*e,c.a*exp(-d*d/90.));}"}),De=new Je(le,_e);De.frustumCulled=!1;let Z=new On;Z.add(De);let N=J.getRenderTarget(),Me=J.getClearColor(new Ie),ae=J.getClearAlpha();J.setClearColor(0,0),J.setRenderTarget(Qe),J.clear(),J.render(Z,new oi),J.setRenderTarget(N),J.setClearColor(Me,ae),le.dispose(),_e.dispose()}b();let Pe=e.places.length,Be=!0;return{root:a,parts:pe,marking:g,ground:x,uniforms:f,lampHeads:me,sync(J,j,le,_e,De){Pe!==e.places.length&&(Pe=e.places.length,l=new vl(e),b(),pe.forget(),f.uAtlas.value.needsUpdate=!0,u.image.data.set(e.tiles),u.needsUpdate=!0,Be=!0),Be&&(Te(J),Be=!1);let Z=f.uSurface.value;(Z.userData.w!==n.width||Z.userData.h!==n.height)&&(Z.dispose(),Z.userData={w:n.width,h:n.height}),Z.needsUpdate=!0,f.uRegion.value.set(_e,De,n.width,n.height),pe.update(j,le)},posts:(J,j)=>c.filter(le=>Math.abs(le[0]-J)<24&&Math.abs(le[1]-j)<24),height:(J,j)=>l.at(J,j)?.h??0,clearSight(J,j,le){let _e=le.x-J,De=le.z-j;for(let Z=.06;Z<=1.06;Z+=.04){let N=l.at(J+_e*Z,j+De*Z);if(N&&N.h>le.y-2){let Me=Math.max(.12,Z-.12);le.x=J+_e*Me,le.z=j+De*Me;return}}}}}var z_=`
  uniform float uDusk,uNight,uRain,uTime,uStreet,uPbr;uniform vec3 uSunDir,uFogColor;varying vec3 vDir;
  uniform highp sampler2DArray uTexA;
  float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  void main(){
    vec3 d=normalize(vDir);float up=max(d.y,0.),west=pow(max(dot(normalize(vec3(d.x,0.,d.z)),normalize(vec3(uSunDir.x,0.,uSunDir.z))),0.),2.5);
    vec3 day=mix(vec3(.78,.81,.82),vec3(.27,.42,.60),smoothstep(0.,.45,up));
    vec3 dusk=mix(mix(vec3(.17,.20,.30),vec3(.95,.42,.16),west*.9),vec3(.055,.10,.22),smoothstep(0.,.42,up));
    dusk+=vec3(.9,.28,.10)*west*exp(-up*11.)*.5;
    vec3 night=mix(vec3(.075,.058,.050),vec3(.010,.015,.028),smoothstep(0.,.5,up));
    vec2 q=d.xz/(up+.12);float n=texture(uTexA,vec3(q*.045+uTime*.0006,6.)).r*.65+texture(uTexA,vec3(q*.11-uTime*.0009,6.)).g*.35;
    // com chuva o c\xE9u fecha
    float clouds=smoothstep(.42-.42*uRain,.72-.30*uRain,n)*smoothstep(.02,.2,up);
    day=mix(day,vec3(.50,.54,.57),uRain*.85);dusk=mix(dusk,vec3(dot(dusk,vec3(.33))),uRain*.6);
    day=mix(day,mix(vec3(.83,.86,.88),vec3(.36,.39,.42)*(.7+.6*n),uRain),clouds*.75);
    dusk=mix(dusk,mix(vec3(.10,.11,.17),vec3(.85,.36,.20),west*.8)*(.6+.6*n),clouds*.8);
    night=mix(night,vec3(.050,.042,.042),clouds*.8);
    vec3 c=mix(mix(day,dusk,uDusk),night,uNight);
    // a exposi\xE7\xE3o do dia sobe com os materiais; o c\xE9u vis\xEDvel desconta isso para n\xE3o estourar
    if(uStreet<.5)c*=mix(1.,mix(.52,1.,max(uNight,uDusk)),uPbr);
    c=mix(c,uFogColor,exp(-up*16.)*.85);
    if(d.y<0.)c=mix(c,uFogColor*.5,smoothstep(0.,-.2,d.y));
    if(uStreet>0.){
      // para os reflexos nas latarias: paredes e luzes de uma rua em volta
      float a=atan(d.z,d.x),wall=.42+.22*sin(a*3.)+.12*sin(a*11.);
      if(d.y<wall&&d.y>-.05){
        vec2 g=vec2(a*17.,d.y*24.),f=fract(g);float on=step(.68,h2(floor(g)))*step(.25,f.x)*step(f.x,.8)*step(.25,f.y)*step(f.y,.8);
        c=mix(c*.35,vec3(.05,.052,.06),.6*(1.-uNight*.7))+vec3(1.,.62,.3)*on*(uNight*1.6+uDusk*(1.-uNight)*.25);
        if(d.y<.10&&uNight>0.)c+=vec3(1.,.6,.3)*step(.45,h2(floor(vec2(a*9.,3.))))*1.4*smoothstep(.10,.05,abs(d.y-.05));
      }
      float lamp=smoothstep(.985,.995,cos((fract(a*2.2)-.5)*1.2))*smoothstep(.035,.012,abs(d.y-.33-.05*sin(a*5.)));
      c+=vec3(1.,.62,.28)*lamp*13.*uNight;
      if(d.y<-.02)c=mix(vec3(.10),vec3(.03,.026,.022),uNight)*(1.-uDusk*.5);
    }
    gl_FragColor=vec4(c,0.);
  }`;function xd(i,e){let t={uDusk:rt.uDusk,uNight:rt.uNight,uRain:rt.uRain,uPbr:rt.uPbr,uTime:rt.uTime,uFogColor:rt.uFogColor,uTexA:rt.uTexA,uSunDir:{value:new D(-1,.25,-.45).normalize()},uStreet:{value:0}},n=c=>new Je(new Rn(c?50:4200,32,20),new yt({side:Ht,depthWrite:!1,uniforms:{...t,uStreet:{value:c}},vertexShader:"varying vec3 vDir;void main(){vDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:z_})),s=n(0);s.frustumCulled=!1,s.renderOrder=-10,e.add(s);let r=new On;r.add(n(1));let o=new ks(i),a="",l=null;return{dome:s,sunDirection:t.uSunDir.value,environment(c){if(c!==a||!l){let h=l;l=o.fromScene(r,0,.1,100),a=c,h?.dispose()}return l.texture}}}var vh=`
  uniform vec2 uWorld;uniform float uTime,uNight;uniform sampler2D uLamps;
  uniform vec4 uBeamP[${cn}],uBeamD[${cn}];uniform vec3 uBeamC[${cn}];
  vec3 lightAt(vec3 p){
    vec3 e=texture2D(uLamps,p.xz/uWorld).rgb*(p.y<26.?1.:exp((26.-p.y)/10.))*uNight;
    for(int i=0;i<${cn};i++){if(uBeamP[i].w<=0.)continue;vec3 v=p-uBeamP[i].xyz;float d=length(v)+.01;
      e+=uBeamC[i]*.4*smoothstep(uBeamD[i].w,1.,dot(v/d,uBeamD[i].xyz))/(1.+d*d/(uBeamP[i].w*uBeamP[i].w))*uNight;}
    return e;
  }`,vd={transparent:!0,depthWrite:!1,blending:qi,blendSrc:Pn,blendDst:Pn,blendSrcAlpha:Hr,blendDstAlpha:Pn},_h={transparent:!0,depthWrite:!1,blending:qi,blendSrc:kr,blendDst:Gr,blendSrcAlpha:Hr,blendDstAlpha:Pn};function _d(i){let e=ji(404),t={uWorld:rt.uWorld,uTime:rt.uTime,uNight:rt.uNight,uLamps:rt.uLamps,uBeamP:rt.uBeamP,uBeamD:rt.uBeamD,uBeamC:rt.uBeamC},n=()=>{let y=new Vi;return y.setAttribute("position",new Fe([-1,0,0,1,0,0,1,1,0,-1,0,0,1,1,0,-1,1,0],3)),y},s=y=>new dn(new Float32Array(y*4).map(()=>e()),4);function r(y,T){let E=new Je(y,T);return E.frustumCulled=!1,E.renderOrder=20,E.visible=!1,E.userData.effect=!0,i.add(E),E}let o=n();o.setAttribute("seed",s(3600)),o.instanceCount=3600;let a={uWind:{value:new D}},l=r(o,new yt({...vd,side:dt,uniforms:{...t,...a},vertexShader:vh+`attribute vec4 seed;uniform vec3 uWind;varying vec3 vC;varying float vY;
      void main(){
        vec3 box=vec3(170.,90.,170.);vec3 fall=vec3(14.,-150.-40.*seed.w,6.);
        vec3 p=seed.xyz*box+fall*uTime;p=mod(p-cameraPosition+box*.5,box)-box*.5+cameraPosition;
        vec3 way=fall-uWind;float len=min(length(way)*.017,7.);vec3 dir=normalize(way);
        vec3 side=normalize(cross(dir,normalize(p-cameraPosition)))*(.014+.014*seed.w);
        vec3 at=p-dir*len*position.y+side*position.x;
        float d=distance(p,cameraPosition);
        vC=(lightAt(p)*.62+mix(vec3(.11,.12,.13),vec3(.022,.026,.034),uNight))*smoothstep(8.,24.,d)*smoothstep(85.,45.,d)*step(.2,p.y);vY=position.y;
        gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);
      }`,fragmentShader:"varying vec3 vC;varying float vY;void main(){gl_FragColor=vec4(vC*sin(vY*3.14),0.);}"})),c=n();c.setAttribute("seed",s(520)),c.instanceCount=520;let h=r(c,new yt({...vd,side:dt,uniforms:t,vertexShader:vh+`attribute vec4 seed;varying vec3 vC;varying vec2 q;varying float vT;
      void main(){float k=uTime*(2.2+seed.z)+seed.w*9.,n=floor(k);vT=fract(k);
        vec2 r=fract(seed.xy+vec2(.7548,.5698)*n);vec2 at=mod(r*150.-cameraPosition.xz+75.,150.)-75.+cameraPosition.xz;
        vec3 right=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);float s=.25+.7*vT;
        vec3 p=vec3(at.x,.12,at.y);q=position.xy;
        vC=(lightAt(p)*.8+mix(vec3(.14),vec3(.02),uNight))*(1.-vT)*smoothstep(75.,30.,distance(p,cameraPosition));
        gl_Position=projectionMatrix*viewMatrix*vec4(p+right*q.x*s+vec3(0.,q.y*s*1.3,0.),1.);}`,fragmentShader:`varying vec3 vC;varying vec2 q;varying float vT;
      void main(){float d=abs(q.y-(.15+1.1*abs(q.x)*abs(q.x)));float a=smoothstep(.16,.0,d)*smoothstep(1.,.6,abs(q.x))*step(.25,fract(q.x*3.+vT));gl_FragColor=vec4(vC*a,0.);}`})),u=420,f=n(),d=new dn(new Float32Array(u*4),4),p=new dn(new Float32Array(u*4),4);d.setUsage(ci),p.setUsage(ci),f.setAttribute("place",d),f.setAttribute("ink",p),f.instanceCount=0;let x=r(f,new yt({..._h,side:dt,uniforms:t,vertexShader:vh+`attribute vec4 place,ink;varying vec4 vC;varying vec2 q;
      void main(){q=vec2(position.x,position.y*2.-1.);vec3 right=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
        vec3 p=place.xyz+(right*q.x+up*q.y)*place.w;vC=vec4(ink.rgb*(lightAt(place.xyz)*.55+mix(vec3(.35),vec3(.02),uNight)),ink.a);
        if(ink.a>1.5)vC=vec4(ink.rgb*4.,1.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:"varying vec4 vC;varying vec2 q;void main(){float r=length(q);float a=smoothstep(1.,.1,r);gl_FragColor=vec4(vC.rgb,vC.a*a*a);}"}));x.renderOrder=18;let m=[],g=new Ie,_=0;function S(y,T,E,v,b,U,A,P){if(f.instanceCount>=u)return;let B=f.instanceCount++;d.setXYZW(B,y,T,E,v),p.setXYZW(B,b,U,A,P)}return{wind:a.uWind.value,update(y,T,E,v,b=0,U=0){if(l.visible=y>0&&b>.02,h.visible=y>=8&&b>.02,f.instanceCount=0,o.instanceCount=Math.ceil(3600*b),c.instanceCount=Math.ceil(520*b),y>=8&&U>.3)for(let A of E){let P=Math.hypot(A.vx,A.vz);if(!(P<35||A.air>1||A.far>260))for(A.owed=Math.min(4,(A.owed||0)+T*P*(A.player?.55:.22));A.owed>1&&m.length<u*.8;){A.owed--;let B=_++%2*2-1,I=Math.cos(A.a),C=Math.sin(A.a);m.push({x:A.x-I*8-C*B*3.6,y:.7,z:A.z-C*8+I*B*3.6,vx:A.vx*.42+(e()-.5)*12,vy:7+e()*9,vz:A.vz*.42+(e()-.5)*12,t:0,life:.45+e()*.4})}}for(let A=m.length-1;A>=0;A--){let P=m[A];if(P.t+=T,P.t>P.life||y<8){m.splice(A,1);continue}P.x+=P.vx*T,P.y=Math.max(.3,P.y+P.vy*T),P.z+=P.vz*T,P.vx*=.94,P.vz*=.94,P.vy-=22*T;let B=P.t/P.life;S(P.x,P.y,P.z,1+4.2*B,.9,.95,1,.17*(1-B))}for(let A of v||[]){g.set(A.col);let P=A.col==="#ffd27a",B=Math.max(0,A.life/A.max);S(A.x,P?1.5+4*B:5+6*(1-B),A.y,P?.35:Math.max(1.2,A.size*.8),g.r,g.g,g.b,P?2:B*.5)}x.visible=f.instanceCount>0,d.needsUpdate=p.needsUpdate=!0}}}var Qi=8,H_=jt,yh=6,k_="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",_l=`uniform highp sampler2D tDepth;uniform mat4 uInvProj,uInvView;
  float raw(vec2 uv){return textureLod(tDepth,uv,0.).x;}
  vec3 viewAt(vec2 uv,float z){vec4 p=uInvProj*vec4(vec3(uv,z)*2.-1.,1.);return p.xyz/p.w;}
  vec3 viewPos(vec2 uv){return viewAt(uv,raw(uv));}
  float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}`,di=(i,e)=>new yt({vertexShader:k_,fragmentShader:`varying vec2 vUv;
`+i,uniforms:e,depthTest:!1,depthWrite:!1});function yd(i){let e=new Xs,t=(C=0,k=0)=>new we(C,k),n=(C={})=>new zt(4,4,{type:H_,depthBuffer:!1,...C}),s=n({depthBuffer:!0,samples:4});s.depthTexture=new zn(4,4,Mn);let r=n({depthBuffer:!0,generateMipmaps:!0,minFilter:Kt}),o=n({type:an}),a=o.clone(),l=n(),c=n(),h=n(),u=n(),f=Array.from({length:yh},()=>n()),d=Array.from({length:yh-1},()=>n()),p={tDepth:{value:s.depthTexture},uInvProj:{value:new it},uInvView:{value:new it},uFrame:{value:0},uHalf:{value:t()}},x=di(_l+`uniform mat4 uProj;uniform vec2 uHalf;uniform float uFrame;
    vec3 normalAt(vec2 uv,vec3 p){
      vec2 e=1./uHalf;vec3 l=viewPos(uv-vec2(e.x,0.)),r=viewPos(uv+vec2(e.x,0.)),b=viewPos(uv-vec2(0.,e.y)),t=viewPos(uv+vec2(0.,e.y));
      vec3 dx=abs(l.z-p.z)<abs(r.z-p.z)?p-l:r-p,dy=abs(b.z-p.z)<abs(t.z-p.z)?p-b:t-p;return normalize(cross(dx,dy));}
    float arc(float h,float n){return .25*(-cos(2.*h-n)+cos(n)+2.*h*sin(n));}
    float around(vec3 p,vec3 n,float radius,int steps,float spin,float jitter){
      vec3 v=normalize(-p);float px=min(radius*uProj[1][1]*.5*uHalf.y/-p.z,uHalf.y*.18),sum=0.;if(px<1.2)return 1.;
      for(int s=0;s<2;s++){
        float a=(float(s)+spin)*1.5708;vec2 w=vec2(cos(a),sin(a));vec3 dir=vec3(w,0.);
        vec3 ortho=dir-dot(dir,v)*v,axis=normalize(cross(dir,v)),pn=n-axis*dot(n,axis);float len=length(pn)+1e-4;
        float cn=clamp(dot(pn,v)/len,-1.,1.),g=sign(dot(ortho,pn))*acos(cn);
        for(int side=0;side<2;side++){
          float sg=side==0?-1.:1.,low=cos(g+sg*1.5708),best=low;
          for(int k=0;k<steps;k++){
            float t=(float(k)+jitter)/float(steps);t=t*t+1.2/px;vec2 uv=vUv+sg*w*t*px/uHalf;
            if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.))))break;
            vec3 q=viewPos(uv)-p;float d=length(q);best=max(best,mix(low,dot(q/d,v),clamp(2.-2.*d/radius,0.,1.)));
          }
          float h=g+clamp(sg*acos(clamp(best,-1.,1.))-g,-1.5708,1.5708);sum+=len*arc(h,g);
        }
      }
      return clamp(sum*.5,0.,1.);
    }
    void main(){
      float z=raw(vUv);if(z>=1.){gl_FragColor=vec4(1.);return;}
      vec3 p=viewAt(vUv,z),n=normalAt(vUv,p);p+=n*.02*max(1.,-p.z*.01);
      float spin=ign(gl_FragCoord.xy+uFrame*5.588),jitter=ign(gl_FragCoord.yx+17.+uFrame*3.1);
      // dois tamanhos: cantos e v\xE3o embaixo das coisas (1 m), frestas (15 cm)
      float wide=around(p,n,6.5,5,spin,jitter),fine=around(p,n,.75,2,jitter,spin);
      float ao=pow(wide,1.55)*mix(1.,fine,.75);gl_FragColor=vec4(mix(ao,1.,smoothstep(420.,800.,-p.z)));
    }`,{...p,uProj:{value:new it}}),m=di(_l+`uniform sampler2D tMap;uniform vec2 uStep;
    void main(){float z=-viewPos(vUv).z;vec4 sum=vec4(0.);float total=0.;
      for(int i=-3;i<=3;i++){vec2 uv=vUv+uStep*float(i);float w=exp(-float(i*i)*.16)*exp(-abs(-viewPos(uv).z-z)/(z*.02+.25));sum+=textureLod(tMap,uv,0.)*w;total+=w;}
      gl_FragColor=sum/total;}`,{...p,tMap:{value:null},uStep:{value:t()}}),g=di(_l+`uniform sampler2D uLamps;uniform highp sampler2DArray uTexA;uniform vec2 uWorld;uniform vec3 uEye;uniform float uTime,uFrame;
    uniform vec4 uBeamP[${cn}],uBeamD[${cn}];uniform vec3 uBeamC[${cn}];
    void main(){
      float z=raw(vUv);vec3 end=(uInvView*vec4(viewAt(vUv,min(z,.99999)),1.)).xyz,ray=end-uEye;float far_=min(length(ray),560.);ray=normalize(ray);
      float j=ign(gl_FragCoord.xy+uFrame*5.588);vec3 sum=vec3(0.);float before=0.;
      const int N=28;
      for(int i=0;i<N;i++){
        float t=(float(i)+j)/float(N);t=far_*t*mix(.35,1.,t);float dt=t-before;before=t;vec3 p=uEye+ray*t;
        if(p.y<0.||p.y>95.)continue;
        float mist=exp(-p.y/34.)*(.35+1.3*textureLod(uTexA,vec3(p.xz*.0042+vec2(uTime*.006,uTime*.003)+p.y*.004,6.),0.).r);
        vec4 e=textureLod(uLamps,p.xz/uWorld,0.);
        float drop=(26.4-p.y)/26.4;vec3 c=e.rgb*.055*smoothstep(1.35,.4,p.y/26.4);
        if(drop>0.){float r=1.6+19.*drop;c+=vec3(1.,.60,.27)*pow(e.a+1e-9,90./(r*r))*(1.5/(1.+6.*drop));}
        for(int b=0;b<5;b++){if(b==1||uBeamP[b].w<=0.)continue;
          vec3 v=p-uBeamP[b].xyz;float d=length(v)+.01;float k=smoothstep(uBeamD[b].w+.02,1.,dot(v/d,uBeamD[b].xyz));c+=uBeamC[b]*k*k*.038/(1.+d*d/1700.)*smoothstep(1.,7.,d);}
        sum+=c*mist*dt*.0165;
      }
      gl_FragColor=vec4(sum,1.);
    }`,{...p,uLamps:rt.uLamps,uTexA:rt.uTexA,uWorld:rt.uWorld,uTime:rt.uTime,uBeamP:rt.uBeamP,uBeamD:rt.uBeamD,uBeamC:rt.uBeamC,uEye:{value:new D}}),_=di(`uniform sampler2D tScene,tAo,tAir;uniform float uAo,uAir;
    void main(){vec4 c=texture2D(tScene,vUv);float ao=texture2D(tAo,vUv).r;vec3 k=c.rgb*mix(1.,ao,clamp(c.a,0.,1.)*uAo);
      gl_FragColor=vec4(min(k+texture2D(tAir,vUv).rgb*uAir,vec3(60.)),1.);}`,{tScene:{value:s.texture},tAo:{value:o.texture},tAir:{value:l.texture},uAo:{value:0},uAir:{value:0}}),S=di(_l+`uniform sampler2D tScene;uniform mat4 uBefore,uNow;uniform vec4 uCars[${Qi}];uniform vec2 uMove[${Qi}];uniform vec4 uHero;uniform float uFrame;
    void main(){
      vec4 base=texture2D(tScene,vUv);float z=raw(vUv);vec3 w=(uInvView*vec4(viewPos(vUv),1.)).xyz;
      if(z>=1.||distance(w,uHero.xyz)<uHero.w){gl_FragColor=base;return;}
      vec3 old=w;for(int i=0;i<${Qi};i++)if(uCars[i].w>0.&&w.y>.7&&w.y<13.&&distance(w.xz,uCars[i].xz)<uCars[i].w){old.xz-=uMove[i];break;}
      vec4 a=uBefore*vec4(old,1.),b=uNow*vec4(w,1.);vec2 v=(b.xy/b.w-a.xy/a.w)*.5*.24;
      v*=1.-smoothstep(500.,900.,distance(w,uHero.xyz));float l=length(v);if(l<.0006){gl_FragColor=base;return;}
      v*=min(1.,.035/l);vec3 sum=vec3(0.);float n=0.,j=ign(gl_FragCoord.xy+uFrame*5.588);
      for(int i=0;i<12;i++){vec2 uv=clamp(vUv+v*((float(i)+j)/12.-.5),.001,.999);
        vec3 q=(uInvView*vec4(viewPos(uv),1.)).xyz;float k=distance(q,uHero.xyz)<uHero.w?0.:1.;sum+=textureLod(tScene,uv,0.).rgb*k;n+=k;}
      gl_FragColor=vec4(n>0.?sum/n:base.rgb,1.);
    }`,{...p,tScene:{value:h.texture},uBefore:{value:new it},uNow:{value:new it},uHero:{value:new ct},uCars:{value:Array.from({length:Qi},()=>new ct)},uMove:{value:Array.from({length:Qi},()=>t())}}),y=di(`uniform sampler2D tMap;uniform vec2 uTexel;uniform float uFirst;
    vec3 s(vec2 o){vec3 c=min(textureLod(tMap,vUv+o*uTexel,0.).rgb,vec3(24.));if(uFirst>0.){float l=max(c.r,max(c.g,c.b));c*=max(l-.95,0.)/max(l,.001);c/=1.+l*.05;}return c;}
    void main(){gl_FragColor=vec4(s(vec2(0.))*.25+(s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*.125+(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,-2.))+s(vec2(0.,2.)))*.0625,1.);}`,{tMap:{value:null},uTexel:{value:t()},uFirst:{value:0}}),T=di(`uniform sampler2D tMap,tBase;uniform vec2 uTexel;uniform float uKeep;
    void main(){vec3 c=vec3(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)c+=textureLod(tMap,vUv+vec2(x,y)*uTexel,0.).rgb*(x==0?2.:1.)*(y==0?2.:1.)/16.;
      gl_FragColor=vec4(texture2D(tBase,vUv).rgb+c*uKeep,1.);}`,{tMap:{value:null},tBase:{value:null},uTexel:{value:t()},uKeep:{value:.85}}),E=di(`uniform sampler2D tMap,tBloom;uniform float uBloom,uExposure,uFilm,uSoft,uFrame,uDark;uniform vec2 uSize;
    vec3 aces(vec3 v){v=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*v;v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.4329510)+.238081);
      return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*v,0.,1.);}
    float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    vec3 shot(vec2 uv){return texture2D(tMap,uv).rgb+texture2D(tBloom,uv).rgb*uBloom;}
    void main(){
      vec2 d=vUv-.5;float r2=dot(d,d);vec3 c=shot(vUv);
      if(uFilm>0.){vec2 off=d*smoothstep(.18,.5,r2)*.0075;c.r=shot(vUv+off).r;c.b=shot(vUv-off).b;}
      c*=uExposure;
      if(uFilm>0.){
        c*=1.-smoothstep(.12,.62,r2)*mix(.22,.5,uDark);
        c=aces(c*1.55);float l=dot(c,vec3(.2126,.7152,.0722));
        c=mix(vec3(l),c,1.02);
        // sombras para o azul-petr\xF3leo, luzes para o \xE2mbar; cores fortes (o carro) quase n\xE3o mudam
        float sat=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b)),keep=1.-smoothstep(.25,.6,sat);
        c+=keep*mix(.35,1.,uDark)*(vec3(-.014,.012,.016)*(1.-smoothstep(0.,.35,l))*smoothstep(0.,.05,l)+vec3(.040,.012,-.040)*smoothstep(.25,.8,l));
        c=clamp(c,0.,1.);c=mix(c,c*c*(3.-2.*c),.22);
      }else if(uSoft>0.)c=mix(c,.7+.3*(1.-exp(-(c-.7)/.3)),step(.7,c));
      c=clamp(c,0.,1.);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));
      float g=h(gl_FragCoord.xy+fract(uFrame*.6180339)*917.)-.5;c+=g*(uFilm>0.?.024*(1.-.5*dot(c,vec3(.333))):1./255.);
      gl_FragColor=vec4(c,1.);
    }`,{tMap:{value:null},tBloom:{value:d[0].texture},uBloom:{value:0},uExposure:{value:1},uFilm:{value:0},uSoft:{value:0},uDark:{value:1},uFrame:p.uFrame,uSize:{value:t()}}),v=di("uniform sampler2D tMap;void main(){float a=texture2D(tMap,vUv).r;gl_FragColor=vec4(vec3(pow(a,1./2.2)),1.);}",{tMap:{value:o.texture}}),b=new it,U=t(),A=0,P=0,B=!0;function I(C,k){e.material=C,i.setRenderTarget(k),e.render(i)}return{main:s,mirror:r,cars:S.uniforms.uCars.value,moves:S.uniforms.uMove.value,hero:S.uniforms.uHero.value,resize(C,k,W=4){if(C=Math.max(16,Math.round(C)),k=Math.max(16,Math.round(k)),C===A&&k===P)return;A=C,P=k,s.samples=W;let H=Math.ceil(A/2),de=Math.ceil(P/2);for(let X of[s,h,u])X.setSize(A,P);for(let X of[r,o,a,l,c])X.setSize(H,de);f.forEach((X,ie)=>X.setSize(Math.max(2,A>>ie+1),Math.max(2,P>>ie+1))),d.forEach((X,ie)=>X.setSize(Math.max(2,A>>ie+1),Math.max(2,P>>ie+1))),p.uHalf.value.set(H,de)},cut(){B=!0},needs(C){return[E,...C>=4?[x,m,_]:[],...C>=6?[y,T]:[],...C>=7?[g]:[],...C>=8?[S]:[]]},render(C,k,W,H=!1){p.uFrame.value=(p.uFrame.value+1)%64,p.uInvProj.value.copy(C.projectionMatrixInverse),p.uInvView.value.copy(C.matrixWorld);let de=k>=4,X=k>=7&&W.night>.02,ie=k>=8,ue=k>=6,be=(te,oe,pe)=>{for(let[Se,ce,Re,qe]of[[te,oe,pe/te.width,0],[oe,te,0,pe/te.height]])m.uniforms.tMap.value=Se.texture,m.uniforms.uStep.value.set(Re,qe),I(m,ce)};if(de&&(x.uniforms.uProj.value.copy(C.projectionMatrix),I(x,o),be(o,a,1)),H&&de){I(v,null);return}X&&(g.uniforms.uEye.value.copy(C.position),I(g,l),be(l,c,1.5));let Le=s;if((de||X)&&(_.uniforms.uAo.value=de?1:0,_.uniforms.uAir.value=X?W.night:0,I(_,h),Le=h),b.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),ie&&!B&&(S.uniforms.tScene.value=Le.texture,S.uniforms.uNow.value.copy(b),I(S,u),Le=u),S.uniforms.uBefore.value.copy(b),B=!1,ue){let te=Le;f.forEach((oe,pe)=>{y.uniforms.tMap.value=te.texture,y.uniforms.uTexel.value.set(1/te.width,1/te.height),y.uniforms.uFirst.value=pe?0:1,I(y,oe),te=oe});for(let oe=yh-2;oe>=0;oe--)T.uniforms.tMap.value=te.texture,T.uniforms.tBase.value=f[oe].texture,T.uniforms.uTexel.value.set(1/te.width,1/te.height),I(T,d[oe]),te=d[oe]}E.uniforms.tMap.value=Le.texture,E.uniforms.uBloom.value=ue?W.bloom:0,E.uniforms.uExposure.value=W.exposure,E.uniforms.uDark.value=W.night,E.uniforms.uFilm.value=k>=9?1:0,E.uniforms.uSoft.value=k>=3?1:0,I(E,null)}}}function Md(i=()=>performance.now()){let e=.6,t=1,n=60,s=0,r=0,o=0,a=0,l=0,c=0,h=0,u=!0,f=null,d=!1,p=!1;function x(){r=o=a=l=c=h=0,t=1,f=null,u=!0}return typeof document<"u"&&document.addEventListener("visibilitychange",()=>{u=!0}),{get scale(){return d?1:e},get fps(){return n},get steady(){return h>=2},rest:x,run(m){p!==m&&(p=m,x())},fix(){d=!0},take(){let m=f;return f=null,m},tick(){let m=i(),g=(m-s)/1e3;if(s=m,u||!(g>0))return u=!1,n;let _=Math.min(g,2);return n+=(1/_-n)*Math.min(1,_*2.5),!p||d?n:(r++,_>.3?(l+=_,++c>=2&&l>=.9&&(l=c=0,e=.6,f="socorro"),n):(l=c=0,r<4||(h=_<.15?h+_:0,o=n<30?o+_:0,a=n>45?a+_:0,o>1.2?(o=a=0,e>.6?(t=e*.95,e=Math.max(.6,e*(n<20?.7:.85))):f="descer"):a>2&&(a=0,f="subir")),n))},sharpen(){let m=Math.min(1,e*1.15);m<=t&&(e=m)}}}var Sd=["Visual original","Cidade detalhada","Materiais","Sombras e neblina","Oclus\xE3o","Reflexos no ch\xE3o","Noite acesa","Luz no ar","Respingos e velocidade","Cinema"],es={day:{sun:"#ffe6bd",power:3.3,way:[-1,1.25,-.45],env:1.55,fog:"#c3d0d3",density:45e-5,fall:.004,exposure:1,bloom:0},dusk:{sun:"#ff8a42",power:3.4,way:[-1,.3,-.45],env:1.6,fog:"#5a5366",density:.00105,fall:.012,exposure:1.85,bloom:0},night:{sun:"#7f9bd6",power:.1,way:[-.5,.8,.4],env:.85,fog:"#3b281a",density:.0016,fall:.01,exposure:1.25,bloom:.15}};function bd({renderer:i,scene:e,camera:t,legacy:n,city:s,atlas:r,surface:o,lamps:a,fixtures:l}){let c=new pl({camera:t,parent:e,cascades:3,maxFar:720,mode:"practical",shadowMapSize:1536,shadowBias:-4e-4,lightFar:1500,lightMargin:420,lightIntensity:1});c.lights.forEach(z=>{z.visible=!1,z.shadow.normalBias=.35}),dd(c);let h=yd(i),u=xd(i,e),f=_d(e),d={uMirrorMap:{value:h.mirror.texture},uMirrorMatrix:{value:new it},uMirror:{value:0}},p=gd(e,s,r,o,a,l,d),x=Md(),m=!0,g=0,_=60,S=[],y=null,T=-1,E=new Rt(new Nt(1,1).rotateX(-Math.PI/2),new yt({..._h,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:"varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;void main(){vec2 d=max(abs(q)-vec2(.55),0.)/.45;float a=1.-smoothstep(0.,1.,length(d));gl_FragColor=vec4(0.,0.,0.,a*a*.72);}"}),220);E.frustumCulled=!1,E.count=0,E.renderOrder=5,E.userData.effect=!0,e.add(E);let v=new _t;function b(z,xe,fe,Ce,R){g<4||E.count>=220||(v.position.set(z,.62,xe),v.rotation.set(0,-fe,0),v.scale.set(Ce,1,R),v.updateMatrix(),E.setMatrixAt(E.count++,v.matrix))}let U=new Map;function A(){T=n.children.length,n.traverse(z=>{if(!z.isMesh&&!z.isSprite&&!z.isLight&&!z.isLine)return;U.has(z)||U.set(z,{material:z.material,visible:z.visible,real:null});let xe=U.get(z),fe=z.userData.keep||z.isSprite&&s.geo;if(g===0){z.visible=xe.visible,z.material&&(z.material=xe.material);return}if(z.visible=!!fe,!!fe){if(z.isSprite){xe.real??(xe.real=Object.assign(xe.material.clone(),{color:new Ie("#fff")})),z.material=xe.real,X="";return}if(z.userData.roads){z.material=p.marking,z.userData.floor=!0,z.receiveShadow=!0;return}xe.real??(xe.real=Array.isArray(xe.material)?xe.material.map(Ce=>so(Ce)):so(xe.material)),z.material=xe.real,z.receiveShadow=!0}})}let P={dusk:0,night:0,rain:0,wet:0},B=kn.smoothstep,I=kn.lerp,C=Object.fromEntries(Object.entries(es).map(([z,xe])=>[z,{sun:new Ie(xe.sun),fog:new Ie(xe.fog),way:new D(...xe.way).normalize()}])),k=new Ie("#7d868b"),W={sun:new Ie,fog:new Ie,way:new D},H=!1,de=!1,X="",ie=-1e9;function ue(z){let{dusk:xe,night:fe,rain:Ce,wet:R}=P,M=g,q=M>0,F=Ce*(1-fe);for(let ne of["power","env","density","fall","exposure","bloom"])W[ne]=I(I(es.day[ne],es.dusk[ne],xe),es.night[ne],fe);M>=2&&(W.exposure*=1+(1-fe)*(.75*(1-xe)+.35*Ce)),W.sun.copy(C.day.sun).lerp(C.dusk.sun,xe),W.fog.copy(C.day.fog).lerp(C.dusk.fog,xe).lerp(k,F*.7*(1-xe*.5)).lerp(C.night.fog,fe),M>=2&&W.fog.multiplyScalar(1-.3*(1-xe)*(1-fe)),W.way.copy(C.day.way).lerp(C.dusk.way,xe).normalize(),W.density*=1+F*1.4,W.night=fe,W.env*=1-.2*F,W.power=I(es.day.power,es.dusk.power,xe)*(1-B(fe,0,.85))*(1-.85*Ce);let O=fe>=.85;if(O&&(W.sun.copy(C.night.sun),W.way.copy(C.night.way),W.power=es.night.power*B(fe,.85,1)),H=z??(M>=3&&!O),rt.uLevel.value=M,rt.uPbr.value=M>=2?1:0,rt.uDusk.value=xe,rt.uNight.value=fe,rt.uWet.value=R,rt.uRain.value=Ce,rt.uFogColor.value.copy(W.fog),rt.uFogDensity.value=W.density,rt.uFogFall.value=W.fall,u.sunDirection.copy(W.way),c.lightDirection.copy(W.way).negate(),c.lights.forEach((ne,Y)=>{ne.visible=q&&(H||Y===0),ne.castShadow=H,ne.color.copy(W.sun),ne.intensity=W.power}),!q)return;let V=[Math.round(xe*10),Math.round(fe*10),Math.round(Ce*4)].join();if(e.environment=u.environment(V),e.environmentIntensity=W.env,V!==X){X=V;for(let ne of U.values())ne.real?.isSpriteMaterial&&ne.real.color.setScalar(I(I(.9,.5,xe),.32,fe))}}function be(z,xe){g=z;let fe=z>0;p.root.visible=u.dome.visible=E.visible=fe,e.fog=fe?null:n.userData.fog,e.background=fe?null:n.userData.background,fe||(e.environment=null),A(),ue(xe),fe||f.update(0,0,[],null)}function Le(z,xe){if(g<5)return!1;if(P.wet>.05)return!0;for(let fe=-4;fe<=4;fe++)for(let Ce=-4;Ce<=4;Ce++)if(s.tileAtPx(z+fe*60,xe+Ce*60)===4)return!0;return!1}function te(z){let xe=g;be(z),xe!==z&&(h.cut(),x.rest(),m=!0)}let oe=new Set,pe=new Set,Se=new On,ce=new Je(new Nt(2,2)),Re=new oi;ce.frustumCulled=!1,Se.add(ce);let qe=z=>new Promise(xe=>setTimeout(xe,z));async function We(z){oe.has(z)||(ce.material=z,await je(null,()=>i.compileAsync(Se,Re)),oe.add(z))}function je(z,xe){let fe=i.getRenderTarget();i.setRenderTarget(z);let Ce=xe();return i.setRenderTarget(fe),Ce}let Qe=z=>z>=3?[!0,!1]:[!1];function me(z){return z===0||pe.has(z)}async function Te(z,xe,fe){await fd(i,We);for(let Ce of Qe(z)){if(pe.has(Ce))continue;let R=new Map,M=fe(),q=O=>{if(!(!O.isMesh&&!O.isSprite))for(let V of[O.material].flat()){if(!V.isShaderMaterial&&!O.isSprite&&!V.customProgramCacheKey().startsWith("real:"))continue;let ne=[V.customProgramCacheKey?.()||"",V.type,V.isShaderMaterial?V.uuid:"",!!V.map,V.vertexColors,V.flatShading,V.transparent,V.side,V.alphaTest,!!O.isInstancedMesh,!!O.instanceColor].join();R.has(ne)||R.set(ne,O)}},F=g;be(z,Ce),e.traverse(O=>{(!n.getObjectById(O.id)||O.visible)&&q(O)}),M.forEach(O=>O.traverse(q)),be(F);for(let O of R.values()){if(!xe())return!1;F=g,be(z,Ce);let V=je(h.main,()=>i.compileAsync(O,t,e));be(F),await V,await qe(0)}pe.add(Ce)}for(let Ce of h.needs(z)){if(!xe())return!1;await We(Ce)}return pe.add(z),!0}function Pe(z){S=[],y=null,E.count=0,rt.uTime.value=z.time%3600,g>0&&n.children.length!==T&&A(),p.root.updateMatrixWorld();let xe=z.dark||0;if(P.dusk=B(xe,0,.4),P.night=B(xe,.45,1),P.rain=z.rain||0,P.wet=z.wet||0,g>0){ue();let fe=z.time;Math.abs(fe-ie)>.5&&(ie=fe,de=Le(z.player.x,z.player.y)),d.uMirror.value=de?1:0}_=x.tick()}function Be(z,xe,fe,Ce,R){let M=z.userData,q=Math.max(R.dt,.001),F=M.x===void 0||Math.hypot(xe-M.x,fe-M.z)>40,O=F?0:xe-M.x,V=F?0:fe-M.z;M.x=xe,M.z=fe;let ne=M.flags;ne.uBrake.value=R.brake?1:0,ne.uPower.value=1;let Y=M.item??(M.item={});Object.assign(Y,{x:xe,z:fe,a:Ce,mx:O,mz:V,vx:O/q,vz:V/q,...R}),S.push(Y),R.air<1&&!R.boat&&b(xe,fe,Ce,R.length*1.16,R.width*1.42)}function J(z){let xe=rt.uBeamP.value,fe=rt.uBeamD.value,Ce=rt.uBeamC.value;for(let O of xe)O.w=0;if(P.night<=0)return;let R=g<6?[]:S.filter(O=>!O.player&&O.far<330).sort((O,V)=>O.far-V.far).slice(0,3),M=(O,V,ne)=>{let Y=Math.cos(V.a),Q=Math.sin(V.a),ge=V.length/2;xe[O].set(V.x+Y*ge,3.3+V.air,V.z+Q*ge,V.player?62:46),fe[O].set(Y*.995,-.085,Q*.995,0).normalize(),fe[O].w=V.slim?.95:.89,Ce[O].set(1,.86,.62).multiplyScalar(ne)},q=(O,V,ne)=>{let Y=Math.cos(V.a),Q=Math.sin(V.a),ge=V.length/2;xe[O].set(V.x-Y*ge,3.2+V.air,V.z-Q*ge,15),fe[O].set(-Y,-.25,-Q,0).normalize(),fe[O].w=.25,Ce[O].set(1,.05,.03).multiplyScalar(ne*(V.brake?2.4:1))},F=S.find(O=>O.player);F&&!F.boat&&(M(0,F,5),q(1,F,.7)),R.forEach((O,V)=>{O.boat||(M(2+V,O,3),q(5+V,O,.45))})}let j=new $t,le=new gn,_e=new ct,De=new ct,Z=new D;function N(){j.copy(t,!1),j.position.set(t.position.x,-t.position.y,t.position.z),t.getWorldDirection(Z),Z.y*=-1,j.up.set(0,1,0).applyQuaternion(t.quaternion),j.up.y*=-1,j.lookAt(Z.add(j.position)),j.updateMatrixWorld(),j.projectionMatrix.copy(t.projectionMatrix),d.uMirrorMatrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(j.projectionMatrix).multiply(j.matrixWorldInverse),le.setComponents(0,1,0,-.02).applyMatrix4(j.matrixWorldInverse),_e.set(le.normal.x,le.normal.y,le.normal.z,le.constant);let z=j.projectionMatrix.elements;De.set((Math.sign(_e.x)+z[8])/z[0],(Math.sign(_e.y)+z[9])/z[5],-1,(1+z[10])/z[14]),_e.multiplyScalar(2/_e.dot(De)),z[2]=_e.x,z[6]=_e.y,z[10]=_e.z+1,z[14]=_e.w,j.projectionMatrixInverse.copy(j.projectionMatrix).invert();let xe=[];e.traverseVisible(Ce=>{(Ce.userData.floor||Ce.userData.effect||Ce.userData.mirror===!1)&&xe.push(Ce)});for(let Ce of xe)Ce.visible=!1;u.dome.position.copy(j.position);let fe=i.shadowMap.autoUpdate;i.shadowMap.autoUpdate=!1,d.uMirror.value=0,i.setRenderTarget(h.mirror),i.clear(),i.render(e,j),i.shadowMap.autoUpdate=fe,d.uMirror.value=1;for(let Ce of xe)Ce.visible=!0}let Me=new we,ae=0;function ze(z,xe,fe,Ce){i.info.autoReset=!1,i.info.reset();let R=z.player;p.sync(i,R.x,R.y,xe,fe),J(R),f.wind.set(z.vx||0,0,z.vz||0),f.update(g,Math.min(z.dt,.05),S,y,P.rain,P.wet),E.instanceMatrix.needsUpdate=!0,i.getDrawingBufferSize(Me);let M=Math.min(1,1920/Me.x)*x.scale;h.resize(Me.x*M,Me.y*M,x.scale>=.85?4:2);let q=S.filter(F=>!F.player).sort((F,O)=>F.far-O.far);for(let F=0;F<Qi;F++){let O=q[F];O?(h.cars[F].set(O.x,0,O.z,O.length*.6),h.moves[F].set(O.mx,O.mz)):h.cars[F].w=0}h.hero.set(R.x,4+z.flightHeight,R.y,z.walking?6:z.heroSize||12.5),t.updateMatrixWorld(),H?(c.camera.aspect!==c.aspect_&&(c.aspect_=c.camera.aspect,c.updateFrustums()),c.update(),ae++,c.lights.forEach((F,O)=>{F.shadow.autoUpdate=!1,F.shadow.needsUpdate=m||O===0||ae%2===O-1}),m=!1):(c.lights[0].position.copy(W.way).multiplyScalar(100).add(c.lights[0].target.position.set(R.x,0,R.y)),c.lights[0].target.updateMatrixWorld()),de&&g>=5&&N(),u.dome.position.copy(t.position),i.setRenderTarget(h.main),i.clear(),i.render(e,t),h.render(t,g,W,Ce),i.info.autoReset=!0}return te(0),{setLevel:te,prepared:me,prepare:Te,pace:x,begin:Pe,car:Be,ground:b,render:ze,smoke(z){y=z},height:p.height,posts:p.posts,clearSight:p.clearSight,pbr:Zt,realize:so,get level(){return g},get fps(){return _},stats:()=>({nivel:g,pecas:p.parts.count,chamadas:i.info.render.calls,triangulos:i.info.render.triangles,resolucao:+x.scale.toFixed(2)})}}var ve={paint:0,glass:1,rubber:2,rim:3,plastic:4,head:5,tail:6,chrome:7,sign:8,plate:9,cabin:10,cloth:11,skin:12};function wd(i){let e=i.index?i.toNonIndexed():i;for(let t of Object.keys(e.attributes))t!=="position"&&t!=="normal"&&e.deleteAttribute(t);return e}var $n=class{constructor(e=!1){this.list=[],this.simple=e}add(e,t,n="#fff"){let s=wd(e),r=s.attributes.position.count,o=new Ie(n),a=new Float32Array(r*3),l=new Float32Array(r).fill(t);for(let c=0;c<r;c++)o.toArray(a,c*3);return s.setAttribute("color",new Ot(a,3)),s.setAttribute("kind",new Ot(l,1)),this.list.push(s),this}box(e,t,n,s,r,o,a,l,c=.18){return this.add((this.simple?new ht(s,r,o):new fi(s,r,o,1,Math.min(c,s*.45,r*.45,o*.45))).translate(e,t,n),a,l)}tube(e,t,n,s,r,o=n){let a=new D(...e),l=new D(...t),c=a.distanceTo(l),h=new ut(o,n,c,this.simple?4:9);return h.applyQuaternion(new vn().setFromUnitVectors(new D(0,1,0),l.clone().sub(a).normalize())).translate((a.x+l.x)/2,(a.y+l.y)/2,(a.z+l.z)/2),this.add(h,s,r)}limb(e,t,n,s,r){let o=new D(...e),a=new D(...t),l=new Cs(n,o.distanceTo(a),this.simple?1:3,this.simple?5:9);return l.applyQuaternion(new vn().setFromUnitVectors(new D(0,1,0),a.clone().sub(o).normalize())).translate((o.x+a.x)/2,(o.y+a.y)/2,(o.z+a.z)/2),this.add(l,s,r)}ball(e,t,n,s,r,o,a,l){return this.add(new Rn(1,this.simple?8:16,this.simple?5:11).scale(s,r,o).translate(e,t,n),a,l)}wheel(e,t,n,s){let r=Math.sign(t)||1;if(this.simple)return this.add(new ut(n,n,s,10).rotateX(Math.PI/2).translate(e,n,t),ve.rubber,"#101113").add(new ut(n*.6,n*.6,s+.06,8).rotateX(Math.PI/2).translate(e,n,t),ve.rim,"#aeb1b4");this.add(new Cn(n*.8,n*.24,8,22).scale(1,1,s/(n*.48)).translate(e,n,t),ve.rubber,"#101113"),this.add(new ut(n*.66,n*.66,s*.7,20).rotateX(Math.PI/2).translate(e,n,t),ve.plastic,"#0b0c0d");for(let o=0;o<5;o++)this.add(new ht(n*.62,n*.2,.16).translate(n*.33,0,0).rotateZ(o*Math.PI*.4+.3).translate(e,n,t+r*s*.42),ve.rim,"#c9ccd0");return this.add(new Cn(n*.62,n*.06,6,22).translate(e,n,t+r*s*.42),ve.rim,"#d6d9dc"),this.add(new ut(n*.15,n*.15,.24,10).rotateX(Math.PI/2).translate(e,n,t+r*s*.44),ve.rim,"#8f9396"),this}done(){let e=Qt(this.list);return this.list.forEach(t=>t.dispose()),e.computeBoundingSphere(),e}};function yl(i,e,t,n,{arches:s=[],curve:r=6,simple:o=!1}={}){o&&(r=3);let a=new Ds;a.moveTo(...i[0]);for(let h=1;h<i.length;h++){let u=i[h];u.length===4?a.quadraticCurveTo(...u):a.lineTo(...u)}for(let[h,u,f]of s)a.absarc(h,u,f,0,Math.PI,!1);a.closePath();let l=wd(new Nr(a,{depth:e-t*2,bevelEnabled:!0,bevelThickness:t,bevelSize:t*.8,bevelOffset:-t*.8,bevelSegments:o?1:3,curveSegments:r,steps:o?1:4}));l.translate(0,0,-(e-t*2)/2);let c=l.attributes.position;for(let h=0;h<c.count;h++)c.setZ(h,c.getZ(h)*n(c.getX(h),c.getY(h)));return l.computeVertexNormals(),G_(l,.62)}function G_(i,e){let t=i.attributes.position,n=i.attributes.normal,s=new Map,r=new D,o=new D,a=new Float32Array(n.count*3),l=c=>`${Math.round(t.getX(c)*60)},${Math.round(t.getY(c)*60)},${Math.round(t.getZ(c)*60)}`;for(let c=0;c<t.count;c++){let h=l(c);s.has(h)||s.set(h,[]),s.get(h).push(c)}for(let c of s.values())for(let h of c){r.fromBufferAttribute(n,h);let u=new D;for(let f of c)o.fromBufferAttribute(n,f),r.dot(o)>e&&u.add(o);u.normalize().toArray(a,h*3)}return i.setAttribute("normal",new Ot(a,3)),i}function V_(i,{taxi:e,escola:t,viatura:n},s){let r=new $n(s),o=c=>1-.16*Math.pow(Math.min(1,Math.abs(c)/10.3),5),a=yl([[-9.9,1.15],[-10.3,1.7],[-10.35,3.5],[-10.15,4.35,-9.7,4.42],[-6.9,4.62],[4.2,4.42],[8.6,3.95],[10.2,3.62,10.3,2.9],[10.25,1.6],[9.9,1.05],[8.35,1.05]],9.4,.62,(c,h)=>o(c)*(h>3?1-.03*(h-3)*(h-3):1-.02*(3-h)),{arches:[[6.25,1.35,2.12],[-6.35,1.35,2.12]],curve:12,simple:s});r.add(a,ve.paint,i);let l=(c,h)=>1-.078*Math.max(0,h-4.3);r.add(yl([[-7.35,4.3],[-5.3,6.75],[-4.6,7.28,-3.2,7.36],[-.4,7.42],[1.3,7.36,1.9,6.95],[5.35,4.3]],8.5,.42,l,{curve:8,simple:s}),ve.glass,i),r.add(yl([[-5.05,7.02],[-4.5,7.42,-3.2,7.5],[-.4,7.56],[1.2,7.5,1.75,7.12]],6.75,.2,()=>1,{curve:8,simple:s}),ve.paint,i);for(let c of[-1,1]){r.box(1.55,4.95,c*4.75,1.05,.72,.72,ve.paint,i,.25),r.box(1.1,4.95,c*4.75,.1,.5,.5,ve.chrome,"#fff",.04),r.box(-10.12,3.42,c*3.12,.62,.92,2.35,ve.tail,"#ff2a1c",.22),r.box(9.72,3.18,c*3.18,1,.8,2.15,ve.head,"#fff4d8",.28),r.box(9.98,1.75,c*3.3,.4,.5,1.1,ve.head,"#ffdca0",.15),r.box(-.2,1.22,c*4.4,10.4,.46,.5,ve.plastic,"#141618",.16),r.box(.35,3.86,c*4.78,.95,.2,.16,ve.chrome,"#fff",.06),r.box(-3,3.86,c*4.72,.95,.2,.16,ve.chrome,"#fff",.06),r.tube([-10.5,1.12,c*2.9],[-9.2,1.12,c*2.9],.26,ve.chrome,"#fff");for(let h of[-6.35,6.25])r.wheel(h,c*3.95,1.62,1.3)}return r.box(-10.25,1.65,0,.6,.95,8,ve.plastic,"#17191c",.25),r.box(10.08,1.6,0,.6,.8,7.6,ve.plastic,"#17191c",.25),r.box(10.18,2.62,0,.3,.72,3.7,ve.plastic,"#0a0b0c",.1),r.box(10.32,2.62,0,.12,.1,3.4,ve.chrome,"#fff",.04),r.box(-10.42,2.72,0,.16,.78,2.5,ve.plate,"#fff",.05),r.box(-9.95,4.42,0,.5,.18,7.4,ve.paint,i,.08),r.box(-.4,1.6,0,17,1,7,ve.plastic,"#08090a",.3),r.tube([-5.9,7.2,1.2],[-7.1,9.1,1.2],.05,ve.plastic,"#101113"),e&&r.box(-.9,8.15,0,1.5,1.15,4.2,ve.sign,"#ffc53d",.2),t&&r.box(-.9,8.1,0,1.4,1.1,4.6,ve.sign,"#ff6a4a",.2),n&&(r.box(-1,7.85,0,1.7,.5,6.4,ve.plastic,"#121316",.15),r.box(-1,8.2,-1.9,1.5,.62,2.4,ve.cabin,"#ff2a30",.2),r.box(-1,8.2,1.9,1.5,.62,2.4,ve.cabin,"#2a5cff",.2)),r.done()}function W_(i,e,t){let n=new $n(t),s=e==="onibus",r=e==="vlt",o=e==="ambulancia",a=r?30:s?24:21,l=r?8.7:9.4,c=r?9.4:s?11.4:9.6,h=-a/2,u=a/2,f=r?[[u-3.4,c],[u-.4,c-.6,u-.1,c*.5]]:s?[[u-1,c],[u-.1,c-.1,u,c-1.2]]:[[u-7.8,c],[u-6.6,c,u-5.6,c-1.2],[u-2.9,4.9],[u-.2,4.4,u,3.2]],d=r?[]:[[u-(s?5.2:3.6),1.6,2.35],[h+(s?5.4:4.4),1.6,2.35]];n.add(yl([[h+.3,1.1],[h,1.6],[h,c-1],[h,c,h+1,c],...f,[u,1.7],[u-.3,1.1]],l,.7,(x,m)=>1-.012*Math.max(0,m-4),{arches:d,curve:10,simple:t}),ve.paint,i);let p=r||s;for(let x of[-1,1]){let m=x*(l/2-.12)*.964;if(p)for(let g=h+2.4;g<u-3.2;g+=3.7)n.box(g+.6,c*.64,m,3.35,c*.33,.34,ve.cabin,"#ffd9a0",.15);else n.box(u-5.7,6.45,m+x*.02,3.1,2.5,.3,ve.glass,"#fff",.14),n.box(-2.6,4.1,m,a*.62,.75,.3,ve.paint,o?"#d3262c":"#e9e6dc",.08);if(p&&n.box(u-2.1,c*.62,m,2.3,c*.36,.36,ve.glass,"#fff",.15),o&&(n.box(-4,6.9,m+x*.02,3.4,.9,.32,ve.paint,"#d3262c",.06),n.box(-4,6.9,m+x*.03,.9,3.4,.32,ve.paint,"#d3262c",.06)),r&&n.box(0,2.3,m,a-3,.6,.3,ve.paint,"#f1efe8",.08),r)for(let g of[-10,-6.5,6.5,10])n.wheel(g,x*2.9,1.2,.7);else for(let[g]of d)n.wheel(g,x*(l/2-.7),1.8,1.4);n.box(h-.02,c*.3,x*(l*.4),.4,1.9,.9,ve.tail,"#ff2a1c",.14),n.box(u-(p?.02:.5),p?2.7:3.3,x*l*.34,.6,1,1.8,ve.head,"#fff4d8",.2),n.box(u-(p?.4:4.4),p?c*.72:6.1,x*(l/2+.55),.5,1.5,.9,ve.plastic,"#101214",.18)}if(r)n.box(u-.75,c*.62,0,.5,c*.42,l*.78,ve.glass,"#fff",.2),n.box(0,c+.2,0,a*.5,.6,l*.6,ve.plastic,"#3b4046",.2);else if(s)n.box(u-.18,c*.6,0,.5,c*.44,l*.88,ve.glass,"#fff",.2),n.box(u-.15,c-1.1,0,.5,1,l*.6,ve.sign,"#ffb52e",.12),n.box(-3,c+.3,0,6,.8,5,ve.plastic,"#b9bcbd",.25),n.box(h+.02,c*.7,0,.3,c*.22,l*.7,ve.glass,"#fff",.15);else if(n.add(new fi(.3,4.3,l*.84,2,.12).rotateZ(.62).translate(u-4.35,6.55,0),ve.glass,"#fff"),n.box(h+.02,6.6,0,.3,2.6,l*.72,ve.glass,"#fff",.12),o)for(let x of[-1,1])n.box(3.2,c+.45,x*2.2,1.7,.8,2.8,ve.cabin,x>0?"#ff2a30":"#ff5a3a",.22);return n.box(h-.05,3.1,0,.18,.85,2.6,ve.plate,"#fff",.05),n.box(h-.05,1.7,0,.5,.9,l*.86,ve.plastic,"#131518",.2),n.box(u-.05,1.7,0,.5,.9,l*.86,ve.plastic,"#131518",.2),n.box(0,1.5,0,a-2,1,l*.72,ve.plastic,"#08090a",.3),n.done()}function Td(i,e,t){let n=[-1.2,t,0],s=[.7,t+3.5,0];i.limb(n,s,1,ve.cloth,e),i.ball(1.15,t+5.1,0,1.15,1.2,1.05,ve.paint,"#e8e6de"),i.ball(1.65,t+5.05,0,.78,.55,.82,ve.glass,"#fff");for(let r of[-1,1])i.limb([.4,t+2.9,r*1.05],[1.7,t+1.5,r*1.75],.36,ve.cloth,e),i.limb([1.7,t+1.5,r*1.75],[3.3,t+1.35,r*1.7],.3,ve.skin,"#8a5a3c"),i.limb([-1,t,r*.75],[1.3,t-.9,r*1.25],.52,ve.cloth,"#2a3546"),i.limb([1.3,t-.9,r*1.25],[.2,t-3,r*1.15],.4,ve.cloth,"#2a3546"),i.box(.5,t-3.4,r*1.15,1.3,.5,.62,ve.plastic,"#15161a",.2)}function X_(i,e){let t=new $n;for(let n of[-4.7,4.8]){t.add(new Cn(1.75,.46,9,26).translate(n,2.15,0),ve.rubber,"#101113"),t.add(new Cn(1.4,.12,6,22).translate(n,2.15,0),ve.rim,"#c9ccd0");for(let s=0;s<6;s++)t.tube([n,2.15,0],[n+1.4*Math.cos(s*1.047),2.15+1.4*Math.sin(s*1.047),0],.07,ve.rim,"#c9ccd0");t.add(new ut(.75,.75,.5,14).rotateX(Math.PI/2).translate(n,2.15,0),ve.chrome,"#fff")}t.box(0,2.6,0,3.1,2,1.6,ve.plastic,"#25282c",.4);for(let n=0;n<4;n++)t.box(.1,2.1+n*.42,0,2.7,.14,1.95,ve.chrome,"#fff",.05);t.ball(1.4,4.75,0,2.1,.95,1.05,ve.paint,i),t.ball(-2.3,4.65,0,2.6,.42,.95,ve.plastic,"#111214"),t.box(-4.7,4.75,0,1.9,.55,1.05,ve.paint,i,.22);for(let n of[-1,1])t.tube([4.8,2.15,n*.55],[3.2,6.2,n*.55],.16,ve.chrome,"#fff"),t.tube([-4.7,2.15,n*.6],[-.8,2.4,n*.6],.2,ve.plastic,"#202326"),t.tube([3.1,6.3,0],[2.7,6.6,n*2],.13,ve.plastic,"#111"),t.tube([2.7,6.6,n*1.7],[2.5,7.4,n*2],.05,ve.plastic,"#111"),t.box(2.5,7.5,n*2.1,.12,.5,.75,ve.chrome,"#fff",.05);return t.tube([.8,1.6,1.1],[-5.2,2.2,1.25],.3,ve.chrome,"#fff",.36),t.ball(4,5.6,0,.62,.66,.7,ve.head,"#fff4d8"),t.box(3.7,6.3,0,.5,.8,1.3,ve.paint,i,.2),t.box(4.8,4.2,0,2.2,.16,.7,ve.paint,i,.08),t.box(-5.75,4.75,0,.4,.5,1.2,ve.tail,"#ff2a1c",.12),t.box(-5.9,3.7,0,.1,.75,1.2,ve.plate,"#fff",.03),e&&t.box(-4,7.1,0,3.9,3.9,3.9,ve.paint,typeof e=="string"?e:i,.3),Td(t,e?typeof e=="string"?e:i:"#3b5568",5),t.done()}function q_(i,e){let t=new $n;for(let l of[-4.1,4.1]){t.add(new Cn(2,.17,7,28).translate(l,2.15,0),ve.rubber,"#101113"),t.add(new Cn(1.8,.07,5,24).translate(l,2.15,0),ve.rim,"#d6d9dc");for(let c=0;c<10;c++)t.tube([l,2.15,0],[l+1.8*Math.cos(c*.628),2.15+1.8*Math.sin(c*.628),0],.025,ve.rim,"#c9ccd0")}let n=[-4.1,2.15,0],s=[-.3,2.1,0],r=[-1.5,5.2,0],o=[2.9,5.5,0],a=[4.1,2.15,0];for(let[l,c]of[[n,s],[n,r],[s,r],[s,o],[r,o],[o,a]])t.tube(l,c,.16,ve.paint,i);return t.tube(r,[-1.7,6,0],.12,ve.chrome,"#fff"),t.ball(-1.7,6.1,0,1,.24,.5,ve.plastic,"#111"),t.tube([2.8,6.3,-1.6],[2.8,6.3,1.6],.12,ve.plastic,"#111"),t.tube(o,[2.8,6.3,0],.13,ve.chrome,"#fff"),t.box(3.3,5.9,0,.4,.45,.5,ve.head,"#fff4d8",.12),t.box(-2.3,5.3,0,.2,.4,.4,ve.tail,"#ff2a1c",.06),e&&t.box(-2.6,9.1,0,2.8,3.7,3.5,ve.paint,typeof e=="string"?e:i,.3),Td(t,"#d8d2c4",6.2),t.done()}function Y_(i){let e=new $n;e.ball(2.2,5,0,5.6,3.25,3.3,ve.paint,i),e.ball(4.2,5.5,0,3.9,2.5,2.75,ve.glass,"#fff"),e.tube([-1.5,5.8,0],[-12.5,6.6,0],1.25,ve.paint,i,.45),e.box(-12.2,8,0,1.7,4,.35,ve.paint,i,.15),e.box(-10.6,6.5,0,1.4,.2,4.6,ve.paint,i,.08),e.box(.6,8.4,0,4.2,1.7,2.2,ve.paint,i,.5),e.tube([1,8.8,0],[1,10.2,0],.28,ve.chrome,"#fff");for(let t of[-1,1]){e.tube([-3.6,.7,t*3.2],[6.2,.7,t*3.2],.24,ve.chrome,"#fff");for(let n of[-1,3.6])e.tube([n,.8,t*3.2],[n,3,t*1.9],.2,ve.chrome,"#fff");e.box(1.4,4.4,t*3.05,2.6,.5,.3,ve.paint,"#f1ead8",.08)}return e.ball(-12.9,7.2,.4,.25,.25,.25,ve.tail,"#ff2a1c"),e.ball(6.9,3.2,0,.5,.4,.5,ve.head,"#fff4d8"),e.add(new ut(1.7,1.7,.08,20).rotateX(Math.PI/2).translate(-12.6,6.9,.45),ve.glass,"#fff"),e.done()}function Z_(i){let e=new $n;return fl(null,i,(t,n,s,r,o,a,l,c,h)=>{n.type==="BoxGeometry"?e.box(s,r,o,a,l,c,/^#(3|2|4)/.test(h)?ve.cabin:ve.paint,/^#(3|2|4)/.test(h)?"#ffcf96":h,.2):e.add(n.clone().scale(a,l,c).translate(s,r,o),ve.paint,h)}),e.done()}var J_=`
  int kind=int(vKind+.5);vec3 o=vObj;vec3 V=normalize(cameraPosition-vWP);
  roughnessFactor=.85;
  if(uPbr<1.){if(kind==1)diffuseColor.rgb=vec3(.045,.10,.12);if(kind==10)diffuseColor.rgb*=.4;
    if(kind==5||kind==6||kind==8)glow=diffuseColor.rgb*.35;}
  else{
    float grime=cloud(o.xz*.05+o.y*.04).g,fine=cloud(o.xy*.23+o.z*.17).b;
    if(kind==0){
      diffuseColor.rgb*=.72;roughnessFactor=.26+.12*grime;metalnessFactor=.12;
      if(uDetail>0.){
        // v\xE3os das portas, cap\xF4 e porta-malas, no lugar em que ficam num carro de verdade
        float side_=step(abs(vObjN.y),.5)*step(.55,abs(vObjN.z));float w=.055;
        float lines=min(min(abs(o.x+.9-.05*o.y),abs(o.x-3.1-.10*(o.y-2.))),abs(o.x+4.5+.18*max(0.,3.2-o.y)));
        lines=o.y>1.6?lines:9.;lines=min(lines,o.x>-4.6&&o.x<3.2?abs(o.y-1.75):9.);
        float top_=step(.6,vObjN.y);float cuts=min(abs(o.x+7.35),abs(o.x-5.45));cuts=min(cuts,abs(o.x)>5.4?abs(abs(o.z)-3.75):9.);
        float gap=1.-smoothstep(w*.5,w*1.4,mix(lines,cuts,top_)+(1.-max(side_,top_))*9.);
        diffuseColor.rgb*=1.-.86*gap;roughnessFactor=mix(roughnessFactor,.9,gap);
      }
      // riscos nas quinas e barro embaixo
      float edge=smoothstep(.015,.10,length(fwidth(vObjN))/max(length(fwidth(o)),.02)*.06);
      float scratch=smoothstep(.62,.70,cloud(o.xy*vec2(.06,.9)+o.z).a)*smoothstep(.5,.62,grime);
      float wear=max(scratch*.7,edge*smoothstep(.50,.62,fine)*.8);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.26,.25,.24),wear*.55);roughnessFactor=mix(roughnessFactor,.6,wear);
      float mud=smoothstep(3.6,.9,o.y+1.3*(fine-.5))*mix(.45,.9,grime);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.085,.068,.052),mud*.8);roughnessFactor=mix(roughnessFactor,.85,mud);
    }
    if(kind==1){
      bool roofPost=false;
      if(uDetail>0.){
        // colunas do teto pintadas sobre o vidro
        float side_=step(.5,abs(vObjN.z));
        float a=abs(o.x-(5.25-(o.y-4.3)*1.18)),c=abs(o.x+(7.45-(o.y-4.3)*.98)),b=abs(o.x+.95);
        roofPost=(side_>.5&&(a<.42||c<.5||b<.22||o.y>6.75||o.y<4.62))||(side_<.5&&abs(o.z)>3.95-(o.y-4.3)*.32);
      }
      if(roofPost){diffuseColor.rgb*=.6;roughnessFactor=.3;}
      else{diffuseColor.rgb=vec3(.012,.014,.016);roughnessFactor=.07+.12*smoothstep(.55,.7,grime);metalnessFactor=.28;
        // desemba\xE7ador do vidro traseiro
        if(uDetail>0.&&vObjN.x<-.4)diffuseColor.rgb+=.05*step(.86,fract(o.y*3.6))*step(abs(o.z),3.1);}
    }
    if(kind==2){diffuseColor.rgb=vec3(.022);roughnessFactor=.92;}
    if(kind==3){diffuseColor.rgb*=.62;metalnessFactor=1.;roughnessFactor=.32+.25*grime;}
    if(kind==4){diffuseColor.rgb*=.8;roughnessFactor=.62;}
    if(kind==5){diffuseColor.rgb=vec3(.55);roughnessFactor=.12;float cell=.55+.45*cos(o.z*5.);glow=vColor.rgb*cell*mix(uDusk*2.,uPower*8.,uNight);}
    if(kind==6){float led=.62+.38*step(.25,fract(o.z*2.4));float ring=smoothstep(.02,.3,abs(fract(o.y*1.1)-.5));
      diffuseColor.rgb=vec3(.28,.015,.012);roughnessFactor=.18;glow=vec3(1.,.055,.03)*led*(.35+ring)*(uBrake*7.5+mix(uDusk*.6,2.6*uPower,uNight));}
    if(kind==7){diffuseColor.rgb=vec3(.72);metalnessFactor=1.;roughnessFactor=.18+.2*grime;}
    if(kind==8){diffuseColor.rgb*=.8;roughnessFactor=.35;float letters=0.;if(abs(vObjN.x)>.7){vec2 q=vec2(o.z*(vObjN.x>0.?-1.:1.),o.y);letters=1.;}
      glow=vColor.rgb*mix(uDusk*.4,.9*uPower,uNight);}
    if(kind==9){vec2 q=vec2(o.z,o.y);float ch=step(.32,fract(q.x*2.6))*step(.3,hash2(floor(vec2(q.x*2.6,q.y*5.))));float in_=step(abs(q.x),1.05);
      diffuseColor.rgb=mix(vec3(.62),vec3(.05),ch*in_*.9);roughnessFactor=.4;glow=diffuseColor.rgb*.45*uNight*uPower;}
    if(kind==10){float seat=step(.35,fract(o.x*.54))*step(o.y,7.2);diffuseColor.rgb=vec3(.02);roughnessFactor=.1;metalnessFactor=.2;
      glow=vColor.rgb*mix(1.,.45,seat)*mix(uDusk*.25,1.05*uPower,uNight);
      if(o.y>7.8&&uDetail>0.)glow=vColor.rgb*(uSiren>0.&&(uSiren<1.5)==(o.z<0.)?9.:.03);}
    if(kind==11){diffuseColor.rgb*=.55*mix(.75,1.1,fine);roughnessFactor=.95;}
    if(kind==12){diffuseColor.rgb*=.75;roughnessFactor=.55;}
    if(uRain>0.&&(kind==0||kind==1||kind==7)&&vWN.y>.15){
      // gotas na lataria
      vec2 q=o.xz*2.6,id=floor(q);float d=length(fract(q)-.5-(vec2(hash2(id),hash2(id+7.))-.5)*.5),r=.12+.22*hash2(id+3.);
      float near_=smoothstep(140.,50.,distance(vWP,cameraPosition));
      N=normalize(N+vec3(dFdx(d),0.,dFdy(d))*0.+normalize(V)*0.+vec3((fract(q)-.5).x,0.,(fract(q)-.5).y)*smoothstep(r,r*.6,d)*1.4*near_);
      roughnessFactor*=.8;
    }
    roughnessFactor=max(roughnessFactor*mix(1.,.72,uWet),.05);
  }
`,Mh=new Map;function Ad(i,e){let t=i+":"+e;if(!Mh.has(t)){let n={uBrake:{value:0},uPower:{value:1},uSiren:{value:0},uDetail:{value:i?1:0}},s=Zt("veiculo",{vertexColors:!0,transparent:e,depthWrite:!e},{uniforms:n,vertexPars:"attribute float kind;varying float vKind;varying vec3 vObj,vObjN;",vertex:"vKind=kind;vObj=position;vObjN=normal;",pars:"uniform float uBrake,uPower,uDetail,uSiren;varying float vKind;varying vec3 vObj,vObjN;",body:J_});s.userData.flags=n,Mh.set(t,s)}return Mh.get(t)}var Sh=new Map;function Ml(i,e,t,n=!1){let s=e?"viatura":i.art,r=[s,i.body,i.bag,n].join(":");Sh.has(r)||Sh.set(r,["car","taxi","escola","viatura"].includes(s)?V_(i.body,{[s]:!0},n):s==="moto"?X_(i.body,i.bag):s==="bike"?q_(i.body,i.bag):s==="helicoptero"?Y_(i.body):s==="barca"?Z_(i.body):W_(i.body,s,n));let o=new Dt,a=["car","taxi","escola","viatura"].includes(s),l=Ad(a,t),c=l.clone();c.onBeforeCompile=(u,f)=>{l.onBeforeCompile(u,f),Object.assign(u.uniforms,c.userData.flags)},c.customProgramCacheKey=()=>"real:veiculo",c.defines={...l.defines},c.userData.flags={uBrake:{value:0},uPower:{value:1},uSiren:{value:0},uDetail:{value:a?1:0}};let h=new Je(Sh.get(r),c);if(h.castShadow=h.receiveShadow=!0,o.add(h),o.userData.flags=c.userData.flags,o.userData.shell=h,s==="taxi"&&o.add(Ed("T\xC1XI",["#ffc53d","#1b120a"])),s==="escola"&&o.add(Ed("ESCOLA",["#ff6a4a","#fff6e6"])),s==="helicoptero"){let u=new $n;for(let d=0;d<4;d++)u.add(new fi(15,.1,.85,1,.04).translate(8,0,0).rotateY(d*Math.PI/2),ve.plastic,"#16181b");let f=new Je(u.done(),c);f.name="rotor",f.position.set(1,10.2,0),o.add(f)}return o}var bh=new Map;function Ed(i,e){if(!bh.has(i)){let n=document.createElement("canvas");n.width=256,n.height=72;let s=n.getContext("2d");s.fillStyle=e[0],s.fillRect(0,0,256,72),s.font="900 56px Arial",s.textAlign="center",s.textBaseline="middle",s.fillStyle=e[1],s.fillText(i,128,39,236);let r=new Yt(n);r.colorSpace=bt,bh.set(i,Zt("luminoso",{map:r,roughness:.4},{body:"glow=diffuseColor.rgb*mix(uDusk*.4,1.25,uNight);diffuseColor.rgb*=.5;"}))}let t=new Dt;for(let n of[-1,1]){let s=new Je(new Nt(3.7,.95),bh.get(i));s.rotation.y=n*Math.PI/2,s.position.set(-.9+n*.77,8.15,0),t.add(s)}return t}var Eh=new Map;function wh(){let i=(f,d)=>{if(!Eh.has(f)){let p=new $n;d(p),Eh.set(f,p.done())}return Eh.get(f)},e=Ad(!1,!1),t=new Dt,n=i("leg",f=>{f.limb([0,-.3,0],[0,-1.7,.05],.52,ve.cloth,"#2b3646"),f.limb([0,-1.9,.05],[0,-3.1,-.05],.4,ve.cloth,"#2b3646"),f.box(0,-3.55,.28,.75,.45,1.35,ve.plastic,"#1a1a1c",.2)}),s=i("arm",f=>{f.limb([0,0,0],[.12,-1.2,0],.36,ve.cloth,"#fff"),f.limb([.12,-1.4,0],[.12,-2.4,.2],.27,ve.skin,"#9a6a49")}),r=i("torso",f=>{f.add(new Cs(1,1.6,4,12).scale(1.12,1,.72).translate(0,5.05,0),ve.cloth,"#fff")}),o=i("skin",f=>{f.ball(0,7.55,0,.78,.95,.84,ve.skin,"#a5714e"),f.tube([0,6.4,0],[0,7,0],.34,ve.skin,"#a5714e")}),a=i("hair",f=>{f.ball(0,7.85,-.12,.86,.86,.9,ve.cloth,"#fff")}),l=()=>{let f=e.clone();return f.onBeforeCompile=e.onBeforeCompile,f.customProgramCacheKey=()=>"real:veiculo",f.defines={...e.defines},f},c=l(),h=l(),u=(f,d,p,x)=>{let m=new Je(f,d);return m.position.set(p,x,0),m.castShadow=m.receiveShadow=!0,t.add(m),m};return t.userData={legs:[u(n,e,-.55,4),u(n,e,.55,4)],arms:[u(s,c,-1.35,6.1),u(s,c,1.35,6.1)],shirt:c,crown:h,real:!0},u(r,c,0,0),u(o,e,0,0),u(a,h,0,0),t}function Rd(i,e,t,n,s){let{legs:r,arms:o}=i.userData,a=Math.sin(n*2.4);r[0].rotation.x=.55*a,r[1].rotation.x=-.55*a,o[0].rotation.x=-.45*a,o[1].rotation.x=.45*a,o[1].rotation.z=s?2.6+.3*Math.sin(n*3):.06,o[0].rotation.z=-.06,i.userData.shirt.color.set(e),i.userData.crown.color.set(t)}function $_({canvas:i,surface:e,atlas:t,city:n,overhead:s,lamps:r}){let o=new ll({canvas:i,antialias:!0,powerPreference:"high-performance"});o.shadowMap.enabled=!0,o.shadowMap.type=Wi,o.setPixelRatio(Math.min(window.devicePixelRatio,1.6));let a=new On,l=new $t(s?40:60,1,.45,5500),c=new Ie("#a9d8e6"),h=new Ie("#16263e"),u=new Dt;a.add(u);let f=a.background=c.clone(),d=a.fog=new gr(c,420,2300);u.userData={background:f,fog:d};let p=new zr("#fffae6","#9fabb4",1.6),x=new Gi("#ffe2ab",2.05);x.castShadow=!0,x.shadow.mapSize.set(1024,1024);function m(){let F=s?330:250;Object.assign(x.shadow.camera,{left:-F,right:F,top:F,bottom:-F,near:1,far:1250}),x.shadow.camera.updateProjectionMatrix()}m(),x.shadow.bias=-16e-5,x.shadow.normalBias=.16,u.add(x,x.target,p);let g=zf(a),_=(n.geo?ed:kf)(u,n,t,e,r),S=new Dt,y=new on({color:"#ffda42",side:dt}),T=new Je(new Ur(.91,1,64).rotateX(-Math.PI/2),y),E=new Je(new ut(.95,.95,1,48,1,!0),new on({color:"#ffdb56",transparent:!0,opacity:.11,depthWrite:!1,side:dt})),v=new D,b=new D;S.add(T,E),S.visible=!1,a.add(S);let U=new Je(new Rn(3900,28,16),new yt({side:Ht,depthWrite:!1,uniforms:{dark:{value:0}},vertexShader:"varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;uniform float dark;void main(){
      vec3 d=normalize(dir);float t=smoothstep(-.10,.36,d.y);
      vec3 day=mix(vec3(.94,.86,.71),vec3(.15,.55,.80),t);
      float disk=smoothstep(.9991,.9995,dot(d,normalize(vec3(-1.,.68,-.45))));
      vec3 c=mix(day,vec3(1.,.95,.78),disk);
      gl_FragColor=vec4(mix(c,mix(vec3(.025,.044,.08),vec3(.006,.012,.03),t),dark),1.);
      #include <colorspace_fragment>
    }`}));u.add(U);let A=new Rt(new qn(1,0),new Pt({color:"#789e91",flatShading:!0}),64),P=new _t;for(let F=0;F<64;F++){let O=F*Math.PI/32,V=2100+Math.sin(F*19)*190;P.position.set(t.width/2+V*Math.cos(O),-49,t.height/2+V*Math.sin(O)),P.scale.set(265,140+80*Math.sin(F*4),300),P.rotation.y=F,P.updateMatrix(),A.setMatrixAt(F,P.matrix)}n.geo||u.add(A);let B=document.createElement("canvas");B.className="world-labels",i.after(B);let I=B.getContext("2d"),C=new D,k=new Map,W={plain:[],real:[]},H=null,de=!1,X=0,ie=()=>de&&!!H&&H.level>0,ue=0,be=null,Le=0,te=NaN,oe=NaN,pe=-1,Se=0,ce=0;function Re(){Se=innerWidth,ce=innerHeight,o.setSize(Se,ce,!1),B.width=Se,B.height=ce,l.aspect=Se/ce,l.updateProjectionMatrix()}function qe(F){(Se!==innerWidth||ce!==innerHeight)&&Re(),be=F,ue=0,g.begin(),H&&(H.begin(F),q());for(let se of k.values())se.used=0;let O=F.player,V=!Number.isFinite(te)||Math.hypot(O.x-te,O.y-oe)>36,ne=Math.atan2(Math.sin(O.a-Le),Math.cos(O.a-Le));Le=V?O.a:Le+ne*(1-Math.exp(-Math.max(0,F.dt)*8)),te=O.x,oe=O.y;let Y=s?0:70,Q=Math.round((O.x+Math.cos(Le)*Y)/2)*2,ge=Math.round((O.y+Math.sin(Le)*Y)/2)*2;x.target.position.set(Q,0,ge),x.position.set(Q-420,286,ge-189);let L=F.flightHeight;if(s){let ee=Math.max(195,Math.min(320,innerHeight/2.6))/(2*Math.tan(l.fov*Math.PI/360)),Ee=F.focus.x,ye=F.focus.y;l.position.set(Ee,ee+L,ye+ee*.095),n.geo?_.clearSight(Ee,ye,l.position,L+4):_.showAll(),l.lookAt(Ee,L,ye)}else{let se=Math.cos(Le),ee=Math.sin(Le),Ee=F.landing?1-kn.smoothstep(F.landing.distance,14,115):0,ye=(F.walking?30:45)+Ee*30,he=0,ke=0,Ke=0;if(ie()&&H.level>=8){let tt=Math.hypot(O.vx||0,O.vy||0);X=V?tt:X+(tt-X)*(1-Math.exp(-Math.max(0,F.dt)*2.6)),he=kn.clamp((tt-X)*.11,-5,9);let Oe=Math.max(0,tt-70)*9e-4,xt=F.time;ke=Oe*(Math.sin(xt*31)+.6*Math.sin(xt*53+1)),Ke=Oe*(Math.sin(xt*37+2)+.6*Math.sin(xt*61))}l.position.set(O.x-(ye+he)*se-(3+ke)*ee,L+10+ye*.29+Ee*33+Ke,O.y-(ye+he)*ee+(3+ke)*se),ie()?H.clearSight(O.x,O.y,l.position):_.clearSight(O.x,O.y,l.position,L+4,!0);let Ae=(F.walking?15:25)*(1-Ee),Ve=F.landing?j(F.landing.pad.x,F.landing.pad.y):L;l.lookAt(O.x+Ae*se,L+(F.walking?4:6.3)-Ee*(L-Ve)*.48,O.y+Ae*ee)}U.position.copy(l.position),U.material.uniforms.dark.value=F.dark,l.updateMatrixWorld(),I.clearRect(0,0,Se,ce),S.visible=!!F.landing,F.landing&&We(F.landing),pe!==F.dark&&(x.shadow.autoUpdate=F.dark<.99,pe=F.dark,f.copy(c).lerp(h,F.dark),d.color.copy(f),x.intensity=2.05-1.77*F.dark,p.intensity=1.4-.88*F.dark)}function We(F){let{pad:O,radius:V,inside:ne,stopped:Y}=F,Q=j(O.x,O.y)+.55,ge=ne&&Y?"#65f5a7":"#ffda42";y.color.set(ge),E.material.color.set(ge),S.position.set(O.x,Q,O.y),T.scale.set(V,1,V);let L=kn.clamp(F.distance*.2,12,54);if(E.scale.set(V,L,V),E.position.y=L/2,v.set(O.x,Q,O.y).project(l),b.set(O.x,Q+L,O.y).project(l),F.distance<62&&(C.set(be.player.x,Q,be.player.y).project(l),C.z>-1&&C.z<1&&v.z>-1&&v.z<1)){let he=(C.x+1)*Se/2,ke=(1-C.y)*ce/2;I.save(),I.beginPath(),I.moveTo(he,ke),I.lineTo((v.x+1)*Se/2,(1-v.y)*ce/2),I.setLineDash([4,4]),I.strokeStyle="#fff",I.lineWidth=2,I.stroke(),I.setLineDash([]),I.beginPath(),I.moveTo(he-7,ke),I.lineTo(he+7,ke),I.moveTo(he,ke-7),I.lineTo(he,ke+7),I.lineWidth=4,I.strokeStyle="#192027",I.stroke(),I.lineWidth=2,I.strokeStyle="#fff",I.stroke(),I.restore()}if(b.z>-1&&b.z<1&&Math.abs(b.x)<.96&&Math.abs(b.y)<.92){let he=(b.x+1)*Se/2,ke=(1-b.y)*ce/2;I.save(),I.strokeStyle=ge,I.lineWidth=2,v.z>-1&&v.z<1&&(I.beginPath(),I.moveTo(he,ke),I.lineTo((v.x+1)*Se/2,(1-v.y)*ce/2),I.stroke()),I.fillStyle="#172129",I.beginPath(),I.arc(he,ke,12,0,Math.PI*2),I.fill(),I.stroke(),I.fillStyle=ge,I.font="bold 16px monospace",I.textAlign="center",I.fillText("H",he,ke+5),I.restore()}I.save(),I.textAlign="center",I.font="bold 16px monospace";let se=O.name+" \xB7 "+F.remaining,ee=Math.max(I.measureText(se).width,I.measureText(F.instruction).width)+30,Ee=Se/2,ye=Math.max(14,ce*.065);I.fillStyle="rgba(14,23,29,.94)",I.fillRect(Ee-ee/2,ye,ee,56),I.fillStyle=ge,I.fillRect(Ee-ee/2,ye,3,56),I.fillText(se,Ee,ye+21),I.fillStyle="#fff",I.font="15px monospace",I.fillText(F.instruction,Ee,ye+43),ne&&Y&&(I.fillStyle=ge,I.fillRect(Ee-ee/2,ye+53,ee*F.progress,3)),I.restore()}function je(F,O,V,ne,Y,Q,ge,L){if(Q&&(ze=F),Math.hypot(O-be.player.x,V-be.player.y)>(s?650:1050))return;let se=ie(),ee=se&&!Q&&Math.hypot(O-be.player.x,V-be.player.y)>150,Ee=[F.body,F.art,F.bag,ge,L<1,se,ee].join(":");k.has(Ee)||k.set(Ee,{used:0,models:[]});let ye=k.get(Ee),he=ye.models[ye.used++];if(se){he||(he=Ml(F,ge,L<1,ee),a.add(he),ye.models.push(he));let Ke=Q?be.flightHeight:0,Ae=he.getObjectByName("rotor"),Ve=he.userData;L<1&&(Ve.shell.material.opacity=L),Ae&&(Ae.rotation.y=be.flying?be.time*28:0);let tt=ge||F.art==="viatura"?ge||be.siren:null;tt!==null&&(Ve.flags.uSiren.value=tt?1+Math.floor(be.time*8)%2:0),he.visible=!0,he.position.set(O,.02+Ke,V),he.rotation.y=-ne,H.car(he,O,V,ne,{player:Q,brake:Y,air:Ke,dt:be.dt,far:Math.hypot(O-be.player.x,V-be.player.y),length:F.img.width,width:F.img.height,slim:F.art==="moto"||F.art==="bike",boat:F.art==="barca"});return}if(!he){he=rd(F,ge),he.traverse(Ve=>{Ve.isMesh&&(Ve.castShadow=!0)});let Ke=new Je(new Er(1,20).rotateX(-Math.PI/2),new on({color:"#151927",transparent:!0,opacity:.23,depthWrite:!1}));Ke.scale.set(F.img.width*.53,1,F.img.height*.55),Ke.position.set(.8,-.23,.7),he.add(Ke),he.userData.contactShadow=Ke,L<1&&he.traverse(Ve=>{Ve.material&&(Ve.material=Ve.material.clone(),Ve.material.transparent=!0,Ve.material.depthWrite=!1)});let Ae=new Je(new ht(.35,.72,F.art==="moto"||F.art==="bike"?1.2:4.8),new on({color:"#ff4744"}));if(Ae.position.set(-F.img.width/2-.16,2.65,0),he.add(Ae),he.userData.brake=Ae,ge||F.art==="viatura"){let Ve=new Je(new ht(1.8,1.02,3.2),new on({color:"#ff4246"}));Ve.position.set(-1,8,1.7),he.add(Ve),he.userData.beacon=Ve}a.add(he),ye.models.push(he)}he.visible=!0,he.userData.contactShadow.visible=!(Q&&be.flying),L<1&&he.traverse(Ke=>{Ke.material?.transparent&&(Ke.material.opacity=L)}),he.userData.brake.visible=Y&&F.art!=="helicoptero"&&F.art!=="barca",he.userData.beacon&&(he.userData.beacon.visible=ge||be.siren,he.userData.beacon.material.color.set(Math.floor(be.time*8)%2?"#398cff":"#ff4149"));let ke=he.getObjectByName("rotor");ke&&(ke.rotation.y=be.flying?be.time*28:0),he.position.set(O,.34+(Q?be.flightHeight:0),V),he.rotation.y=-ne}function Qe(F,O,V,ne,Y,Q){let ge=ie(),L=ge?W.real:W.plain,se=L[ue++];se||(se=ge?wh():od(),L.push(se),a.add(se)),(ge?Rd:ad)(se,V,ne,Y,Q),se.visible=!0,se.position.set(F,.38,O),se.rotation.y=s?0:Math.PI/2-Le,ge&&(se.rotation.y=me(se,F,O),H.ground(F,O,0,4.4,4.4))}function me(F,O,V){let ne=F.userData,Y=O-(ne.x??O),Q=V-(ne.z??V),ge=Math.hypot(Y,Q);return ge>.02&&ge<6&&(ne.turn=Math.atan2(Y,Q)),ne.x=O,ne.z=V,ne.turn??(O*7+V)%6.28}function Te(F,O,V,ne,Y=14){I.font="bold "+Y+"px monospace",I.textAlign="center",I.lineWidth=3,I.strokeStyle="rgba(0,0,0,.8)",I.strokeText(F,O,V),I.fillStyle=ne,I.fillText(F,O,V)}function Pe(F,O,V,ne,Y=13){C.set(O,Y,V).project(l),C.z>=-1&&C.z<=1&&Te(F,(C.x+1)*Se/2,(1-C.y)*ce/2,ne)}function Be(F,O){let V=be.player,ne=F.x-V.x,Y=F.y-V.y;if(Math.hypot(ne,Y)<=40)return;let ge=s?Math.atan2(Y,ne):Math.atan2(-(Math.cos(Le)*ne+Math.sin(Le)*Y),-Math.sin(Le)*ne+Math.cos(Le)*Y);C.set(V.x,be.flightHeight+5,V.y).project(l);let L=Math.min(65,ce*.1);I.save(),I.translate((C.x+1)*Se/2+L*Math.cos(ge),(1-C.y)*ce/2+L*Math.sin(ge)),I.rotate(ge),I.imageSmoothingEnabled=!1,I.drawImage(O,-9,-9,18,18),I.restore()}function J(F,O){let V=ie();V||_.sync(F,O,be.dark);for(let ne of k.values())for(let Y=ne.used;Y<ne.models.length;Y++)ne.models[Y].visible=!1;for(let ne of[W.plain,W.real])for(let Y=ne===W.real===V?ue:0;Y<ne.length;Y++)ne[Y].visible=!1;if(g.finish(),V){let ne=be.player;H.render(Object.assign(be,{vx:ne.vx,vz:ne.vy}),F,O)}else o.setRenderTarget(null),o.render(a,l);be=null}let j=(F,O)=>ie()?H.height(F,O):_.height(F,O),le=1,_e=!0,De=9,Z=!1,N=0,Me=!1,ae=!1,ze=null;function z(F){H.setLevel(F),g.dress(F>0?H:null),S.userData.effect=!0,o.setPixelRatio(F>0?Math.min(window.devicePixelRatio,1.25):Math.min(window.devicePixelRatio,1.6)),Se=0,pe=-1}let xe=()=>[...ze?[Ml(ze,!1,!1),Ml(ze,!1,!0)]:[],wh(),...g.samples(H)];async function fe(){let F=++N,O=()=>F===N;if(!de){Z=!1,H&&(H.pace.run(!1),H.level&&z(0));return}if(!H||!H.prepared(le)){Z=!0,H?.pace.run(!1);try{if(await new Promise(V=>setTimeout(V,60)),!O()||(H??(H=bd({renderer:o,scene:a,camera:l,legacy:u,city:n,atlas:t,surface:e,lamps:r,fixtures:_.fixtures})),!await H.prepare(le,O,xe)||!O()))return}catch(V){console.error(V),O()&&(Z=!1,Me=!0);return}}Z=!1,z(le),H.pace.run(le>0)}function Ce(F){F!==de&&(de=F,Me=!1,fe())}function R(F){_e=!1,le=F,fe()}function M(F=9){_e=!0,De=F,le=Math.min(1,F),fe()}function q(){if(Z||!ie())return;let F=H.pace.take();if(!F)return;if(F==="subir"){_e&&le<De?(le++,fe()):H.pace.sharpen();return}if(F==="descer"&&!_e)return void(ae=!0);let O=F==="socorro"?le-3:le-1;if(O<1&&le<=1){Me=!0;return}le=Math.max(1,O),De=le,_e=!0,ae=!0,fe()}return i.addEventListener("webglcontextlost",()=>{de&&(Me=!0)}),{LEVELS:Sd,setRealistic:Ce,setLevel:R,setAuto:M,posts:(F,O)=>ie()?[...H.posts(F,O),...g.poles.filter(V=>Math.hypot(V[0]-F,V[1]-O)<24)]:[],smoke:F=>{ie()&&H.smoke(F)},stats:()=>H?.stats(),sharp(){H.pace.fix()},get level(){return de?le:0},get auto(){return _e},get busy(){return Z},get bare(){return ie()},get fps(){return H?.fps||0},get trying(){return de&&le>0&&(Z||!H?.pace.steady)},get gaveUp(){return Me},get dropped(){let F=ae;return ae=!1,F},get cruise(){return ie()&&!n.geo?150:0},setOverhead(F){s=F,l.fov=F?40:60,l.updateProjectionMatrix(),m()},begin:qe,finish:J,vehicle:je,person:Qe,props:g,direction:Be,worldText:Pe,announcement:F=>Te(F,Se/2,ce*.42,"#ffd23f",42),height:j,floatText:(F,O,V,ne)=>Pe(F,O,V,ne,15),show(F){i.hidden=B.hidden=!F}}}return zd(K_);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
