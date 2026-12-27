var BandeiraView=(()=>{var Ml=Object.defineProperty;var Id=Object.getOwnPropertyDescriptor;var Ld=Object.getOwnPropertyNames;var Dd=Object.prototype.hasOwnProperty;var Nd=(i,e)=>{for(var t in e)Ml(i,t,{get:e[t],enumerable:!0})},Ud=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Ld(e))!Dd.call(i,s)&&s!==t&&Ml(i,s,{get:()=>e[s],enumerable:!(n=Id(e,s))||n.enumerable});return i};var Fd=i=>Ud(Ml({},"__esModule",{value:!0}),i);var X_={};Nd(X_,{create:()=>W_});var du=0,nc=1,pu=2;var Wi=1,mu=2,Us=3,Ti=0,zt=1,dt=2,Xi=0,Fs=1,ic=2,sc=3,rc=4,qi=5;var Yi=100,gu=101,xu=102,vu=103,_u=104,zr=200,Pn=201,yu=202,Mu=203,Hr=204,kr=205,Su=206,bu=207,Eu=208,wu=209,Tu=210,Au=211,Ru=212,Cu=213,Pu=214,Uo=0,Fo=1,Oo=2,_s=3,Bo=4,zo=5,Ho=6,ko=7,xa=0,Iu=1,Lu=2,Xn=0,oc=1,ac=2,lc=3,cc=4,hc=5,uc=6,fc=7;var dc=300,Zi=301,Os=302,va=303,_a=304,_i=1e3,kn=1001,Go=1002,Ot=1003,Du=1004;var Gr=1005;var Rt=1006,ya=1007;var Kt=1008;var on=1009,pc=1010,mc=1011,Bs=1012,Ma=1013,Mn=1014,In=1015,dn=1016,Sa=1017,ba=1018,Ji=1020,gc=35902,xc=35899,vc=1021,_c=1022,zn=1023,ii=1026,ri=1027,$i=1028,Ea=1029,Ai=1030,wa=1031;var Ta=1033,Vr=33776,Wr=33777,Xr=33778,qr=33779,Aa=35840,Ra=35841,Ca=35842,Pa=35843,Ia=36196,La=37492,Da=37496,Na=37488,Ua=37489,Yr=37490,Fa=37491,Oa=37808,Ba=37809,za=37810,Ha=37811,ka=37812,Ga=37813,Va=37814,Wa=37815,Xa=37816,qa=37817,Ya=37818,Za=37819,Ja=37820,$a=37821,Ka=36492,ja=36494,Qa=36495,el=36283,tl=36284,Zr=36285,nl=36286;var lr=2300,Vo=2301,Do=2302,ql=2303,Yl=2400,Zl=2401,Jl=2402;var Nu=3200;var Jr=0,Uu=1,oi="",bt="srgb",cr="srgb-linear",hr="linear",Mt="srgb";var No=7680;var Fu=519,Ou=512,Bu=513,zu=514,yc=515,Hu=516,ku=517,Mc=518,Sc=519,bc=35044,ai=35048;var Ec="300 es",Tn=2e3,ys=2001;function Od(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Bd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gu(){let i=ur("canvas");return i.style.display="block",i}var Lh={},Ms=null;function fr(...i){let e="THREE."+i.shift();Ms?Ms("log",e,...i):console.log(e,...i)}function Vu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qe(...i){i=Vu(i);let e="THREE."+i.shift();if(Ms)Ms("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function et(...i){i=Vu(i);let e="THREE."+i.shift();if(Ms)Ms("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ir(...i){let e=i.join(" ");e in Lh||(Lh[e]=!0,Qe(...i))}function Wu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Xu={[Uo]:Uo,[Oo]:Ho,[Bo]:Bo,[_s]:zo,[Fo]:Fo,[Ho]:Oo,[ko]:ko,[zo]:_s},Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dh=1234567,sr=Math.PI/180,Ss=180/Math.PI;function li(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function wc(i,e){return(i%e+e)%e}function zd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Hd(i,e,t){return i!==e?(t-i)/(e-i):0}function rr(i,e,t){return(1-t)*i+t*e}function kd(i,e,t,n){return rr(i,e,1-Math.exp(-t*n))}function Gd(i,e=1){return e-Math.abs(wc(i,e*2)-e)}function Vd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Wd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Xd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function qd(i,e){return i+Math.random()*(e-i)}function Yd(i){return i*(.5-Math.random())}function Zd(i){i!==void 0&&(Dh=i);let e=Dh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jd(i){return i*sr}function $d(i){return i*Ss}function Kd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function jd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Tc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Qd(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:Qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function il(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ac(i,e){if(e.constructor===Float32Array)return i;let t=il(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Rc(i,e){if(e.constructor===Float32Array)return i;let t=il(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ri={DEG2RAD:sr,RAD2DEG:Ss,generateUUID:li,clamp:ft,euclideanModulo:wc,mapLinear:zd,inverseLerp:Hd,lerp:rr,damp:kd,pingpong:Gd,smoothstep:Vd,smootherstep:Wd,randInt:Xd,randFloat:qd,randFloatSpread:Yd,seededRandom:Zd,degToRad:Jd,radToDeg:$d,isPowerOfTwo:Kd,ceilPowerOfTwo:jd,floorPowerOfTwo:Tc,setQuaternionFromProperEuler:Qd,normalize:Rc,denormalize:Ac},Nc=class Nc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nc.prototype.isVector2=!0;var Me=Nc,vn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);g=Math.sin(g*_)/M,a=Math.sin(a*_)/M,l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+x*a}else{l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+x*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Uc=class Uc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sl.copy(this).projectOnVector(e),this.sub(Sl)}reflect(e){return this.sub(Sl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Uc.prototype.isVector3=!0;var D=Uc,Sl=new D,Nh=new vn,Fc=class Fc{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],_=s[1],M=s[4],y=s[7],T=s[2],w=s[5],v=s[8];return r[0]=o*x+a*_+l*T,r[3]=o*m+a*M+l*w,r[6]=o*g+a*y+l*v,r[1]=c*x+h*_+u*T,r[4]=c*m+h*M+u*w,r[7]=c*g+h*y+u*v,r[2]=f*x+d*_+p*T,r[5]=f*m+d*M+p*w,r[8]=f*g+d*y+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ir("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bl.makeScale(e,t)),this}rotate(e){return ir("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bl.makeRotation(-e)),this}translate(e,t){return ir("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Fc.prototype.isMatrix3=!0;var nt=Fc,bl=new nt,Uh=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fh=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ep(){let i={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===oi?hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cr]:{primaries:e,whitePoint:n,transfer:hr,toXYZ:Uh,fromXYZ:Fh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:Uh,fromXYZ:Fh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),i}var gt=ep();function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var es,Wo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{es===void 0&&(es=ur("canvas")),es.width=e.width,es.height=e.height;let s=es.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=es}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ni(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ni(t[n]/255)*255):t[n]=ni(t[n]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tp=0,bs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(El(s[o].image)):r.push(El(s[o]))}else r=El(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function El(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}var np=0,wl=new D,un=class i extends Gn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=kn,s=kn,r=Rt,o=Kt,a=zn,l=on,c=i.DEFAULT_ANISOTROPY,h=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=li(),this.name="",this.source=new bs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wl).x}get height(){return this.source.getSize(wl).y}get depth(){return this.source.getSize(wl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _i:e.x=e.x-Math.floor(e.x);break;case kn:e.x=e.x<0?0:1;break;case Go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _i:e.y=e.y-Math.floor(e.y);break;case kn:e.y=e.y<0?0:1;break;case Go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=dc;un.DEFAULT_ANISOTROPY=1;var Oc=class Oc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(d+1)/2,T=(g+1)/2,w=(h+f)/4,v=(u+x)/4,S=(p+m)/4;return M>y&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=v/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=S/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Oc.prototype.isVector4=!0;var lt=Oc,Xo=class extends Gn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new un({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Rt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new bs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qt=class extends Xo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Es=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},dr=class extends qt{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Es(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},qo=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ga=class ga{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ga().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ts.setFromMatrixColumn(e,0).length(),r=1/ts.setFromMatrixColumn(e,1).length(),o=1/ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ip,e,sp)}lookAt(e,t,n){let s=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),pi.crossVectors(n,pn),pi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),pi.crossVectors(n,pn)),pi.normalize(),oo.crossVectors(pn,pi),s[0]=pi.x,s[4]=oo.x,s[8]=pn.x,s[1]=pi.y,s[5]=oo.y,s[9]=pn.y,s[2]=pi.z,s[6]=oo.z,s[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],_=n[3],M=n[7],y=n[11],T=n[15],w=s[0],v=s[4],S=s[8],I=s[12],R=s[1],N=s[5],U=s[9],L=s[13],P=s[2],B=s[6],q=s[10],k=s[14],se=s[3],W=s[7],ae=s[11],K=s[15];return r[0]=o*w+a*R+l*P+c*se,r[4]=o*v+a*N+l*B+c*W,r[8]=o*S+a*U+l*q+c*ae,r[12]=o*I+a*L+l*k+c*K,r[1]=h*w+u*R+f*P+d*se,r[5]=h*v+u*N+f*B+d*W,r[9]=h*S+u*U+f*q+d*ae,r[13]=h*I+u*L+f*k+d*K,r[2]=p*w+x*R+m*P+g*se,r[6]=p*v+x*N+m*B+g*W,r[10]=p*S+x*U+m*q+g*ae,r[14]=p*I+x*L+m*k+g*K,r[3]=_*w+M*R+y*P+T*se,r[7]=_*v+M*N+y*B+T*W,r[11]=_*S+M*U+y*q+T*ae,r[15]=_*I+M*L+y*k+T*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],_=l*d-c*f,M=a*d-c*u,y=a*f-l*u,T=o*d-c*h,w=o*f-l*h,v=o*u-a*h;return t*(x*_-m*M+g*y)-n*(p*_-m*T+g*w)+s*(p*M-x*T+g*v)-r*(p*y-x*w+m*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],_=t*a-n*o,M=t*l-s*o,y=t*c-r*o,T=n*l-s*a,w=n*c-r*a,v=s*c-r*l,S=h*x-u*p,I=h*m-f*p,R=h*g-d*p,N=u*m-f*x,U=u*g-d*x,L=f*g-d*m,P=_*L-M*U+y*N+T*R-w*I+v*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/P;return e[0]=(a*L-l*U+c*N)*B,e[1]=(s*U-n*L-r*N)*B,e[2]=(x*v-m*w+g*T)*B,e[3]=(f*w-u*v-d*T)*B,e[4]=(l*R-o*L-c*I)*B,e[5]=(t*L-s*R+r*I)*B,e[6]=(m*y-p*v-g*M)*B,e[7]=(h*v-f*y+d*M)*B,e[8]=(o*U-a*R+c*S)*B,e[9]=(n*R-t*U-r*S)*B,e[10]=(p*w-x*y+g*_)*B,e[11]=(u*y-h*w-d*_)*B,e[12]=(a*I-o*N-l*S)*B,e[13]=(t*N-n*I+s*S)*B,e[14]=(x*M-p*T-m*_)*B,e[15]=(h*T-u*M+f*_)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,x=o*h,m=o*u,g=a*u,_=l*c,M=l*h,y=l*u,T=n.x,w=n.y,v=n.z;return s[0]=(1-(x+g))*T,s[1]=(d+y)*T,s[2]=(p-M)*T,s[3]=0,s[4]=(d-y)*w,s[5]=(1-(f+g))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(p+M)*v,s[9]=(m-_)*v,s[10]=(1-(f+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ts.set(s[0],s[1],s[2]).length(),a=ts.set(s[4],s[5],s[6]).length(),l=ts.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Nn.copy(this);let c=1/o,h=1/a,u=1/l;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=u,Nn.elements[9]*=u,Nn.elements[10]*=u,t.setFromRotationMatrix(Nn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Tn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Tn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ys)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Tn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Tn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===ys)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ga.prototype.isMatrix4=!0;var tt=ga,ts=new D,Nn=new tt,ip=new D(0,0,0),sp=new D(1,1,1),pi=new D,oo=new D,pn=new D,Oh=new tt,Bh=new vn,Vn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Oh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Oh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bh.setFromEuler(this),this.setFromQuaternion(Bh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var pr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rp=0,zh=new D,ns=new vn,$n=new tt,ao=new D,Ys=new D,op=new D,ap=new vn,Hh=new D(1,0,0),kh=new D(0,1,0),Gh=new D(0,0,1),Vh={type:"added"},lp={type:"removed"},is={type:"childadded",child:null},Tl={type:"childremoved",child:null},vt=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new Vn,n=new vn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new nt}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.multiply(ns),this}rotateOnWorldAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.premultiply(ns),this}rotateX(e){return this.rotateOnAxis(Hh,e)}rotateY(e){return this.rotateOnAxis(kh,e)}rotateZ(e){return this.rotateOnAxis(Gh,e)}translateOnAxis(e,t){return zh.copy(e).applyQuaternion(this.quaternion),this.position.add(zh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hh,e)}translateY(e){return this.translateOnAxis(kh,e)}translateZ(e){return this.translateOnAxis(Gh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ao.copy(e):ao.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Ys,ao,this.up):$n.lookAt(ao,Ys,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),ns.setFromRotationMatrix($n),this.quaternion.premultiply(ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vh),is.child=e,this.dispatchEvent(is),is.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lp),Tl.child=e,this.dispatchEvent(Tl),Tl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$n.multiply(e.parent.matrixWorld)),e.applyMatrix4($n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vh),is.child=e,this.dispatchEvent(is),is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,e,op),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,ap,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};vt.DEFAULT_UP=new D(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dt=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},cp={type:"move"},ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},lo={h:0,s:0,l:0};function Al(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=gt.workingColorSpace){if(e=wc(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Al(o,r,e+1/3),this.g=Al(o,r,e),this.b=Al(o,r,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=bt){function n(r){r!==void 0&&parseFloat(r)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=qu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return gt.workingToColorSpace(sn.copy(this),e),Math.round(ft(sn.r*255,0,255))*65536+Math.round(ft(sn.g*255,0,255))*256+Math.round(ft(sn.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(sn.copy(this),t);let n=sn.r,s=sn.g,r=sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=bt){gt.workingToColorSpace(sn.copy(this),e);let t=sn.r,n=sn.g,s=sn.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(lo);let n=rr(mi.h,lo.h,t),s=rr(mi.s,lo.s,t),r=rr(mi.l,lo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Oe;Oe.NAMES=qu;var mr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Oe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},si=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Un=new D,Kn=new D,Rl=new D,jn=new D,ss=new D,rs=new D,Wh=new D,Cl=new D,Pl=new D,Il=new D,Ll=new lt,Dl=new lt,Nl=new lt,ti=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Un.subVectors(e,t),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Un.subVectors(s,t),Kn.subVectors(n,t),Rl.subVectors(e,t);let o=Un.dot(Un),a=Un.dot(Kn),l=Un.dot(Rl),c=Kn.dot(Kn),h=Kn.dot(Rl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,jn.x),l.addScaledVector(o,jn.y),l.addScaledVector(a,jn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ll.setScalar(0),Dl.setScalar(0),Nl.setScalar(0),Ll.fromBufferAttribute(e,t),Dl.fromBufferAttribute(e,n),Nl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ll,r.x),o.addScaledVector(Dl,r.y),o.addScaledVector(Nl,r.z),o}static isFrontFacing(e,t,n,s){return Un.subVectors(n,t),Kn.subVectors(e,t),Un.cross(Kn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Un.cross(Kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ss.subVectors(s,n),rs.subVectors(r,n),Cl.subVectors(e,n);let l=ss.dot(Cl),c=rs.dot(Cl);if(l<=0&&c<=0)return t.copy(n);Pl.subVectors(e,s);let h=ss.dot(Pl),u=rs.dot(Pl);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(ss,o);Il.subVectors(e,r);let d=ss.dot(Il),p=rs.dot(Il);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(rs,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Wh.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(Wh,a);let g=1/(m+x+f);return o=x*g,a=f*g,t.copy(n).addScaledVector(ss,o).addScaledVector(rs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},An=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Fn):Fn.fromBufferAttribute(r,o),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),co.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),co.copy(n.boundingBox)),co.applyMatrix4(e.matrixWorld),this.union(co)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zs),ho.subVectors(this.max,Zs),os.subVectors(e.a,Zs),as.subVectors(e.b,Zs),ls.subVectors(e.c,Zs),gi.subVectors(as,os),xi.subVectors(ls,as),Di.subVectors(os,ls);let t=[0,-gi.z,gi.y,0,-xi.z,xi.y,0,-Di.z,Di.y,gi.z,0,-gi.x,xi.z,0,-xi.x,Di.z,0,-Di.x,-gi.y,gi.x,0,-xi.y,xi.x,0,-Di.y,Di.x,0];return!Ul(t,os,as,ls,ho)||(t=[1,0,0,0,1,0,0,0,1],!Ul(t,os,as,ls,ho))?!1:(uo.crossVectors(gi,xi),t=[uo.x,uo.y,uo.z],Ul(t,os,as,ls,ho))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qn=[new D,new D,new D,new D,new D,new D,new D,new D],Fn=new D,co=new An,os=new D,as=new D,ls=new D,gi=new D,xi=new D,Di=new D,Zs=new D,ho=new D,uo=new D,Ni=new D;function Ul(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ni.fromArray(i,r);let a=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),l=e.dot(Ni),c=t.dot(Ni),h=n.dot(Ni);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ut=new D,fo=new Me,hp=0,Ft=class extends Gn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bc,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=e!==void 0?il(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fo.fromBufferAttribute(this,t),fo.applyMatrix3(e),this.setXY(t,fo.x,fo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ac(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Rc(e,this.array)}};var gr=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xr=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var He=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},up=new An,Js=new D,Fl=new D,yi=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):up.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Js.subVectors(e,this.center);let t=Js.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Js,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Js.copy(e.center).add(Fl)),this.expandByPoint(Js.copy(e.center).sub(Fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},fp=0,wn=new tt,Ol=new vt,cs=new D,mn=new An,$s=new An,Xt=new D,ot=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Od(e)?xr:gr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return Ol.lookAt(e),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new He(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];$s.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(mn.min,$s.min),mn.expandByPoint(Xt),Xt.addVectors(mn.max,$s.max),mn.expandByPoint(Xt)):(mn.expandByPoint($s.min),mn.expandByPoint($s.max))}mn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Xt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Xt.fromBufferAttribute(a,c),l&&(cs.fromBufferAttribute(e,c),Xt.add(cs)),s=Math.max(s,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ft(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new D,l[I]=new D;let h=new D,u=new D,f=new D,d=new Me,p=new Me,x=new Me,m=new D,g=new D;function _(I,R,N){c[I]=c[R]=c[N]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,N),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,N),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let U=1/(p.x*x.y-x.x*p.y);isFinite(U)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(U),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(U),a[I].add(m),a[R].add(m),a[N].add(m),l[I].add(g),l[R].add(g),l[N].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let I=0,R=M.length;I<R;++I){let N=M[I],U=N.start,L=N.count;for(let P=U,B=U+L;P<B;P+=3)_(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let y=new D,T=new D,w=new D,v=new D;function S(I){w.fromBufferAttribute(s,I),v.copy(w);let R=a[I];y.copy(R),y.sub(w.multiplyScalar(w.dot(R))).normalize(),T.crossVectors(v,R);let U=T.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,U)}for(let I=0,R=n.count;I<R;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new Ft(f,h,u)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},vr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bc,this.updateRanges=[],this.version=0,this.uuid=li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Xh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Xh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Xh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=li()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var hn=new D,Ts=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?il(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){fr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){fr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ac(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Rc(e,this.data.array)}},Bl=new D,dp=new D,pp=new nt,gn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Bl.subVectors(n,t).cross(dp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Bl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pp.getNormalMatrix(e),s=this.coplanarPoint(Bl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},mp=0,On=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=li(),this.name="",this.type="Material",this.blending=Fs,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hr,this.blendDst=kr,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=No,this.stencilZFail=No,this.stencilZPass=No,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new gn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},As=class extends On{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hs,Ks=new D,us=new D,fs=new D,ds=new Me,js=new Me,Yu=new tt,po=new D,Qs=new D,mo=new D,qh=new Me,zl=new Me,Yh=new Me,_r=class extends vt{constructor(e=new As){if(super(),this.isSprite=!0,this.type="Sprite",hs===void 0){hs=new ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vr(t,5);hs.setIndex([0,1,2,0,2,3]),hs.setAttribute("position",new Ts(n,3,0,!1)),hs.setAttribute("uv",new Ts(n,2,3,!1))}this.geometry=hs,this.material=e,this.center=new Me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&et('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),us.setFromMatrixScale(this.matrixWorld),Yu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&us.multiplyScalar(-fs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;go(po.set(-.5,-.5,0),fs,o,us,s,r),go(Qs.set(.5,-.5,0),fs,o,us,s,r),go(mo.set(.5,.5,0),fs,o,us,s,r),qh.set(0,0),zl.set(1,0),Yh.set(1,1);let a=e.ray.intersectTriangle(po,Qs,mo,!1,Ks);if(a===null&&(go(Qs.set(-.5,.5,0),fs,o,us,s,r),zl.set(0,1),a=e.ray.intersectTriangle(po,mo,Qs,!1,Ks),a===null))return;let l=e.ray.origin.distanceTo(Ks);l<e.near||l>e.far||t.push({distance:l,point:Ks.clone(),uv:ti.getInterpolation(Ks,po,Qs,mo,qh,zl,Yh,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function go(i,e,t,n,s,r){ds.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(js.x=r*ds.x-s*ds.y,js.y=s*ds.x+r*ds.y):js.copy(ds),i.copy(e),i.x+=js.x,i.y+=js.y,i.applyMatrix4(Yu)}var ei=new D,Hl=new D,xo=new D,vo=new D,Yo=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Hl.copy(e).add(t).multiplyScalar(.5),xo.copy(t).sub(e).normalize(),vo.copy(this.origin).sub(Hl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(xo),a=vo.dot(this.direction),l=-vo.dot(xo),c=vo.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Hl).addScaledVector(xo,f),d}intersectSphere(e,t){if(e.radius<0)return null;ei.subVectors(e.center,this.origin);let n=ei.dot(this.direction),s=ei.dot(ei)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=n.x-o.x,_=n.y-o.y,M=n.z-o.z,y=Math.abs(l),T=Math.abs(c),w=Math.abs(h),v,S,I,R,N,U,L,P,B,q,k,se;if(y>=T&&y>=w?(I=l,U=u,B=p,se=g,l>=0?(v=c,S=h,R=f,N=d,L=x,P=m,q=_,k=M):(v=h,S=c,R=d,N=f,L=m,P=x,q=M,k=_)):T>=w?(I=c,U=f,B=x,se=_,c>=0?(v=h,S=l,R=d,N=u,L=m,P=p,q=M,k=g):(v=l,S=h,R=u,N=d,L=p,P=m,q=g,k=M)):(I=h,U=d,B=m,se=M,h>=0?(v=l,S=c,R=u,N=f,L=p,P=x,q=g,k=_):(v=c,S=l,R=f,N=u,L=x,P=p,q=_,k=g)),I===0)return null;let W=v/I,ae=S/I,K=1/I,be=R-W*U,ze=N-ae*U,J=L-W*B,te=P-ae*B,re=q-W*se,_e=k-ae*se,ue=re*te-_e*J,we=be*_e-ze*re,le=J*ze-te*be;if(s){if(ue<0||we<0||le<0)return null}else if((ue<0||we<0||le<0)&&(ue>0||we>0||le>0))return null;let Se=ue+we+le;if(Se===0)return null;let Ne=K*(ue*U+we*B+le*se);return(Se>0?Ne<0:Ne>0)?null:this.at(Ne/Se,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rn=class extends On{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zh=new tt,Ui=new Yo,_o=new yi,Jh=new D,yo=new D,Mo=new D,So=new D,kl=new D,bo=new D,$h=new D,Eo=new D,$e=class extends vt{constructor(e=new ot,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){bo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(kl.fromBufferAttribute(u,e),o?bo.addScaledVector(kl,h):bo.addScaledVector(kl.sub(t),h))}t.add(bo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(r),Ui.copy(e.ray).recast(e.near),!(_o.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(_o,Jh)===null||Ui.origin.distanceToSquared(Jh)>(e.far-e.near)**2))&&(Zh.copy(r).invert(),Ui.copy(e.ray).applyMatrix4(Zh),!(n.boundingBox!==null&&Ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ui)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,T=M;y<T;y+=3){let w=a.getX(y),v=a.getX(y+1),S=a.getX(y+2);s=wo(this,g,e,n,c,h,u,w,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let _=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=wo(this,o,e,n,c,h,u,_,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,T=M;y<T;y+=3){let w=y,v=y+1,S=y+2;s=wo(this,g,e,n,c,h,u,w,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let _=m,M=m+1,y=m+2;s=wo(this,o,e,n,c,h,u,_,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function gp(i,e,t,n,s,r,o,a){let l;if(e.side===zt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ti,a),l===null)return null;Eo.copy(a),Eo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Eo);return c<t.near||c>t.far?null:{distance:c,point:Eo.clone(),object:i}}function wo(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,yo),i.getVertexPosition(l,Mo),i.getVertexPosition(c,So);let h=gp(i,e,t,n,yo,Mo,So,$h);if(h){let u=new D;ti.getBarycoord($h,yo,Mo,So,u),s&&(h.uv=ti.getInterpolatedAttribute(s,a,l,c,u,new Me)),r&&(h.uv1=ti.getInterpolatedAttribute(r,a,l,c,u,new Me)),o&&(h.normal=ti.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};ti.getNormal(yo,Mo,So,f.normal),h.face=f,h.barycoord=u}return h}var Mi=class extends un{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Ot,h=Ot,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fn=class extends Ft{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ps=new tt,Kh=new tt,To=[],jh=new An,xp=new tt,er=new $e,tr=new yi,Ct=class extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ps),jh.copy(e.boundingBox).applyMatrix4(ps),this.boundingBox.union(jh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ps),tr.copy(e.boundingSphere).applyMatrix4(ps),this.boundingSphere.union(tr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(er.geometry=this.geometry,er.material=this.material,er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tr.copy(this.boundingSphere),tr.applyMatrix4(n),e.ray.intersectsSphere(tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ps),Kh.multiplyMatrices(n,ps),er.matrixWorld=Kh,er.raycast(e,To);for(let o=0,a=To.length;o<a;o++){let l=To[o];l.instanceId=r,l.object=this,t.push(l)}To.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mi(new Float32Array(s*this.count),s,this.count,$i,In));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Fi=new yi,vp=new Me(.5,.5),Ao=new D,Si=class{constructor(e=new gn,t=new gn,n=new gn,s=new gn,r=new gn,o=new gn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],_=r[12],M=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-o,d-h,g-p,T-_).normalize(),s[1].setComponents(c+o,d+h,g+p,T+_).normalize(),s[2].setComponents(c+a,d+u,g+x,T+M).normalize(),s[3].setComponents(c-a,d-u,g-x,T-M).normalize(),n)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,d-f,g-m,T-y).normalize();else if(s[4].setComponents(c-l,d-f,g-m,T-y).normalize(),t===Tn)s[5].setComponents(c+l,d+f,g+m,T+y).normalize();else if(t===ys)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(e){Fi.center.set(0,0,0);let t=vp.distanceTo(e.center);return Fi.radius=.7071067811865476+t,Fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ao.x=s.normal.x>0?e.max.x:e.min.x,Ao.y=s.normal.y>0?e.max.y:e.min.y,Ao.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ao)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qh=new tt,Zo=class i{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Qh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Si),n[s].setFromProjectionMatrix(Qh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Si),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var yr=class extends un{constructor(e=[],t=Zi,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yt=class extends un{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bn=class extends un{constructor(e,t,n=Mn,s,r,o,a=Ot,l=Ot,c,h=ii,u=1){if(h!==ii&&h!==ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Mr=class extends Bn{constructor(e,t=Mn,n=Zi,s,r,o=Ot,a=Ot,l,c=ii){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Sr=class extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ct=class i extends ot{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(u,2));function p(x,m,g,_,M,y,T,w,v,S,I){let R=y/v,N=T/S,U=y/2,L=T/2,P=w/2,B=v+1,q=S+1,k=0,se=0,W=new D;for(let ae=0;ae<q;ae++){let K=ae*N-L;for(let be=0;be<B;be++){let ze=be*R-U;W[x]=ze*_,W[m]=K*M,W[g]=P,c.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[g]=w>0?1:-1,h.push(W.x,W.y,W.z),u.push(be/v),u.push(1-ae/S),k+=1}}for(let ae=0;ae<S;ae++)for(let K=0;K<v;K++){let be=f+K+B*ae,ze=f+K+B*(ae+1),J=f+(K+1)+B*(ae+1),te=f+(K+1)+B*ae;l.push(be,ze,te),l.push(ze,J,te),se+=6}a.addGroup(d,se,I),d+=se,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Rs=class i extends ot{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,p=n*2+r,x=s+1,m=new D,g=new D;for(let _=0;_<=p;_++){let M=0,y=0,T=0,w=0;if(_<=n){let I=_/n,R=I*Math.PI/2;y=-h-e*Math.cos(R),T=e*Math.sin(R),w=-e*Math.cos(R),M=I*u}else if(_<=n+r){let I=(_-n)/r;y=-h+I*t,T=e,w=0,M=u+I*f}else{let I=(_-n-r)/n,R=I*Math.PI/2;y=h+e*Math.sin(R),T=e*Math.cos(R),w=e*Math.sin(R),M=u+f+I*u}let v=Math.max(0,Math.min(1,M/d)),S=0;_===0?S=.5/s:_===p&&(S=-.5/s);for(let I=0;I<=s;I++){let R=I/s,N=R*Math.PI*2,U=Math.sin(N),L=Math.cos(N);g.x=-T*L,g.y=y,g.z=T*U,a.push(g.x,g.y,g.z),m.set(-T*L,w,T*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+S,v)}if(_>0){let I=(_-1)*x;for(let R=0;R<s;R++){let N=I+R,U=I+R+1,L=_*x+R,P=_*x+R+1;o.push(N,U,L),o.push(U,P,L)}}}this.setIndex(o),this.setAttribute("position",new He(a,3)),this.setAttribute("normal",new He(l,3)),this.setAttribute("uv",new He(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},br=class i extends ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new D,h=new Me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new He(o,3)),this.setAttribute("normal",new He(a,3)),this.setAttribute("uv",new He(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ut=class i extends ot{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],m=n/2,g=0;_(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(f,3)),this.setAttribute("uv",new He(d,2));function _(){let y=new D,T=new D,w=0,v=(t-e)/n;for(let S=0;S<=r;S++){let I=[],R=S/r,N=R*(t-e)+e;for(let U=0;U<=s;U++){let L=U/s,P=L*l+a,B=Math.sin(P),q=Math.cos(P);T.x=N*B,T.y=-R*n+m,T.z=N*q,u.push(T.x,T.y,T.z),y.set(B,v,q).normalize(),f.push(y.x,y.y,y.z),d.push(L,1-R),I.push(p++)}x.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let R=x[I][S],N=x[I+1][S],U=x[I+1][S+1],L=x[I][S+1];(e>0||I!==0)&&(h.push(R,N,L),w+=3),(t>0||I!==r-1)&&(h.push(N,U,L),w+=3)}c.addGroup(g,w,0),g+=w}function M(y){let T=p,w=new Me,v=new D,S=0,I=y===!0?e:t,R=y===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),p++;let N=p;for(let U=0;U<=s;U++){let P=U/s*l+a,B=Math.cos(P),q=Math.sin(P);v.x=I*q,v.y=m*R,v.z=I*B,u.push(v.x,v.y,v.z),f.push(0,R,0),w.x=B*.5+.5,w.y=q*.5*R+.5,d.push(w.x,w.y),p++}for(let U=0;U<s;U++){let L=T+U,P=N+U;y===!0?h.push(P,P+1,L):h.push(P+1,P,L),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Cs=class i extends ut{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Jo=class i extends ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new He(r,3)),this.setAttribute("normal",new He(r.slice(),3)),this.setAttribute("uv",new He(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new D,y=new D,T=new D;for(let w=0;w<t.length;w+=3)d(t[w+0],M),d(t[w+1],y),d(t[w+2],T),l(M,y,T,_)}function l(_,M,y,T){let w=T+1,v=[];for(let S=0;S<=w;S++){v[S]=[];let I=_.clone().lerp(y,S/w),R=M.clone().lerp(y,S/w),N=w-S;for(let U=0;U<=N;U++)U===0&&S===w?v[S][U]=I:v[S][U]=I.clone().lerp(R,U/N)}for(let S=0;S<w;S++)for(let I=0;I<2*(w-S)-1;I++){let R=Math.floor(I/2);I%2===0?(f(v[S][R+1]),f(v[S+1][R]),f(v[S][R])):(f(v[S][R+1]),f(v[S+1][R+1]),f(v[S+1][R]))}}function c(_){let M=new D;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let _=new D;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=m(_)/2/Math.PI+.5,T=g(_)/Math.PI+.5;o.push(y,1-T)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){let M=o[_+0],y=o[_+2],T=o[_+4],w=Math.max(M,y,T),v=Math.min(M,y,T);w>.9&&v<.1&&(M<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,M){let y=_*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function p(){let _=new D,M=new D,y=new D,T=new D,w=new Me,v=new Me,S=new Me;for(let I=0,R=0;I<r.length;I+=9,R+=6){_.set(r[I+0],r[I+1],r[I+2]),M.set(r[I+3],r[I+4],r[I+5]),y.set(r[I+6],r[I+7],r[I+8]),w.set(o[R+0],o[R+1]),v.set(o[R+2],o[R+3]),S.set(o[R+4],o[R+5]),T.copy(_).add(M).add(y).divideScalar(3);let N=m(T);x(w,R+0,_,N),x(v,R+2,M,N),x(S,R+4,y,N)}}function x(_,M,y,T){T<0&&_.x===1&&(o[M]=_.x-1),y.x===0&&y.z===0&&(o[M]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var _n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Me:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new tt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ft(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ft(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ps=class extends _n{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$o=class extends Ps{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Cc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var eu=new D,tu=new D,Gl=new Cc,Vl=new Cc,Wl=new Cc,Is=class extends _n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(tu.subVectors(s[0],s[1]).add(s[0]),c=tu);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(eu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=eu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Gl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,m),Vl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,m),Wl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Gl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Vl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Wl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Gl.calc(l),Vl.calc(l),Wl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function nu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function _p(i,e){let t=1-i;return t*t*e}function yp(i,e){return 2*(1-i)*i*e}function Mp(i,e){return i*i*e}function or(i,e,t,n){return _p(i,e)+yp(i,t)+Mp(i,n)}function Sp(i,e){let t=1-i;return t*t*t*e}function bp(i,e){let t=1-i;return 3*t*t*i*e}function Ep(i,e){return 3*(1-i)*i*i*e}function wp(i,e){return i*i*i*e}function ar(i,e,t,n,s){return Sp(i,e)+bp(i,t)+Ep(i,n)+wp(i,s)}var Er=class extends _n{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ar(e,s.x,r.x,o.x,a.x),ar(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ko=class extends _n{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ar(e,s.x,r.x,o.x,a.x),ar(e,s.y,r.y,o.y,a.y),ar(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wr=class extends _n{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jo=class extends _n{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tr=class extends _n{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(or(e,s.x,r.x,o.x),or(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ar=class extends _n{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(or(e,s.x,r.x,o.x),or(e,s.y,r.y,o.y),or(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rr=class extends _n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(nu(a,l.x,c.x,h.x,u.x),nu(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},Qo=Object.freeze({__proto__:null,ArcCurve:$o,CatmullRomCurve3:Is,CubicBezierCurve:Er,CubicBezierCurve3:Ko,EllipseCurve:Ps,LineCurve:wr,LineCurve3:jo,QuadraticBezierCurve:Tr,QuadraticBezierCurve3:Ar,SplineCurve:Rr}),ea=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Qo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Cr=class extends ea{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new wr(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Tr(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Er(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Rr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Ps(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ls=class extends Cr{constructor(e){super(e),this.uuid=li(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Cr().fromJSON(s))}return this}};function Tp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Zu(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Ip(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Pr(r,o,t,a,l,c,0),o}function Zu(i,e,t,n,s){let r;if(s===Gp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=iu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=iu(o/n|0,i[o],i[o+1],r);return r&&Ds(r,r.next)&&(Lr(r),r=r.next),r}function Oi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ds(t,t.next)||Lt(t.prev,t,t.next)===0)){if(Lr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Pr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Fp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Rp(i,n,s,r):Ap(i)){e.push(l.i,i.i,c.i),Lr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Cp(Oi(i),e),Pr(i,e,t,n,s,r,2)):o===2&&Pp(i,e,t,n,s,r):Pr(Oi(i),e,t,n,s,r,1);break}}}function Ap(i){let e=i.prev,t=i,n=i.next;if(Lt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&nr(s,a,r,l,o,c,p.x,p.y)&&Lt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Rp(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Lt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),x=Math.max(a,l,c),m=Math.max(h,u,f),g=$l(d,p,e,t,n),_=$l(x,m,e,t,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=g&&y&&y.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&nr(a,h,l,u,c,f,M.x,M.y)&&Lt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&nr(a,h,l,u,c,f,y.x,y.y)&&Lt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&nr(a,h,l,u,c,f,M.x,M.y)&&Lt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&nr(a,h,l,u,c,f,y.x,y.y)&&Lt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Cp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ds(n,s)&&$u(n,t,t.next,s)&&Ir(n,s)&&Ir(s,n)&&(e.push(n.i,t.i,s.i),Lr(t),Lr(t.next),t=i=s),t=t.next}while(t!==i);return Oi(t)}function Pp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&zp(o,a)){let l=Ku(o,a);o=Oi(o,o.next),l=Oi(l,l.next),Pr(o,e,t,n,s,r,0),Pr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ip(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Zu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Bp(c))}s.sort(Lp);for(let r=0;r<s.length;r++)t=Dp(s[r],t);return t}function Lp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Dp(i,e){let t=Np(i,e);if(!t)return e;let n=Ku(t,i);return Oi(n,n.next),Oi(t,t.next)}function Np(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Ds(i,t))return t;do{if(Ds(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ju(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Ir(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Up(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Up(i,e){return Lt(i.prev,i,e.prev)<0&&Lt(e.next,i,i.next)<0}function Fp(i,e,t,n){let s=i;do s.z===0&&(s.z=$l(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Op(s)}function Op(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function $l(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Bp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ju(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function nr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Ju(i,e,t,n,s,r,o,a)}function zp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Hp(i,e)&&(Ir(i,e)&&Ir(e,i)&&kp(i,e)&&(Lt(i.prev,i,e.prev)||Lt(i,e.prev,e))||Ds(i,e)&&Lt(i.prev,i,i.next)>0&&Lt(e.prev,e,e.next)>0)}function Lt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ds(i,e){return i.x===e.x&&i.y===e.y}function $u(i,e,t,n){let s=Co(Lt(i,e,t)),r=Co(Lt(i,e,n)),o=Co(Lt(t,n,i)),a=Co(Lt(t,n,e));return!!(s!==r&&o!==a||s===0&&Ro(i,t,e)||r===0&&Ro(i,n,e)||o===0&&Ro(t,i,n)||a===0&&Ro(t,e,n))}function Ro(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Co(i){return i>0?1:i<0?-1:0}function Hp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&$u(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ir(i,e){return Lt(i.prev,i,i.next)<0?Lt(i,e,i.next)>=0&&Lt(i,i.prev,e)>=0:Lt(i,e,i.prev)<0||Lt(i,i.next,e)<0}function kp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ku(i,e){let t=Kl(i.i,i.x,i.y),n=Kl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function iu(i,e,t,n){let s=Kl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Lr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var jl=class{static triangulate(e,t,n=2){return Tp(e,t,n)}},xn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];su(e),ru(n,e);let o=e.length;t.forEach(su);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,ru(n,t[l]);let a=jl.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function su(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ru(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Dr=class i extends ot{constructor(e=new Ls([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new He(s,3)),this.setAttribute("uv",new He(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Vp,M,y=!1,T,w,v,S;if(g){M=g.getSpacedPoints(h),y=!0,f=!1;let j=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,j),w=new D,v=new D,S=new D}f||(m=0,d=0,p=0,x=0);let I=a.extractPoints(c),R=I.shape,N=I.holes;if(!xn.isClockWise(R)){R=R.reverse();for(let j=0,me=N.length;j<me;j++){let Ee=N[j];xn.isClockWise(Ee)&&(N[j]=Ee.reverse())}}function L(j){let Ee=10000000000000001e-36,Ce=j[0];for(let G=1;G<=j.length;G++){let X=G%j.length,de=j[X],ve=de.x-Ce.x,V=de.y-Ce.y,O=ve*ve+V*V,C=Math.max(Math.abs(de.x),Math.abs(de.y),Math.abs(Ce.x),Math.abs(Ce.y)),ne=Ee*C*C;if(O<=ne){j.splice(X,1),G--;continue}Ce=de}}L(R),N.forEach(L);let P=N.length,B=R;for(let j=0;j<P;j++){let me=N[j];R=R.concat(me)}function q(j,me,Ee){return me||et("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(me,Ee)}let k=R.length;function se(j,me,Ee){let Ce,G,X,de=j.x-me.x,ve=j.y-me.y,V=Ee.x-j.x,O=Ee.y-j.y,C=de*de+ve*ve,ne=de*O-ve*V;if(Math.abs(ne)>Number.EPSILON){let Y=Math.sqrt(C),Ie=Math.sqrt(V*V+O*O),Q=me.x-ve/Y,Ue=me.y+de/Y,Te=Ee.x-O/Ie,We=Ee.y+V/Ie,A=((Te-Q)*O-(We-Ue)*V)/(de*O-ve*V);Ce=Q+de*A-j.x,G=Ue+ve*A-j.y;let b=Ce*Ce+G*G;if(b<=2)return new Me(Ce,G);X=Math.sqrt(b/2)}else{let Y=!1;de>Number.EPSILON?V>Number.EPSILON&&(Y=!0):de<-Number.EPSILON?V<-Number.EPSILON&&(Y=!0):Math.sign(ve)===Math.sign(O)&&(Y=!0),Y?(Ce=-ve,G=de,X=Math.sqrt(C)):(Ce=de,G=ve,X=Math.sqrt(C/2))}return new Me(Ce/X,G/X)}let W=[];for(let j=0,me=B.length,Ee=me-1,Ce=j+1;j<me;j++,Ee++,Ce++)Ee===me&&(Ee=0),Ce===me&&(Ce=0),W[j]=se(B[j],B[Ee],B[Ce]);let ae=[],K,be=W.concat();for(let j=0,me=P;j<me;j++){let Ee=N[j];K=[];for(let Ce=0,G=Ee.length,X=G-1,de=Ce+1;Ce<G;Ce++,X++,de++)X===G&&(X=0),de===G&&(de=0),K[Ce]=se(Ee[Ce],Ee[X],Ee[de]);ae.push(K),be=be.concat(K)}let ze;if(m===0)ze=xn.triangulateShape(B,N);else{let j=[],me=[];for(let Ee=0;Ee<m;Ee++){let Ce=Ee/m,G=d*Math.cos(Ce*Math.PI/2),X=p*Math.sin(Ce*Math.PI/2)+x;for(let de=0,ve=B.length;de<ve;de++){let V=q(B[de],W[de],X);we(V.x,V.y,-G),Ce===0&&j.push(V)}for(let de=0,ve=P;de<ve;de++){let V=N[de];K=ae[de];let O=[];for(let C=0,ne=V.length;C<ne;C++){let Y=q(V[C],K[C],X);we(Y.x,Y.y,-G),Ce===0&&O.push(Y)}Ce===0&&me.push(O)}}ze=xn.triangulateShape(j,me)}let J=ze.length,te=p+x;for(let j=0;j<k;j++){let me=f?q(R[j],be[j],te):R[j];y?(v.copy(T.normals[0]).multiplyScalar(me.x),w.copy(T.binormals[0]).multiplyScalar(me.y),S.copy(M[0]).add(v).add(w),we(S.x,S.y,S.z)):we(me.x,me.y,0)}for(let j=1;j<=h;j++)for(let me=0;me<k;me++){let Ee=f?q(R[me],be[me],te):R[me];y?(v.copy(T.normals[j]).multiplyScalar(Ee.x),w.copy(T.binormals[j]).multiplyScalar(Ee.y),S.copy(M[j]).add(v).add(w),we(S.x,S.y,S.z)):we(Ee.x,Ee.y,u/h*j)}for(let j=m-1;j>=0;j--){let me=j/m,Ee=d*Math.cos(me*Math.PI/2),Ce=p*Math.sin(me*Math.PI/2)+x;for(let G=0,X=B.length;G<X;G++){let de=q(B[G],W[G],Ce);we(de.x,de.y,u+Ee)}for(let G=0,X=N.length;G<X;G++){let de=N[G];K=ae[G];for(let ve=0,V=de.length;ve<V;ve++){let O=q(de[ve],K[ve],Ce);y?we(O.x,O.y+M[h-1].y,M[h-1].x+Ee):we(O.x,O.y,u+Ee)}}}re(),_e();function re(){let j=s.length/3;if(f){let me=0,Ee=k*me;for(let Ce=0;Ce<J;Ce++){let G=ze[Ce];le(G[2]+Ee,G[1]+Ee,G[0]+Ee)}me=h+m*2,Ee=k*me;for(let Ce=0;Ce<J;Ce++){let G=ze[Ce];le(G[0]+Ee,G[1]+Ee,G[2]+Ee)}}else{for(let me=0;me<J;me++){let Ee=ze[me];le(Ee[2],Ee[1],Ee[0])}for(let me=0;me<J;me++){let Ee=ze[me];le(Ee[0]+k*h,Ee[1]+k*h,Ee[2]+k*h)}}n.addGroup(j,s.length/3-j,0)}function _e(){let j=s.length/3,me=0;ue(B,me),me+=B.length;for(let Ee=0,Ce=N.length;Ee<Ce;Ee++){let G=N[Ee];ue(G,me),me+=G.length}n.addGroup(j,s.length/3-j,1)}function ue(j,me){let Ee=j.length;for(;--Ee>=0;){let Ce=Ee,G=Ee-1;G<0&&(G=j.length-1);for(let X=0,de=h+m*2;X<de;X++){let ve=k*X,V=k*(X+1),O=me+Ce+ve,C=me+G+ve,ne=me+G+V,Y=me+Ce+V;Se(O,C,ne,Y)}}}function we(j,me,Ee){l.push(j),l.push(me),l.push(Ee)}function le(j,me,Ee){Ne(j),Ne(me),Ne(Ee);let Ce=s.length/3,G=_.generateTopUV(n,s,Ce-3,Ce-2,Ce-1);ke(G[0]),ke(G[1]),ke(G[2])}function Se(j,me,Ee,Ce){Ne(j),Ne(me),Ne(Ce),Ne(me),Ne(Ee),Ne(Ce);let G=s.length/3,X=_.generateSideWallUV(n,s,G-6,G-3,G-2,G-1);ke(X[0]),ke(X[1]),ke(X[3]),ke(X[1]),ke(X[2]),ke(X[3])}function Ne(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function ke(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Wp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Qo[s.type]().fromJSON(s)),new i(n,e.options)}},Vp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Me(r,o),new Me(a,l),new Me(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Me(o,1-l),new Me(c,1-u),new Me(f,1-p),new Me(x,1-g)]:[new Me(a,1-l),new Me(h,1-u),new Me(d,1-p),new Me(m,1-g)]}};function Wp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Wn=class i extends Jo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Bt=class i extends ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let _=g*f-o;for(let M=0;M<c;M++){let y=M*u-r;p.push(y,-_,0),x.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let M=_+c*g,y=_+c*(g+1),T=_+1+c*(g+1),w=_+1+c*g;d.push(M,y,w),d.push(y,T,w)}this.setIndex(d),this.setAttribute("position",new He(p,3)),this.setAttribute("normal",new He(x,3)),this.setAttribute("uv",new He(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Nr=class i extends ot{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new D,p=new Me;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let _=g+m,M=_,y=_+n+1,T=_+n+2,w=_+1;a.push(M,y,w),a.push(y,T,w)}}this.setIndex(a),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Rn=class i extends ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,f=new D,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let _=[],M=g/n,y=o+M*a,T=e*Math.cos(y),w=Math.sqrt(e*e-T*T),v=0;g===0&&o===0?v=.5/t:g===n&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let I=S/t,R=s+I*r;u.x=-w*Math.cos(R),u.y=T,u.z=w*Math.sin(R),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(I+v,1-M),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let M=h[g][_+1],y=h[g][_],T=h[g+1][_],w=h[g+1][_+1];(g!==0||o>0)&&d.push(M,y,w),(g!==n-1||l<Math.PI)&&d.push(y,T,w)}this.setIndex(d),this.setAttribute("position",new He(p,3)),this.setAttribute("normal",new He(x,3)),this.setAttribute("uv",new He(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cn=class i extends ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new D,d=new D,p=new D;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let _=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,_=(s+1)*(x-1)+m-1,M=(s+1)*(x-1)+m,y=(s+1)*x+m;l.push(g,_,y),l.push(_,M,y)}this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ur=class i extends ot{constructor(e=new Ar(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new Me,h=new D,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(f,3)),this.setAttribute("uv",new He(d,2));function x(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),_(),g()}function m(M){h=e.getPointAt(M/t,h);let y=o.normals[M],T=o.binormals[M];for(let w=0;w<=s;w++){let v=w/s*Math.PI*2,S=Math.sin(v),I=-Math.cos(v);l.x=I*y.x+S*T.x,l.y=I*y.y+S*T.y,l.z=I*y.z+S*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=t;M++)for(let y=1;y<=s;y++){let T=(s+1)*(M-1)+(y-1),w=(s+1)*M+(y-1),v=(s+1)*M+y,S=(s+1)*(M-1)+y;p.push(T,w,S),p.push(w,v,S)}}function _(){for(let M=0;M<=t;M++)for(let y=0;y<=s;y++)c.x=M/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Qo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Bi=class extends On{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Oe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Ki(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(ou(s))s.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ou(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function an(i){let e={};for(let t=0;t<i.length;t++){let n=Ki(i[t]);for(let s in n)e[s]=n[s]}return e}function ou(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Xp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Pc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var ju={clone:Ki,merge:an},qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_t=class extends On{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qp,this.fragmentShader=Yp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=Xp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new lt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new tt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ta=class extends _t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zi=class extends On{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jr,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Pt=class extends On{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jr,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=xa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},na=class extends On{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ia=class extends On{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ms(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Po(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var bi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sa=class extends bi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yl,endingEnd:Yl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zl:r=e,a=2*t-n;break;case Jl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zl:o=e,l=2*n-t;break;case Jl:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,M=(-1-d)*m+(1.5+d)*x+.5*p,y=d*m-d*x;for(let T=0;T!==a;++T)r[T]=g*o[h+T]+_*o[c+T]+M*o[l+T]+y*o[u+T];return r}},ra=class extends bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},oa=class extends bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},aa=class extends bi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=d*f+p*2,_=u[g],M=u[g+1],y=e*f+p*2,T=h[y],w=h[y+1],v=Jp(n,t,_,T,s);r[p]=Qu(v,x,M,w,m)}return r}};function Qu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Zp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Jp(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Qu(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Zp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ms(t,this.TimeBufferType),this.values=ms(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ms(e.times,Array),values:ms(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Po(e.settings)&&(n.settings={inTangents:ms(e.settings.inTangents,Array),outTangents:ms(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new aa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lr:t=this.InterpolantFactoryMethodDiscrete;break;case Vo:t=this.InterpolantFactoryMethodLinear;break;case Do:t=this.InterpolantFactoryMethodSmooth;break;case ql:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return Vo;case this.InterpolantFactoryMethodSmooth:return Do;case this.InterpolantFactoryMethodBezier:return ql}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Po(this.settings)&&(au(this.settings.inTangents,e),au(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Po(this.settings)&&(lu(this.settings.inTangents,e),lu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){et("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){et("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Bd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){et("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Do,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Po(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function au(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function lu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=Vo;var Ei=class extends yn{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=lr;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var la=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};la.prototype.ValueTypeName="color";var ca=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};ca.prototype.ValueTypeName="number";var ha=class extends bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)vn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Fr=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ha(this.times,this.values,this.getValueSize(),e)}};Fr.prototype.ValueTypeName="quaternion";Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var wi=class extends yn{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="string";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=lr;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var ua=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};ua.prototype.ValueTypeName="vector";var fa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ef=new fa,da=class{constructor(e){this.manager=e!==void 0?e:ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};da.DEFAULT_MATERIAL_NAME="__DEFAULT";var Or=class extends vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Br=class extends Or{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Xl=new tt,cu=new D,hu=new D,pa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Si,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;cu.setFromMatrixPosition(e.matrixWorld),t.position.copy(cu),hu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Xl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Xl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ys||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Xl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Io=new D,Lo=new vn,Hn=new D,Hi=class extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Io,Lo,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Lo,Hn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Io,Lo,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Lo,Hn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vi=new D,uu=new Me,fu=new Me,$t=class extends Hi{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ss*2*Math.atan(Math.tan(sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vi.x,vi.y).multiplyScalar(-e/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-e/vi.z)}getViewSize(e,t){return this.getViewBounds(e,uu,fu),t.subVectors(fu,uu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ki=class extends Hi{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ql=class extends pa{constructor(){super(new ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gi=class extends Or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new Ql}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Vi=class extends ot{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var gs=-90,xs=1,Ns=class extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(gs,xs,e,t);s.layers=this.layers,this.add(s);let r=new $t(gs,xs,e,t);r.layers=this.layers,this.add(r);let o=new $t(gs,xs,e,t);o.layers=this.layers,this.add(o);let a=new $t(gs,xs,e,t);a.layers=this.layers,this.add(a);let l=new $t(gs,xs,e,t);l.layers=this.layers,this.add(l);let c=new $t(gs,xs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ma=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ic="\\[\\]\\.:\\/",$p=new RegExp("["+Ic+"]","g"),Lc="[^"+Ic+"]",Kp="[^"+Ic.replace("\\.","")+"]",jp=/((?:WC+[\/:])*)/.source.replace("WC",Lc),Qp=/(WCOD+)?/.source.replace("WCOD",Kp),em=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lc),tm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lc),nm=new RegExp("^"+jp+Qp+em+tm+"$"),im=["material","materials","bones","map"],ec=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($p,"")}static parseTrackName(e){let t=nm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);im.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;et("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=ec;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y_=new Float32Array(1);var Bc=class Bc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Bc.prototype.isMatrix2=!0;var tc=Bc;function Dc(i,e,t,n){let s=sm(n);switch(t){case vc:return i*e;case $i:return i*e/s.components*s.byteLength;case Ea:return i*e/s.components*s.byteLength;case Ai:return i*e*2/s.components*s.byteLength;case wa:return i*e*2/s.components*s.byteLength;case _c:return i*e*3/s.components*s.byteLength;case zn:return i*e*4/s.components*s.byteLength;case Ta:return i*e*4/s.components*s.byteLength;case Vr:case Wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xr:case qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ra:case Pa:return Math.max(i,16)*Math.max(e,8)/4;case Aa:case Ca:return Math.max(i,8)*Math.max(e,8)/2;case Ia:case La:case Na:case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Da:case Yr:case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case $a:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ka:case ja:case Qa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case el:case tl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Zr:case nl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sm(i){switch(i){case on:case pc:return{byteLength:1,components:1};case Bs:case mc:case dn:return{byteLength:2,components:1};case Sa:case ba:return{byteLength:2,components:4};case Mn:case Ma:case In:return{byteLength:4,components:1};case gc:case xc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function bf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function cm(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,um=`#ifdef USE_ALPHAHASH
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
#endif`,fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gm=`#ifdef USE_AOMAP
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
#endif`,xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vm=`#ifdef USE_BATCHING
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
#endif`,_m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bm=`#ifdef USE_IRIDESCENCE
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
#endif`,Em=`#ifdef USE_BUMPMAP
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
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dm=`#define PI 3.141592653589793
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
} // validated`,Nm=`vec3 transformedNormal = objectNormal;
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
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,km=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ym=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$m=`#ifdef USE_GRADIENTMAP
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
}`,Km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,tg=`#ifdef USE_ENVMAP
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
#endif`,ng=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,og=`PhysicalMaterial material;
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
#endif`,ag=`uniform sampler2D dfgLUT;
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
}`,lg=`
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
#endif`,cg=`#if defined( RE_IndirectDiffuse )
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
#endif`,hg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ug=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_g=`#if defined( USE_POINTS_UV )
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
#endif`,yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Tg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ag=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lg=`#ifdef USE_NORMALMAP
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
#endif`,Dg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zg=`float getShadowMask() {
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
}`,Jg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,Kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jg=`#ifdef USE_SKINNING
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
#endif`,Qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i0=`#ifdef USE_TRANSMISSION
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
#endif`,s0=`#ifdef USE_TRANSMISSION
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h0=`uniform sampler2D t2D;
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
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f0=`uniform float backgroundBlurriness;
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
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m0=`#include <common>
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
}`,g0=`#if DEPTH_PACKING == 3200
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
}`,x0=`#define DISTANCE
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
}`,v0=`#define DISTANCE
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M0=`uniform float scale;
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
}`,S0=`uniform vec3 diffuse;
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
}`,b0=`#include <common>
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
}`,E0=`uniform vec3 diffuse;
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
}`,w0=`#define LAMBERT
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
}`,T0=`#define LAMBERT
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
}`,A0=`#define MATCAP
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
}`,R0=`#define MATCAP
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
}`,C0=`#define NORMAL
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
}`,P0=`#define NORMAL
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
}`,I0=`#define PHONG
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
}`,L0=`#define PHONG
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
}`,D0=`#define STANDARD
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
}`,N0=`#define STANDARD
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
}`,U0=`#define TOON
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
}`,F0=`#define TOON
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
}`,O0=`uniform float size;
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
}`,B0=`uniform vec3 diffuse;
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
}`,z0=`#include <common>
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
}`,H0=`uniform vec3 color;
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
}`,k0=`uniform float rotation;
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
}`,G0=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:hm,alphahash_pars_fragment:um,alphamap_fragment:fm,alphamap_pars_fragment:dm,alphatest_fragment:pm,alphatest_pars_fragment:mm,aomap_fragment:gm,aomap_pars_fragment:xm,batching_pars_vertex:vm,batching_vertex:_m,begin_vertex:ym,beginnormal_vertex:Mm,bsdfs:Sm,iridescence_fragment:bm,bumpmap_pars_fragment:Em,clipping_planes_fragment:wm,clipping_planes_pars_fragment:Tm,clipping_planes_pars_vertex:Am,clipping_planes_vertex:Rm,color_fragment:Cm,color_pars_fragment:Pm,color_pars_vertex:Im,color_vertex:Lm,common:Dm,defaultnormal_vertex:Nm,displacementmap_pars_vertex:Um,displacementmap_vertex:Fm,emissivemap_fragment:Om,emissivemap_pars_fragment:Bm,colorspace_fragment:zm,colorspace_pars_fragment:Hm,envmap_fragment:km,envmap_common_pars_fragment:Gm,envmap_pars_fragment:Vm,envmap_pars_vertex:Wm,envmap_physical_pars_fragment:tg,envmap_vertex:Xm,fog_vertex:qm,fog_pars_vertex:Ym,fog_fragment:Zm,fog_pars_fragment:Jm,gradientmap_pars_fragment:$m,lightmap_pars_fragment:Km,lights_lambert_fragment:jm,lights_lambert_pars_fragment:Qm,lights_pars_begin:eg,lights_toon_fragment:ng,lights_toon_pars_fragment:ig,lights_phong_fragment:sg,lights_phong_pars_fragment:rg,lights_physical_fragment:og,lights_physical_pars_fragment:ag,lights_fragment_begin:lg,lights_fragment_maps:cg,lights_fragment_end:hg,lightprobes_pars_fragment:ug,logdepthbuf_fragment:fg,logdepthbuf_pars_fragment:dg,logdepthbuf_pars_vertex:pg,logdepthbuf_vertex:mg,map_fragment:gg,map_pars_fragment:xg,map_particle_fragment:vg,map_particle_pars_fragment:_g,metalnessmap_fragment:yg,metalnessmap_pars_fragment:Mg,morphinstance_vertex:Sg,morphcolor_vertex:bg,morphnormal_vertex:Eg,morphtarget_pars_vertex:wg,morphtarget_vertex:Tg,normal_fragment_begin:Ag,normal_fragment_maps:Rg,normal_pars_fragment:Cg,normal_pars_vertex:Pg,normal_vertex:Ig,normalmap_pars_fragment:Lg,clearcoat_normal_fragment_begin:Dg,clearcoat_normal_fragment_maps:Ng,clearcoat_pars_fragment:Ug,iridescence_pars_fragment:Fg,opaque_fragment:Og,packing:Bg,premultiplied_alpha_fragment:zg,project_vertex:Hg,dithering_fragment:kg,dithering_pars_fragment:Gg,roughnessmap_fragment:Vg,roughnessmap_pars_fragment:Wg,shadowmap_pars_fragment:Xg,shadowmap_pars_vertex:qg,shadowmap_vertex:Yg,shadowmask_pars_fragment:Zg,skinbase_vertex:Jg,skinning_pars_vertex:$g,skinning_vertex:Kg,skinnormal_vertex:jg,specularmap_fragment:Qg,specularmap_pars_fragment:e0,tonemapping_fragment:t0,tonemapping_pars_fragment:n0,transmission_fragment:i0,transmission_pars_fragment:s0,uv_pars_fragment:r0,uv_pars_vertex:o0,uv_vertex:a0,worldpos_vertex:l0,background_vert:c0,background_frag:h0,backgroundCube_vert:u0,backgroundCube_frag:f0,cube_vert:d0,cube_frag:p0,depth_vert:m0,depth_frag:g0,distance_vert:x0,distance_frag:v0,equirect_vert:_0,equirect_frag:y0,linedashed_vert:M0,linedashed_frag:S0,meshbasic_vert:b0,meshbasic_frag:E0,meshlambert_vert:w0,meshlambert_frag:T0,meshmatcap_vert:A0,meshmatcap_frag:R0,meshnormal_vert:C0,meshnormal_frag:P0,meshphong_vert:I0,meshphong_frag:L0,meshphysical_vert:D0,meshphysical_frag:N0,meshtoon_vert:U0,meshtoon_frag:F0,points_vert:O0,points_frag:B0,shadow_vert:z0,shadow_frag:H0,sprite_vert:k0,sprite_frag:G0},Ve={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Yn={basic:{uniforms:an([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:an([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:an([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:an([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:an([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Oe(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:an([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:an([Ve.points,Ve.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:an([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:an([Ve.common,Ve.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:an([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:an([Ve.sprite,Ve.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:an([Ve.common,Ve.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:an([Ve.lights,Ve.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Yn.physical={uniforms:an([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var sl={r:0,b:0,g:0},V0=new tt,Ef=new nt;Ef.set(-1,0,0,0,1,0,0,0,1);function W0(i,e,t,n,s,r){let o=new Oe(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let y=_.backgroundBlurriness>0;M=e.get(M,y)}return M}function p(_){let M=!1,y=d(_);y===null?m(o,a):y&&y.isColor&&(m(y,1),M=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,M){let y=d(M);y&&y.isCubeTexture?(c===void 0&&(c=new $e(new ct(1,1,1),new _t({name:"BackgroundCubeMaterial",uniforms:Ki(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(V0.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ef),c.material.toneMapped=gt.getTransfer(y.colorSpace)!==Mt,(h!==y||u!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new $e(new Bt(2,2),new _t({name:"BackgroundMaterial",uniforms:Ki(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=gt.getTransfer(y.colorSpace)!==Mt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,M){_.getRGB(sl,Pc(i)),t.buffers.color.setClear(sl.r,sl.g,sl.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:p,addToRenderList:x,dispose:g}}function X0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(N,U,L,P,B){let q=!1,k=u(N,P,L,U);r!==k&&(r=k,c(r.object)),q=d(N,P,L,B),q&&p(N,P,L,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,y(N,U,L,P),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function u(N,U,L,P){let B=P.wireframe===!0,q=n[U.id];q===void 0&&(q={},n[U.id]=q);let k=N.isInstancedMesh===!0?N.id:0,se=q[k];se===void 0&&(se={},q[k]=se);let W=se[L.id];W===void 0&&(W={},se[L.id]=W);let ae=W[B];return ae===void 0&&(ae=f(l()),W[B]=ae),ae}function f(N){let U=[],L=[],P=[];for(let B=0;B<t;B++)U[B]=0,L[B]=0,P[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:L,attributeDivisors:P,object:N,attributes:{},index:null}}function d(N,U,L,P){let B=r.attributes,q=U.attributes,k=0,se=L.getAttributes();for(let W in se)if(se[W].location>=0){let K=B[W],be=q[W];if(be===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(be=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(be=N.instanceColor)),K===void 0||K.attribute!==be||be&&K.data!==be.data)return!0;k++}return r.attributesNum!==k||r.index!==P}function p(N,U,L,P){let B={},q=U.attributes,k=0,se=L.getAttributes();for(let W in se)if(se[W].location>=0){let K=q[W];K===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(K=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(K=N.instanceColor));let be={};be.attribute=K,K&&K.data&&(be.data=K.data),B[W]=be,k++}r.attributes=B,r.attributesNum=k,r.index=P}function x(){let N=r.newAttributes;for(let U=0,L=N.length;U<L;U++)N[U]=0}function m(N){g(N,0)}function g(N,U){let L=r.newAttributes,P=r.enabledAttributes,B=r.attributeDivisors;L[N]=1,P[N]===0&&(i.enableVertexAttribArray(N),P[N]=1),B[N]!==U&&(i.vertexAttribDivisor(N,U),B[N]=U)}function _(){let N=r.newAttributes,U=r.enabledAttributes;for(let L=0,P=U.length;L<P;L++)U[L]!==N[L]&&(i.disableVertexAttribArray(L),U[L]=0)}function M(N,U,L,P,B,q,k){k===!0?i.vertexAttribIPointer(N,U,L,B,q):i.vertexAttribPointer(N,U,L,P,B,q)}function y(N,U,L,P){x();let B=P.attributes,q=L.getAttributes(),k=U.defaultAttributeValues;for(let se in q){let W=q[se];if(W.location>=0){let ae=B[se];if(ae===void 0&&(se==="instanceMatrix"&&N.instanceMatrix&&(ae=N.instanceMatrix),se==="instanceColor"&&N.instanceColor&&(ae=N.instanceColor)),ae!==void 0){let K=ae.normalized,be=ae.itemSize,ze=e.get(ae);if(ze===void 0)continue;let J=ze.buffer,te=ze.type,re=ze.bytesPerElement,_e=te===i.INT||te===i.UNSIGNED_INT||ae.gpuType===Ma;if(ae.isInterleavedBufferAttribute){let ue=ae.data,we=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,le=ae.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Se=0;Se<W.locationSize;Se++)g(W.location+Se,ue.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Se=0;Se<W.locationSize;Se++)m(W.location+Se);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Se=0;Se<W.locationSize;Se++)M(W.location+Se,be/W.locationSize,te,K,we*re,(le+be/W.locationSize*Se)*re,_e)}else{if(ae.isInstancedBufferAttribute){for(let ue=0;ue<W.locationSize;ue++)g(W.location+ue,ae.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ue=0;ue<W.locationSize;ue++)m(W.location+ue);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ue=0;ue<W.locationSize;ue++)M(W.location+ue,be/W.locationSize,te,K,be*re,be/W.locationSize*ue*re,_e)}}else if(k!==void 0){let K=k[se];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(W.location,K);break;case 3:i.vertexAttrib3fv(W.location,K);break;case 4:i.vertexAttrib4fv(W.location,K);break;default:i.vertexAttrib1fv(W.location,K)}}}}_()}function T(){I();for(let N in n){let U=n[N];for(let L in U){let P=U[L];for(let B in P){let q=P[B];for(let k in q)h(q[k].object),delete q[k];delete P[B]}}delete n[N]}}function w(N){if(n[N.id]===void 0)return;let U=n[N.id];for(let L in U){let P=U[L];for(let B in P){let q=P[B];for(let k in q)h(q[k].object),delete q[k];delete P[B]}}delete n[N.id]}function v(N){for(let U in n){let L=n[U];for(let P in L){let B=L[P];if(B[N.id]===void 0)continue;let q=B[N.id];for(let k in q)h(q[k].object),delete q[k];delete B[N.id]}}}function S(N){for(let U in n){let L=n[U],P=N.isInstancedMesh===!0?N.id:0,B=L[P];if(B!==void 0){for(let q in B){let k=B[q];for(let se in k)h(k[se].object),delete k[se];delete B[q]}delete L[P],Object.keys(L).length===0&&delete n[U]}}}function I(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function q0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Y0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==zn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let S=v===dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==on&&v!==In&&!S&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:T,samples:w}}function Z0(i){let e=this,t=null,n=0,s=!1,r=!1,o=new gn,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,M=_*4,y=g.clippingState||null;l.value=y,y=h(p,f,M,d);for(let T=0;T!==M;++T)y[T]=t[T];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=d;M!==x;++M,y+=4)o.copy(u[M]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var jr=class extends qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new yr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ct(5,5,5),r=new _t({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:Xi});r.uniforms.tEquirect.value=t;let o=new $e(s,r),a=t.minFilter;return t.minFilter===Kt&&(t.minFilter=Rt),new Ns(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},tf=256,J0=3,$0=20,wf=256,Tf=16,K0=3,j0=new D,Q0=new Oe,Hs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ns(1,10,null),this._boxMesh=new $e(new ct(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=j0}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Q0));let m=new Ns(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(tf,Tc(e))}_fromTexture(e,t){e.mapping===Zi||e.mapping===Os?this._setSize(e.image.length===0?tf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=nf(e,!1,!1),n=Math.log2(e)-J0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Zi||e.mapping===Os?(this._cubemapMaterial===null&&(this._cubemapMaterial=rf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ex(),this._integrationMaterial=tx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Tf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-K0)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(wf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=nx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function nf(i,e,t){return new jr(i,{minFilter:Kt,generateMipmaps:e,type:dn,colorSpace:cr,depthBuffer:t})}function Qr(i,e,t){return new _t({name:i,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:zt,blending:Xi,depthTest:!1,depthWrite:!1})}function ex(){return Qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wf}u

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
	`)}function tx(){return Qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tf}},`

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
	`)}function nx(){return Qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$0}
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
	`)}function sf(){return Qr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rf(){return Qr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ix(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===va||d===_a)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new jr(p.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===va||d===_a,x=d===Zi||d===Os;if(p||x){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Hs(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return p&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new Hs(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===va?f.mapping=Zi:d===_a&&(f.mapping=Os),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function sx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ir("WebGLRenderer: "+n+" extension not supported."),s}}}function rx(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?xr:gr,y=new M(Math.ceil(_/3)*6,1),T=y.array;if(x!==null){let v=x.array;g=x.version;for(let S=0,I=0;S<_;S+=3){let R=v[S+0],N=v[S+1],U=v[S+2];T[I++]=R,T[I++]=N,T[I++]=N,T[I++]=U,T[I++]=U,T[I++]=R}}else{g=m.version;for(let v=0,S=0;v<_;v+=3){let I=v+0,R=v+1,N=v+2;T[S++]=I,T[S++]=R,T[S++]=R,T[S++]=N,T[S++]=N,T[S++]=I}}y.version=g;let w=r.get(p);w&&e.remove(w),r.set(p,y)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function ox(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ax(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:et("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function lx(i,e,t){let n=new WeakMap,s=new lt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let I=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*T*4*u),v=new Es(w,y,T,u);v.type=In,v.needsUpdate=!0;let S=M*4;for(let R=0;R<u;R++){let N=m[R],U=g[R],L=_[R],P=y*T*4*R;for(let B=0;B<N.count;B++){let q=B*S;d===!0&&(s.fromBufferAttribute(N,B),w[P+q+0]=s.x,w[P+q+1]=s.y,w[P+q+2]=s.z,w[P+q+3]=0),p===!0&&(s.fromBufferAttribute(U,B),w[P+q+4]=s.x,w[P+q+5]=s.y,w[P+q+6]=s.z,w[P+q+7]=0),x===!0&&(s.fromBufferAttribute(L,B),w[P+q+8]=s.x,w[P+q+9]=s.y,w[P+q+10]=s.z,w[P+q+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new Me(y,T)},n.set(a,f),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function cx(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var hx={[oc]:"LINEAR_TONE_MAPPING",[ac]:"REINHARD_TONE_MAPPING",[lc]:"CINEON_TONE_MAPPING",[cc]:"ACES_FILMIC_TONE_MAPPING",[uc]:"AGX_TONE_MAPPING",[fc]:"NEUTRAL_TONE_MAPPING",[hc]:"CUSTOM_TONE_MAPPING"};function ux(i,e,t,n,s,r){let o=new qt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ot;h.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new He([0,2,0,0,2,0],2));let u=new ta({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new $e(h,u),d=new ki(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,M=[],y=!1;this.setSize=function(T,w){o.setSize(T,w),a!==null&&a.setSize(T,w),l!==null&&l.setSize(T,w);for(let v=0;v<M.length;v++){let S=M[v];S.setSize&&S.setSize(T,w)}},this.setEffects=function(T){M=T,y=M.length>0&&M[0].isRenderPass===!0;let w=o.width,v=o.height;M.length>0&&a===null&&(a=new qt(w,v,{type:dn,depthBuffer:!1,stencilBuffer:!1}),l=new qt(w,v,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&M.some(I=>I.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Bn(w,v),r===!0&&(c.format=ri,c.type=Ji)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let I=0;I<M.length;I++){let R=M[I];R.setSize&&R.setSize(w,v),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,w){if(m||T.toneMapping===Xn&&M.length===0)return!1;if(_=w,w!==null){let v=w.width,S=w.height;(o.width!==v||o.height!==S)&&this.setSize(v,S)}return y===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=Xn,!0},this.hasRenderPass=function(){return y},this.end=function(T,w){T.toneMapping=g,m=!0;let v=o,S=a;for(let I=0;I<M.length;I++){let R=M[I];R.enabled!==!1&&(R.render(T,S,v,w),R.needsSwap!==!1&&(v=S,S=S===a?l:a))}if(p!==T.outputColorSpace||x!==T.toneMapping){p=T.outputColorSpace,x=T.toneMapping,u.defines={},gt.getTransfer(p)===Mt&&(u.defines.SRGB_TRANSFER="");let I=hx[x];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(_),T.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Af=new un,Rf=new Bn(1,1),Cf=new Mr(1),Pf=new Es,If=new qo,Lf=new yr,of=[],af=[],lf=new Float32Array(16),cf=new Float32Array(9),hf=new Float32Array(4);function ks(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=of[s];if(r===void 0&&(r=new Float32Array(s),of[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function al(i,e){let t=af[e];t===void 0&&(t=new Int32Array(e),af[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function fx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function gx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Ht(t,n))return;hf.set(n),i.uniformMatrix2fv(this.addr,!1,hf),kt(t,n)}}function xx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Ht(t,n))return;cf.set(n),i.uniformMatrix3fv(this.addr,!1,cf),kt(t,n)}}function vx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Ht(t,n))return;lf.set(n),i.uniformMatrix4fv(this.addr,!1,lf),kt(t,n)}}function _x(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function Mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function Sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function bx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function Tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function ll(i){return i.version===0&&(i.compareFunction=Sc,i.needsUpdate=!0),i}function Ax(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ll(Rf):r=Af,t.setTexture2D(e||r,s)}function Rx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||If,s)}function Cx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ll(Cf):r=Lf,t.setTextureCube(e||r,s)}function Px(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Pf,s)}function Ix(i){switch(i){case 5126:return fx;case 35664:return dx;case 35665:return px;case 35666:return mx;case 35674:return gx;case 35675:return xx;case 35676:return vx;case 5124:case 35670:return _x;case 35667:case 35671:return yx;case 35668:case 35672:return Mx;case 35669:case 35673:return Sx;case 5125:return bx;case 36294:return Ex;case 36295:return wx;case 36296:return Tx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ax;case 35679:case 36299:case 36307:return Rx;case 35680:case 36300:case 36308:case 36293:return Cx;case 36289:case 36303:case 36311:case 36292:return Px}}function Lx(i,e){i.uniform1fv(this.addr,e)}function Dx(i,e){let t=ks(e,this.size,2);i.uniform2fv(this.addr,t)}function Nx(i,e){let t=ks(e,this.size,3);i.uniform3fv(this.addr,t)}function Ux(i,e){let t=ks(e,this.size,4);i.uniform4fv(this.addr,t)}function Fx(i,e){let t=ks(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ox(i,e){let t=ks(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Bx(i,e){let t=ks(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function zx(i,e){i.uniform1iv(this.addr,e)}function Hx(i,e){i.uniform2iv(this.addr,e)}function kx(i,e){i.uniform3iv(this.addr,e)}function Gx(i,e){i.uniform4iv(this.addr,e)}function Vx(i,e){i.uniform1uiv(this.addr,e)}function Wx(i,e){i.uniform2uiv(this.addr,e)}function Xx(i,e){i.uniform3uiv(this.addr,e)}function qx(i,e){i.uniform4uiv(this.addr,e)}function Yx(i,e,t){let n=this.cache,s=e.length,r=al(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ll(Rf):o=Af;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Zx(i,e,t){let n=this.cache,s=e.length,r=al(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||If,r[o])}function Jx(i,e,t){let n=this.cache,s=e.length,r=al(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ll(Cf):o=Lf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function $x(i,e,t){let n=this.cache,s=e.length,r=al(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Pf,r[o])}function Kx(i){switch(i){case 5126:return Lx;case 35664:return Dx;case 35665:return Nx;case 35666:return Ux;case 35674:return Fx;case 35675:return Ox;case 35676:return Bx;case 5124:case 35670:return zx;case 35667:case 35671:return Hx;case 35668:case 35672:return kx;case 35669:case 35673:return Gx;case 5125:return Vx;case 36294:return Wx;case 36295:return Xx;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return $x}}var kc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ix(t.type)}},Gc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kx(t.type)}},Vc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},zc=/(\w+)(\])?(\[|\.)?/g;function uf(i,e){i.seq.push(e),i.map[e.id]=e}function jx(i,e,t){let n=i.name,s=n.length;for(zc.lastIndex=0;;){let r=zc.exec(n),o=zc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){uf(t,c===void 0?new kc(a,i,e):new Gc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Vc(a),uf(t,u)),t=u}}}var zs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);jx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function ff(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Qx=37297,ev=0;function tv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var df=new nt;function nv(i){gt._getMatrix(df,gt.workingColorSpace,i);let e=`mat3( ${df.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case hr:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function pf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+tv(i.getShaderSource(e),a)}else return r}function iv(i,e){let t=nv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sv={[oc]:"Linear",[ac]:"Reinhard",[lc]:"Cineon",[cc]:"ACESFilmic",[uc]:"AgX",[fc]:"Neutral",[hc]:"Custom"};function rv(i,e){let t=sv[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rl=new D;function ov(){gt.getLuminanceCoefficients(rl);let i=rl.x.toFixed(4),e=rl.y.toFixed(4),t=rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function av(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kr).join(`
`)}function lv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function cv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Kr(i){return i!==""}function mf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function gf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wc(i){return i.replace(hv,uv)}function uv(i,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wc(t)}var fv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xf(i){return i.replace(fv,dv)}function dv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var pv={[Wi]:"SHADOWMAP_TYPE_PCF",[Us]:"SHADOWMAP_TYPE_VSM"};function mv(i){return pv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gv={[Os]:"ENVMAP_MODE_REFRACTION"};function xv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":gv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vv={[xa]:"ENVMAP_BLENDING_MULTIPLY",[Iu]:"ENVMAP_BLENDING_MIX",[Lu]:"ENVMAP_BLENDING_ADD"};function _v(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":vv[i.combine]||"ENVMAP_BLENDING_NONE"}function yv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=mv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=xv(t),u=_v(t),f=av(t),d=lv(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Kr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Kr).join(`
`),m.length>0&&(m+=`
`)):(x=[vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),m=[vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xn?"#define TONE_MAPPING":"",t.toneMapping!==Xn?st.tonemapping_pars_fragment:"",t.toneMapping!==Xn?rv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,iv("linearToOutputTexel",t.outputColorSpace),ov(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Kr).join(`
`)),o=Wc(o),o=mf(o,t),o=gf(o,t),a=Wc(a),a=mf(a,t),a=gf(a,t),o=xf(o),a=xf(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+o,M=g+m+a,y=ff(s,s.VERTEX_SHADER,_),T=ff(s,s.FRAGMENT_SHADER,M);s.attachShader(p,y),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(T)||"",P=N.trim(),B=U.trim(),q=L.trim(),k=!0,se=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,T);else{let W=pf(s,y,"vertex"),ae=pf(s,T,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+W+`
`+ae)}else P!==""?Qe("WebGLProgram: Program Info Log:",P):(B===""||q==="")&&(se=!1);se&&(R.diagnostics={runnable:k,programLog:P,vertexShader:{log:B,prefix:x},fragmentShader:{log:q,prefix:m}})}s.deleteShader(y),s.deleteShader(T),v=new zs(s,p),S=cv(s,p)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,Qx)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ev++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}var Mv=0,Xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qc(e),t.set(e,n)),n}},qc=class{constructor(e){this.id=Mv++,this.code=e,this.usedTimes=0}};function Sv(i){return i===Ai||i===Yr||i===Zr}function bv(i,e,t,n,s,r){let o=new pr,a=new Xc,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,S,I,R,N,U){let L=R.fog,P=N.geometry,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=e.get(v.envMap||B,q),se=f[v.type],W=n.precision;v.precision!==null&&(W=n.getMaxPrecision(v.precision),W!==v.precision&&Qe("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));let ae=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,K=ae!==void 0?ae.length:0,be=0;P.morphAttributes.position!==void 0&&(be=1),P.morphAttributes.normal!==void 0&&(be=2),P.morphAttributes.color!==void 0&&(be=3);let ze,J,te,re;if(se){let Ge=Yn[se];ze=Ge.vertexShader,J=Ge.fragmentShader}else{ze=v.vertexShader,J=v.fragmentShader;let Ge=a.getVertexShaderStage(v),St=a.getFragmentShaderStage(v);a.update(v,Ge,St),te=Ge.id,re=St.id}let _e=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),we=N.isInstancedMesh===!0,le=N.isBatchedMesh===!0,Se=!!v.map,Ne=!!v.matcap,ke=!!k,j=ke&&k.isPMREMTexture===!0,me=!!v.aoMap,Ee=!!v.lightMap,Ce=!!v.bumpMap&&v.wireframe===!1,G=!!v.normalMap,X=!!v.displacementMap,de=!!v.emissiveMap,ve=!!v.metalnessMap,V=!!v.roughnessMap,O=v.anisotropy>0,C=v.clearcoat>0,ne=v.diffuseRoughness>0,Y=v.dispersion>0,Ie=v.retroreflectivity>0,Q=v.iridescence>0,Ue=v.sheen>0,Te=v.transmission>0,We=O&&!!v.anisotropyMap,A=C&&!!v.clearcoatMap,b=C&&!!v.clearcoatNormalMap,z=C&&!!v.clearcoatRoughnessMap,xe=ne&&!!v.diffuseRoughnessMap,ce=Q&&!!v.iridescenceMap,ge=Q&&!!v.iridescenceThicknessMap,ye=Ue&&!!v.sheenColorMap,ie=Ue&&!!v.sheenRoughnessMap,he=!!v.specularMap,Ae=!!v.specularColorMap,F=!!v.specularIntensityMap,fe=Te&&!!v.transmissionMap,oe=Te&&!!v.thicknessMap,Le=!!v.gradientMap,Re=!!v.alphaMap,De=v.alphaTest>0,Ke=!!v.alphaHash,ht=!!v.extensions,Pe=Xn;v.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(Pe=i.toneMapping);let je=j?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,at={shaderID:se,shaderType:v.type,shaderName:v.name,vertexShader:ze,fragmentShader:J,defines:v.defines,customVertexShaderID:te,customFragmentShaderID:re,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:le,batchingColor:le&&N._colorsTexture!==null,instancing:we,instancingColor:we&&N.instanceColor!==null,instancingMorph:we&&N.morphTexture!==null,outputColorSpace:_e===null?i.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Se,matcap:Ne,envMap:ke,envMapMode:ke&&k.mapping,envMapPMREM:j,envMapMaxLod:j?je.length-1:null,envMapSize:j?je[0].width:null,aoMap:me,lightMap:Ee,bumpMap:Ce,normalMap:G,displacementMap:X,emissiveMap:de,normalMapObjectSpace:G&&v.normalMapType===Uu,normalMapTangentSpace:G&&v.normalMapType===Jr,packedNormalMap:G&&v.normalMapType===Jr&&Sv(v.normalMap.format),metalnessMap:ve,roughnessMap:V,anisotropy:O,anisotropyMap:We,clearcoat:C,clearcoatMap:A,clearcoatNormalMap:b,clearcoatRoughnessMap:z,diffuseRoughness:ne,diffuseRoughnessMap:xe,dispersion:Y,retroreflection:Ie,iridescence:Q,iridescenceMap:ce,iridescenceThicknessMap:ge,sheen:Ue,sheenColorMap:ye,sheenRoughnessMap:ie,specularMap:he,specularColorMap:Ae,specularIntensityMap:F,transmission:Te,transmissionMap:fe,thicknessMap:oe,gradientMap:Le,opaque:v.transparent===!1&&v.blending===Fs&&v.alphaToCoverage===!1,alphaMap:Re,alphaTest:De,alphaHash:Ke,combine:v.combine,mapUv:Se&&d(v.map.channel),aoMapUv:me&&d(v.aoMap.channel),lightMapUv:Ee&&d(v.lightMap.channel),bumpMapUv:Ce&&d(v.bumpMap.channel),normalMapUv:G&&d(v.normalMap.channel),displacementMapUv:X&&d(v.displacementMap.channel),emissiveMapUv:de&&d(v.emissiveMap.channel),metalnessMapUv:ve&&d(v.metalnessMap.channel),roughnessMapUv:V&&d(v.roughnessMap.channel),anisotropyMapUv:We&&d(v.anisotropyMap.channel),clearcoatMapUv:A&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:ie&&d(v.sheenRoughnessMap.channel),specularMapUv:he&&d(v.specularMap.channel),specularColorMapUv:Ae&&d(v.specularColorMap.channel),specularIntensityMapUv:F&&d(v.specularIntensityMap.channel),transmissionMapUv:fe&&d(v.transmissionMap.channel),thicknessMapUv:oe&&d(v.thicknessMap.channel),alphaMapUv:Re&&d(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(G||O),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!P.attributes.uv&&(Se||Re),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&G===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ue,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:be,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:U.filter(Ge=>Ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pe,decodeVideoTexture:Se&&v.map.isVideoTexture===!0&&gt.getTransfer(v.map.colorSpace)===Mt,decodeVideoTextureEmissive:de&&v.emissiveMap.isVideoTexture===!0&&gt.getTransfer(v.emissiveMap.colorSpace)===Mt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===dt,flipSided:v.side===zt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ht&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&v.extensions.multiDraw===!0||le)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return at.vertexUv1s=l.has(1),at.vertexUv2s=l.has(2),at.vertexUv3s=l.has(3),l.clear(),at}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)S.push(I),S.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(m(S,v),g(S,v),S.push(i.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let S=f[v.type],I;if(S){let R=Yn[S];I=ju.clone(R.uniforms)}else I=v.uniforms;return I}function M(v,S){let I=h.get(S);return I!==void 0?++I.usedTimes:(I=new yv(i,S,v,s),c.push(I),h.set(S,I)),I}function y(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){a.remove(v)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:w}}function Ev(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function wv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function _f(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function yf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,x,m,g){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},i[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=o(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=m,_.group=g),e++,_}function l(f,d,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let M=a(f,d,p,x,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):t.push(M)}function c(f,d,p,x,m,g){let _=a(f,d,p,x,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function h(f,d){t.length>1&&t.sort(f||wv),n.length>1&&n.sort(d||_f),s.length>1&&s.sort(d||_f)}function u(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Tv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new yf,i.set(n,[o])):s>=r.length?(o=new yf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Av(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Oe};break;case"SpotLight":t={position:new D,direction:new D,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Rv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Cv=0;function Pv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Iv(i){let e=new Av,t=Rv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new tt,o=new tt;function a(c){let h=0,u=0,f=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,_=0,M=0,y=0,T=0,w=0,v=0,S=0,I=0,R=0;c.sort(Pv);for(let U=0,L=c.length;U<L;U++){let P=c[U],B=P.color,q=P.intensity,k=P.distance,se=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ai?se=P.shadow.map.texture:se=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=B.r*q,u+=B.g*q,f+=B.b*q;else if(P.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(P.sh.coefficients[W],q);R++}else if(P.isSunLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ae=P.shadow,K=t.get(P);K.shadowIntensity=ae.intensity,K.shadowBias=ae.bias,K.shadowNormalBias=ae.normalBias,K.shadowRadius=ae.radius,K.shadowMapSize.copy(ae.mapSize).multiply(ae.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=se;let be=ae.getViewportCount();for(let ze=0;ze<be;ze++)n.sunShadowMatrix[x+ze]=ae.getMatrix(ze),n.sunShadowCascade[x+ze]=ae._cascadeData[ze];x+=be,p++}n.sun[d]=W,d++}else if(P.isDirectionalLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ae=P.shadow,K=t.get(P);K.shadowIntensity=ae.intensity,K.shadowBias=ae.bias,K.shadowNormalBias=ae.normalBias,K.shadowRadius=ae.radius,K.shadowMapSize=ae.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=se,n.directionalShadowMatrix[m]=P.shadow.matrix,T++}n.directional[m]=W,m++}else if(P.isSpotLight){let W=e.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(B).multiplyScalar(q),W.distance=k,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[_]=W;let ae=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,ae.updateMatrices(P),P.castShadow&&I++),n.spotLightMatrix[_]=ae.matrix,P.castShadow){let K=t.get(P);K.shadowIntensity=ae.intensity,K.shadowBias=ae.bias,K.shadowNormalBias=ae.normalBias,K.shadowRadius=ae.radius,K.shadowMapSize=ae.mapSize,n.spotShadow[_]=K,n.spotShadowMap[_]=se,v++}_++}else if(P.isRectAreaLight){let W=e.get(P);W.color.copy(B).multiplyScalar(q),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[M]=W,M++}else if(P.isPointLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let ae=P.shadow,K=t.get(P);K.shadowIntensity=ae.intensity,K.shadowBias=ae.bias,K.shadowNormalBias=ae.normalBias,K.shadowRadius=ae.radius,K.shadowMapSize=ae.mapSize,K.shadowCameraNear=ae.camera.near,K.shadowCameraFar=ae.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=se,n.pointShadowMatrix[g]=P.shadow.matrix,w++}n.point[g]=W,g++}else if(P.isHemisphereLight){let W=e.get(P);W.skyColor.copy(P.color).multiplyScalar(q),W.groundColor.copy(P.groundColor).multiplyScalar(q),n.hemi[y]=W,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let N=n.hash;(N.sunLength!==d||N.directionalLength!==m||N.pointLength!==g||N.spotLength!==_||N.rectAreaLength!==M||N.hemiLength!==y||N.numSunShadows!==p||N.numDirectionalShadows!==T||N.numPointShadows!==w||N.numSpotShadows!==v||N.numSpotMaps!==S||N.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=R,N.sunLength=d,N.directionalLength=m,N.pointLength=g,N.spotLength=_,N.rectAreaLength=M,N.hemiLength=y,N.numSunShadows=p,N.numDirectionalShadows=T,N.numPointShadows=w,N.numSpotShadows=v,N.numSpotMaps=S,N.numLightProbes=R,n.version=Cv++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let y=c[_];if(y.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),f++}else if(y.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Mf(i){let e=new Iv(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Lv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Mf(i),e.set(s,[a])):r>=o.length?(a=new Mf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nv=`uniform sampler2D shadow_pass;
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
}`,Uv=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Fv=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Sf=new tt,$r=new D,Hc=new D;function Ov(i,e,t){let n=new Si,s=new Me,r=new Me,o=new lt,a=new na,l=new ia,c={},h=t.maxTextureSize,u={[Ti]:zt,[zt]:Ti,[dt]:dt},f=new _t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:Dv,fragmentShader:Nv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ot;p.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $e(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wi;let g=this.type;this.render=function(w,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===mu&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wi);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Xi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let L=g!==this.type;L&&v.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(B=>B.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,B=w.length;P<B;P++){let q=w[P],k=q.shadow;if(k===void 0){Qe("WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let se=k.getFrameExtents();s.multiply(se),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,k.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||L===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Us){if(q.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new qt(s.x,s.y,{format:Ai,type:dn,minFilter:Rt,magFilter:Rt,generateMipmaps:!1}),k.map.texture.name=q.name+".shadowMap",k.map.depthTexture=new Bn(s.x,s.y,In),k.map.depthTexture.name=q.name+".shadowMapDepth",k.map.depthTexture.format=ii,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ot,k.map.depthTexture.magFilter=Ot}else q.isPointLight?(k.map=new jr(s.x),k.map.depthTexture=new Mr(s.x,Mn)):(k.map=new qt(s.x,s.y),k.map.depthTexture=new Bn(s.x,s.y,Mn)),k.map.depthTexture.name=q.name+".shadowMap",k.map.depthTexture.format=ii,this.type===Wi?(k.map.depthTexture.compareFunction=W?Mc:yc,k.map.depthTexture.minFilter=Rt,k.map.depthTexture.magFilter=Rt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ot,k.map.depthTexture.magFilter=Ot);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let ae=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();q.isPointLight!==!0&&k.updateMatrices(q,S);let K=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let be=0;be<ae;be++){let ze=k.getCamera(be);if(q.isPointLight){let J=k.camera,te=k.matrix,re=q.distance||J.far;re!==J.far&&(J.far=re,J.updateProjectionMatrix()),$r.setFromMatrixPosition(q.matrixWorld),J.position.copy($r),Hc.copy(J.position),Hc.add(Uv[be]),J.up.copy(Fv[be]),J.lookAt(Hc),J.updateMatrixWorld(),te.makeTranslation(-$r.x,-$r.y,-$r.z),Sf.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Sf,J.coordinateSystem,J.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,be),i.clear();else{be===0&&(i.setRenderTarget(k.map),i.clear());let J=k.getViewport(be);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),U.viewport(o)}n=k.getFrustum(be),y(v,S,ze,q,K,this.type)}k.isPointLightShadow!==!0&&this.type===Us&&_(k,S),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(I,R,N)};function _(w,v){let S=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new qt(s.x,s.y,{format:Ai,type:dn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(v,null,S,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(v,null,S,d,x,null)}function M(w,v,S,I){let R=null,N=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)R=N;else if(R=S.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let U=R.uuid,L=v.uuid,P=c[U];P===void 0&&(P={},c[U]=P);let B=P[L];B===void 0&&(B=R.clone(),P[L]=B,v.addEventListener("dispose",T)),R=B}if(R.visible=v.visible,R.wireframe=v.wireframe,I===Us?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:u[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=i.properties.get(R);U.light=S}return R}function y(w,v,S,I,R,N){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===Us)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let P=e.update(w),B=w.material;if(Array.isArray(B)){let q=P.groups;for(let k=0,se=q.length;k<se;k++){let W=q[k],ae=B[W.materialIndex];if(ae&&ae.visible){let K=M(w,ae,I,N);w.onBeforeShadow(i,w,v,S,P,K,W),i.renderBufferDirect(S,null,P,K,w,W),w.onAfterShadow(i,w,v,S,P,K,W)}}}else if(B.visible){let q=M(w,B,I,N);w.onBeforeShadow(i,w,v,S,P,q,null),i.renderBufferDirect(S,null,P,q,w,null),w.onAfterShadow(i,w,v,S,P,q,null)}}let L=w.children;for(let P=0,B=L.length;P<B;P++)y(L[P],v,S,I,R,N)}function T(w){w.target.removeEventListener("dispose",T);for(let S in c){let I=c[S],R=w.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Bv(i,e){function t(){let F=!1,fe=new lt,oe=null,Le=new lt(0,0,0,0);return{setMask:function(Re){oe!==Re&&!F&&(i.colorMask(Re,Re,Re,Re),oe=Re)},setLocked:function(Re){F=Re},setClear:function(Re,De,Ke,ht,Pe){Pe===!0&&(Re*=ht,De*=ht,Ke*=ht),fe.set(Re,De,Ke,ht),Le.equals(fe)===!1&&(i.clearColor(Re,De,Ke,ht),Le.copy(fe))},reset:function(){F=!1,oe=null,Le.set(-1,0,0,0)}}}function n(){let F=!1,fe=!1,oe=null,Le=null,Re=null;return{setReversed:function(De){if(fe!==De){let Ke=e.get("EXT_clip_control");De?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),fe=De;let ht=Re;Re=null,this.setClear(ht)}},getReversed:function(){return fe},setTest:function(De){De?ue(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(De){oe!==De&&!F&&(i.depthMask(De),oe=De)},setFunc:function(De){if(fe&&(De=Xu[De]),Le!==De){switch(De){case Uo:i.depthFunc(i.NEVER);break;case Fo:i.depthFunc(i.ALWAYS);break;case Oo:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case Bo:i.depthFunc(i.EQUAL);break;case zo:i.depthFunc(i.GEQUAL);break;case Ho:i.depthFunc(i.GREATER);break;case ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=De}},setLocked:function(De){F=De},setClear:function(De){Re!==De&&(Re=De,fe&&(De=1-De),i.clearDepth(De))},reset:function(){F=!1,oe=null,Le=null,Re=null,fe=!1}}}function s(){let F=!1,fe=null,oe=null,Le=null,Re=null,De=null,Ke=null,ht=null,Pe=null;return{setTest:function(je){F||(je?ue(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(je){fe!==je&&!F&&(i.stencilMask(je),fe=je)},setFunc:function(je,at,Ge){(oe!==je||Le!==at||Re!==Ge)&&(i.stencilFunc(je,at,Ge),oe=je,Le=at,Re=Ge)},setOp:function(je,at,Ge){(De!==je||Ke!==at||ht!==Ge)&&(i.stencilOp(je,at,Ge),De=je,Ke=at,ht=Ge)},setLocked:function(je){F=je},setClear:function(je){Pe!==je&&(i.clearStencil(je),Pe=je)},reset:function(){F=!1,fe=null,oe=null,Le=null,Re=null,De=null,Ke=null,ht=null,Pe=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,M=null,y=null,T=null,w=null,v=null,S=new Oe(0,0,0),I=0,R=!1,N=null,U=null,L=null,P=null,B=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,se=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=se>=1):W.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=se>=2);let ae=null,K={},be=i.getParameter(i.SCISSOR_BOX),ze=i.getParameter(i.VIEWPORT),J=new lt().fromArray(be),te=new lt().fromArray(ze);function re(F,fe,oe,Le){let Re=new Uint8Array(4),De=i.createTexture();i.bindTexture(F,De),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<oe;Ke++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,Re):i.texImage2D(fe+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Re);return De}let _e={};_e[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),_e[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_e[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(i.DEPTH_TEST),o.setFunc(_s),Ce(!1),G(nc),ue(i.CULL_FACE),me(Xi);function ue(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function we(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function le(F,fe){return f[F]!==fe?(i.bindFramebuffer(F,fe),f[F]=fe,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=fe),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function Se(F,fe){let oe=p,Le=!1;if(F){oe=d.get(fe),oe===void 0&&(oe=[],d.set(fe,oe));let Re=F.textures;if(oe.length!==Re.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let De=0,Ke=Re.length;De<Ke;De++)oe[De]=i.COLOR_ATTACHMENT0+De;oe.length=Re.length,Le=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,Le=!0);Le&&i.drawBuffers(oe)}function Ne(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let ke={[Yi]:i.FUNC_ADD,[gu]:i.FUNC_SUBTRACT,[xu]:i.FUNC_REVERSE_SUBTRACT};ke[vu]=i.MIN,ke[_u]=i.MAX;let j={[zr]:i.ZERO,[Pn]:i.ONE,[yu]:i.SRC_COLOR,[Hr]:i.SRC_ALPHA,[Tu]:i.SRC_ALPHA_SATURATE,[Eu]:i.DST_COLOR,[Su]:i.DST_ALPHA,[Mu]:i.ONE_MINUS_SRC_COLOR,[kr]:i.ONE_MINUS_SRC_ALPHA,[wu]:i.ONE_MINUS_DST_COLOR,[bu]:i.ONE_MINUS_DST_ALPHA,[Au]:i.CONSTANT_COLOR,[Ru]:i.ONE_MINUS_CONSTANT_COLOR,[Cu]:i.CONSTANT_ALPHA,[Pu]:i.ONE_MINUS_CONSTANT_ALPHA};function me(F,fe,oe,Le,Re,De,Ke,ht,Pe,je){if(F===Xi){m===!0&&(we(i.BLEND),m=!1);return}if(m===!1&&(ue(i.BLEND),m=!0),F!==qi){if(F!==g||je!==R){if((_!==Yi||T!==Yi)&&(i.blendEquation(i.FUNC_ADD),_=Yi,T=Yi),je)switch(F){case Fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ic:i.blendFunc(i.ONE,i.ONE);break;case sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:et("WebGLState: Invalid blending: ",F);break}else switch(F){case Fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ic:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sc:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rc:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",F);break}M=null,y=null,w=null,v=null,S.set(0,0,0),I=0,g=F,R=je}return}Re=Re||fe,De=De||oe,Ke=Ke||Le,(fe!==_||Re!==T)&&(i.blendEquationSeparate(ke[fe],ke[Re]),_=fe,T=Re),(oe!==M||Le!==y||De!==w||Ke!==v)&&(i.blendFuncSeparate(j[oe],j[Le],j[De],j[Ke]),M=oe,y=Le,w=De,v=Ke),(ht.equals(S)===!1||Pe!==I)&&(i.blendColor(ht.r,ht.g,ht.b,Pe),S.copy(ht),I=Pe),g=F,R=!1}function Ee(F,fe){F.side===dt?we(i.CULL_FACE):ue(i.CULL_FACE);let oe=F.side===zt;fe&&(oe=!oe),Ce(oe),F.blending===Fs&&F.transparent===!1?me(Xi):me(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Le=F.stencilWrite;a.setTest(Le),Le&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),de(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(F){N!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),N=F)}function G(F){F!==du?(ue(i.CULL_FACE),F!==U&&(F===nc?i.cullFace(i.BACK):F===pu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),U=F}function X(F){F!==L&&(k&&i.lineWidth(F),L=F)}function de(F,fe,oe){F?(ue(i.POLYGON_OFFSET_FILL),(P!==fe||B!==oe)&&(P=fe,B=oe,o.getReversed()&&(fe=-fe,oe=-oe),i.polygonOffset(fe,oe))):we(i.POLYGON_OFFSET_FILL)}function ve(F){F?ue(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function V(F){F===void 0&&(F=i.TEXTURE0+q-1),ae!==F&&(i.activeTexture(F),ae=F)}function O(F,fe,oe){oe===void 0&&(ae===null?oe=i.TEXTURE0+q-1:oe=ae);let Le=K[oe];Le===void 0&&(Le={type:void 0,texture:void 0},K[oe]=Le),(Le.type!==F||Le.texture!==fe)&&(ae!==oe&&(i.activeTexture(oe),ae=oe),i.bindTexture(F,fe||_e[F]),Le.type=F,Le.texture=fe)}function C(){let F=K[ae];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ne(){try{i.compressedTexImage2D(...arguments)}catch(F){et("WebGLState:",F)}}function Y(){try{i.compressedTexImage3D(...arguments)}catch(F){et("WebGLState:",F)}}function Ie(){try{i.texSubImage2D(...arguments)}catch(F){et("WebGLState:",F)}}function Q(){try{i.texSubImage3D(...arguments)}catch(F){et("WebGLState:",F)}}function Ue(){try{i.compressedTexSubImage2D(...arguments)}catch(F){et("WebGLState:",F)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(F){et("WebGLState:",F)}}function We(){try{i.texStorage2D(...arguments)}catch(F){et("WebGLState:",F)}}function A(){try{i.texStorage3D(...arguments)}catch(F){et("WebGLState:",F)}}function b(){try{i.texImage2D(...arguments)}catch(F){et("WebGLState:",F)}}function z(){try{i.texImage3D(...arguments)}catch(F){et("WebGLState:",F)}}function xe(F){return u[F]!==void 0?u[F]:i.getParameter(F)}function ce(F,fe){u[F]!==fe&&(i.pixelStorei(F,fe),u[F]=fe)}function ge(F){J.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),J.copy(F))}function ye(F){te.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),te.copy(F))}function ie(F,fe){let oe=c.get(fe);oe===void 0&&(oe=new WeakMap,c.set(fe,oe));let Le=oe.get(F);Le===void 0&&(Le=i.getUniformBlockIndex(fe,F.name),i.uniformBlockBinding(fe,Le,Le),oe.set(F,Le))}function he(F,fe,oe){let Re=c.get(fe).get(F);l[Re]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Re,oe),l[Re]=oe)}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ae=null,K={},f={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,M=null,y=null,T=null,w=null,v=null,S=new Oe(0,0,0),I=0,R=!1,N=null,U=null,L=null,P=null,B=null,J.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ue,disable:we,bindFramebuffer:le,drawBuffers:Se,useProgram:Ne,setBlending:me,setMaterial:Ee,setFlipSided:Ce,setCullFace:G,setLineWidth:X,setPolygonOffset:de,setScissorTest:ve,activeTexture:V,bindTexture:O,unbindTexture:C,compressedTexImage2D:ne,compressedTexImage3D:Y,texImage2D:b,texImage3D:z,pixelStorei:ce,getParameter:xe,updateUBOMapping:ie,uniformBlockBinding:he,texStorage2D:We,texStorage3D:A,texSubImage2D:Ie,texSubImage3D:Q,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Te,scissor:ge,viewport:ye,reset:Ae}}function zv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Me,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return m?new OffscreenCanvas(A,b):ur("canvas")}function _(A,b,z){let xe=1,ce=We(A);if((ce.width>z||ce.height>z)&&(xe=z/Math.max(ce.width,ce.height)),xe<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ge=Math.floor(xe*ce.width),ye=Math.floor(xe*ce.height);f===void 0&&(f=g(ge,ye));let ie=b?g(ge,ye):f;return ie.width=ge,ie.height=ye,ie.getContext("2d").drawImage(A,0,0,ge,ye),Qe("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ge+"x"+ye+")."),ie}else return"data"in A&&Qe("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),A;return A}function M(A){return A.generateMipmaps}function y(A){i.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(A,b,z,xe,ce,ge=!1){if(A!==null){if(i[A]!==void 0)return i[A];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ye;xe&&(ye=e.get("EXT_texture_norm16"),ye||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=b;if(b===i.RED&&(z===i.FLOAT&&(ie=i.R32F),z===i.HALF_FLOAT&&(ie=i.R16F),z===i.UNSIGNED_BYTE&&(ie=i.R8),z===i.UNSIGNED_SHORT&&ye&&(ie=ye.R16_EXT),z===i.SHORT&&ye&&(ie=ye.R16_SNORM_EXT)),b===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(ie=i.R8UI),z===i.UNSIGNED_SHORT&&(ie=i.R16UI),z===i.UNSIGNED_INT&&(ie=i.R32UI),z===i.BYTE&&(ie=i.R8I),z===i.SHORT&&(ie=i.R16I),z===i.INT&&(ie=i.R32I)),b===i.RG&&(z===i.FLOAT&&(ie=i.RG32F),z===i.HALF_FLOAT&&(ie=i.RG16F),z===i.UNSIGNED_BYTE&&(ie=i.RG8),z===i.UNSIGNED_SHORT&&ye&&(ie=ye.RG16_EXT),z===i.SHORT&&ye&&(ie=ye.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(ie=i.RG8UI),z===i.UNSIGNED_SHORT&&(ie=i.RG16UI),z===i.UNSIGNED_INT&&(ie=i.RG32UI),z===i.BYTE&&(ie=i.RG8I),z===i.SHORT&&(ie=i.RG16I),z===i.INT&&(ie=i.RG32I)),b===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),z===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),z===i.UNSIGNED_INT&&(ie=i.RGB32UI),z===i.BYTE&&(ie=i.RGB8I),z===i.SHORT&&(ie=i.RGB16I),z===i.INT&&(ie=i.RGB32I)),b===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),z===i.UNSIGNED_INT&&(ie=i.RGBA32UI),z===i.BYTE&&(ie=i.RGBA8I),z===i.SHORT&&(ie=i.RGBA16I),z===i.INT&&(ie=i.RGBA32I)),b===i.RGB&&(z===i.UNSIGNED_SHORT&&ye&&(ie=ye.RGB16_EXT),z===i.SHORT&&ye&&(ie=ye.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),b===i.RGBA){let he=ge?hr:gt.getTransfer(ce);z===i.FLOAT&&(ie=i.RGBA32F),z===i.HALF_FLOAT&&(ie=i.RGBA16F),z===i.UNSIGNED_BYTE&&(ie=he===Mt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&ye&&(ie=ye.RGBA16_EXT),z===i.SHORT&&ye&&(ie=ye.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function v(A,b){let z;return A?b===null||b===Mn||b===Ji?z=i.DEPTH24_STENCIL8:b===In?z=i.DEPTH32F_STENCIL8:b===Bs&&(z=i.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Mn||b===Ji?z=i.DEPTH_COMPONENT24:b===In?z=i.DEPTH_COMPONENT32F:b===Bs&&(z=i.DEPTH_COMPONENT16),z}function S(A,b){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ot&&A.minFilter!==Rt?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function I(A){let b=new WeakRef(A);n.get(A).__ref=b,p.add(b),x.register(A,b,b)}function R(A){let b=n.get(A).__ref;b!==void 0&&(p.delete(b),x.unregister(b))}function N(A){L(A.target)}function U(A){P(A.target)}function L(A){A.removeEventListener("dispose",N),R(A),q(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function P(A){A.removeEventListener("dispose",U),R(A),se(A)}function B(){for(let A of p){let b=A.deref();b!==void 0&&(b.isRenderTarget===!0?P(b):L(b))}p.clear(),u.clear()}function q(A){let b=n.get(A);if(b.__webglInit===void 0)return;let z=A.source,xe=d.get(z);if(xe){let ce=xe[b.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&k(A),Object.keys(xe).length===0&&d.delete(z)}n.remove(A)}function k(A){let b=n.get(A);i.deleteTexture(b.__webglTexture);let z=A.source,xe=d.get(z);delete xe[b.__cacheKey],o.memory.textures--}function se(A){let b=n.get(A);b.__depthDisposeCallback&&b.__depthDisposeCallback();let z=A.depthTexture;if(z&&z.renderTarget===A&&L(z),A.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(b.__webglFramebuffer[ce]))for(let ge=0;ge<b.__webglFramebuffer[ce].length;ge++)i.deleteFramebuffer(b.__webglFramebuffer[ce][ge]);else i.deleteFramebuffer(b.__webglFramebuffer[ce]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ce])}else{if(Array.isArray(b.__webglFramebuffer))for(let ce=0;ce<b.__webglFramebuffer.length;ce++)i.deleteFramebuffer(b.__webglFramebuffer[ce]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ce=0;ce<b.__webglColorRenderbuffer.length;ce++)b.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ce]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let xe=A.textures;for(let ce=0,ge=xe.length;ce<ge;ce++){let ye=n.get(xe[ce]);ye.__webglTexture&&(i.deleteTexture(ye.__webglTexture),o.memory.textures--),n.remove(xe[ce])}n.remove(A)}let W=0;function ae(){W=0}function K(){return W}function be(A){W=A}function ze(){let A=W;return A>=s.maxTextures&&Qe("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,A}function J(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.mipmapsAutoUpdate),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function te(A,b){let z=n.get(A);if(A.isVideoTexture&&Ue(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){let xe=A.image;if(xe===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(z,A,b);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+b)}function re(A,b){let z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){Ee(z,A,b);return}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+b)}function _e(A,b){let z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){Ee(z,A,b);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+b)}function ue(A,b){let z=n.get(A);if(A.version>0&&z.__version!==A.version){Ce(z,A,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+b)}let we={[_i]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[Go]:i.MIRRORED_REPEAT},le={[Ot]:i.NEAREST,[Du]:i.NEAREST_MIPMAP_NEAREST,[Gr]:i.NEAREST_MIPMAP_LINEAR,[Rt]:i.LINEAR,[ya]:i.LINEAR_MIPMAP_NEAREST,[Kt]:i.LINEAR_MIPMAP_LINEAR},Se={[Ou]:i.NEVER,[Sc]:i.ALWAYS,[Bu]:i.LESS,[yc]:i.LEQUAL,[zu]:i.EQUAL,[Mc]:i.GEQUAL,[Hu]:i.GREATER,[ku]:i.NOTEQUAL};function Ne(A,b){if(b.type===In&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Rt||b.magFilter===ya||b.magFilter===Gr||b.magFilter===Kt||b.minFilter===Rt||b.minFilter===ya||b.minFilter===Gr||b.minFilter===Kt)&&Qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,we[b.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,we[b.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,we[b.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,le[b.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,le[b.minFilter]),b.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Se[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ot||b.minFilter!==Gr&&b.minFilter!==Kt||b.type===In&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ke(A,b){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",N),I(b));let xe=b.source,ce=d.get(xe);ce===void 0&&(ce={},d.set(xe,ce));let ge=J(b);if(ge!==A.__cacheKey){ce[ge]===void 0&&(ce[ge]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),ce[ge].usedTimes++;let ye=ce[A.__cacheKey];ye!==void 0&&(ce[A.__cacheKey].usedTimes--,ye.usedTimes===0&&k(b)),A.__cacheKey=ge,A.__webglTexture=ce[ge].texture}return z}function j(A,b,z){return Math.floor(Math.floor(A/z)/b)}function me(A,b,z,xe){let ge=A.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,z,xe,b.data);else{ge.sort((F,fe)=>F.start-fe.start);let ye=0;for(let F=1;F<ge.length;F++){let fe=ge[ye],oe=ge[F],Le=fe.start+fe.count,Re=j(oe.start,b.width,4),De=j(fe.start,b.width,4);oe.start<=Le+1&&Re===De&&j(oe.start+oe.count-1,b.width,4)===Re?fe.count=Math.max(fe.count,oe.start+oe.count-fe.start):(++ye,ge[ye]=oe)}ge.length=ye+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),he=t.getParameter(i.UNPACK_SKIP_PIXELS),Ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let F=0,fe=ge.length;F<fe;F++){let oe=ge[F],Le=Math.floor(oe.start/4),Re=Math.ceil(oe.count/4),De=Le%b.width,Ke=Math.floor(Le/b.width),ht=Re,Pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,De),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ke),t.texSubImage2D(i.TEXTURE_2D,0,De,Ke,ht,Pe,z,xe,b.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function Ee(A,b,z){let xe=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(xe=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(xe=i.TEXTURE_3D);let ce=ke(A,b),ge=b.source;t.bindTexture(xe,A.__webglTexture,i.TEXTURE0+z);let ye=n.get(ge);if(ge.version!==ye.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let Pe=gt.getPrimaries(gt.workingColorSpace),je=b.colorSpace===oi?null:gt.getPrimaries(b.colorSpace),at=b.colorSpace===oi||Pe===je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let he=_(b.image,!1,s.maxTextureSize);he=Te(b,he);let Ae=r.convert(b.format,b.colorSpace),F=r.convert(b.type),fe=w(b.internalFormat,Ae,F,b.normalized,b.colorSpace,b.isVideoTexture);Ne(xe,b);let oe,Le=b.mipmaps,Re=b.isVideoTexture!==!0,De=ye.__version===void 0||ce===!0,Ke=ge.dataReady,ht=S(b,he);if(b.isDepthTexture)fe=v(b.format===ri,b.type),De&&(Re?t.texStorage2D(i.TEXTURE_2D,1,fe,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,fe,he.width,he.height,0,Ae,F,null));else if(b.isDataTexture)if(Le.length>0){Re&&De&&t.texStorage2D(i.TEXTURE_2D,ht,fe,Le[0].width,Le[0].height);for(let Pe=0,je=Le.length;Pe<je;Pe++)oe=Le[Pe],Re?Ke&&t.texSubImage2D(i.TEXTURE_2D,Pe,0,0,oe.width,oe.height,Ae,F,oe.data):t.texImage2D(i.TEXTURE_2D,Pe,fe,oe.width,oe.height,0,Ae,F,oe.data);b.generateMipmaps=!1}else Re?(De&&t.texStorage2D(i.TEXTURE_2D,ht,fe,he.width,he.height),Ke&&me(b,he,Ae,F)):t.texImage2D(i.TEXTURE_2D,0,fe,he.width,he.height,0,Ae,F,he.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Re&&De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ht,fe,Le[0].width,Le[0].height,he.depth);for(let Pe=0,je=Le.length;Pe<je;Pe++)if(oe=Le[Pe],b.format!==zn)if(Ae!==null)if(Re){if(Ke)if(b.layerUpdates.size>0){let at=Dc(oe.width,oe.height,b.format,b.type);for(let Ge of b.layerUpdates){let St=oe.data.subarray(Ge*at/oe.data.BYTES_PER_ELEMENT,(Ge+1)*at/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Pe,0,0,Ge,oe.width,oe.height,1,Ae,St)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Pe,0,0,0,oe.width,oe.height,he.depth,Ae,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Pe,fe,oe.width,oe.height,he.depth,0,oe.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?Ke&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Pe,0,0,0,oe.width,oe.height,he.depth,Ae,F,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Pe,fe,oe.width,oe.height,he.depth,0,Ae,F,oe.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Re&&De&&t.texStorage2D(i.TEXTURE_2D,ht,fe,Le[0].width,Le[0].height);for(let Pe=0,je=Le.length;Pe<je;Pe++)oe=Le[Pe],b.format!==zn?Ae!==null?Re?Ke&&t.compressedTexSubImage2D(i.TEXTURE_2D,Pe,0,0,oe.width,oe.height,Ae,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,Pe,fe,oe.width,oe.height,0,oe.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?Ke&&t.texSubImage2D(i.TEXTURE_2D,Pe,0,0,oe.width,oe.height,Ae,F,oe.data):t.texImage2D(i.TEXTURE_2D,Pe,fe,oe.width,oe.height,0,Ae,F,oe.data)}else if(b.isDataArrayTexture)if(Re){if(De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ht,fe,he.width,he.height,he.depth),Ke)if(b.layerUpdates.size>0){let Pe=Dc(he.width,he.height,b.format,b.type);for(let je of b.layerUpdates){let at=he.data.subarray(je*Pe/he.data.BYTES_PER_ELEMENT,(je+1)*Pe/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,je,he.width,he.height,1,Ae,F,at)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ae,F,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,fe,he.width,he.height,he.depth,0,Ae,F,he.data);else if(b.isData3DTexture)Re?(De&&t.texStorage3D(i.TEXTURE_3D,ht,fe,he.width,he.height,he.depth),Ke&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ae,F,he.data)):t.texImage3D(i.TEXTURE_3D,0,fe,he.width,he.height,he.depth,0,Ae,F,he.data);else if(b.isFramebufferTexture){if(De)if(Re)t.texStorage2D(i.TEXTURE_2D,ht,fe,he.width,he.height);else{let Pe=he.width,je=he.height;for(let at=0;at<ht;at++)t.texImage2D(i.TEXTURE_2D,at,fe,Pe,je,0,Ae,F,null),Pe>>=1,je>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let Pe=i.canvas;if(Pe.hasAttribute("layoutsubtree")||Pe.setAttribute("layoutsubtree","true"),he.parentNode!==Pe){Pe.appendChild(he),u.add(b),Pe.onpaint=je=>{let at=je.changedElements;for(let Ge of u)at.includes(Ge.image)&&(Ge.needsUpdate=!0)},Pe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,he);else{let at=i.RGBA,Ge=i.RGBA,St=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,at,Ge,St,he)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Le.length>0){if(Re&&De){let Pe=We(Le[0]);t.texStorage2D(i.TEXTURE_2D,ht,fe,Pe.width,Pe.height)}for(let Pe=0,je=Le.length;Pe<je;Pe++)oe=Le[Pe],Re?Ke&&t.texSubImage2D(i.TEXTURE_2D,Pe,0,0,Ae,F,oe):t.texImage2D(i.TEXTURE_2D,Pe,fe,Ae,F,oe);b.generateMipmaps=!1}else if(Re){if(De){let Pe=We(he);t.texStorage2D(i.TEXTURE_2D,ht,fe,Pe.width,Pe.height)}Ke&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,F,he)}else t.texImage2D(i.TEXTURE_2D,0,fe,Ae,F,he);M(b)&&b.mipmapsAutoUpdate===!0&&y(xe),ye.__version=ge.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Ce(A,b,z){if(b.image.length!==6)return;let xe=ke(A,b),ce=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+z);let ge=n.get(ce);if(ce.version!==ge.__version||xe===!0){t.activeTexture(i.TEXTURE0+z);let ye=gt.getPrimaries(gt.workingColorSpace),ie=b.colorSpace===oi?null:gt.getPrimaries(b.colorSpace),he=b.colorSpace===oi||ye===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Ae=b.isCompressedTexture||b.image[0].isCompressedTexture,F=b.image[0]&&b.image[0].isDataTexture,fe=[];for(let Ge=0;Ge<6;Ge++)!Ae&&!F?fe[Ge]=_(b.image[Ge],!0,s.maxCubemapSize):fe[Ge]=F?b.image[Ge].image:b.image[Ge],fe[Ge]=Te(b,fe[Ge]);let oe=fe[0],Le=r.convert(b.format,b.colorSpace),Re=r.convert(b.type),De=w(b.internalFormat,Le,Re,b.normalized,b.colorSpace),Ke=b.isVideoTexture!==!0,ht=ge.__version===void 0||xe===!0,Pe=ce.dataReady,je=S(b,oe);Ne(i.TEXTURE_CUBE_MAP,b);let at;if(b.isDepthTexture){if(De=v(b.format===ri,b.type),ht)if(Ke)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,De,oe.width,oe.height);else for(let Ge=0;Ge<6;Ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,De,oe.width,oe.height,0,Le,Re,null)}else if(Ae){Ke&&ht&&t.texStorage2D(i.TEXTURE_CUBE_MAP,je,De,oe.width,oe.height);for(let Ge=0;Ge<6;Ge++){at=fe[Ge].mipmaps;for(let St=0;St<at.length;St++){let Vt=at[St];b.format!==zn?Le!==null?Ke?Pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,St,0,0,Vt.width,Vt.height,Le,Vt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,St,De,Vt.width,Vt.height,0,Vt.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,St,0,0,Vt.width,Vt.height,Le,Re,Vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,St,De,Vt.width,Vt.height,0,Le,Re,Vt.data)}}}else{if(at=b.mipmaps,Ke&&ht){at.length>0&&je++;let Ge=We(fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,je,De,Ge.width,Ge.height)}for(let Ge=0;Ge<6;Ge++)if(F){Ke?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,fe[Ge].width,fe[Ge].height,Le,Re,fe[Ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,De,fe[Ge].width,fe[Ge].height,0,Le,Re,fe[Ge].data);for(let St=0;St<at.length;St++){let fi=at[St].image[Ge].image;Ke?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,St+1,0,0,fi.width,fi.height,Le,Re,fi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,St+1,De,fi.width,fi.height,0,Le,Re,fi.data)}}else{Ke?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,Le,Re,fe[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,De,Le,Re,fe[Ge]);for(let St=0;St<at.length;St++){let Vt=at[St];Ke?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,St+1,0,0,Le,Re,Vt.image[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,St+1,De,Le,Re,Vt.image[Ge])}}}M(b)&&b.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ge.__version=ce.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function G(A,b,z,xe,ce,ge){let ye=r.convert(z.format,z.colorSpace),ie=r.convert(z.type),he=w(z.internalFormat,ye,ie,z.normalized,z.colorSpace),Ae=n.get(b),F=n.get(z);if(F.__renderTarget=b,!Ae.__hasExternalTextures){let fe=Math.max(1,b.width>>ge),oe=Math.max(1,b.height>>ge);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,ge,he,fe,oe,b.depth,0,ye,ie,null):t.texImage2D(ce,ge,he,fe,oe,0,ye,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),Q(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,ce,F.__webglTexture,0,Ie(b)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xe,ce,F.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function X(A,b,z){if(i.bindRenderbuffer(i.RENDERBUFFER,A),b.depthBuffer){let xe=b.depthTexture,ce=xe&&xe.isDepthTexture?xe.type:null,ge=v(b.stencilBuffer,ce),ye=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Q(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(b),ge,b.width,b.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(b),ge,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ge,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,A)}else{let xe=b.textures;for(let ce=0;ce<xe.length;ce++){let ge=xe[ce],ye=r.convert(ge.format,ge.colorSpace),ie=r.convert(ge.type),he=w(ge.internalFormat,ye,ie,ge.normalized,ge.colorSpace);Q(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(b),he,b.width,b.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(b),he,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,he,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function de(A,b,z){let xe=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(b.depthTexture);ce.__renderTarget=b;let ge=xe?b.depthTexture.image[0]:b.depthTexture.image;(!ce.__webglTexture||ge.width!==b.width||ge.height!==b.height)&&(ge.width=b.width,ge.height=b.height,b.depthTexture.needsUpdate=!0),xe?ue(b.depthTexture,0):te(b.depthTexture,0);let ye=ce.__webglTexture,ie=Ie(b),he=xe?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,Ae=b.depthTexture.format===ri?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===ii)Q(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,he,ye,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,he,ye,0);else if(b.depthTexture.format===ri)Q(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,he,ye,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,he,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ve(A){let b=n.get(A),z=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let xe=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),xe){let ce=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,xe.removeEventListener("dispose",ce)};xe.addEventListener("dispose",ce),b.__depthDisposeCallback=ce}b.__boundDepthTexture=xe}if(A.depthTexture&&!b.__autoAllocateDepthBuffer)if(z)for(let xe=0;xe<6;xe++)de(b.__webglFramebuffer[xe],A,xe);else A.texture.mipmaps.length>0?de(b.__webglFramebuffer[0],A,0):de(b.__webglFramebuffer,A,0);else if(z){b.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[xe]),b.__webglDepthbuffer[xe]===void 0)b.__webglDepthbuffer[xe]=i.createRenderbuffer(),X(b.__webglDepthbuffer[xe],A,!1);else{let ce=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=b.__webglDepthbuffer[xe];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ge)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),X(b.__webglDepthbuffer,A,!1);else{let ce=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function V(A,b,z){let xe=n.get(A);b!==void 0&&G(xe.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&ve(A)}function O(A){let b=A.texture,z=n.get(A),xe=n.get(b);A.addEventListener("dispose",U),I(A);let ce=A.textures,ge=A.isWebGLCubeRenderTarget===!0,ye=ce.length>1;if(ye||(xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture()),xe.__version=b.version,o.memory.textures++),ge){z.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(b.mipmaps.length>0){z.__webglFramebuffer[ie]=[];for(let he=0;he<b.mipmaps.length;he++)z.__webglFramebuffer[ie][he]=i.createFramebuffer()}else z.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(b.mipmaps.length>0){z.__webglFramebuffer=[];for(let ie=0;ie<b.mipmaps.length;ie++)z.__webglFramebuffer[ie]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ye)for(let ie=0,he=ce.length;ie<he;ie++){let Ae=n.get(ce[ie]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&Q(A)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ie=0;ie<ce.length;ie++){let he=ce[ie];z.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ie]);let Ae=r.convert(he.format,he.colorSpace),F=r.convert(he.type),fe=w(he.internalFormat,Ae,F,he.normalized,he.colorSpace,A.isXRRenderTarget===!0),oe=Ie(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,fe,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,z.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),X(z.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,xe.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,b);for(let ie=0;ie<6;ie++)if(b.mipmaps.length>0)for(let he=0;he<b.mipmaps.length;he++)G(z.__webglFramebuffer[ie][he],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,he);else G(z.__webglFramebuffer[ie],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);M(b)?y(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let ie=0,he=ce.length;ie<he;ie++){let Ae=ce[ie],F=n.get(Ae),fe=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(fe=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,F.__webglTexture),Ne(fe,Ae),G(z.__webglFramebuffer,A,Ae,i.COLOR_ATTACHMENT0+ie,fe,0),M(Ae)&&y(fe)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ie=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,xe.__webglTexture),Ne(ie,b),b.mipmaps.length>0)for(let he=0;he<b.mipmaps.length;he++)G(z.__webglFramebuffer[he],A,b,i.COLOR_ATTACHMENT0,ie,he);else G(z.__webglFramebuffer,A,b,i.COLOR_ATTACHMENT0,ie,0);M(b)?y(ie):b.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&ve(A)}function C(A){let b=A.textures;for(let z=0,xe=b.length;z<xe;z++){let ce=b[z];if(M(ce)&&ce.mipmapsAutoUpdate===!0){let ge=T(A),ye=n.get(ce).__webglTexture;t.bindTexture(ge,ye),y(ge),t.unbindTexture()}}}let ne=[];function Y(A){if(A.samples>0){if(Q(A)===!1){let b=A.textures,z=A.width,xe=A.height,ce=i.COLOR_BUFFER_BIT,ge=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(A),ie=b.length>1;if(ie)for(let Ae=0;Ae<b.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Ae=0;Ae<b.length;Ae++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[Ae]);let F=n.get(b[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,z,xe,0,0,z,xe,ce,i.NEAREST),l===!0&&(ne.length=0,ne.push(i.COLOR_ATTACHMENT0+Ae),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&ne.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let Ae=0;Ae<b.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,ye.__webglColorRenderbuffer[Ae]);let F=n.get(b[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,F,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let b=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ie(A){return Math.min(s.maxSamples,A.samples)}function Q(A){let b=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ue(A){let b=o.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function Te(A,b){let z=A.colorSpace,xe=A.format,ce=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==cr&&z!==oi&&(gt.getTransfer(z)===Mt?(xe!==zn||ce!==on)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",z)),b}function We(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=ze,this.resetTextureUnits=ae,this.getTextureUnits=K,this.setTextureUnits=be,this.setTexture2D=te,this.setTexture2DArray=re,this.setTexture3D=_e,this.setTextureCube=ue,this.rebindTextures=V,this.setupRenderTarget=O,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=G,this.useMultisampledRTT=Q,this.dispose=B}function Hv(i,e){function t(n,s=oi){let r,o=gt.getTransfer(s);if(n===on)return i.UNSIGNED_BYTE;if(n===Sa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ba)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pc)return i.BYTE;if(n===mc)return i.SHORT;if(n===Bs)return i.UNSIGNED_SHORT;if(n===Ma)return i.INT;if(n===Mn)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===dn)return i.HALF_FLOAT;if(n===vc)return i.ALPHA;if(n===_c)return i.RGB;if(n===zn)return i.RGBA;if(n===ii)return i.DEPTH_COMPONENT;if(n===ri)return i.DEPTH_STENCIL;if(n===$i)return i.RED;if(n===Ea)return i.RED_INTEGER;if(n===Ai)return i.RG;if(n===wa)return i.RG_INTEGER;if(n===Ta)return i.RGBA_INTEGER;if(n===Vr||n===Wr||n===Xr||n===qr)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Aa||n===Ra||n===Ca||n===Pa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ia||n===La||n===Da||n===Na||n===Ua||n===Yr||n===Fa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ia||n===La)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Da)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Na)return r.COMPRESSED_R11_EAC;if(n===Ua)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Yr)return r.COMPRESSED_RG11_EAC;if(n===Fa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Oa||n===Ba||n===za||n===Ha||n===ka||n===Ga||n===Va||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===$a)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oa)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ba)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===za)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ha)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ka)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ga)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Va)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wa)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xa)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qa)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ya)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Za)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ja)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$a)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ka||n===ja||n===Qa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ka)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ja)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===el||n===tl||n===Zr||n===nl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===el)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gv=`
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

}`,Yc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Sr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _t({vertexShader:kv,fragmentShader:Gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Bt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zc=class extends Gn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Yc,g={},_=t.getContextAttributes(),M=null,y=null,T=[],w=[],v=new Me,S=null,I=null,R=new $t;R.viewport=new lt;let N=new $t;N.viewport=new lt;let U=[R,N],L=new ma,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let te=T[J];return te===void 0&&(te=new ws,T[J]=te),te.getTargetRaySpace()},this.getControllerGrip=function(J){let te=T[J];return te===void 0&&(te=new ws,T[J]=te),te.getGripSpace()},this.getHand=function(J){let te=T[J];return te===void 0&&(te=new ws,T[J]=te),te.getHandSpace()};function q(J){let te=w.indexOf(J.inputSource);if(te===-1)return;let re=T[te];re!==void 0&&(re.update(J.inputSource,J.frame,c||o),re.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",se);for(let J=0;J<T.length;J++){let te=w[J];te!==null&&(w[J]=null,T[J].disconnect(te))}P=null,B=null,m.reset();for(let J in g)delete g[J];if(e.setRenderTarget(M),d=null,f=null,u=null,s=null,y=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),I!==null){let J=I.camera;J.fov=I.fov,J.zoom=I.zoom,J.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",k),s.addEventListener("inputsourceschange",se),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,_e=null,ue=null;_.depth&&(ue=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=_.stencil?ri:ii,_e=_.stencil?Ji:Mn);let we={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(we),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new qt(f.textureWidth,f.textureHeight,{format:zn,type:on,depthTexture:new Bn(f.textureWidth,f.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let re={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new qt(d.framebufferWidth,d.framebufferHeight,{format:zn,type:on,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ze.setContext(s),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(J){for(let te=0;te<J.removed.length;te++){let re=J.removed[te],_e=w.indexOf(re);_e>=0&&(w[_e]=null,T[_e].disconnect(re))}for(let te=0;te<J.added.length;te++){let re=J.added[te],_e=w.indexOf(re);if(_e===-1){for(let we=0;we<T.length;we++)if(we>=w.length){w.push(re),_e=we;break}else if(w[we]===null){w[we]=re,_e=we;break}if(_e===-1)break}let ue=T[_e];ue&&ue.connect(re)}}function W(J,te){te===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(te.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let te=J.near,re=J.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(re=m.depthFar)),L.near=N.near=R.near=te,L.far=N.far=R.far=re,(P!==L.near||B!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),P=L.near,B=L.far),L.layers.mask=J.layers.mask|6,R.layers.mask=L.layers.mask&-5,N.layers.mask=L.layers.mask&-3;let _e=J.parent,ue=L.cameras;W(L,_e);for(let we=0;we<ue.length;we++)W(ue[we],_e);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&J.isPerspectiveCamera&&(I={camera:J,fov:J.fov,zoom:J.zoom}),ae(J,L,_e)};function ae(J,te,re){re===null?J.matrix.copy(te.matrixWorld):(J.matrix.copy(re.matrixWorld),J.matrix.invert(),J.matrix.multiply(te.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(te.projectionMatrix),J.projectionMatrixInverse.copy(te.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ss*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(J){return g[J]};let K=null;function be(J,te){if(h=te.getViewerPose(c||o),p=te,h!==null){let re=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let _e=!1;re.length!==L.cameras.length&&(L.cameras.length=0,_e=!0);for(let Se=0;Se<re.length;Se++){let Ne=re[Se],ke=null;if(d!==null)ke=d.getViewport(Ne);else{let me=u.getViewSubImage(f,Ne);ke=me.viewport,Se===0&&(e.setRenderTargetTextures(y,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(y))}let j=U[Se];j===void 0&&(j=new $t,j.layers.enable(Se),j.viewport=new lt,U[Se]=j),j.matrix.fromArray(Ne.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Ne.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(ke.x,ke.y,ke.width,ke.height),Se===0&&(L.matrix.copy(j.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),_e===!0&&L.cameras.push(j)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Se=u.getDepthInformation(re[0]);Se&&Se.isValid&&Se.texture&&m.init(Se,s.renderState)}if(ue&&ue.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Se=0;Se<re.length;Se++){let Ne=re[Se].camera;if(Ne){let ke=g[Ne];ke||(ke=new Sr,g[Ne]=ke);let j=u.getCameraImage(Ne);ke.sourceTexture=j}}}}for(let re=0;re<T.length;re++){let _e=w[re],ue=T[re];_e!==null&&ue!==void 0&&ue.update(_e,te,c||o)}K&&K(J,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),p=null}let ze=new bf;ze.setAnimationLoop(be),this.setAnimationLoop=function(J){K=J},this.dispose=function(){}}},Vv=new tt,Df=new nt;Df.set(-1,0,0,0,1,0,0,0,1);function Wv(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Pc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===zt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===zt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),M=_.envMap,y=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Df),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===zt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xv(i,e,t,n){let s={},r={};function o(_,M){let y=M.program;n.uniformBlockBinding(_,y,s[_.id])}function a(_,M){let y=s[_.id];y===void 0&&(p(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",m));let T=M.program;n.updateUBOMapping(_,T);let w=e.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let M=i.createBuffer(),y=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],y=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,v=y.length;w<v;w++){let S=y[w];if(Array.isArray(S))for(let I=0,R=S.length;I<R;I++)h(S[I],w,I,T);else h(S,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,M,y,T){if(f(_,M,y,T)===!0){let w=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let I=0;I<v.length;I++){let R=v[I],N=x(R,!0);u(R,_.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,_.__data)}}function u(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function f(_,M,y,T){let w=_.value,v=M+"_"+y;if(Array.isArray(w)){T[v]===void 0&&(T[v]=[]);let S=T[v],I=!1;for(let R=0;R<w.length;R++)d(w[R],S,R)===!0&&(I=!0);return I}return d(w,T,v)}function d(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let T=M[y];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){let M=_.uniforms,y=0,T=16;for(let v=0,S=M.length;v<S;v++){let I=Array.isArray(M[v])?M[v]:[M[v]];for(let R=0,N=I.length;R<N;R++){let U=I[R],L=Array.isArray(U.value)?U.value:[U.value],P=Array.isArray(M[v])||Array.isArray(U.value),B=y;for(let k=0,se=L.length;k<se;k++){let W=L[k],ae=x(W,P),K=y%T,be=K%ae.boundary,ze=K+be;y+=be,ze!==0&&T-ze<ae.storage&&(y+=T-ze),k===0&&(B=y),y+=ae.storage}let q=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new q((y-B)/Float32Array.BYTES_PER_ELEMENT),U.__offset=B}}let w=y%T;return w>0&&(y+=T-w),_.__size=y,_.__cache={},this}function x(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let M=_.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var qv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qn=null;function Yv(){return qn===null&&(qn=new Mi(qv,16,16,Ai,dn),qn.name="DFG_LUT",qn.minFilter=Rt,qn.magFilter=Rt,qn.wrapS=kn,qn.wrapT=kn,qn.generateMipmaps=!1,qn.needsUpdate=!0),qn}var ol=class{constructor(e={}){let{canvas:t=Gu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=on}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=d,m=new Set([Ta,wa,Ea]),g=new Set([on,Mn,Bs,Ji,Sa,ba]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},T=null,w=null,v=[],S=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,U=null,L=null,P=null,B=null;this._outputColorSpace=bt;let q=0,k=0,se=null,W=-1,ae=null,K=new lt,be=new lt,ze=null,J=new Oe(0),te=0,re=t.width,_e=t.height,ue=1,we=null,le=null,Se=new lt(0,0,re,_e),Ne=new lt(0,0,re,_e),ke=!1,j=new Si,me=new Zo,Ee=!1,Ce=!1,G=new tt,X=new D,de=new lt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},V=!1;function O(){return se===null?ue:1}let C=n;function ne(E,H){return t.getContext(E,H)}let Y,Ie,Q,Ue,Te,We,A,b,z,xe,ce,ge,ye,ie,he,Ae,F,fe,oe,Le,Re,De,Ke;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",at,!1),t.addEventListener("webglcontextcreationerror",Ge,!1),C===null){let H="webgl2";if(C=ne(H,E),C===null)throw ne(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ht()}catch(E){throw t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),et("WebGLRenderer: "+E.message),E}function ht(){Y=new sx(C),Y.init(),Re=new Hv(C,Y),Ie=new Y0(C,Y,e,Re),Q=new Bv(C,Y),Ie.reversedDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),L=C.createFramebuffer(),P=C.createFramebuffer(),B=C.createFramebuffer(),Ue=new ax(C),Te=new Ev,We=new zv(C,Y,Q,Te,Ie,Re,Ue),A=new ix(R),b=new cm(C),De=new X0(C,b),z=new rx(C,b,Ue,De),xe=new cx(C,z,b,De,Ue),fe=new lx(C,Ie,We),he=new Z0(Te),ce=new bv(R,A,Y,Ie,De,he),ge=new Wv(R,Te),ye=new Tv,ie=new Lv(Y),F=new W0(R,A,Q,xe,p,l),Ae=new Ov(R,xe,Ie),Ke=new Xv(C,Ue,Ie,Q),oe=new q0(C,Y,Ue),Le=new ox(C,Y,Ue),Ue.programs=ce.programs,R.capabilities=Ie,R.extensions=Y,R.properties=Te,R.renderLists=ye,R.shadowMap=Ae,R.state=Q,R.info=Ue}x!==on&&(I=new ux(x,t.width,t.height,a,s,r));let Pe=new Zc(R,C);this.xr=Pe,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let E=Y.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Y.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(E){E!==void 0&&(ue=E,this.setSize(re,_e,!1))},this.getSize=function(E){return E.set(re,_e)},this.setSize=function(E,H,ee=!0){if(Pe.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}re=E,_e=H,t.width=Math.floor(E*ue),t.height=Math.floor(H*ue),ee===!0&&(t.style.width=E+"px",t.style.height=H+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(re*ue,_e*ue).floor()},this.setDrawingBufferSize=function(E,H,ee){re=E,_e=H,ue=ee,t.width=Math.floor(E*ee),t.height=Math.floor(H*ee),this.setViewport(0,0,E,H)},this.setEffects=function(E){if(x===on){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let H=0;H<E.length;H++)if(E[H].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(K)},this.getViewport=function(E){return E.copy(Se)},this.setViewport=function(E,H,ee,Z){E.isVector4?Se.set(E.x,E.y,E.z,E.w):Se.set(E,H,ee,Z),Q.viewport(K.copy(Se).multiplyScalar(O()).round())},this.getScissor=function(E){return E.copy(Ne)},this.setScissor=function(E,H,ee,Z){E.isVector4?Ne.set(E.x,E.y,E.z,E.w):Ne.set(E,H,ee,Z),Q.scissor(be.copy(Ne).multiplyScalar(O()).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(E){Q.setScissorTest(ke=E)},this.setOpaqueSort=function(E){we=E},this.setTransparentSort=function(E){le=E},this.getClearColor=function(E){return E.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(E=!0,H=!0,ee=!0){let Z=0;if(E){let $=!1;if(se!==null){let Be=se.texture.format;$=m.has(Be)}if($){let Be=se.texture.type,qe=g.has(Be),Fe=F.getClearColor(),Xe=F.getClearAlpha(),Je=Fe.r,rt=Fe.g,pt=Fe.b;qe?(_[0]=Je,_[1]=rt,_[2]=pt,_[3]=Xe,C.clearBufferuiv(C.COLOR,0,_)):(M[0]=Je,M[1]=rt,M[2]=pt,M[3]=Xe,C.clearBufferiv(C.COLOR,0,M))}else Z|=C.COLOR_BUFFER_BIT}H&&(Z|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(Z|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&C.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),F.dispose(),ye.dispose(),ie.dispose(),We.dispose(),Te.dispose(),A.dispose(),xe.dispose(),z.dispose(),De.dispose(),Ke.dispose(),ce.dispose(),Pe.dispose(),Pe.removeEventListener("sessionstart",Sh),Pe.removeEventListener("sessionend",bh),Pi.stop()};function je(E){E.preventDefault(),fr("WebGLRenderer: Context Lost."),N=!0}function at(){fr("WebGLRenderer: Context Restored."),N=!1;let E=Ue.autoReset,H=Ae.enabled,ee=Ae.autoUpdate,Z=Ae.needsUpdate,$=Ae.type;ht(),Ue.autoReset=E,Ae.enabled=H,Ae.autoUpdate=ee,Ae.needsUpdate=Z,Ae.type=$}function Ge(E){et("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function St(E){let H=E.target;H.removeEventListener("dispose",St),Vt(H)}function Vt(E){fi(E),Te.remove(E)}function fi(E){let H=Te.get(E).programs;H!==void 0&&(H.forEach(function(ee){ce.releaseProgram(ee)}),E.isShaderMaterial&&ce.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,ee,Z,$,Be){H===null&&(H=ve);let qe=$.isMesh&&$.matrixWorld.determinantAffine()<0,Fe=Rd(E,H,ee,Z,$);Q.setMaterial(Z,qe);let Xe=ee.index,Je=1;if(Z.wireframe===!0){if(Xe=z.getWireframeAttribute(ee),Xe===void 0)return;Je=2}let rt=ee.drawRange,pt=ee.attributes.position,Ye=rt.start*Je,mt=(rt.start+rt.count)*Je;Be!==null&&(Ye=Math.max(Ye,Be.start*Je),mt=Math.min(mt,(Be.start+Be.count)*Je)),Xe!==null?(Ye=Math.max(Ye,0),mt=Math.min(mt,Xe.count)):pt!=null&&(Ye=Math.max(Ye,0),mt=Math.min(mt,pt.count));let Nt=mt-Ye;if(Nt<0||Nt===1/0)return;De.setup($,Z,Fe,ee,Xe);let wt,Et=oe;if(Xe!==null&&(wt=b.get(Xe),Et=Le,Et.setIndex(wt)),$.isMesh)Z.wireframe===!0?(Q.setLineWidth(Z.wireframeLinewidth*O()),Et.setMode(C.LINES)):Et.setMode(C.TRIANGLES);else if($.isLine){let en=Z.linewidth;en===void 0&&(en=1),Q.setLineWidth(en*O()),$.isLineSegments?Et.setMode(C.LINES):$.isLineLoop?Et.setMode(C.LINE_LOOP):Et.setMode(C.LINE_STRIP)}else $.isPoints?Et.setMode(C.POINTS):$.isSprite&&Et.setMode(C.TRIANGLES);if($.isBatchedMesh)if(Y.get("WEBGL_multi_draw"))Et.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let en=$._multiDrawStarts,Ze=$._multiDrawCounts,cn=$._multiDrawCount,yt=Xe?b.get(Xe).bytesPerElement:1,Ii=Te.get(Z).currentProgram.getUniforms();for(let tn=0;tn<cn;tn++)Ii.setValue(C,"_gl_DrawID",tn),Et.render(en[tn]/yt,Ze[tn])}else if($.isInstancedMesh)Et.renderInstances(Ye,Nt,$.count);else if(ee.isInstancedBufferGeometry){let en=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ze=Math.min(ee.instanceCount,en);Et.renderInstances(Ye,Nt,Ze)}else Et.render(Ye,Nt)};function Mh(E,H,ee,Z){U!==null&&E.isNodeMaterial&&U.setObject(Z,E),Ee===!0&&he.setState(E,ee,!1),E.transparent===!0&&E.side===dt&&E.forceSinglePass===!1?(E.side=zt,E.needsUpdate=!0,qs(E,H,Z),E.side=Ti,E.needsUpdate=!0,qs(E,H,Z),E.side=dt):qs(E,H,Z)}this.compile=function(E,H,ee=null){ee===null&&(ee=E),U!==null&&U.renderStart(E,H,ee),w=ie.get(ee),w.init(H),S.push(w),ee.traverseVisible(function($){$.isLight&&$.layers.test(H.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),E!==ee&&E.traverseVisible(function($){$.isLight&&$.layers.test(H.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),Ce=this.localClippingEnabled,Ee=he.init(this.clippingPlanes,Ce),Ee===!0&&he.setGlobalState(this.clippingPlanes,H),U!==null&&Ae.render(w.state.shadowsArray,ee,H);let Z=new Set;return E.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Be=$.material;if(Be)if(Array.isArray(Be))for(let qe=0;qe<Be.length;qe++){let Fe=Be[qe];Mh(Fe,ee,H,$),Z.add(Fe)}else Mh(Be,ee,H,$),Z.add(Be)}),w=S.pop(),U!==null&&U.renderEnd(),Z},this.compileAsync=function(E,H,ee=null){let Z=this.compile(E,H,ee);return new Promise($=>{function Be(){if(Z.forEach(function(qe){let Xe=Te.get(qe).currentProgram;(Xe===void 0||Xe.isReady())&&Z.delete(qe)}),Z.size===0){$(E);return}setTimeout(Be,10)}Y.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let _l=null;function Td(E){_l&&_l(E)}function Sh(){Pi.stop()}function bh(){Pi.start()}let Pi=new bf;Pi.setAnimationLoop(Td),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(E){_l=E,Pe.setAnimationLoop(E),E===null?Pi.stop():Pi.start()},Pe.addEventListener("sessionstart",Sh),Pe.addEventListener("sessionend",bh),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(E,H);let ee=Pe.enabled===!0&&Pe.isPresenting===!0,Z=I!==null&&(se===null||ee)&&I.begin(R,se);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Pe.enabled===!0&&Pe.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Pe.cameraAutoUpdate===!0&&Pe.updateCamera(H),H=Pe.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,H,se),w=ie.get(E,S.length),w.init(H),w.state.textureUnits=We.getTextureUnits(),S.push(w),G.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?me.setFromArrayCamera(H):j.setFromProjectionMatrix(G,Tn,H.reversedDepth),Ce=this.localClippingEnabled,Ee=he.init(this.clippingPlanes,Ce),T=ye.get(E,v.length),T.init(),v.push(T),this.info.render.frame++,Pe.enabled===!0&&Pe.isPresenting===!0){let qe=R.xr.getDepthSensingMesh();qe!==null&&yl(qe,H,-1/0,R.sortObjects)}yl(E,H,0,R.sortObjects),T.finish(),U!==null&&U.updateLights(w.state.lightsArray),R.sortObjects===!0&&T.sort(we,le),V=Pe.enabled===!1||Pe.isPresenting===!1||Pe.hasDepthSensing()===!1,V&&F.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&he.beginShadows();let $=w.state.shadowsArray;if(Ae.render($,E,H),Ee===!0&&he.endShadows(),(Z&&I.hasRenderPass())===!1){let qe=T.opaque,Fe=T.transmissive;if(w.setupLights(),H.isArrayCamera){let Xe=H.cameras;if(Fe.length>0)for(let Je=0,rt=Xe.length;Je<rt;Je++){let pt=Xe[Je];wh(qe,Fe,E,pt)}V&&F.render(E);for(let Je=0,rt=Xe.length;Je<rt;Je++){let pt=Xe[Je];Eh(T,E,pt,pt.viewport)}}else Fe.length>0&&wh(qe,Fe,E,H),V&&F.render(E),Eh(T,E,H)}se!==null&&k===0&&(We.updateMultisampleRenderTarget(se),We.updateRenderTargetMipmap(se)),Z&&I.end(R),E.isScene===!0&&E.onAfterRender(R,E,H),De.resetDefaultState(),W=-1,ae=null,S.pop(),S.length>0?(w=S[S.length-1],We.setTextureUnits(w.state.textureUnits),Ee===!0&&he.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,U!==null&&U.renderEnd()};function yl(E,H,ee,Z){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)ee=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let qe=H.isArrayCamera?me:j;if(!E.frustumCulled||E.intersectsFrustum(qe)){Z&&de.setFromMatrixPosition(E.matrixWorld).applyMatrix4(G);let Fe=xe.update(E),Xe=E.material;Xe.visible&&T.push(E,Fe,Xe,ee,de.z,null,H)}}else if(E.isMesh||E.isLine||E.isPoints){let qe=H.isArrayCamera?me:j;if(!E.frustumCulled||E.intersectsFrustum(qe)){let Fe=xe.update(E),Xe=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),de.copy(E.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),de.copy(Fe.boundingSphere.center)),de.applyMatrix4(E.matrixWorld).applyMatrix4(G)),Array.isArray(Xe)){let Je=Fe.groups;for(let rt=0,pt=Je.length;rt<pt;rt++){let Ye=Je[rt],mt=Xe[Ye.materialIndex];mt&&mt.visible&&T.push(E,Fe,mt,ee,de.z,Ye,H)}}else Xe.visible&&T.push(E,Fe,Xe,ee,de.z,null,H)}}}let Be=E.children;for(let qe=0,Fe=Be.length;qe<Fe;qe++)yl(Be[qe],H,ee,Z)}function Eh(E,H,ee,Z){let{opaque:$,transmissive:Be,transparent:qe}=E;w.setupLightsView(ee),Ee===!0&&he.setGlobalState(R.clippingPlanes,ee),Z&&Q.viewport(K.copy(Z)),$.length>0&&so($,H,ee),Be.length>0&&so(Be,H,ee),qe.length>0&&so(qe,H,ee),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function wh(E,H,ee,Z){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Z.id]===void 0){let Ye=Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Z.id]=new qt(1,1,{generateMipmaps:!0,type:Ye?dn:on,minFilter:Kt,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let Be=w.state.transmissionRenderTarget[Z.id],qe=Z.viewport||K;Be.setSize(qe.z*R.transmissionResolutionScale,qe.w*R.transmissionResolutionScale);let Fe=R.getRenderTarget(),Xe=R.getActiveCubeFace(),Je=R.getActiveMipmapLevel();R.setRenderTarget(Be),R.getClearColor(J),te=R.getClearAlpha(),te<1&&R.setClearColor(16777215,.5),R.clear(),V&&F.render(ee);let rt=R.toneMapping;R.toneMapping=Xn;let pt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),w.setupLightsView(Z),Ee===!0&&he.setGlobalState(R.clippingPlanes,Z),so(E,ee,Z),We.updateMultisampleRenderTarget(Be),We.updateRenderTargetMipmap(Be),Y.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let mt=0,Nt=H.length;mt<Nt;mt++){let wt=H[mt],{object:Et,geometry:en,material:Ze,group:cn}=wt;if(Ze.side===dt&&Et.layers.test(Z.layers)){let yt=Ze.side;Ze.side=zt,Ze.needsUpdate=!0,Th(Et,ee,Z,en,Ze,cn),Ze.side=yt,Ze.needsUpdate=!0,Ye=!0}}Ye===!0&&(We.updateMultisampleRenderTarget(Be),We.updateRenderTargetMipmap(Be))}R.setRenderTarget(Fe,Xe,Je),R.setClearColor(J,te),pt!==void 0&&(Z.viewport=pt),R.toneMapping=rt}function so(E,H,ee){let Z=H.isScene===!0?H.overrideMaterial:null;for(let $=0,Be=E.length;$<Be;$++){let qe=E[$],{object:Fe,geometry:Xe,group:Je}=qe,rt=qe.material;rt.allowOverride===!0&&Z!==null&&(rt=Z),Fe.layers.test(ee.layers)&&Th(Fe,H,ee,Xe,rt,Je)}}function Th(E,H,ee,Z,$,Be){U!==null&&$.isNodeMaterial&&U.setObject(E,$),E.onBeforeRender(R,H,ee,Z,$,Be),E.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),$.onBeforeRender(R,H,ee,Z,E,Be),$.transparent===!0&&$.side===dt&&$.forceSinglePass===!1?($.side=zt,$.needsUpdate=!0,R.renderBufferDirect(ee,H,Z,$,E,Be),$.side=Ti,$.needsUpdate=!0,R.renderBufferDirect(ee,H,Z,$,E,Be),$.side=dt):R.renderBufferDirect(ee,H,Z,$,E,Be),E.onAfterRender(R,H,ee,Z,$,Be)}function Ah(E){let H=0;for(let ee of E)ee.texture!==null&&H++;return H}function qs(E,H,ee){H.isScene!==!0&&(H=ve);let Z=Te.get(E),$=w.state.lights,Be=w.state.shadowsArray,qe=$.state.version,Fe=ce.getParameters(E,$.state,Be,H,ee,w.state.lightProbeGridArray),Xe=ce.getProgramCacheKey(Fe),Je=Z.programs;Z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?H.environment:null,Z.fog=H.fog;let rt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Z.envMap=A.get(E.envMap||Z.environment,rt),Z.envMapRotation=Z.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,Je===void 0&&(E.addEventListener("dispose",St),Je=new Map,Z.programs=Je,Z.programVariants=new Map);let pt=Je.get(Xe);if(pt!==void 0){if(Z.currentProgram===pt&&Z.lightsStateVersion===qe)return Ch(E,Fe),pt}else Fe.uniforms=ce.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,ee,Fe),E.onBeforeCompile(Fe,R),pt=ce.acquireProgram(Fe,Xe),Je.set(Xe,pt),Z.uniforms=Fe.uniforms;let Ye=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ye.clippingPlanes=he.uniform),Ch(E,Fe),Z.needsLights=Pd(E),Z.lightsStateVersion=qe,Z.needsLights&&(Ye.ambientLightColor.value=$.state.ambient,Ye.lightProbe.value=$.state.probe,Ye.sunLights.value=$.state.sun,Ye.sunLightShadows.value=$.state.sunShadow,Ye.directionalLights.value=$.state.directional,Ye.directionalLightShadows.value=$.state.directionalShadow,Ye.spotLights.value=$.state.spot,Ye.spotLightShadows.value=$.state.spotShadow,Ye.rectAreaLights.value=$.state.rectArea,Ye.ltc_1.value=$.state.rectAreaLTC1,Ye.ltc_2.value=$.state.rectAreaLTC2,Ye.pointLights.value=$.state.point,Ye.pointLightShadows.value=$.state.pointShadow,Ye.hemisphereLights.value=$.state.hemi,Ye.sunShadowMatrix.value=$.state.sunShadowMatrix,Ye.sunShadowCascade.value=$.state.sunShadowCascade,Ye.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ye.spotLightMatrix.value=$.state.spotLightMatrix,Ye.spotLightMap.value=$.state.spotLightMap,Ye.pointShadowMatrix.value=$.state.pointShadowMatrix),Z.numLightProbeGrids=Ah(w.state.lightProbeGridArray),Z.currentProgram=pt,Z.uniformsList=null,pt}function Ad(E,H,ee,Z,$){let Be=Te.get(E),qe=Be.currentProgram.id+","+Z+","+$,Fe=Be.programVariants.get(qe);return Fe===void 0?(Fe=qs(E,H,ee),Be.programVariants.set(qe,Fe)):(Be.currentProgram=Fe,Be.uniformsList=null,Be.outputColorSpace=Z,Be.toneMapping=$),Fe}function Rh(E){if(E.uniformsList===null){let H=E.currentProgram.getUniforms();E.uniformsList=zs.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function Ch(E,H){let ee=Te.get(E);ee.outputColorSpace=H.outputColorSpace,ee.batching=H.batching,ee.batchingColor=H.batchingColor,ee.instancing=H.instancing,ee.instancingColor=H.instancingColor,ee.instancingMorph=H.instancingMorph,ee.skinning=H.skinning,ee.morphTargets=H.morphTargets,ee.morphNormals=H.morphNormals,ee.morphColors=H.morphColors,ee.morphTargetsCount=H.morphTargetsCount,ee.numClippingPlanes=H.numClippingPlanes,ee.numIntersection=H.numClipIntersection,ee.vertexAlphas=H.vertexAlphas,ee.vertexTangents=H.vertexTangents,ee.toneMapping=H.toneMapping}function Rd(E,H,ee,Z,$){H.isScene!==!0&&(H=ve),We.resetTextureUnits();let Be=H.fog,qe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?H.environment:null,Fe=se===null?R.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:gt.workingColorSpace,Xe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Je=A.get(Z.envMap||qe,Xe),rt=Z.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,pt=!!ee.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ye=!!ee.morphAttributes.position,mt=!!ee.morphAttributes.normal,Nt=!!ee.morphAttributes.color,wt=Xn;Z.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(wt=R.toneMapping);let Et=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,en=Et!==void 0?Et.length:0,Ze=Te.get(Z),cn=w.state.lights;if(Ee===!0&&(Ce===!0||E!==ae)){let It=E===ae&&Z.id===W;he.setState(Z,E,It)}let yt=!1,Ii=!1;Z.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==cn.state.version||$.isBatchedMesh&&Ze.batching===!1||!$.isBatchedMesh&&Ze.batching===!0||$.isBatchedMesh&&Ze.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ze.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ze.instancing===!1||!$.isInstancedMesh&&Ze.instancing===!0||$.isSkinnedMesh&&Ze.skinning===!1||!$.isSkinnedMesh&&Ze.skinning===!0||$.isInstancedMesh&&Ze.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ze.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ze.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ze.instancingMorph===!1&&$.morphTexture!==null||Ze.envMap!==Je||Z.fog===!0&&Ze.fog!==Be||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==he.numPlanes||Ze.numIntersection!==he.numIntersection)||Ze.vertexAlphas!==rt||Ze.vertexTangents!==pt||Ze.morphTargets!==Ye||Ze.morphNormals!==mt||Ze.morphColors!==Nt||Ze.morphTargetsCount!==en||Ze.numLightProbeGrids!==Ah(w.state.lightProbeGridArray)?yt=!0:(Ze.outputColorSpace!==Fe||Ze.toneMapping!==wt)&&(Ii=!0):(yt=!0,Ze.__version=Z.version);let tn=Ze.currentProgram;(yt===!0||Ii===!0)&&(tn=Ii===!0?Ad(Z,H,$,Fe,wt):qs(Z,H,$),U&&Z.isNodeMaterial&&U.onUpdateProgram(Z,tn,Ze));let ro=!1,di=!1,Li=!1,xt=tn.getUniforms(),Jt=Ze.uniforms;if(Q.useProgram(tn.program)&&(ro=!0,di=!0,Li=!0),Z.id!==W&&(W=Z.id,di=!0),ro||ae!==E){Q.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),xt.setValue(C,"projectionMatrix",E.projectionMatrix),xt.setValue(C,"viewMatrix",E.matrixWorldInverse);let Wt=xt.map.cameraPosition;Wt!==void 0&&Wt.setValue(C,X.setFromMatrixPosition(E.matrixWorld)),Ie.logarithmicDepthBuffer&&xt.setValue(C,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&xt.setValue(C,"isOrthographic",E.isOrthographicCamera===!0),ae!==E&&(ae=E,di=!0,Li=!0)}if(Ze.needsLights&&(cn.state.sunShadowMap.length>0&&xt.setValue(C,"sunShadowMap",cn.state.sunShadowMap,We),cn.state.directionalShadowMap.length>0&&xt.setValue(C,"directionalShadowMap",cn.state.directionalShadowMap,We),cn.state.spotShadowMap.length>0&&xt.setValue(C,"spotShadowMap",cn.state.spotShadowMap,We),cn.state.pointShadowMap.length>0&&xt.setValue(C,"pointShadowMap",cn.state.pointShadowMap,We)),$.isSkinnedMesh){xt.setOptional(C,$,"bindMatrix"),xt.setOptional(C,$,"bindMatrixInverse");let It=$.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),xt.setValue(C,"boneTexture",It.boneTexture,We))}$.isBatchedMesh&&(xt.setOptional(C,$,"batchingTexture"),xt.setValue(C,"batchingTexture",$._matricesTexture,We),xt.setOptional(C,$,"batchingIdTexture"),xt.setValue(C,"batchingIdTexture",$._indirectTexture,We),xt.setOptional(C,$,"batchingColorTexture"),$._colorsTexture!==null&&xt.setValue(C,"batchingColorTexture",$._colorsTexture,We));let Dn=ee.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&fe.update($,ee,tn),(di||Ze.receiveShadow!==$.receiveShadow)&&(Ze.receiveShadow=$.receiveShadow,xt.setValue(C,"receiveShadow",$.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&H.environment!==null&&(Jt.envMapIntensity.value=H.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=Yv()),di){if(xt.setValue(C,"toneMappingExposure",R.toneMappingExposure),Ze.needsLights&&Cd(Jt,Li),Be&&Z.fog===!0&&ge.refreshFogUniforms(Jt,Be),ge.refreshMaterialUniforms(Jt,Z,ue,_e,w.state.transmissionRenderTarget[E.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let It=y,Wt=0;for(let Jn of w.state.lightProbeGridArray)Jn.texture!==null&&(It.textures[Wt]=Jn.texture,It.min[Wt]=Jn.boundingBox.min,It.max[Wt]=Jn.boundingBox.max,It.resolution[Wt]=Jn.resolution,Wt++);for(let Jn in It)It[Jn].length=Wt;Jt.probesSH.value=It.textures,Jt.probesMin.value=It.min,Jt.probesMax.value=It.max,Jt.probesResolution.value=It.resolution}zs.upload(C,Rh(Ze),Jt,We)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(zs.upload(C,Rh(Ze),Jt,We),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&xt.setValue(C,"center",$.center),xt.setValue(C,"modelViewMatrix",$.modelViewMatrix),xt.setValue(C,"normalMatrix",$.normalMatrix),xt.setValue(C,"modelMatrix",$.matrixWorld),Z.uniformsGroups!==void 0){let It=Z.uniformsGroups;for(let Wt=0,Jn=It.length;Wt<Jn;Wt++){let Ih=It[Wt];Ke.update(Ih,tn),Ke.bind(Ih,tn)}}return tn}function Cd(E,H){E.ambientLightColor.needsUpdate=H,E.lightProbe.needsUpdate=H,E.sunLights.needsUpdate=H,E.sunLightShadows.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function Pd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(E,H,ee){let Z=Te.get(E);Z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Te.get(E.texture).__webglTexture=H,Te.get(E.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ee,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,H){let ee=Te.get(E);ee.__webglFramebuffer=H,ee.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(E,H=0,ee=0){se=E,q=H,k=ee;let Z=null,$=!1,Be=!1;if(E){let Fe=Te.get(E);if(Fe.__useDefaultFramebuffer!==void 0){Q.bindFramebuffer(C.FRAMEBUFFER,Fe.__webglFramebuffer),K.copy(E.viewport),be.copy(E.scissor),ze=E.scissorTest,Q.viewport(K),Q.scissor(be),Q.setScissorTest(ze),W=-1;return}else if(Fe.__webglFramebuffer===void 0)We.setupRenderTarget(E);else if(Fe.__hasExternalTextures)We.rebindTextures(E,Te.get(E.texture).__webglTexture,Te.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let rt=E.depthTexture;if(Fe.__boundDepthTexture!==rt){if(rt!==null&&Te.has(rt)&&(E.width!==rt.image.width||E.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(E)}}let Xe=E.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Be=!0);let Je=Te.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Je[H])?Z=Je[H][ee]:Z=Je[H],$=!0):E.samples>0&&We.useMultisampledRTT(E)===!1?Z=Te.get(E).__webglMultisampledFramebuffer:Array.isArray(Je)?Z=Je[ee]:Z=Je,K.copy(E.viewport),be.copy(E.scissor),ze=E.scissorTest}else K.copy(Se).multiplyScalar(ue).floor(),be.copy(Ne).multiplyScalar(ue).floor(),ze=ke;if(ee!==0&&(Z=L),Q.bindFramebuffer(C.FRAMEBUFFER,Z)&&Q.drawBuffers(E,Z),Q.viewport(K),Q.scissor(be),Q.setScissorTest(ze),$){let Fe=Te.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+H,Fe.__webglTexture,ee)}else if(Be){let Fe=H;for(let Xe=0;Xe<E.textures.length;Xe++){let Je=Te.get(E.textures[Xe]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Xe,Je.__webglTexture,ee,Fe)}}else if(E!==null&&ee!==0){let Fe=Te.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Fe.__webglTexture,ee)}W=-1};function Ph(E){let H=Te.get(E);return(H.__readFormat!==E.format||H.__readType!==E.type)&&(H.__readFormat=E.format,H.__readType=E.type,H.__formatReadable=Ie.textureFormatReadable(E.format),H.__typeReadable=Ie.textureTypeReadable(E.type)),H}this.readRenderTargetPixels=function(E,H,ee,Z,$,Be,qe,Fe=0){if(!(E&&E.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=Te.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&qe!==void 0&&(Xe=Xe[qe],Array.isArray(Xe)&&(Xe=Xe[0])),Xe){Q.bindFramebuffer(C.FRAMEBUFFER,Xe);try{let Je=E.textures[Fe],rt=Je.format,pt=Je.type;E.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Fe);let Ye=Ph(Je);if(Ye.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-Z&&ee>=0&&ee<=E.height-$&&C.readPixels(H,ee,Z,$,Re.convert(rt),Re.convert(pt),Be)}finally{let Je=se!==null?Te.get(se).__webglFramebuffer:null;Q.bindFramebuffer(C.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(E,H,ee,Z,$,Be,qe,Fe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=Te.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&qe!==void 0&&(Xe=Xe[qe],Array.isArray(Xe)&&(Xe=Xe[0])),Xe)if(H>=0&&H<=E.width-Z&&ee>=0&&ee<=E.height-$){Q.bindFramebuffer(C.FRAMEBUFFER,Xe);let Je=E.textures[Fe],rt=Je.format,pt=Je.type;E.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Fe);let Ye=Ph(Je);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,mt),C.bufferData(C.PIXEL_PACK_BUFFER,Be.byteLength,C.STREAM_READ),C.readPixels(H,ee,Z,$,Re.convert(rt),Re.convert(pt),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null);let Nt=se!==null?Te.get(se).__webglFramebuffer:null;Q.bindFramebuffer(C.FRAMEBUFFER,Nt);let wt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Wu(C,wt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,mt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Be),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(mt),C.deleteSync(wt),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,H=null,ee=0){let Z=Math.pow(2,-ee),$=Math.floor(E.image.width*Z),Be=Math.floor(E.image.height*Z),qe=H!==null?H.x:0,Fe=H!==null?H.y:0;We.setTexture2D(E,0),C.copyTexSubImage2D(C.TEXTURE_2D,ee,0,0,qe,Fe,$,Be),Q.unbindTexture()},this.copyTextureToTexture=function(E,H,ee=null,Z=null,$=0,Be=0){let qe,Fe,Xe,Je,rt,pt,Ye,mt,Nt,wt=E.isCompressedTexture?E.mipmaps[Be]:E.image;if(ee!==null)qe=ee.max.x-ee.min.x,Fe=ee.max.y-ee.min.y,Xe=ee.isBox3?ee.max.z-ee.min.z:1,Je=ee.min.x,rt=ee.min.y,pt=ee.isBox3?ee.min.z:0;else{let xt=Math.pow(2,-$);qe=Math.floor(wt.width*xt),Fe=Math.floor(wt.height*xt),E.isDataArrayTexture?Xe=wt.depth:E.isData3DTexture?Xe=Math.floor(wt.depth*xt):Xe=1,Je=0,rt=0,pt=0}Z!==null?(Ye=Z.x,mt=Z.y,Nt=Z.z):(Ye=0,mt=0,Nt=0);let Et=Re.convert(H.format),en=Re.convert(H.type),Ze;H.isData3DTexture?(We.setTexture3D(H,0),Ze=C.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(We.setTexture2DArray(H,0),Ze=C.TEXTURE_2D_ARRAY):(We.setTexture2D(H,0),Ze=C.TEXTURE_2D),Q.activeTexture(C.TEXTURE0),Q.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,H.flipY),Q.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Q.pixelStorei(C.UNPACK_ALIGNMENT,H.unpackAlignment);let cn=Q.getParameter(C.UNPACK_ROW_LENGTH),yt=Q.getParameter(C.UNPACK_IMAGE_HEIGHT),Ii=Q.getParameter(C.UNPACK_SKIP_PIXELS),tn=Q.getParameter(C.UNPACK_SKIP_ROWS),ro=Q.getParameter(C.UNPACK_SKIP_IMAGES);Q.pixelStorei(C.UNPACK_ROW_LENGTH,wt.width),Q.pixelStorei(C.UNPACK_IMAGE_HEIGHT,wt.height),Q.pixelStorei(C.UNPACK_SKIP_PIXELS,Je),Q.pixelStorei(C.UNPACK_SKIP_ROWS,rt),Q.pixelStorei(C.UNPACK_SKIP_IMAGES,pt);let di=E.isDataArrayTexture||E.isData3DTexture,Li=H.isDataArrayTexture||H.isData3DTexture;if(E.isDepthTexture){let xt=Te.get(E),Jt=Te.get(H),Dn=Te.get(xt.__renderTarget),It=Te.get(Jt.__renderTarget);Q.bindFramebuffer(C.READ_FRAMEBUFFER,Dn.__webglFramebuffer),Q.bindFramebuffer(C.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Wt=0;Wt<Xe;Wt++)di&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Te.get(E).__webglTexture,$,pt+Wt),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Te.get(H).__webglTexture,Be,Nt+Wt)),C.blitFramebuffer(Je,rt,Je+qe,rt+Fe,Ye,mt,Ye+qe,mt+Fe,C.DEPTH_BUFFER_BIT,C.NEAREST);Q.bindFramebuffer(C.READ_FRAMEBUFFER,null),Q.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if($!==0||E.isRenderTargetTexture||Te.has(E)){let xt=Te.get(E),Jt=Te.get(H);Q.bindFramebuffer(C.READ_FRAMEBUFFER,P),Q.bindFramebuffer(C.DRAW_FRAMEBUFFER,B);for(let Dn=0;Dn<Xe;Dn++)di?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,xt.__webglTexture,$,pt+Dn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,xt.__webglTexture,$),Li?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Jt.__webglTexture,Be,Nt+Dn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Jt.__webglTexture,Be),$!==0?C.blitFramebuffer(Je,rt,Je+qe,rt+Fe,Ye,mt,Ye+qe,mt+Fe,C.COLOR_BUFFER_BIT,C.NEAREST):Li?C.copyTexSubImage3D(Ze,Be,Ye,mt,Nt+Dn,Je,rt,qe,Fe):C.copyTexSubImage2D(Ze,Be,Ye,mt,Je,rt,qe,Fe);Q.bindFramebuffer(C.READ_FRAMEBUFFER,null),Q.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Li?E.isDataTexture||E.isData3DTexture?C.texSubImage3D(Ze,Be,Ye,mt,Nt,qe,Fe,Xe,Et,en,wt.data):H.isCompressedArrayTexture?C.compressedTexSubImage3D(Ze,Be,Ye,mt,Nt,qe,Fe,Xe,Et,wt.data):C.texSubImage3D(Ze,Be,Ye,mt,Nt,qe,Fe,Xe,Et,en,wt):E.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Be,Ye,mt,qe,Fe,Et,en,wt.data):E.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Be,Ye,mt,wt.width,wt.height,Et,wt.data):C.texSubImage2D(C.TEXTURE_2D,Be,Ye,mt,qe,Fe,Et,en,wt);Q.pixelStorei(C.UNPACK_ROW_LENGTH,cn),Q.pixelStorei(C.UNPACK_IMAGE_HEIGHT,yt),Q.pixelStorei(C.UNPACK_SKIP_PIXELS,Ii),Q.pixelStorei(C.UNPACK_SKIP_ROWS,tn),Q.pixelStorei(C.UNPACK_SKIP_IMAGES,ro),Be===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&C.generateMipmap(Ze),Q.unbindTexture()},this.initRenderTarget=function(E){Te.get(E).__webglFramebuffer===void 0&&We.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?We.setTextureCube(E,0):E.isData3DTexture?We.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?We.setTexture2DArray(E,0):We.setTexture2D(E,0),Q.unbindTexture()},this.resetState=function(){q=0,k=0,se=null,Q.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};function Nf(i){let e=new Ct(new ct(1,1,1),new Pt,4096),t=new Ct(new ct(1,1,1),new rn,1024),n=new vt,s=new Oe;for(let h of[e,t])h.frustumCulled=!1,h.count=0,h.instanceMatrix.setUsage(ai),i.add(h);function r(h,u,f,d,p,x,m,g=!1,_=0){let M=g?t:e;M.count>=M.instanceMatrix.count||(n.rotation.y=_,n.position.set(h,u,f),n.scale.set(d,p,x),n.updateMatrix(),M.setMatrixAt(M.count,n.matrix),M.setColorAt(M.count++,s.set(m)))}function o(h,u,f){let d=h.flip?-1:1,p=h.dog?1:.73,x=h.col,m=h.down>0,g=(_,M,y,T,w,v)=>r(u+d*_*p,(m?.45:1)*M*p+.2,f+y*p,T*p,w*p*(m?.45:1),v*p,x);g(0,2.1,0,4.6,1.8,1.8),g(2,3.2,0,1.7,1.55,1.7),g(2.9,2.95,0,.9,.65,1.15),g(-2.45,2.8,0,.65,h.dog?1.5:2.4,.65);for(let _ of[-1,1])for(let M of[-1,1])g(_*1.45+.26*Math.sin(h.anim*2+_*M),.86,M*.63,.63,1.6,.63)}function a(h,u,f){let d=f?4.7:3.3;r(h,3.8,u,d,d*.83,d,"#bd8754"),r(h,3.82,u,d*.22,d*.85,d+.05,"#e9c896")}function l(h,u){let f=h.a.dx,d=h.a.dy,p=h.lanes*8+2,x=h.hx-d*p,m=h.hy+f*p,g=-Math.atan2(d,f);r(x,8,m,.8,16,.8,"#5a6669"),r((x+h.hx)/2,16,(m+h.hy)/2,1,.7,p+1,"#65767a",!1,g),r(h.hx,14,h.hy,1.5,5.9,3,"#26343a",!1,g);for(let[_,M]of["r","y","g"].entries()){let y=u===M?{r:"#ff5454",y:"#ffd147",g:"#53ef89"}[M]:"#46504c";r(h.hx-.81*f,15.65-1.65*_,h.hy-.81*d,.24,1.3,1.4,y,u===M,g)}}let c=[e.material,t.material];return{pet:o,parcel:a,signal:l,dress(h){e.material=h?h.realize(c[0]):c[0],t.material=h?h.realize(c[1],{glow:7}):c[1],e.castShadow=e.receiveShadow=!!h},begin(){e.count=t.count=0},finish(){for(let h of[e,t])h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0)}}}function Zv(){let i=[[0,0,0],[.27,.16,-.08],[.29,.22,0],[.27,.16,.08],[.65,.045,-.095],[.66,.1,0],[.65,.045,.095],[1,-.22,0]],e=new ot;return e.setAttribute("position",new He(i.flat(),3)),e.setIndex([0,2,1,0,3,2,1,2,4,4,2,5,2,3,6,2,6,5,4,5,7,5,6,7]),e.computeVertexNormals(),e}function Uf(i,e,t){let n={box:new ct,trunk:new ut(.38,.56,1,8),leaf:Zv(),poste:new ut(.38,.56,1,8),braco:new ct,canopy:new Cs(1,1,8)},s=new Pt({flatShading:!0}),r=s.clone();r.side=dt;let o=new vt,a=new Oe,l=new Map,c=[];function h(d,p,x,m,g,_,M,y,T=0,w=0){o.position.set(p,x,m),o.scale.set(g,_,M),o.rotation.set(0,T,w),o.updateMatrix(),l.has(d)||l.set(d,[]),l.get(d).push([o.matrix.clone(),y])}function u(d,p,x){let m=23+x%11,g=.07+x%4*.015;h("trunk",d,m/2,p,1.9,m,1.9,"#94744e",0,g);for(let _=0;_<8;_++){let M=m*(.51+(_*7+x)%9*.021);h("leaf",d-m*.5*Math.sin(g),m-.12,p,M,M,M,["#438356","#589451","#317b57","#73a356"][(x+_)%4],x+_*Math.PI/4)}}function f(){for(let d of c)i.remove(d),d.dispose();c.length=0,l.clear();for(let d=2;d<e.H-2;d++)for(let p=2;p<e.W-2;p++){if(!e.onCoast(p,d))continue;let x=e.get(p,d),m=p*16+8,g=d*16+8,_=p*37+d*19;if(x===5){u(m,g,_);continue}if(x!==0)continue;let M=d===3||d===e.H-4,y=p===3||p===e.W-4;if(!(M&&p%12===5||y&&d%12===5))continue;h("trunk",m,3.8,g,.54,7.6,.54,"#9f7952"),h("canopy",m,8,g,5.4,2.9,5.4,_%3?"#ef8559":"#eab854",_);let T=M?0:Math.PI/2,w=m+(M?8:0),v=g+(M?0:8);h("box",w,1.9,v,6.7,.6,2.25,"#b77e52",T),h("box",w+(M?0:.88),3,v+(M?.88:0),6.7,1.75,.45,"#ac704b",T);for(let S of[-1,1])h("box",w+(M?S*2.1:0),.9,v+(M?0:S*2.1),.65,1.8,1.6,"#50605d",T)}for(let d of t)d.r>46||(h("poste",d.x,9,d.y,.8,18,.8,"#566363"),h("braco",d.x,18,d.y+1.1,.7,.7,2.8,"#566363"),h("braco",d.x,17.8,d.y+2.7,1.45,.65,2.3,"#fff0be"));for(let[d,p]of l){let x=new Ct(n[d],d==="leaf"?r:s,p.length);p.forEach(([m,g],_)=>{x.setMatrixAt(_,m),x.setColorAt(_,a.set(g))}),x.castShadow=!0,x.receiveShadow=!0,x.userData.keep=d!=="poste"&&d!=="braco",i.add(x),c.push(x)}l.clear()}return f(),f}function Jc(i){let e=new Yt(i);return e.colorSpace=bt,e.magFilter=Ot,e.minFilter=Rt,e.generateMipmaps=!1,e}function Ff(i,e,t,n,s){let r=t.width,o=t.height,a={value:new lt(-1,-1,-1,-1)},l="attribute float blockId; varying float id;",c="varying float id; uniform vec4 hiddenBlocks; bool blocked(){return any(lessThan(abs(vec4(id)-hiddenBlocks),vec4(.25)));}",h={hiddenBlocks:a,atlas:{value:Jc(t)},localMap:{value:Jc(n)},size:{value:new Me(r,o)},mapRegion:{value:new lt},night:{value:0},sea:{value:new Oe("#58aaa6")}},u=new _t({uniforms:h,vertexShader:l+`varying vec2 world;
      void main(){id=blockId;vec4 p=modelMatrix*vec4(position,1.);world=p.xz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:c+`uniform sampler2D atlas,localMap; uniform vec2 size; uniform vec4 mapRegion;
      uniform float night; uniform vec3 sea; varying vec2 world;
      bool inside(vec2 uv){return all(greaterThanEqual(uv,vec2(0.)))&&all(lessThan(uv,vec2(1.)));}
      void main(){if(blocked())discard;vec2 base=world/size;vec2 local=(world-mapRegion.xy)/mapRegion.zw;
        vec3 c=inside(base)?texture2D(atlas,vec2(base.x,1.-base.y)).rgb:sea;
        c*=mix(vec3(1.),vec3(.20,.23,.34),night);
        if(inside(local))c=texture2D(localMap,vec2(local.x,1.-local.y)).rgb;
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`});u.defaultAttributeValues.blockId=[0];let f=new $e(new Bt(13e3,13e3).rotateX(-Math.PI/2),u);f.position.set(r/2,0,o/2),i.add(f);let d=new Bi({color:"#433d36",opacity:.32,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),p=new $e(f.geometry,d);p.position.copy(f.position),p.receiveShadow=!0,i.add(p);let x=Uf(i,e,s),m=new Float32Array(e.W*e.H),g=["#e1b497","#a8c4be","#b18c85","#d3be9f","#9eaf92","#92b6c2","#deab87","#a1aaa8"],_=[],M=[],y=[],T=[],w=[],v=[],S=new Uint16Array(e.W*e.H),I=0;function R(te,re,_e,ue,we,le,Se){for(let[Ne,ke,j]of[[te,0,0],[re,le,0],[_e,le,Se],[te,0,0],[_e,le,Se],[ue,0,Se]])w.push(I),_.push(...Ne),M.push(we.r,we.g,we.b),y.push(ke,j)}function N(te,re){I++;let _e=te.x0*16,ue=te.y0*16,we=(te.x1+1)*16,le=(te.y1+1)*16,Se=new Oe(g[te.color%g.length]),Ne=Se.clone().multiplyScalar(1.08),ke=Se.clone().multiplyScalar(.75);R([_e,0,ue],[we,0,ue],[we,re,ue],[_e,re,ue],Ne,we-_e,re),R([we,0,le],[_e,0,le],[_e,re,le],[we,re,le],Se,we-_e,re);let j=Se.clone().multiplyScalar(1.16);R([_e,0,le],[_e,0,ue],[_e,re,ue],[_e,re,le],j,le-ue,re),R([we,0,ue],[we,0,le],[we,re,le],[we,re,ue],ke,le-ue,re);for(let me of[[_e,re,ue],[_e,re,le],[we,re,le],[_e,re,ue],[we,re,le],[we,re,ue]])T.push(...me),v.push(I);for(let me=te.y0;me<=te.y1;me++)for(let Ee=te.x0;Ee<=te.x1;Ee++)m[Ee+me*e.W]=re,S[Ee+me*e.W]=I}for(let te of e.buildings)N(te,12+8*((te.color+3*te.style)%6));let U=new _t({side:dt,vertexColors:!0,uniforms:{night:h.night,hiddenBlocks:a},vertexShader:l+"varying vec3 tint;varying vec2 meters;void main(){id=blockId;tint=color;meters=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:c+`varying vec3 tint;varying vec2 meters;uniform float night;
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
      }`});function L(){let te=new ot;te.setAttribute("blockId",new He(w,1)),te.setAttribute("position",new He(_,3)),te.setAttribute("color",new He(M,3)),te.setAttribute("uv",new He(y,2));let re=new ot;re.setAttribute("position",new He(T,3)),re.setAttribute("blockId",new He(v,1));let _e=new $e(te,U),ue=new $e(re,u);_e.castShadow=ue.castShadow=!0,i.add(_e,ue),_.length=M.length=y.length=T.length=w.length=v.length=0}L();let P=[];for(let te=0;te<e.H;te++)for(let re=0;re<e.W;re++)e.get(re,te)===5&&!e.onCoast(re,te)&&P.push([re,te]);let B=new Ct(new Wn(1,0),new Pt({flatShading:!0}),P.length),q=new Ct(new ut(1.1,1.5,1,7),new Pt({color:"#896543"}),P.length),k=new vt;function se(){P.forEach(([te,re],_e)=>{let ue=e.get(te,re)===5?1:0,we=12+(te*7+re*19)%7;k.position.set(16*te+8,we*.28,16*re+8),k.scale.set(ue,we*.56*ue,ue),k.updateMatrix(),q.setMatrixAt(_e,k.matrix),k.position.y=we*.8,k.scale.set(7*ue,we*.47*ue,7.2*ue),k.updateMatrix(),B.setMatrixAt(_e,k.matrix),B.setColorAt(_e,new Oe((te+re)%3?"#4a8058":"#65905e"))}),B.instanceMatrix.needsUpdate=q.instanceMatrix.needsUpdate=!0}se(),q.castShadow=B.castShadow=!0,i.add(q,B);let W=e.places.filter(te=>te.kind!=="casa").length,ae=n.width,K=n.height;function be(te,re,_e){if(e.places.length!==W){let ue=e.places.find(we=>we.kind==="casa");if(ue){let we=ue.tile(0,1),le=ue.tile(2,2);N({x0:Math.min(we.x,le.x),x1:Math.max(we.x,le.x),y0:Math.min(we.y,le.y),y1:Math.max(we.y,le.y),color:3},12),L(),se(),x(),h.atlas.value.needsUpdate=!0}W=e.places.length}(ae!==n.width||K!==n.height)&&(h.localMap.value.dispose(),h.localMap.value=Jc(n),ae=n.width,K=n.height),h.localMap.value.needsUpdate=!0,h.mapRegion.value.set(te,re,ae,K),h.night.value=_e,d.opacity=.32*(1-_e),p.visible=_e<.99}function ze(te,re,_e,ue=0){let we=[];for(let le=.06;le<=1.08;le+=.05){let Se=te+(_e.x-te)*le,Ne=re+(_e.z-re)*le,ke=Math.floor(Se/16),j=Math.floor(Ne/16);if(ke<0||j<0||ke>=e.W||j>=e.H)continue;let me=ke+j*e.W;m[me]>ue+(_e.y-ue)*le&&S[me]&&!we.includes(S[me])&&we.push(S[me])}a.value.set(we[0]??-1,we[1]??-1,we[2]??-1,we[3]??-1)}function J(){a.value.set(-1,-1,-1,-1)}return{sync:be,clearSight:ze,showAll:J,height(te,re){return m[Math.floor(re/16)*e.W+Math.floor(te/16)]||0}}}function jt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ot;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Of(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let p=Of(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Of(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Ft(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let x=h.getComponent(f,p);a.setComponent(f+u,p,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function kf(i){let e=i.x-i.addressPoint[0],t=i.z-i.addressPoint[1],n=Math.hypot(e,t),s=e/n,r=t/n;return{angle:Math.atan2(s,r),project([o,a]){return o-=i.x,a-=i.z,[o*r-a*s,o*s+a*r]}}}function Gf(i,e){let t=i.points.map(r=>e.project(r)),n=t.map(r=>r[0]),s=t.map(r=>r[1]);return{left:Math.min(...n),right:Math.max(...n),front:Math.max(...s),back:Math.min(...s)}}function Jv(i,e,t){let n=null,s=1/0;for(let[r,o]of i.entries()){let a=Gf(o,e),l=(a.left+a.right)/2,c=a.right-a.left,h=a.front-a.back;if(c<6||c>16||h<9||h>29||a.front>-7||a.front<-25)continue;let u=Math.abs(l-t);u<3.2&&u<s&&(s=u,n={index:r,b:a})}return n}function Vf(i){let e=i.stops.find(s=>s.street==="Rua Ibituruna");if(!e)return null;let t=kf(e),n=[3.1,31.1].map((s,r)=>Jv(i.buildings,t,s)||{index:-1,b:{left:s-5.1,right:s+5.1,front:r?-18.7:-17.7,back:-35.2}});return{stop:e,frame:t,houses:n}}function cl(i){let e=Vf(i);return new Set(e?e.houses.map(t=>t.index).filter(t=>t>=0):[])}function Bf(){let i=[];function e(s,r){let o=s.index?s.toNonIndexed():s;o!==s&&s.dispose(),o.deleteAttribute("uv"),o.computeVertexNormals();let a=new Oe(r),l=o.attributes.position.count,c=new Float32Array(l*3);for(let h=0;h<l;h++)a.toArray(c,3*h);o.setAttribute("color",new Ft(c,3)),i.push(o)}function t(s,r,o,a,l,c,h){e(new ct(a,l,c).translate(s,r,o),h)}function n(s,r,o,a){let l=new ot;l.setAttribute("position",new He([...s,...r,...o],3)),e(l,a)}return{box:t,face:n,finish(){let s=jt(i);i.forEach(o=>o.dispose());let r=new $e(s,new Pt({vertexColors:!0,side:dt}));return r.castShadow=!0,r.receiveShadow=!0,r}}}function Wf(i,e,t,n,s){let{left:r,right:o,front:a,back:l}=e,c=(r+o)/2,h=Math.min((o-r)*.48,(a-l)*.41),u=[r,t,a],f=[o,t,a],d=[o,t,l],p=[r,t,l],x=[c,t+n,a-h],m=[c,t+n,l+h];for(let[g,_,M]of[[u,f,x],[f,d,m],[f,m,x],[d,p,m],[p,u,x],[p,x,m]])i.face(g,_,M,s)}function zf(i,e){let{left:t,right:n,front:s,back:r}=e,o=n-t,a=(n+t)/2,l="#e7e0d3",c="#f6efdf",h="#404847",u="#56696c",f=i.box;f(a,3.8,(s+r)/2,o,7.6,s-r,l),Wf(i,e,7.6,1.7,"#a95e3a"),f(a,7.53,s,o+.44,.3,.55,c),f(a,3.65,s,o+.16,.24,.28,c);for(let p of[t+.18,n-.18])f(p,3.7,s+.09,.32,7.3,.24,c);let d=3;for(let p=0;p<d;p++){let x=t+(p+.5)*o/d;for(let m of[1.82,5.68])f(x,m,s+.1,1.65,2.27,.18,c),f(x,m,s+.21,1.26,1.98,.12,u),f(x,m,s+.29,.08,2,.04,c),f(x,m+.32,s+.29,1.23,.085,.04,c);f(x,4.5,s+.35,1.85,.14,.72,c),f(x,5.18,s+.7,1.85,.08,.07,h);for(let m=-3;m<=3;m++)f(x+m*.26,4.84,s+.7,.045,.67,.05,h)}}function $v(i,e,t,n){let s=t-e,r=(t+e)/2,o="#f7bc17",a="#373c37",l=i.box,c=7.65,h=s*.49,u=2.85;for(let f=0;f<=48;f++){let d=e+s*f/48,p=Math.abs(d-r)<h/2?u:.24;l(d,(p+c)/2,n,.055,c-p,.1,o)}for(let f=0;f<=40;f++){let d=.24+(c-.24)*f/40;if(d>=u)l(r,d,n,s,.047,.095,o);else for(let p of[-1,1])l(r+p*(s+h)/4,d,n,(s-h)/2,.047,.095,o)}for(let f=0;f<=8;f++){let d=e+s*f/8,p=Math.abs(d-r)<h/2-.02?u:0;l(d,(p+c)/2,n,.115,c-p,.17,o)}for(let f of[3.06,5.35,c])l(r,f,n,s,.14,.18,o);for(let f=0;f<4;f++){let d=e+s*(f+.23)/4,p=f%2?6.9:5.3;i.face([d,p,n+.1],[d+s*.15,p-1.65,n+.1],[d,p-1.65,n+.1],o)}for(let f=0;f<=12;f++)l(e+s*f/12,3.15,n-2.4,.09,.13,4.9,a);for(let f of[e+.15,t-.15])l(f,1.55,n-4.8,.12,3.1,.12,a),l(f,1.55,n,.12,3.1,.12,a);for(let f of[-1,1]){let d=r+f*(h/2+1);l(d,.24,n+2.7,2,.48,1.3,o),l(d,.56,n+2.4,1.55,.19,.94,"#846243")}}function Hf(i,e,t,n,s){e.name=s,e.userData.keep=!0,e.rotation.y=n.angle,e.position.set(t.x,0,t.z),i.add(e)}function Xf(i,e,t){let n=Vf(e);if(n){let d=function(m,g,_,M){t([[[m,_],[g,_],[g,M],[m,M]].map(([y,T])=>[n.stop.x+y*f+T*u,n.stop.z-y*u+T*f])])},l=Bf(),[c,h]=n.houses.map(m=>m.b);zf(l,c),zf(l,h),$v(l,c.right,h.left,Math.max(c.front,h.front)+.12),Hf(i,l.finish(),n.stop,n.frame,"Pensi \xB7 Ibituruna");let u=Math.sin(n.frame.angle),f=Math.cos(n.frame.angle);for(let m of[c,h])d(m.left,m.right,m.back,m.front);let p=Math.max(c.front,h.front)+.12,x=(h.left-c.right)*.255;d(c.right,c.right+x,p-.1,p+.1),d(h.left-x,h.left,p-.1,p+.1)}let s=e.stops.find(l=>l.street==="Rua Campos Sales");if(!s)return;let r=kf(s),o=Bf(),a=0;for(let l of e.buildings){let c=Gf(l,r),h=(c.left+c.right)/2,u=(c.front+c.back)/2;Math.min(Math.abs(h+4),Math.abs(h+15.3))>2.25||Math.abs(u+23.4)>4||c.right-c.left>14||(Wf(o,c,l.height+.06,2.05,"#a35f3f"),a++)}a&&Hf(i,o.finish(),s,r,"Instituto Agostinho Moreira \xB7 coberturas")}function Kv(i){let e=new Yt(i);return e.colorSpace=bt,e.anisotropy=4,e}var jv=new ut(.07,.09,1,6),Qv=new Pt({color:"#566569"});function $c(i,e,t,n,s,r=4){let o=new $e(jv,Qv);o.scale.y=r,o.position.set(n,r/2,s),i.add(o);let a=document.createElement("canvas");a.width=512,a.height=72;let l=a.getContext("2d");l.fillStyle=t,l.fillRect(0,0,512,72),l.strokeStyle="#f5efd6",l.lineWidth=3,l.strokeRect(5,5,502,62),l.fillStyle="#fff9df",l.textAlign="center",l.textBaseline="middle",l.font="bold 33px Arial",l.fillText(e,256,37,480);let c=new _r(new As({map:Kv(a)}));c.scale.set(5.3,.75,1),c.position.set(n,r,s),i.add(c)}function Kc(i,e){let t=new Yt(i);return t.colorSpace=bt,t.magFilter=Rt,t.minFilter=e?Rt:Kt,t.generateMipmaps=!e,t.anisotropy=e?1:4,t}var Yf="attribute float buildingId; varying float id;",Zf=`varying float id; uniform vec4 hiddenIds;
  bool hidden(){return any(lessThan(abs(vec4(id)-hiddenIds),vec4(0.25)));}`;function e_(i,e,t){let n={hiddenIds:t,atlas:{value:Kc(i,!1)},localFrame:{value:Kc(e,!0)},dimensions:{value:new Me(i.width,i.height)},region:{value:new lt(0,0,1,1)},darkness:{value:0},outsideWater:{value:0}},s=new _t({uniforms:n,side:dt,vertexShader:Yf+`varying vec2 world;
      void main(){
        id=buildingId;
        vec4 p=modelMatrix*vec4(position,1.);
        world=p.xz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:Zf+`uniform sampler2D atlas,localFrame;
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
      }`});return s.defaultAttributeValues.buildingId=[0],s}function qf(i,e,t){let n=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){let[o,a]=t[s],[l,c]=t[r];a>e!=c>e&&i<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n}function t_(i,e){let t=[],n=[],s=[],r=[],o=[],a=[],l=new Map,c=32,h=["#eed5ad","#dcac90","#aac3b5","#d9c9ad","#dca488","#a7bec6","#e5d8bc","#c3baac"].map(m=>new Oe(m)),u=m=>(m-i.originX)*i.geoScale,f=m=>(m-i.originZ)*i.geoScale;i.geo.buildings.forEach((m,g)=>{let _=m.points;if(_.length<3)return;let M=g+1,y=m.height*i.geoScale,T=_.map(U=>U[0]),w=_.map(U=>U[1]),v=m.holes||[],S={id:M,pts:_,holes:v,h:y,replaced:e.has(g)};for(let U=Math.floor(Math.min(...T)/c);U<=Math.floor(Math.max(...T)/c);U++)for(let L=Math.floor(Math.min(...w)/c);L<=Math.floor(Math.max(...w)/c);L++){let P=U+","+L;l.has(P)||l.set(P,[]),l.get(P).push(S)}if(S.replaced)return;let I=h[g%h.length];for(let U of[_,...v])for(let L=0;L<U.length;L++){let[P,B]=U[L],[q,k]=U[(L+1)%U.length],se=Math.hypot(P-q,B-k);if(se<.05)continue;let W=.84+.14*Math.abs((q-P)/se),ae=[[u(P),0,f(B),0,0],[u(q),0,f(k),se,0],[u(q),y,f(k),se,m.height],[u(P),y,f(B),0,m.height]];for(let K of[0,1,2,0,2,3]){let[be,ze,J,te,re]=ae[K];t.push(be,ze,J),s.push(te,re),r.push(M),n.push(I.r*W,I.g*W,I.b*W)}}let R=U=>U.map(([L,P])=>new Me(L,P)),N=_.concat(...v);for(let U of xn.triangulateShape(R(_),v.map(R)))for(let L of U)o.push(u(N[L][0]),y,f(N[L][1])),a.push(M)});function d(m,g){let _=new ot;return _.setAttribute("position",new He(m,3)),_.setAttribute("buildingId",new He(g,1)),_.computeBoundingSphere(),_}let p=d(t,r);p.setAttribute("color",new He(n,3)),p.setAttribute("uv",new He(s,2));function x(m,g){let _=m/i.geoScale+i.originX,M=g/i.geoScale+i.originZ,y=l.get(Math.floor(_/c)+","+Math.floor(M/c)),T=null;if(y)for(let w of y)(!T||T.h<w.h)&&qf(_,M,w.pts)&&!w.holes.some(v=>qf(_,M,v))&&(T=w);return T}return{walls:p,roofs:d(o,a),at:x}}function n_(i,e){if(!e?.length)return;let t=new Pt({color:"#846a50"}),n=new Pt({flatShading:!0}),s=new Ct(new ut(.2,.31,1,7),t,e.length),r=new Ct(new Wn(1,1),n,e.length),o=new vt,a=["#577955","#68814f","#537458","#6b8759"].map(l=>new Oe(l));e.forEach(([l,c],h)=>{let u=5.1+h%7*.55,f=u*.37;o.position.set(l,u*.34,c),o.rotation.y=h,o.scale.set(1,u*.68,1),o.updateMatrix(),s.setMatrixAt(h,o.matrix),o.position.y=u*.78,o.scale.set(f,u*.34,f*.92),o.updateMatrix(),r.setMatrixAt(h,o.matrix),r.setColorAt(h,a[h%a.length])}),s.castShadow=r.castShadow=!0,i.add(s,r)}function i_(i,e,t){let n=[],s=[],r=.16*i.geoScale;for(let c of i.geo.sidewalks){let h=c.map(f=>f.map(([d,p])=>{let x=i.project(d,p);return new Me(x.x,x.y)})),u=h.flat();for(let f of xn.triangulateShape(h[0],h.slice(1)))for(let d of f){let p=u[d];n.push(p.x,r,p.y)}for(let f of h)for(let d=0;d<f.length;d++){let p=f[d],x=f[(d+1)%f.length];s.push(p.x,0,p.y,x.x,0,x.y,x.x,r,x.y,p.x,0,p.y,x.x,r,x.y,p.x,r,p.y)}}function o(c,h){let u=new ot;u.setAttribute("position",new He(c,3));let f=new $e(u,h);return e.add(f),f}let a=o(n,t);return o(s,new Pt({color:"#a69a81",side:dt})).geometry.computeVertexNormals(),a}function s_(i,e){let t=[],n=[],s=new Oe("#dcd9c8"),r=new Oe("#ebc463");e.markings((c,h,u,f,d,p,x,m,g)=>{let _=g?r:s,M=[[d,x],[p,x],[p,m],[d,m]];for(let y of[0,1,2,0,2,3]){let[T,w]=M[y];t.push(c+u*T-f*w,.12,h+f*T+u*w),n.push(_.r,_.g,_.b)}});let o=new ot;o.setAttribute("position",new He(t,3)),o.setAttribute("color",new He(n,3));let a=new rn({vertexColors:!0,side:dt});o.computeVertexNormals();let l=new $e(o,a);return l.userData={keep:!0,roads:!0},i.add(l),a}function r_(i,e,t){let n=e.geo.trees.slice(),s=new Set,r=e.geo.parks.find(u=>u.name==="Pra\xE7a Afonso Pena");if(r){let u=r.points.reduce((f,d)=>d[1]>f[1]?d:f);$c(i,r.name,"#316b55",u[0],u[1],2.85)}let o=new Set(["Rua Haddock Lobo","Rua Bar\xE3o de Ub\xE1","Rua Campos Sales","Rua Ibituruna","Rua Afonso Pena","Rua Doutor Satamini"]),a=e.realGraph,l=[];for(let u of a.edges){if(!u.road.name||u.from.arms<3||u.length<78)continue;let f=u.angles[0],d=Math.cos(f),p=Math.sin(f),x=u.road.width/2+5,m=u.from.radius+17,g=u.from.x+d*m-p*x,_=u.from.y+p*m+d*x;if(t.at(g,_)||e.tileAtPx(g,_)===e.T.ROAD)continue;let M=g/e.geoScale+e.originX,y=_/e.geoScale+e.originZ;if(o.has(u.road.name)&&!s.has(u.road.name)?(s.add(u.road.name),$c(i,u.road.name,"#205677",M,y,3.05)):n.some(T=>Math.hypot(T[0]-M,T[1]-y)<12)||n.push([M,y]),u.road.oneway||u.from.id<u.to.id)for(let T=52;T<u.length-14;T+=135){let w=a.pointAt(u,T),v=(u.road.oneway?Math.min(u.road.width/2,7):u.road.width/4)+4.4,S=w.x-Math.sin(w.a)*v,I=w.y+Math.cos(w.a)*v;!t.at(S,I)&&e.tileAtPx(S,I)!==e.T.ROAD&&l.push([S/e.geoScale+e.originX,I/e.geoScale+e.originZ,w.a])}}n_(i,n);let c=new vt;function h(u,f,d,p,x,m){let g=new Ct(new ct(u,f,d),new Pt({color:m}),l.length);l.forEach(([_,M,y],T)=>{c.rotation.y=-y,c.position.set(_+Math.sin(y)*x,p,M-Math.cos(y)*x),c.updateMatrix(),g.setMatrixAt(T,c.matrix)}),g.castShadow=!0,i.add(g)}return h(.14,5.8,.14,2.9,0,"#59665f"),h(.12,.12,1.45,5.77,.66,"#64706b"),h(.45,.16,.77,5.7,1.35,"#d9cfb2"),l}function Jf(i,e,t,n,s){let r={value:new lt(-1,-1,-1,-1)},o=e_(t,n,r),a=o.uniforms,l=new $e(new Bt(t.width+14e3,t.height+14e3).rotateX(-Math.PI/2),o);l.position.set(t.width/2,0,t.height/2),i.add(l);let c=new Bi({color:2698800,opacity:.29,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),h=new $e(l.geometry,c);h.position.copy(l.position),h.receiveShadow=!0,i.add(h);let u=i_(e,i,o),f=s_(i,e.realGraph),d=new $e(u.geometry,c);d.receiveShadow=!0,i.add(d);let p=t_(e,cl(e.geo)),x=new $e(p.roofs,o);x.castShadow=!0,i.add(x);let m=new _t({uniforms:{hiddenIds:r,darkness:a.darkness},side:dt,vertexColors:!0,vertexShader:Yf+`varying vec3 tint;varying vec2 meters;
      void main(){id=buildingId;tint=color;meters=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:Zf+`uniform float darkness;varying vec3 tint;varying vec2 meters;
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
      }`}),g=new $e(p.walls,m);g.castShadow=!0,i.add(g);let _=new Dt;_.position.set(-e.originX*e.geoScale,0,-e.originZ*e.geoScale),_.scale.setScalar(e.geoScale),i.add(_);let M=r_(_,e,p);Xf(_,e.geo,e.addObstacle);let y=n.width,T=n.height,w=e.places.length;function v(R,N,U){(y!==n.width||T!==n.height)&&(a.localFrame.value.dispose(),a.localFrame.value=Kc(n,!0),y=n.width,T=n.height),w!==e.places.length&&(w=e.places.length,a.atlas.value.needsUpdate=!0),a.localFrame.value.needsUpdate=!0,a.region.value.set(R,N,y,T),a.darkness.value=U,f.color.setRGB(1-U*.68,1-U*.65,1-U*.58),a.outsideWater.value=typeof Veh<"u"&&Veh.job==="barcas"?1:0,c.opacity=.29*(1-U),h.visible=U<.99}function S(R,N,U,L=0,P=!1){let B=[],q=U.x-R,k=U.z-N,se=U.y-L;for(let W=.06;W<=1;W+=.045){let ae=p.at(R+q*W,N+k*W);if(!(!ae||ae.h<=L+se*W)){if(P||ae.replaced||!B.includes(ae.id)&&B.length===4){let K=Math.max(.04,W-.07);U.set(R+q*K,P?U.y:L+se*K,N+k*K);break}B.includes(ae.id)||B.push(ae.id)}}r.value.set(B[0]??-1,B[1]??-1,B[2]??-1,B[3]??-1)}function I(R,N){let U=Math.floor(R/16),L=Math.floor(N/16);return U<0||L<0||U>=e.W||L>=e.H?0:p.at(R,N)?.h??e.heightMap?.[L*e.W+U]??0}return{sync:v,clearSight:S,height:I,fixtures:M}}var $f=[[-18,3.8],[-16.8,5.65],[-13.5,6.35],[5,6.35],[10.5,5.75],[14.6,4.05],[18.2,1.65],[20.3,.18]];function Gs(i,e,t){let n=[...i.map(([l,c])=>[l,-c]),...i.slice().reverse().map(([l,c])=>[l,c])],s=[],r=[],o=n.length;for(let[l,c]of[[0,e],[1,t]])for(let[h,u]of n)s.push(h*c,l,u*c);for(let l=0;l<o;l++){let c=(l+1)%o;r.push(l,o+l,c,c,o+l,o+c),l>0&&l<o-1&&r.push(o,o+l+1,o+l,0,l,l+1)}let a=new ot;return a.setAttribute("position",new He(s,3)),a.setIndex(r),a.computeVertexNormals(),a}function hl(i,e,t){let n=new ct,s=(...h)=>t(i,n,...h),r=(h,u,f,d,p=1,x=1)=>t(i,h,0,u,0,p,f,x,d),o=Gs($f,1,1);r(Gs($f,.86,1),-.24,1.45,"#173851"),r(o,1.2,.72,e),r(o,1.92,.48,"#fff1ce",.97,.92),r(o,2.4,.08,"#b98350",.93,.83);let a=[[-9,3.6],[-8.2,4.95],[6.1,4.95],[8.3,3.5]];r(Gs(a,1,.88),2.48,2.85,"#24495a"),r(Gs(a,.9,.9),5.33,.48,"#fff2d3"),s(-1.5,5.84,0,10,.25,5.2,"#297991");for(let h of[-4.2,.55])s(h,6.08,0,3.6,.42,3.1,"#234856"),s(h-.16,6.34,-.32,2.6,.12,2,"#71adb7");let l=[[5,4.1],[8.5,4.1],[11.5,2.7]];r(Gs(l,1,.89),2.5,3.5,"#285571"),r(Gs(l,.87,.84),6,.48,"#f7ead6"),s(6.9,6.39,0,1.2,.32,5.7,e);for(let h of[-1,1]){s(-12.9,2.95,h*3.55,5.4,.8,1.35,"#edb276"),s(-12.9,3.55,h*4.15,5.4,1.2,.42,"#fff1cd"),s(-4,3.45,h*5.87,21.8,.32,.34,"#fff2d8");for(let u of[-14,-6,2,6])s(u,2.97,h*5.87,.35,.9,.35,"#ccd4c8");for(let u of[-6.7,-2,3])s(u,3.66,h*4.73,.36,2.05,.42,"#e5dfbf")}let c=new Cn(.98,.34,6,16).rotateX(-Math.PI/2);for(let h of[-2.5,2.5])t(i,c,-6.55,5.99,h,1,1,1,"#f56331"),s(-6.55,6.29,h+.93,.52,.18,.55,"#fff2d4"),s(-6.55,6.29,h-.93,.52,.18,.55,"#fff2d4");s(13.5,2.82,0,2.3,.7,1.55,"#354951");for(let h of[-1.75,1.75])s(12,2.78,h,.83,.62,.83,"#394f57")}var o_=new zi({vertexColors:!0,roughness:.72,flatShading:!0}),a_=new ct(1,1,1),Kf=new ut(1,1,1,12).rotateX(Math.PI/2),l_="#ffc125",jc=new Map;function jf(i,e,t,n,s){let r=document.createElement("canvas");r.width=256,r.height=80;let o=r.getContext("2d");o.fillStyle=e,o.fillRect(0,0,256,80),o.font="bold 58px Arial",o.fillStyle=t,o.textAlign="center",o.textBaseline="middle",o.fillText(i,128,43);let a=new Yt(r);return a.colorSpace=bt,new $e(new Bt(n,s),new rn({map:a}))}function c_(){let i=new ot,e=[[-6.8,4,-4.45],[-6.8,4,4.45],[4.6,4,4.45],[4.6,4,-4.45],[-3.9,7.25,-3.6],[-3.9,7.25,3.6],[1.9,7.25,3.6],[1.9,7.25,-3.6]],t=[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]],n=[],s=[];return t.forEach(([r,o,a,l],c)=>{let h=new Oe(["#54818e","#385764","#8ab7c2","#466773","#587481"][c]);for(let u of[r,o,a,r,a,l])n.push(...e[u]),s.push(h.r,h.g,h.b)}),i.setAttribute("position",new He(n,3)),i.setAttribute("color",new He(s,3)),i.computeVertexNormals(),i}function h_(i,e){let t=[];function n(a,l,c,h,u,f,d,p){let x=a.clone().toNonIndexed();x.deleteAttribute("uv"),x.scale(u,f,d).translate(l,c,h);let m=new Oe(p),g=[];for(let _=0;_<x.attributes.position.count;_++)g.push(m.r,m.g,m.b);x.setAttribute("color",new He(g,3)),t.push(x)}let s=(...a)=>n(a_,...a);s(0,1.8,0,19,1.4,8.9,"#29373c"),s(0,3.1,0,20.2,2.6,9.3,i),s(7.25,4.15,0,5.5,.6,9.05,i),s(-8.15,4.1,0,3.65,.55,9,i),t.push(c_());let r=new Oe(i).lerp(new Oe("#cfdae0"),.075);s(-1,7.3,0,6.2,.43,7.5,r);for(let a of[-1,1]){s(-1.05,5.55,a*4.07,.52,2.76,.52,i),s(-.5,3.6,a*4.68,18.8,.56,.12,e?"#224959":i),s(.8,3.95,a*4.72,.85,.18,.18,"#39484a"),s(2.1,4.75,a*4.98,.98,.58,.93,i);for(let l of[-6.45,6.15])n(Kf,l,1.85,a*4.38,1.85,1.85,1.12,"#263136"),n(Kf,l,1.85,a*4.99,1.02,1.02,.15,"#b6b9af");s(-10.18,3.45,a*3.28,.26,1,2.35,"#bc3e32"),s(10.18,3.45,a*3.28,.26,1,2.2,"#fff0bc")}s(-10.22,2.18,0,.38,.5,8.7,"#515a59"),s(10.2,2.55,0,.28,.67,4.1,"#34454b"),e&&s(-1,8.03,0,2.45,1.36,4,"#ffdc6a");let o=jt(t);return t.forEach(a=>a.dispose()),o}function Qf(i=l_,e=!1){let t=i+e;jc.has(t)||jc.set(t,h_(i,e));let n=new Dt,s=new $e(jc.get(t),o_);if(s.castShadow=!0,s.receiveShadow=!0,n.add(s),e){let r=jf("T\xC1XI","#ffde72","#202a28",3.85,1.3);r.rotation.y=-Math.PI/2,r.position.set(-2.24,8.05,0),n.add(r);let o=jf("BND 0001","#f5f0dc","#304551",3.35,.95);o.rotation.y=-Math.PI/2,o.position.set(-10.13,3.25,0),n.add(o)}return n}var Vs=new ct(1,1,1),u_=new ut(.5,.5,1,12).rotateX(Math.PI/2),Qc=new Map;function th(i){return Qc.has(i)||Qc.set(i,new Pt({color:i,flatShading:!0})),Qc.get(i)}function Ci(i,e,t,n,s,r,o,a,l){let c=new $e(e,th(l));return c.position.set(t,n,s),c.scale.set(r,o,a),i.add(c),c}function ul(i){let e=i.children.map(n=>{n.updateMatrix();let s=n.geometry.toNonIndexed().applyMatrix4(n.matrix);s.deleteAttribute("uv");let r=n.material.color,o=[];for(let a=0;a<s.attributes.position.count;a++)o.push(r.r,r.g,r.b);return s.setAttribute("color",new He(o,3)),s}),t=jt(e);i.clear(),i.add(new $e(t,new Pt({vertexColors:!0}))),e.forEach(n=>n.dispose())}var eh=new Map;function ed(i,e){let t=e?"viatura":i.art,n=[t,i.body,i.bag].join(":");if(eh.has(n))return eh.get(n).clone();let s=i.body,r=new Dt,o=(...l)=>Ci(r,Vs,...l),a=(l,c,h,u)=>Ci(r,u_,l,c,h,u,u,1.1,"#242c32");if(["car","taxi","escola","viatura"].includes(t)){if(r=Qf(s,t==="taxi"),t==="escola"&&o(0,7.9,0,5,1.1,3,"#e95a43"),t==="viatura")for(let l of[-1,1])o(-1,7.9,l*1.7,2.3,1,3.3,l===1?"#437cff":"#fa4451")}else if(t==="moto"||t==="bike"){let l=t==="bike",c=l?3.2:3.6;for(let h of[-4.8,4.8])a(h,c*.5,0,c);o(0,2.3,0,9,l?.65:1.8,l?.7:2.4,s),o(-.3,3.8,0,3.8,1,2.3,"#30343a"),o(.8,5.6,0,2,3.5,2.4,"#345979"),o(1.2,8,0,2.3,2.2,2.3,"#e9e9ce"),o(3.2,4.8,0,1.2,.55,4.3,"#3d434b"),i.bag&&o(-3.5,5.1,0,3.8,3.7,3.6,typeof i.bag=="string"?i.bag:s),ul(r)}else if(t==="helicoptero"){o(-5,3.3,0,13,1,1.4,s),o(-10.2,5,0,2,4.2,1.1,s),o(2.4,4.8,0,10,5.6,6.4,s),o(5.75,5.45,0,4,3.35,6.65,"#3e6273");for(let c of[-1,1])o(1,1,c*3.4,11,.65,.65,"#455465"),o(1,2,c*2.8,1,2.8,.6,"#455465");o(1,8.3,0,1.1,2,1.1,"#485459"),ul(r);let l=o(1,9.4,0,32,.29,1.1,"#455361");l.name="rotor"}else if(t==="barca")hl(r,s,Ci),ul(r);else{let l=t==="vlt",c=t==="onibus",h=t==="ambulancia",u=l?30:c?24:21,f=l?8.7:9.4,d=l?8:c?10:8.8;o(0,2.2,0,u,2,f,s),o(0,d*.57,0,u-.5,d*.64,f,s),o(u/2-1,d*.69,0,2,d*.35,f+.08,"#365366");for(let p of[-1,1]){let x=p*(f/2+.05);if(c||l)for(let m=-u/2+2.5;m<u/2-1;m+=3.9)o(m,d*.7,x,3.1,d*.3,.18,"#3e6172");else o(u/2-4,d*.7,x,3.8,d*.31,.2,"#3e6172"),o(-2,4,x,u*.65,.9,.18,h?"#da4e50":"#d8dace");for(let m of[-u*.31,u*.31])a(m,1.55,p*f*.46,3.1);h&&(o(-3,6.1,x,4,1.1,.3,"#e64d48"),o(-3,6.1,x,1.1,3.7,.3,"#e64d48"))}o(0,d,0,u-.5,.75,f-.2,l?"#ced7d6":s),h&&o(5,d+.7,0,2,1,5,"#f55f60"),l&&o(0,d+.45,0,2,1,f,"#495466"),ul(r)}return eh.set(n,r),r.clone()}function td(){let i=new Dt;for(let e of[-1,1])Ci(i,Vs,e*.66,1.7,0,1,3.2,1.1,"#384a59");return Ci(i,Vs,0,4.4,0,2.7,2.8,1.65,"#fff"),Ci(i,Vs,0,6.7,0,1.9,1.9,1.7,"#c89870"),Ci(i,Vs,0,7.5,0,2,.66,1.8,"#333"),Ci(i,Vs,1.65,4.4,0,.64,2.5,.85,"#c89870"),i}function nd(i,e,t,n,s){i.children[0].rotation.x=.42*Math.sin(n*2.4),i.children[1].rotation.x=-i.children[0].rotation.x,i.children[2].material=th(e),i.children[4].material=th(t),i.children[5].position.y=s?6:4.4,i.children[5].rotation.z=s?.55+.26*Math.sin(n*3):0}var nh=new tt,eo=class i{constructor(e){e=e||{},this.zNear=e.webGL===!0?-1:0,this.zFar=1,this.vertices={near:[new D,new D,new D,new D],far:[new D,new D,new D,new D]},e.projectionMatrix!==void 0&&this.setFromProjectionMatrix(e.projectionMatrix,e.maxFar||1e4),e.reversedDepth===!0&&(this.zNear=1,this.zFar=0)}setFromProjectionMatrix(e,t){let n=this.zNear,s=this.zFar,r=e.elements[11]===0;return nh.copy(e).invert(),this.vertices.near[0].set(1,1,n),this.vertices.near[1].set(1,-1,n),this.vertices.near[2].set(-1,-1,n),this.vertices.near[3].set(-1,1,n),this.vertices.near.forEach(function(o){o.applyMatrix4(nh)}),this.vertices.far[0].set(1,1,s),this.vertices.far[1].set(1,-1,s),this.vertices.far[2].set(-1,-1,s),this.vertices.far[3].set(-1,1,s),this.vertices.far.forEach(function(o){o.applyMatrix4(nh);let a=Math.abs(o.z);r?o.z*=Math.min(t/a,1):o.multiplyScalar(Math.min(t/a,1))}),this.vertices}split(e,t){for(;e.length>t.length;)t.push(new i);t.length=e.length;let n=this.vertices.near[0].z,s=this.vertices.far[0].z;for(let r=0;r<e.length;r++){let o=t[r];if(r===0)for(let a=0;a<4;a++)o.vertices.near[a].copy(this.vertices.near[a]);else{let a=(e[r-1]*s-n)/(s-n);for(let l=0;l<4;l++)o.vertices.near[l].lerpVectors(this.vertices.near[l],this.vertices.far[l],a)}if(r===e.length-1)for(let a=0;a<4;a++)o.vertices.far[a].copy(this.vertices.far[a]);else{let a=(e[r]*s-n)/(s-n);for(let l=0;l<4;l++)o.vertices.far[l].lerpVectors(this.vertices.near[l],this.vertices.far[l],a)}}}toSpace(e,t){for(let n=0;n<4;n++)t.vertices.near[n].copy(this.vertices.near[n]).applyMatrix4(e),t.vertices.far[n].copy(this.vertices.far[n]).applyMatrix4(e)}};var ih={lights_fragment_begin:`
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
	`+st.lights_pars_begin};var id=new tt,sh=new eo({webGL:!0}),ci=new D,f_=new D,to=new An,rh=[],oh=[],ah=new tt,sd=new tt,d_=new D(0,1,0),fl=class{constructor(e){this.camera=e.camera,this.parent=e.parent,this.cascades=e.cascades||3,this.maxFar=e.maxFar||1e5,this.mode=e.mode||"practical",this.shadowMapSize=e.shadowMapSize||2048,this.shadowBias=e.shadowBias||1e-6,this.lightDirection=e.lightDirection||new D(1,-1,1).normalize(),this.lightIntensity=e.lightIntensity||3,this.lightNear=e.lightNear||1,this.lightFar=e.lightFar||2e3,this.lightMargin=e.lightMargin||200,this.customSplitsCallback=e.customSplitsCallback,this.fade=!1,this.mainFrustum=new eo({webGL:!0}),this.frustums=[],this.breaks=[],this.lights=[],this.shaders=new Map,this._createLights(),this.updateFrustums(),this._injectInclude()}_createLights(){for(let e=0;e<this.cascades;e++){let t=new Gi(16777215,this.lightIntensity);t.castShadow=!0,t.shadow.mapSize.width=this.shadowMapSize,t.shadow.mapSize.height=this.shadowMapSize,t.shadow.camera.near=this.lightNear,t.shadow.camera.far=this.lightFar,t.shadow.bias=this.shadowBias,this.parent.add(t),this.parent.add(t.target),this.lights.push(t)}}_initCascades(){let e=this.camera;e.updateProjectionMatrix(),this.mainFrustum.setFromProjectionMatrix(e.projectionMatrix,this.maxFar),this.mainFrustum.split(this.breaks,this.frustums)}_updateShadowBounds(){let e=this.frustums;for(let t=0;t<e.length;t++){let s=this.lights[t].shadow.camera,r=this.frustums[t],o=r.vertices.near,a=r.vertices.far,l=a[0],c;l.distanceTo(a[2])>l.distanceTo(o[2])?c=a[2]:c=o[2];let h=l.distanceTo(c);if(this.fade){let u=this.camera,f=Math.max(u.far,this.maxFar),d=r.vertices.far[0].z/(f-u.near),p=.25*Math.pow(d,2)*(f-u.near);h+=p}s.left=-h/2,s.right=h/2,s.top=h/2,s.bottom=-h/2,s.updateProjectionMatrix()}}_getBreaks(){let e=this.camera,t=Math.min(e.far,this.maxFar);switch(this.breaks.length=0,this.mode){case"uniform":n(this.cascades,e.near,t,this.breaks);break;case"logarithmic":s(this.cascades,e.near,t,this.breaks);break;case"practical":r(this.cascades,e.near,t,.5,this.breaks);break;case"custom":this.customSplitsCallback===void 0&&console.error("CSM: Custom split scheme callback not defined."),this.customSplitsCallback(this.cascades,e.near,t,this.breaks);break}function n(o,a,l,c){for(let h=1;h<o;h++)c.push((a+(l-a)*h/o)/l);c.push(1)}function s(o,a,l,c){for(let h=1;h<o;h++)c.push(a*(l/a)**(h/o)/l);c.push(1)}function r(o,a,l,c,h){rh.length=0,oh.length=0,s(o,a,l,oh),n(o,a,l,rh);for(let u=1;u<o;u++)h.push(Ri.lerp(rh[u-1],oh[u-1],c));h.push(1)}}update(){let e=this.camera,t=this.frustums;ah.lookAt(f_,this.lightDirection,d_),sd.copy(ah).invert();for(let n=0;n<t.length;n++){let s=this.lights[n],r=s.shadow.camera,o=(r.right-r.left)/this.shadowMapSize,a=(r.top-r.bottom)/this.shadowMapSize;id.multiplyMatrices(sd,e.matrixWorld),t[n].toSpace(id,sh);let l=sh.vertices.near,c=sh.vertices.far;to.makeEmpty();for(let h=0;h<4;h++)to.expandByPoint(l[h]),to.expandByPoint(c[h]);to.getCenter(ci),ci.z=to.max.z+this.lightMargin,ci.x=Math.floor(ci.x/o)*o,ci.y=Math.floor(ci.y/a)*a,ci.applyMatrix4(ah),s.position.copy(ci),s.target.position.copy(ci),s.target.position.x+=this.lightDirection.x,s.target.position.y+=this.lightDirection.y,s.target.position.z+=this.lightDirection.z}}_injectInclude(){st.lights_fragment_begin=ih.lights_fragment_begin,st.lights_pars_begin=ih.lights_pars_begin}setupMaterial(e){e.defines=e.defines||{},e.defines.USE_CSM=1,e.defines.CSM_CASCADES=this.cascades,this.fade&&(e.defines.CSM_FADE="");let t=[],n=this,s=this.shaders;e.onBeforeCompile=function(r){let o=Math.min(n.camera.far,n.maxFar);n._getExtendedBreaks(t),r.uniforms.CSM_cascades={value:t},r.uniforms.cameraNear={value:n.camera.near},r.uniforms.shadowFar={value:o},s.set(e,r)},s.set(e,null)}_updateUniforms(){let e=Math.min(this.camera.far,this.maxFar);this.shaders.forEach(function(n,s){if(n!==null){let r=n.uniforms;this._getExtendedBreaks(r.CSM_cascades.value),r.cameraNear.value=this.camera.near,r.shadowFar.value=e}!this.fade&&"CSM_FADE"in s.defines?(delete s.defines.CSM_FADE,s.needsUpdate=!0):this.fade&&!("CSM_FADE"in s.defines)&&(s.defines.CSM_FADE="",s.needsUpdate=!0)},this)}_getExtendedBreaks(e){for(;e.length<this.breaks.length;)e.push(new Me);e.length=this.breaks.length;for(let t=0;t<this.cascades;t++){let n=this.breaks[t],s=this.breaks[t-1]||0;e[t].x=s,e[t].y=n}}updateFrustums(){this._getBreaks(),this._initCascades(),this._updateShadowBounds(),this._updateUniforms()}remove(){for(let e=0;e<this.lights.length;e++)this.parent.remove(this.lights[e].target),this.parent.remove(this.lights[e])}dispose(){let e=this.shaders;e.forEach(function(t,n){delete n.onBeforeCompile,delete n.defines.USE_CSM,delete n.defines.CSM_CASCADES,delete n.defines.CSM_FADE,t!==null&&(delete t.uniforms.CSM_cascades,delete t.uniforms.cameraNear,delete t.uniforms.shadowFar),n.needsUpdate=!0}),e.clear()}};var p_=new ki(-1,1,1,-1,0,1),lh=class extends ot{constructor(){super(),this.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new He([0,2,0,0,2,0],2))}},m_=new lh,Ws=class{constructor(e){this._mesh=new $e(m_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,p_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ch=512,rd=7,g_=`
  precision highp float;varying vec2 vUv;uniform int layer;uniform int map;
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
    if(layer==0){vec2 c=cells(p,96.);return vec2(.5+.22*(1.-c.x)*h1(floor(p*96.),96.)+.22*fbm(p,16.)-.5*crack(p,3.),c.x);}
    if(layer==1){vec2 g=p*6.,f=abs(fract(g)-.5);float e=smoothstep(.5,.455,max(f.x,f.y)),id=h1(floor(g),6.);
      return vec2(e*(.62+.12*id+.14*fbm(p,24.)-.25*crack(p,4.)),id);}
    if(layer==2)return vec2(.55+.25*fbm(p,12.)+.12*vn(p*150.,150.)-.35*crack(p,2.)-.3*smoothstep(.1,.04,cells(p,22.).x),fbm(p+.5,6.));
    if(layer==3){float row=floor(p.y*24.);vec2 g=vec2(p.x*10.+.5*mod(row,2.),p.y*24.);vec2 f=abs(fract(g)-.5);
      float e=smoothstep(.5,.465,f.x)*smoothstep(.5,.41,f.y),id=h1(vec2(mod(floor(g.x),10.),row),240.);
      return vec2(e*(.6+.15*id+.22*fbm(p,30.))+(1.-e)*.12*fbm(p,60.),id*e+(1.-e)*2.);}
    if(layer==4){float s=smoothstep(.62,.7,vn(p*vec2(6.,120.),120.))*smoothstep(.5,.6,fbm(p+.1,5.));
      return vec2(.6-.12*s-.3*smoothstep(.6,.72,fbm(p,7.)),fbm(p,7.));}
    return vec2(.35+.4*fbm(p,10.)+.25*vn(p*vec2(120.,60.),120.),fbm(p+.3,5.));
  }
  void main(){
    if(layer==6){gl_FragColor=vec4(fbm(vUv,4.),fbm(vUv+.31,9.),fbm(vUv+.57,17.),vn(vUv*128.,128.));return;}
    vec2 s=shape(vUv);float h=s.x,id=s.y;vec3 col=vec3(.5);float rough=.8;
    if(layer==0){col=mix(vec3(.045,.046,.05),vec3(.105,.103,.1),h)*mix(.8,1.2,fbm(vUv+.6,5.));rough=.92-.12*h;}
    if(layer==1){col=mix(vec3(.10,.095,.085),vec3(.30,.285,.26)*(.78+.4*id),smoothstep(.15,.5,h));rough=.86;}
    if(layer==2){col=vec3(.50,.49,.47)*(.62+.6*h)*(.85+.25*id);rough=.88;}
    if(layer==3){col=id>1.5?vec3(.30,.28,.25):mix(vec3(.17,.085,.062),vec3(.31,.175,.125),id)*(.65+.55*h);rough=.9;}
    if(layer==4){float r=smoothstep(.6,.72,id);col=mix(vec3(.62),vec3(.19,.085,.04),r);rough=mix(.38,.9,r)+.15*(.6-h);}
    if(layer==5){col=mix(vec3(.085,.080,.045),vec3(.065,.105,.034),smoothstep(.35,.55,id))*(.5+h);rough=.95;}
    if(map==0){gl_FragColor=vec4(sqrt(col),h);return;}
    float e=1./${ch}.;
    float dx=shape(vUv+vec2(e,0.)).x-shape(vUv-vec2(e,0.)).x,dy=shape(vUv+vec2(0.,e)).x-shape(vUv-vec2(0.,e)).x;
    float around=0.;for(int i=0;i<8;i++){float a=float(i)*.785;around+=shape(vUv+vec2(cos(a),sin(a))*e*5.).x;}
    float ao=clamp(1.-1.6*max(around/8.-h,0.),.25,1.);
    gl_FragColor=vec4(clamp(vec2(dx,dy)*1.6,-1.,1.)*.5+.5,rough,ao);
  }`;function od(i){let e=new _t({uniforms:{layer:{value:0},map:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:g_}),t=new Ws(e),n=i.getRenderTarget(),s=[];for(let r of[0,1]){let o=new dr(ch,ch,rd,{depthBuffer:!1,generateMipmaps:!0,minFilter:Kt,magFilter:Rt,wrapS:_i,wrapT:_i,anisotropy:Math.min(8,i.capabilities.getMaxAnisotropy())});e.uniforms.map.value=r;for(let a=0;a<rd;a++)e.uniforms.layer.value=a,i.setRenderTarget(o,a),t.render(i);s.push(o.texture)}return i.setRenderTarget(n),t.dispose(),e.dispose(),s}var ln=8,Tt={asphalt:0,paving:1,plaster:2,brick:3,metal:4,soil:5},it={uLevel:{value:1},uTime:{value:0},uPbr:{value:0},uDusk:{value:0},uWet:{value:0},uNight:{value:0},uRain:{value:0},uTexA:{value:null},uTexB:{value:null},uLamps:{value:null},uWorld:{value:new Me(1,1)},uFogColor:{value:new Oe},uFogDensity:{value:0},uFogFall:{value:.01},uBeamP:{value:Array.from({length:ln},()=>new lt)},uBeamD:{value:Array.from({length:ln},()=>new lt(1,0,0,.9))},uBeamC:{value:Array.from({length:ln},()=>new D)}};function ad(i){if(it.uTexA.value)return;let[e,t]=od(i);it.uTexA.value=e,it.uTexB.value=t}var x_=`
  uniform float uLevel,uTime,uPbr,uDusk,uWet,uNight,uRain,uFogDensity,uFogFall;
  uniform vec3 uFogColor; uniform vec2 uWorld;
  uniform highp sampler2DArray uTexA,uTexB; uniform sampler2D uLamps;
  uniform vec4 uBeamP[${ln}],uBeamD[${ln}]; uniform vec3 uBeamC[${ln}];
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
    for(int i=0;i<${ln};i++){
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
`,v_=`
  vec4 wp_=vec4(transformed,1.);vec3 wn_=objectNormal;
  #ifdef USE_INSTANCING
    mat3 im_=mat3(instanceMatrix);wp_=instanceMatrix*wp_;
    wn_=im_*(wn_/vec3(dot(im_[0],im_[0]),dot(im_[1],im_[1]),dot(im_[2],im_[2])));
  #endif
  vWP=(modelMatrix*wp_).xyz;vWN=normalize(mat3(modelMatrix)*wn_);
`,uh=null;function ld(i){uh=i}function Zt(i,e={},{uniforms:t={},vertexPars:n="",vertex:s="",pars:r="",body:o="",final:a="",ambient:l="1."}={}){let c=new zi({roughness:.8,metalness:0,...e}),h=f=>{Object.assign(f.uniforms,it,t),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP,vWN;
`+n).replace("#include <fog_vertex>",`#include <fog_vertex>
`+v_+s),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
`+x_+r).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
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
        gl_FragColor=vec4(outgoingLight,diffuseColor.a);`)};uh&&uh.setupMaterial(c);let u=c.onBeforeCompile;return c.onBeforeCompile=(f,d)=>{u.call(c,f,d),h(f)},c.customProgramCacheKey=()=>"real:"+i,c}var hh=new Map;function no(i,{glow:e=0,rough:t=.75}={}){let n=i.uuid+e;if(hh.has(n))return hh.get(n);let s=e>0,r=Zt("legado"+(s?"-luz":""),{color:i.color?.clone()??"#fff",map:i.map||null,vertexColors:i.vertexColors,flatShading:!!i.flatShading&&!s,side:i.side,transparent:i.transparent,opacity:i.opacity,depthWrite:i.depthWrite,roughness:t},{uniforms:{uGlow:{value:e}},pars:"uniform float uGlow;",body:s?"glow=diffuseColor.rgb*mix(.35,uGlow,uNight);diffuseColor.rgb*=.1;":"if(uPbr>0.){float g=cloud(vWP.xz*.05+vWP.y*.07).r;diffuseColor.rgb*=.5*mix(.72,1.12,g);roughnessFactor=mix(roughnessFactor,.45,uWet*.6);}"});return i.color&&(r.color=i.color),hh.set(n,r),r}var io=new D;function Ln(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;io.copy(e),io[n]=0,io.normalize();let c=.5*o/(o+a),h=1-io.angleTo(i)/l;return Math.sign(io[t])===1?h*c:a/(o+a)+c+c*(1-h)}var hi=class i extends ct{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new D,c=new D,h=new D(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,x=new D,m=.5/o;for(let g=0,_=0;g<u.length;g+=3,_+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),d[_+0]=Ln(x,c,"z","y",r,n),d[_+1]=1-Ln(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[_+0]=1-Ln(x,c,"z","y",r,n),d[_+1]=1-Ln(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[_+0]=1-Ln(x,c,"x","z",r,e),d[_+1]=Ln(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[_+0]=1-Ln(x,c,"x","z",r,e),d[_+1]=1-Ln(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[_+0]=1-Ln(x,c,"x","y",r,e),d[_+1]=1-Ln(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[_+0]=Ln(x,c,"x","y",r,e),d[_+1]=1-Ln(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Sn=96;function ji(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function dl(i){let e=i.map(([n,s,r,o,a,l,c])=>{let h=new ct(o,a,l);return c&&h.rotateX(c),h.translate(n,s,r)}),t=jt(e);return e.forEach(n=>n.dispose()),t}function __(){let i=[[0,-.5,.5,1,.07,1],[0,.5,.97,1,.05,.06]];for(let s=0;s<=8;s++)i.push([-.49+s*.1225,0,.97,.018,1,.035]);for(let s of[-.49,.49])i.push([s,.5,.5,.02,.05,1],[s,0,.5,.02,1,.035]);let e=new Is(Array.from({length:9},(s,r)=>new D(r/8,-.09*(r/8)*(1-r/8),0))),t=new Rn(1.5,10,5,0,Math.PI*2,0,1).rotateX(1.9).translate(0,3.4,0),n=y_();return{janela:dl([[-.5,0,.12,.07,1.05,.34],[.5,0,.12,.07,1.05,.34],[0,.5,.12,1.05,.06,.34],[0,0,-.05,.045,1,.12],[0,.17,-.05,1,.03,.12],[0,-.53,.28,1.2,.06,.95]]),friso:new ct(1,1,1).translate(0,0,.5),ar:jt([new hi(3.3,2.3,1.9,1,.2).translate(0,0,1),new ut(.8,.8,.12,14).rotateX(Math.PI/2).translate(.5,0,1.98)].map(Xs)),varanda:dl(i),cano:jt([new ut(.36,.36,1,8,1).translate(0,.5,.5)].map(Xs)),toldo:dl([[0,0,.5,1,.035,1.1,.42],[0,-.26,1,1,.16,.03]]),placa:new ct(1,1,1),poste:jt([new ut(.34,.62,36,9).translate(0,18,0),new ct(5.6,.4,.4).translate(0,34.6,0),new ut(1,1.15,1.6,10).translate(0,.8,0),new ut(.22,.3,10,7).rotateX(Math.PI/2-.12).translate(0,26.3,4.6),new hi(1.5,.62,3.4,1,.25).translate(0,26.7,10),new ct(1.3,2,.9).translate(0,7,.5)].map(Xs)),lampada:new Rn(1,8,4).scale(.62,.22,1.45).translate(0,26.36,10),fio:new Ur(e,10,62e-5,3),caixa:jt([new ut(4.2,3.7,5.6,14).translate(0,5.4,0),new ut(2.4,4.3,1,14).translate(0,8.7,0)].map(Xs)),apoio:dl([[-2.4,1.3,-2.4,.7,2.6,.7],[2.4,1.3,-2.4,.7,2.6,.7],[-2.4,1.3,2.4,.7,2.6,.7],[2.4,1.3,2.4,.7,2.6,.7]]),antena:jt([new ut(.09,.13,9,5).translate(0,4.5,0),t,new ct(3.6,.1,.1).translate(0,8.3,0),new ct(2.6,.1,.1).translate(0,7.5,0)].map(Xs)),tronco:new ut(.55,1,1,8).translate(0,.5,0),folhas:n,lixeira:jt([new ut(1.05,.85,3,12).translate(0,3.1,0),new ut(1.2,1.2,.4,12).translate(0,4.7,0),new ut(.18,.18,2,6).translate(0,1,0)].map(Xs))}}function Xs(i){let e=i.index?i.toNonIndexed():i;for(let t of Object.keys(e.attributes))["position","normal","uv"].includes(t)||e.deleteAttribute(t);return e}function y_(){let i=ji(91),e=[],t=new D;for(let n=0;n<34;n++){let s=i()*6.283,r=i()*1.7-.7,o=Math.sqrt(1-Math.min(1,r*r)),a=.62+.3*i();t.set(o*Math.cos(s),r*.8,o*Math.sin(s));let l=new Bt(1.05,1.05).rotateZ(i()*6).rotateY(s+1.57+(i()-.5)*1.6).rotateX((i()-.5)*1.2).translate(t.x*a,t.y*a,t.z*a),c=l.attributes.normal,h=l.attributes.position;for(let u=0;u<4;u++)t.fromBufferAttribute(h,u).normalize(),c.setXYZ(u,t.x,t.y*.8+.35,t.z);e.push(l)}return jt(e)}function M_(){let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d"),t=ji(5);for(let s=0;s<190;s++){let r=t()*6.28,o=Math.sqrt(t())*100,a=15+t()*16,l=.55+t()*.6;e.save(),e.translate(128+o*Math.cos(r),128+o*Math.sin(r)),e.rotate(t()*6.28),e.fillStyle=`rgb(${l*92|0},${l*128|0},${l*58|0})`,e.beginPath(),e.ellipse(0,0,a,a*.42,0,0,7),e.fill(),e.strokeStyle="rgba(20,35,14,.45)",e.lineWidth=1.4,e.beginPath(),e.moveTo(-a,0),e.lineTo(a,0),e.stroke(),e.restore()}let n=new Yt(i);return n.colorSpace=bt,n.anisotropy=4,n}var S_=["PADARIA","FARM\xC1CIA","LANCHES","HOTEL","BAR DO Z\xC9","A\xC7A\xCD","PASTEL","CHAVEIRO","MERCADINHO","PIZZARIA","SAL\xC3O","\xD3TICA","PET SHOP","LIVRARIA","BOTECO","CAF\xC9","POSTO","OFICINA","LAVA JATO","RECARGA"],fh={posto:16,oficina:17,lavajato:18,recarga:19},dh=["#ffb84a","#ff4a35","#ffe2b0","#4fe0e6"];function b_(){let i=document.createElement("canvas");i.width=2048,i.height=2048;let e=i.getContext("2d");e.textAlign="center",e.textBaseline="middle",S_.forEach((n,s)=>{let r=s>=16?["#ff4a35","#ffb84a","#4fe0e6","#4fe0e6"][s-16]:dh[(s*7+(s>>2))%4],o=s%3===1||s>=16,a=(l,c,h,u,f)=>{e.save(),e.beginPath(),e.rect(l,c,h,u),e.clip(),e.fillStyle=o?r:"#0b0c10",e.fillRect(l,c,h,u);let d=o?r==="#ff4a35"?"#fff3dc":"#1b120a":r;if(e.strokeStyle=d,e.lineWidth=5,o||e.strokeRect(l+9,c+9,h-18,u-18),e.fillStyle=d,f){let p=n.length,x=Math.min(h*.92,(u-30)/p);e.font=`900 ${x*.92}px Arial`,[...n].forEach((m,g)=>e.fillText(m,l+h/2,c+u/2+(g-(p-1)/2)*x))}else e.font=`900 ${u*.66}px Arial`,e.fillText(n,l+h/2,c+u*.53,h-44);e.restore()};a(s%2*512,Math.floor(s/2)*204.8,512,102.4*1.25,!1),a(1024+s%10*102.4,Math.floor(s/10)*1024,102.4,1024*.62,!0)});let t=new Yt(i);return t.colorSpace=bt,t.anisotropy=8,t}function ml(i,e){return e?[.5+i%10*.05,1-Math.floor(i/10)*.5-.31,.05,.31]:[i%2*.25,1-Math.floor(i/2)*.1-.0625,.25,.0625]}function E_(){let i=(t,n,s,r={})=>Zt("peca-"+t,r.params||{},{pars:r.pars||"",uniforms:r.uniforms||{},body:`
    if(uPbr>0.){vec3 c,n;float r,a;surface(${n}.,planar(vWP,N)*${s.size||".12"},N,${s.bump||".5"},c,n,r,a);
      N=n;cavity=a;roughnessFactor=r;diffuseColor.rgb*=c*${s.gain||"1.3"}*mix(.72,1.12,cloud(planar(vWP,N)*.013).g);
      roughnessFactor=mix(roughnessFactor,roughnessFactor*.6,uWet*max(N.y,.2));}
    ${r.body||""}`,ambient:"mix(.6,1.,smoothstep(0.,70.,vWP.y))"}),e=b_();return{janela:i("janela",Tt.plaster,{gain:"1.5",bump:".15"}),friso:i("friso",Tt.plaster,{}),ar:i("ar",Tt.metal,{gain:"1.1"}),varanda:i("varanda",Tt.metal,{}),cano:i("cano",Tt.metal,{gain:"1."}),toldo:i("toldo",Tt.plaster,{gain:"1.4",bump:".15"},{params:{side:dt}}),placa:Zt("placa",{},{uniforms:{uSigns:{value:e}},vertexPars:"attribute vec4 slot;varying vec3 vSign;varying vec4 vSlot;",vertex:"vSign=position;vSlot=slot;",pars:"uniform sampler2D uSigns;varying vec3 vSign;varying vec4 vSlot;",body:`vec2 q=vSign.xy+.5;if(vSign.z<0.)q.x=1.-q.x;
        bool face=abs(vSign.z)>.47&&max(abs(vSign.x),abs(vSign.y))<.485;
        diffuseColor.rgb=vec3(.06);roughnessFactor=.5;
        if(face){vec3 t=texture2D(uSigns,vSlot.xy+q*vSlot.zw).rgb;diffuseColor.rgb=t*.55;roughnessFactor=.3;
          float tubes=.86+.14*cos(q.x*28.);glow=t*tubes*mix(uDusk*.25,2.1,uNight);}`}),poste:i("poste",Tt.metal,{gain:".9"}),lampada:Zt("lampada",{},{body:"diffuseColor.rgb=vec3(.7);glow=vec3(1.,.60,.25)*(uNight*13.+(1.-uNight)*uDusk*.6);"}),fio:Zt("fio",{roughness:.6}),caixa:i("caixa",Tt.plaster,{gain:"1.4",bump:".1"}),apoio:i("apoio",Tt.plaster,{}),antena:i("antena",Tt.metal,{}),tronco:i("tronco",Tt.soil,{gain:"2.2",size:".2",bump:"1.2"}),folhas:Zt("folhas",{map:M_(),alphaTest:.42,side:dt},{body:`N=normalize(vWN);roughnessFactor=.6;
      if(uPbr<1.)diffuseColor.rgb=vec3(.10,.22,.07);else diffuseColor.rgb*=.75*mix(.6,1.2,cloud(vWP.xz*.03).g);`}),lixeira:i("lixeira",Tt.metal,{gain:"1."})}}var w_={janela:[270,7e3,0,0],friso:[420,2600,1,0],ar:[240,1200,0,0],varanda:[420,2200,1,1],cano:[300,1200,0,0],toldo:[380,700,1,1],placa:[760,1500,1,1],poste:[800,420,1,1],lampada:[1300,1100,0,1],fio:[460,700,0,0],caixa:[620,420,1,0],apoio:[420,320,1,0],antena:[420,320,0,0],tronco:[620,900,1,1],folhas:[620,900,1,1],lixeira:[300,160,1,1]},pl=class{constructor(e,t){this.fill=t,this.cells=new Map,this.batches={},this.key="",this.count=0;let n=__(),s=E_(),r=new Oe("#fff");for(let[o,[a,l,c,h]]of Object.entries(w_)){let u=new Ct(n[o],s[o],l);u.instanceMatrix.setUsage(ai),u.setColorAt(0,r),u.instanceColor.setUsage(ai),o==="placa"&&u.geometry.setAttribute("slot",new fn(new Float32Array(l*4),4)),u.name=o,u.count=0,u.frustumCulled=!1,u.castShadow=!!c,u.receiveShadow=!0,u.userData.mirror=!!h,e.add(u),this.batches[o]={mesh:u,reach:a,max:l}}}forget(){this.cells.clear(),this.key=""}cell(e,t){let n=e+","+t;if(!this.cells.has(n)){let s={};this.fill(e,t,(r,o,a,l)=>(s[r]??(s[r]=[])).push([o,a,l])),this.cells.set(n,s)}return this.cells.get(n)}update(e,t){let n=Math.floor(e/Sn),s=Math.floor(t/Sn),r=n+","+s;if(r===this.key)return;this.key=r;let o=Math.ceil(1300/Sn),a=[];for(let l=-o;l<=o;l++)for(let c=-o;c<=o;c++)a.push([Math.max(0,Math.hypot(l,c)-.7)*Sn,n+l,s+c]);a.sort((l,c)=>l[0]-c[0]);for(let l of Object.values(this.batches))l.mesh.count=0;for(let[l,c,h]of a){let u=this.cell(c,h);for(let f in u){let{mesh:d,reach:p,max:x}=this.batches[f];if(!(l>p))for(let[m,g,_]of u[f]){if(d.count>=x)break;m.toArray(d.instanceMatrix.array,d.count*16),g.toArray(d.instanceColor.array,d.count*3),_&&d.geometry.attributes.slot.array.set(_,d.count*4),d.count++}}}this.count=0;for(let{mesh:l}of Object.values(this.batches)){this.count+=l.count,l.visible=l.count>0;for(let c of[l.instanceMatrix,l.instanceColor,l.geometry.attributes.slot])c&&(c.clearUpdateRanges(),c.addUpdateRange(0,l.count*c.itemSize),c.needsUpdate=!0)}}};var En=13,Qt=17,T_=13,bn=(i,e=0,t=0)=>{let n=Math.imul(i|0,374761393)^Math.imul(e|0,668265263)^Math.imul(t|0,2147483647);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296};function A_(i){let e=[];if(i.geo){let t=cl(i.geo),n=([s,r])=>[(s-i.originX)*i.geoScale,(r-i.originZ)*i.geoScale];i.geo.buildings.forEach((s,r)=>{s.points.length>2&&e.push({rings:[s.points,...s.holes||[]].map(o=>o.map(n)),h:s.height*i.geoScale,seed:r+1,replaced:t.has(r)})})}else{for(let n of i.buildings)e.push(cd(n,Qt+En*(1+(n.color*7+n.style*5+n.x0*3+n.y0)%8)+4,n.x0*131+n.y0));let t=i.places.find(n=>n.kind==="casa");if(t){let n=t.tile(0,1),s=t.tile(2,2);e.push(cd({x0:Math.min(n.x,s.x),x1:Math.max(n.x,s.x),y0:Math.min(n.y,s.y),y1:Math.max(n.y,s.y)},Qt+5,77))}}return e}function cd(i,e,t){let n=i.x0*16,s=i.y0*16,r=(i.x1+1)*16,o=(i.y1+1)*16;return{rings:[[[n,s],[r,s],[r,o],[n,o]]],h:e,seed:t}}var R_=i=>i.reduce((e,[t,n],s)=>{let[r,o]=i[(s+1)%i.length];return e+t*o-r*n},0);function hd(i,e,t){let n=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){let[o,a]=t[s],[l,c]=t[r];a>e!=c>e&&i<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n}var gl=class{constructor(e){this.city=e,this.list=A_(e),this.bins=new Map;for(let t of this.list){let n=t.rings[0].map(a=>a[0]),s=t.rings[0].map(a=>a[1]);t.box=[Math.min(...n),Math.min(...s),Math.max(...n),Math.max(...s)];for(let a=Math.floor(t.box[0]/Sn);a<=Math.floor(t.box[2]/Sn);a++)for(let l=Math.floor(t.box[1]/Sn);l<=Math.floor(t.box[3]/Sn);l++){let c=a+","+l;this.bins.has(c)||this.bins.set(c,[]),this.bins.get(c).push(t)}let r=a=>bn(t.seed,a),o=Math.floor(r(1)*4);t.style=o,t.layer=[Tt.plaster,Tt.brick,Tt.plaster,Tt.brick][o],r(9)<.25&&(t.layer=Tt.plaster),t.ww=[.46,.4,.74,.52][o],t.wh=[.56,.6,.5,.52][o],t.tint=new Oe(t.layer===Tt.brick?["#fff","#ffd9c6","#d9d2cc"][Math.floor(r(2)*3)]:["#e8d9bf","#cfd6d2","#d8b79f","#b9c4cb","#c9c1ae","#a9b5a6","#e3c79b","#b58f80"][Math.floor(r(2)*8)]),t.flat=new Oe(["#b4533c","#c9995c","#4f7d86","#7c8894","#9a4a40","#c7b08a","#5b7a68","#8c6b7d"][Math.floor(r(3)*8)])}}at(e,t){let n=null;for(let s of this.bins.get(Math.floor(e/Sn)+","+Math.floor(t/Sn))||[])(!n||s.h>n.h)&&e>=s.box[0]&&e<=s.box[2]&&t>=s.box[1]&&t<=s.box[3]&&hd(e,t,s.rings[0])&&!s.rings.slice(1).some(r=>hd(e,t,r))&&(n=s);return n}walls(e){return e.walls||(e.walls=[],e.rings.forEach((t,n)=>{let s=R_(t)>0!=(n===0);for(let r=0;r<t.length;r++){let o=t[r],a=t[(r+1)%t.length];s&&([o,a]=[a,o]);let l=Math.hypot(a[0]-o[0],a[1]-o[1]);if(l<.2)continue;let c=[(a[0]-o[0])/l,(a[1]-o[1])/l],h=Math.max(1,Math.round(l/T_));e.walls.push({b:e,a:o,c:a,L:l,t:c,n:[c[1],-c[0]],bays:h,bw:l/h,seed:Math.floor(bn(e.seed,n*97+r)*1e6)})}})),e.walls}shop(e,t){if(e.L<9||e.b.h<Qt)return 3;let n=bn(e.seed,t,7);return n<.34?0:n<.72?1:n<.86?2:3}free(e,t,n=6){let s=(t+.5)*e.bw,r=this.at(e.a[0]+e.t[0]*s+e.n[0]*n,e.a[1]+e.t[1]*s+e.n[1]*n);return r?r.h:0}};function C_(i,e,t,n){if(t){let o=t.map(([c,h,u])=>[(c-i.originX)*i.geoScale,(h-i.originZ)*i.geoScale,-u+Math.PI]),a=(c,h)=>i.tileAtPx(c,h)!==1&&!n.at(c,h)&&!o.some(u=>Math.hypot(u[0]-c,u[1]-h)<62),l=1;for(let c of i.realGraph.edges)if(!(!c.road.oneway&&c.from.id>=c.to.id))for(let h=34;h<c.length-10;h+=96,l=-l)for(let u of[l,-l]){let f=i.realGraph.pointAt(c,h),p=(c.road.width/2+4.4)*u-(c.road.oneway?0:c.road.width/4),x=f.x-Math.sin(f.a)*p,m=f.y+Math.cos(f.a)*p;if(a(x,m)){o.push([x,m,-f.a+(u>0?Math.PI:0)]);break}}return o}let s=new Set(i.ys.map(o=>o*16-3)),r=e.filter(o=>o.r<=46).map(o=>[o.x,o.y,s.has(o.y)?0:Math.PI/2]);for(let o=0;o<i.NX;o++)for(let a=0;a<i.NY;a++){let l=(i.xs[o]+i.wx[o])*16+3,c=(i.ys[a]+i.wy[a])*16+3;i.tileAtPx(l,c)===2&&r.push([l,c,Math.PI])}return r}var P_=`
  float s=vWall.x,bw=vWall.y,top=vWall.z,seed=floor(vLook.w*997.+.5)/97.,y=vWP.y;
  vec3 T=axisT(N),V=normalize(vWP-cameraPosition);
  float inward=max(-dot(V,N),.12);
  vec2 slide=vec2(dot(V,T),V.y)/inward;
  float bay=floor(s/bw),ds=fract(s/bw)*bw,fl=floor((y-${Qt}.)/${En}.),dy=y-${Qt}.-fl*${En}.;
  bool shop=y<${Qt}.;
  vec2 mid=vec2(bw*.5,${En}.*.5),half_=vec2(bw*vLook.y,${En}.*vLook.z)*.5,q=vec2(ds,dy);
  float id=hash2(vec2(bay+seed*61.,fl+seed*17.)),kind=3.;
  bool has=(fl+1.)*${En}.+${Qt}.<top-1.;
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
`,I_=`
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
    puddle=smoothstep(.475,.555,n0+near*road*.085-pave*.05)*flat_;
    float damp=flat_*.9+green*.4;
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
    N=normalize(N+vec3(push_.x,0.,push_.y)*.3*close*max(puddle,.25+water*.5));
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
`,L_=`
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
`;function ud(i,e,t,n,s,r,o){let a=new Dt;i.add(a);let l=new gl(e),c=C_(e,s,r,l);it.uWorld.value.set(t.width,t.height);let h=(G,X)=>{let de=new Yt(G);return de.colorSpace=bt,de.generateMipmaps=X,de.minFilter=X?Kt:Rt,de.anisotropy=X?8:1,de},u=new Mi(new Uint8Array(e.tiles),e.W,e.H,$i);u.needsUpdate=!0,u.unpackAlignment=1;let f={uAtlas:{value:h(t,!0)},uSurface:{value:h(n,!1)},uRegion:{value:new lt(0,0,1,1)},uTiles:{value:u},uTyped:{value:e.geo?0:1},uOutside:{value:new Oe(e.geo?"#3a4037":"#58aaa6")},...o},d="uniform sampler2D uAtlas,uSurface,uTiles,uMirrorMap;uniform vec4 uRegion;uniform float uTyped,uMirror;uniform vec3 uOutside;uniform mat4 uMirrorMatrix;",p=(G,X,de={})=>Zt(G,de,{uniforms:f,pars:X+d,body:I_,final:L_,ambient:".85"}),x=p("chao",""),m=new $e(new Bt(13e3,13e3).rotateX(-Math.PI/2),x);m.position.set(t.width/2,0,t.height/2),m.receiveShadow=!0,m.userData.floor=!0,a.add(m);let g=p("faixa",`#define MARKING
`,{vertexColors:!0,side:dt}),_=p("telhado",`#define ROOF
`,{side:dt});if(!e.geo){let G=[],X=[],ve=(O,C)=>{let ne=e.get(O,C);return ne!==1&&ne!==4};for(let O=2;O<e.H-2;O++)for(let C=2;C<e.W-2;C++){if(e.get(C,O)!==2)continue;let ne=C*16,Y=O*16;G.push(ne,.55,Y,ne,.55,Y+16,ne+16,.55,Y+16,ne,.55,Y,ne+16,.55,Y+16,ne+16,.55,Y);for(let[Ie,Q,Ue,Te]of[[0,-1,[ne+16,Y],[ne,Y]],[0,1,[ne,Y+16],[ne+16,Y+16]],[-1,0,[ne,Y],[ne,Y+16]],[1,0,[ne+16,Y+16],[ne+16,Y]]])ve(C+Ie,O+Q)||X.push(Ue[0],0,Ue[1],Te[0],0,Te[1],Te[0],.55,Te[1],Ue[0],0,Ue[1],Te[0],.55,Te[1],Ue[0],.55,Ue[1])}let V=(O,C)=>{let ne=new ot;ne.setAttribute("position",new He(O,3)),ne.computeVertexNormals();let Y=new $e(ne,C);Y.receiveShadow=!0,Y.userData.floor=!0,a.add(Y)};V(G,x),V(X,Zt("meio-fio",{side:dt},{body:`diffuseColor.rgb=vec3(.42,.40,.36);if(uPbr>0.){vec3 c,n;float r,a;surface(${Tt.plaster}.,planar(vWP,N)/9.,N,.6,c,n,r,a);N=n;diffuseColor.rgb=c*.62*mix(.6,1.1,cloud(vWP.xz*.02).g)*(1.-.35*uWet);roughnessFactor=mix(r,.4,uWet);}`}))}let M=new Uint8Array(1024*64),y=1,T=new Mi(M,1024,64,$i),w=Zt("parede",{},{uniforms:{uShops:{value:T}},vertexPars:"attribute vec4 wall,look;attribute vec3 tint,flatTint;attribute float shop;varying vec4 vWall,vLook;varying vec3 vTint,vFlat;varying float vShop;",vertex:"vWall=wall;vLook=look;vTint=tint;vFlat=flatTint;vShop=shop;",pars:"uniform sampler2D uShops;varying vec4 vWall,vLook;varying vec3 vTint,vFlat;varying float vShop;",body:P_,ambient:"mix(.5,1.,smoothstep(0.,80.,vWP.y))"}),v=[];function S(){for(let X of v)a.remove(X),X.geometry.dispose();v=[],y=1;let G=new Map;for(let X of l.list){if(X.replaced)continue;let de=Math.floor(X.box[0]/512)+","+Math.floor(X.box[1]/512);G.has(de)||G.set(de,{position:[],normal:[],wall:[],look:[],tint:[],flatTint:[],shop:[],roof:[]});let ve=G.get(de),V=bn(X.seed,5);for(let ne of l.walls(X)){let Y=y;for(let Q=0;Q<ne.bays;Q++)M[y++]=l.free(ne,Q)>12?3:l.shop(ne,Q);let Ie=[[ne.a,0,0],[ne.c,X.h,ne.L],[ne.c,0,ne.L],[ne.a,0,0],[ne.a,X.h,0],[ne.c,X.h,ne.L]];for(let[[Q,Ue],Te,We]of Ie)ve.position.push(Q,Te,Ue),ve.normal.push(ne.n[0],0,ne.n[1]),ve.wall.push(We,ne.bw,X.h,ne.L),ve.look.push(X.layer,X.ww,X.wh,V),ve.tint.push(X.tint.r,X.tint.g,X.tint.b),ve.flatTint.push(X.flat.r,X.flat.g,X.flat.b),ve.shop.push(Y)}let O=ne=>ne.map(([Y,Ie])=>new Me(Y,Ie)),C=X.rings.flat();for(let ne of xn.triangulateShape(O(X.rings[0]),X.rings.slice(1).map(O)))for(let Y of ne)ve.roof.push(C[Y][0],X.h-1.2,C[Y][1])}if(y>M.length)throw Error("vitrines demais");T.needsUpdate=!0;for(let X of G.values()){let de=new ot,ve=new ot;for(let[C,ne]of[["position",3],["normal",3],["wall",4],["look",4],["tint",3],["flatTint",3],["shop",1]])de.setAttribute(C,new He(X[C],ne));ve.setAttribute("position",new He(X.roof,3)),ve.setAttribute("normal",new He(new Float32Array(X.roof.length).map((C,ne)=>ne%3===1?1:0),3));let V=new $e(de,w),O=new $e(ve,_);V.castShadow=O.castShadow=V.receiveShadow=O.receiveShadow=!0,O.userData.floor=!0,a.add(V,O),v.push(V,O)}}let I=new vt,R=new tt,N=new D,U=new D(0,1,0),L=new D,P=new D,B=G=>new Oe(G),q=["#d8d6cf","#3b3f44","#6b4a33","#8b9296"].map(B),k=B("#5b6166"),se=B("#2b2f33"),W=B("#fff"),ae=["#a33a2b","#2f5d4a","#c79a3a","#31506e"].map(B),K=[];if(e.geo)for(let[G,X]of e.geo.trees){let de=e.project(G,X);K.push([de.x,de.y])}else for(let G=0;G<e.H;G++)for(let X=0;X<e.W;X++)e.get(X,G)===5&&!e.onCoast(X,G)&&K.push([X*16+8,G*16+8]);let be=[];c.forEach((G,X)=>{let de=c.map((ve,V)=>[Math.hypot(G[0]-ve[0],G[1]-ve[1]),V]).filter(([ve,V])=>V>X&&ve>20&&ve<270&&(e.geo||G[0]===c[V][0]||G[1]===c[V][1])).sort((ve,V)=>ve[0]-V[0]).slice(0,2);for(let[ve,V]of de){let O=c[V],C=!0;for(let ne=.1;ne<1&&C;ne+=.1)C=!l.at(G[0]+(O[0]-G[0])*ne,G[1]+(O[1]-G[1])*ne);C&&be.push([G,O,ve])}});let ze=(G,X,de,ve)=>Math.floor(G/Sn)===de&&Math.floor(X/Sn)===ve;function J(G,X,de){let ve=(O,C,ne,Y,Ie,Q,Ue,Te,We,A)=>{I.position.set(C,ne,Y),I.rotation.set(0,Ie,0),I.scale.set(Q,Ue,Te),I.updateMatrix(),de(O,I.matrix.clone(),We,A)};for(let[O,C,ne]of c)ze(O,C,G,X)&&(ve("poste",O,0,C,ne,1,1,1,k),ve("lampada",O,0,C,ne,1,1,1,W),bn(O,C)<.5&&ve("lixeira",O+(ne?0:3),.4,C+(ne?3:0),ne,1,1,1,B("#c96a28")));for(let[O,C,ne]of be)if(ze(O[0],O[1],G,X))for(let Y=0;Y<3;Y++){let Ie=(Y-1)*2.4,Q=Math.cos(O[2])*Ie,Ue=-Math.sin(O[2])*Ie;ve("fio",O[0]+Q,34.9,O[1]+Ue,-Math.atan2(C[1]-O[1],C[0]-O[0]),ne,ne*(1+Y*.12),ne,se)}for(let[O,C]of K){if(!ze(O,C,G,X)||!e.geo&&e.get(Math.floor(O/16),Math.floor(C/16))!==5)continue;let ne=bn(O,C,3),Y=22+ne*13,Ie=ne*50;ve("tronco",O,0,C,Ie,1+ne*.5,Y*.62,1+ne*.5,B("#8d7a66")),ve("folhas",O,Y*.78,C,Ie,Y*.4,Y*.36,Y*.4,B(["#ffffff","#dfeccf","#fff2cf"][Math.floor(ne*3)])),ve("folhas",O+Math.cos(Ie)*Y*.2,Y*.62,C+Math.sin(Ie)*Y*.2,Ie+2,Y*.27,Y*.24,Y*.27,W)}for(let O of e.places){let C=fh[O.kind];if(C===void 0||!ze(O.cx,O.cy,G,X))continue;let ne=e.geo||O.side==="left"||O.side==="right"?O.cx:(O.x0+.4)*16,Y=e.geo?O.cy:O.side==="left"||O.side==="right"?(O.y0+.4)*16:O.cy,Ie=e.geo?te(ne,Y):[ne,Y];for(let Q of[0,Math.PI/2])ve("placa",Ie[0],Q?21.4:27.6,Ie[1],Q,22,5.5,1.6,W,ml(C,!1));ve("cano",Ie[0],0,Ie[1],0,1.6,19,1.6,k)}let V=new Set;for(let O of l.bins.get(G+","+X)||[]){if(O.replaced||V.has(O))continue;V.add(O);let C=(O.box[0]+O.box[2])/2,ne=(O.box[1]+O.box[3])/2;if(ze(C,ne,G,X)&&l.at(C,ne)===O&&O.h>Qt+8&&Math.min(O.box[2]-O.box[0],O.box[3]-O.box[1])>36){let Y=O.box[0]+8,Ie=O.box[1]+8;(l.at(Y-5,Ie-5)===O||!e.geo)&&(ve("caixa",Y,O.h-.4,Ie,0,1,1,1,B(bn(O.seed,20)<.6?"#2f66a8":"#b9b2a4")),ve("apoio",Y,O.h-1,Ie,0,1,1,1,B("#a9a298")),ve("antena",Y+9,O.h-1,Ie,O.seed,1,1,1,k))}for(let Y of l.walls(O)){let Ie=(Y.a[0]+Y.c[0])/2,Q=(Y.a[1]+Y.c[1])/2;if(!ze(Ie,Q,G,X))continue;N.set(Y.t[0],0,Y.t[1]),L.set(Y.n[0],0,Y.n[1]),N.crossVectors(U,L),R.makeBasis(N,U,L);let Ue=(ge,ye,ie,he,Ae,F,fe,oe=0,Le,Re=0)=>{let De=R.clone();Re&&De.multiply(new tt().makeRotationY(Re)),De.scale(P.set(he,Ae,F)),De.setPosition(Y.a[0]+Y.t[0]*ye+Y.n[0]*oe,ie,Y.a[1]+Y.t[1]*ye+Y.n[1]*oe),de(ge,De,fe,Le)},Te=ji(Y.seed),We=q[O.seed%4],A=O.layer===Tt.brick?B("#cfc6b4"):O.tint,b=[];for(let ge=0;ge<Y.bays;ge++)b.push(l.free(Y,ge));if(!b.some(ge=>ge<O.h-6))continue;let xe=Math.min(...b);Ue("friso",Y.L/2,O.h-.6,Y.L+1.2,2,1.3,A,-.1),xe<Qt&&(Ue("friso",Y.L/2,Qt-.4,Y.L+.5,1.1,1.1,A,-.1),Ue("friso",Y.L/2,.9,Y.L,1.8,.4,B("#6d6a64")));let ce=Math.floor((O.h-1-Qt)/En);if(O.style===2)for(let ge=1;ge<=ce;ge++)xe<Qt+ge*En&&Ue("friso",Y.L/2,Qt+ge*En-.4,Y.L+.2,.8,.55,A);if(Y.L>20&&Te()<.7&&Ue("cano",1.6,0,1,O.h-2,1,B(Te()<.5?"#8b8f90":"#7a4d38"),.25),!(Y.bw<6))for(let ge=0;ge<Y.bays;ge++){let ye=(ge+.5)*Y.bw;for(let Ae=0;Ae<ce;Ae++){let F=Qt+(Ae+.5)*En,fe=Te(),oe=Te();if(b[ge]>F-En*.5)continue;let Le=O.wh*En,Re=O.ww*Y.bw;Ue("janela",ye,F,Re,Le,1,We),O.style===3&&fe<.8&&Y.bw>9?Ue("varanda",ye,F-Le*.5+1.9,Y.bw*.86,4,4.6,B("#77706a"),.05):oe<.2&&Ue("ar",ye+(oe<.1?1:-1)*Re*.12,F-Le*.5-1.6,1,1,1,B("#cfcdc6"))}if(b[ge]>12)continue;let ie=l.shop(Y,ge),he=bn(Y.seed,ge,11);if(ie===1&&he<.45&&Ue("toldo",ye,13.4,Y.bw*.9,4,6,ae[Math.floor(he*8.8)%4]),ie<2&&he>.25&&Ue("placa",ye,14.7,Math.min(Y.bw*.94,13.5),3.3,1,W,ie===1&&he<.45?.7:.8,ml(Math.floor(bn(Y.seed,ge,12)*16),!1)),O.h>Qt+En*2&&bn(Y.seed,ge,13)<.17){let Ae=Math.min(24,O.h-Qt-6);Ue("placa",ge*Y.bw+.8,Qt+3+Ae/2,Ae*.165,Ae,.9,W,2.8,ml(Math.floor(bn(Y.seed,ge,14)*16),!0),Math.PI/2)}}}}}function te(G,X){for(let de=8;de<60;de+=6)for(let ve=0;ve<6.28;ve+=.52){let V=G+de*Math.cos(ve),O=X+de*Math.sin(ve);if(!l.at(V,O)&&e.tileAtPx(V,O)!==1)return[V,O]}return[G,X]}let re=new pl(a,J),_e=new Ct(new ct(1,1,1).translate(0,.5,0),Zt("silhueta",{},{body:`
    diffuseColor.rgb=vec3(.16,.17,.19);
    if(abs(N.y)<.5){vec2 g=planar(vWP,N)/vec2(15.,14.),c=fract(g)-.5;float on=step(.74,hash2(floor(g)))*step(max(abs(c.x)*1.5,abs(c.y)*1.7),.5);
      glow=mix(vec3(1.,.62,.3),vec3(.8,.9,1.),step(.93,hash2(floor(g)+5.)))*on*(uNight*1.3+uDusk*(1.-uNight)*.35);}`}),420),ue=ji(2026);for(let G=0;G<420;G++){let X=ue()*Math.PI*2,de=t.width/2+500+ue()*900,ve=t.height/2+500+ue()*900,V=70+ue()*ue()*330;I.position.set(t.width/2+de*Math.cos(X)*1.15,0,t.height/2+ve*Math.sin(X)*1.15),I.rotation.set(0,ue()*.4,0),I.scale.set(50+ue()*70,V,50+ue()*70),I.updateMatrix(),_e.setMatrixAt(G,I.matrix)}_e.frustumCulled=!1,a.add(_e);let we=[];for(let G=0;G<=180;G++){let X=G*Math.PI/90,de=230+190*Math.sin(X*3+1)+130*Math.sin(X*7)+60*Math.sin(X*17+2);we.push([Math.cos(X),Math.max(90,de),Math.sin(X)])}let le=[];for(let G=0;G<180;G++){let X=Math.max(t.width,t.height)*.5+2100,de=we[G],ve=we[G+1];for(let[V,O]of[[de,0],[ve,0],[ve,ve[1]],[de,0],[ve,ve[1]],[de,de[1]]])le.push(t.width/2+V[0]*(X+O*1.4),O,t.height/2+V[2]*(X+O*1.4))}let Se=new ot;Se.setAttribute("position",new He(le,3)),Se.computeVertexNormals();let Ne=new $e(Se,Zt("morro",{side:dt},{body:"diffuseColor.rgb=vec3(.03,.05,.03)*mix(.6,1.3,cloud(vWP.xy*.002).g);"}));Ne.frustumCulled=!1,a.add(Ne);let ke=new qt(Math.min(2048,Math.ceil(t.width/2)),Math.min(2048,Math.ceil(t.height/2)),{type:dn,depthBuffer:!1,generateMipmaps:!1});it.uLamps.value=ke.texture;let j=c.map(([G,X,de])=>[G+Math.sin(de)*10,X+Math.cos(de)*10]);function me(G){let X=[];for(let[Ie,Q]of j)X.push([Ie,Q,130,1,.63,.34,1]);for(let Ie of l.list)if(!Ie.replaced)for(let Q of l.walls(Ie))for(let Ue=0;Ue<Q.bays;Ue++){if(l.shop(Q,Ue)!==1||Q.bw<6||l.free(Q,Ue)>12)continue;let Te=(Ue+.5)*Q.bw;if(X.push([Q.a[0]+Q.t[0]*Te+Q.n[0]*7,Q.a[1]+Q.t[1]*Te+Q.n[1]*7,34,.62,.4,.19,0]),bn(Q.seed,Ue,15)<.3){let We=B(dh[Math.floor(bn(Q.seed,Ue,12)*4)]);X.push([Q.a[0]+Q.t[0]*Te+Q.n[0]*14,Q.a[1]+Q.t[1]*Te+Q.n[1]*14,48,We.r*.3,We.g*.3,We.b*.3,0])}}for(let Ie of e.places)fh[Ie.kind]!==void 0&&X.push([Ie.cx,Ie.cy,110,.75,.72,.62,0]);let de=new Vi;de.setAttribute("position",new He([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0],3)),de.setAttribute("spot",new fn(new Float32Array(X.flatMap(Ie=>Ie.slice(0,3))),3)),de.setAttribute("ink",new fn(new Float32Array(X.flatMap(Ie=>Ie.slice(3))),4)),de.instanceCount=X.length;let ve=new _t({uniforms:{uWorld:it.uWorld},depthTest:!1,depthWrite:!1,transparent:!0,blending:qi,blendSrc:Pn,blendDst:Pn,blendSrcAlpha:Pn,blendDstAlpha:Pn,side:dt,vertexShader:"attribute vec3 spot;attribute vec4 ink;uniform vec2 uWorld;varying vec2 p;varying vec4 c;varying float r;void main(){p=position.xy;c=ink;r=spot.z;gl_Position=vec4((spot.xy+position.xy*spot.z)/uWorld*2.-1.,0.,1.);}",fragmentShader:"varying vec2 p;varying vec4 c;varying float r;void main(){float d=length(p)*r,h=r*.24;float e=pow(h*h/(d*d+h*h),1.5)*smoothstep(1.,.6,length(p));gl_FragColor=vec4(c.rgb*e,c.a*exp(-d*d/90.));}"}),V=new $e(de,ve);V.frustumCulled=!1;let O=new si;O.add(V);let C=G.getRenderTarget(),ne=G.getClearColor(new Oe),Y=G.getClearAlpha();G.setClearColor(0,0),G.setRenderTarget(ke),G.clear(),G.render(O,new Hi),G.setRenderTarget(C),G.setClearColor(ne,Y),de.dispose(),ve.dispose()}S();let Ee=e.places.length,Ce=!0;return{root:a,parts:re,marking:g,ground:x,uniforms:f,lampHeads:j,sync(G,X,de,ve,V){Ee!==e.places.length&&(Ee=e.places.length,l=new gl(e),S(),re.forget(),f.uAtlas.value.needsUpdate=!0,u.image.data.set(e.tiles),u.needsUpdate=!0,Ce=!0),Ce&&(me(G),Ce=!1);let O=f.uSurface.value;(O.userData.w!==n.width||O.userData.h!==n.height)&&(O.dispose(),O.userData={w:n.width,h:n.height}),O.needsUpdate=!0,f.uRegion.value.set(ve,V,n.width,n.height),re.update(X,de)},height:(G,X)=>l.at(G,X)?.h??0,clearSight(G,X,de){let ve=de.x-G,V=de.z-X;for(let O=.06;O<=1.06;O+=.04){let C=l.at(G+ve*O,X+V*O);if(C&&C.h>de.y-2){let ne=Math.max(.12,O-.12);de.x=G+ve*ne,de.z=X+V*ne;return}}}}}var D_=`
  uniform float uDusk,uNight,uTime,uStreet;uniform vec3 uSunDir,uFogColor;varying vec3 vDir;
  uniform highp sampler2DArray uTexA;
  float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  void main(){
    vec3 d=normalize(vDir);float up=max(d.y,0.),west=pow(max(dot(normalize(vec3(d.x,0.,d.z)),normalize(vec3(uSunDir.x,0.,uSunDir.z))),0.),2.5);
    vec3 day=mix(vec3(.78,.81,.82),vec3(.27,.42,.60),smoothstep(0.,.45,up));
    vec3 dusk=mix(mix(vec3(.17,.20,.30),vec3(.95,.42,.16),west*.9),vec3(.055,.10,.22),smoothstep(0.,.42,up));
    dusk+=vec3(.9,.28,.10)*west*exp(-up*11.)*.5;
    vec3 night=mix(vec3(.075,.058,.050),vec3(.010,.015,.028),smoothstep(0.,.5,up));
    vec2 q=d.xz/(up+.12);float n=texture(uTexA,vec3(q*.045+uTime*.0006,6.)).r*.65+texture(uTexA,vec3(q*.11-uTime*.0009,6.)).g*.35;
    float clouds=smoothstep(.42,.72,n)*smoothstep(.02,.2,up);
    day=mix(day,vec3(.83,.86,.88),clouds*.75);
    dusk=mix(dusk,mix(vec3(.10,.11,.17),vec3(.85,.36,.20),west*.8)*(.6+.6*n),clouds*.8);
    night=mix(night,vec3(.050,.042,.042),clouds*.8);
    vec3 c=mix(mix(day,dusk,uDusk),night,uNight);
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
  }`;function fd(i,e){let t={uDusk:it.uDusk,uNight:it.uNight,uTime:it.uTime,uFogColor:it.uFogColor,uTexA:it.uTexA,uSunDir:{value:new D(-1,.25,-.45).normalize()},uStreet:{value:0}},n=l=>new $e(new Rn(l?50:4200,32,20),new _t({side:zt,depthWrite:!1,uniforms:{...t,uStreet:{value:l}},vertexShader:"varying vec3 vDir;void main(){vDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:D_})),s=n(0);s.frustumCulled=!1,s.renderOrder=-10,e.add(s);let r=new si;r.add(n(1));let o=new Hs(i),a=new Map;return{dome:s,sunDirection:t.uSunDir.value,environment(l){return a.has(l)||a.set(l,o.fromScene(r,0,.1,100).texture),a.get(l)}}}var ph=`
  uniform vec2 uWorld;uniform float uTime,uNight;uniform sampler2D uLamps;
  uniform vec4 uBeamP[${ln}],uBeamD[${ln}];uniform vec3 uBeamC[${ln}];
  vec3 lightAt(vec3 p){
    vec3 e=texture2D(uLamps,p.xz/uWorld).rgb*(p.y<26.?1.:exp((26.-p.y)/10.))*uNight;
    for(int i=0;i<${ln};i++){if(uBeamP[i].w<=0.)continue;vec3 v=p-uBeamP[i].xyz;float d=length(v)+.01;
      e+=uBeamC[i]*.4*smoothstep(uBeamD[i].w,1.,dot(v/d,uBeamD[i].xyz))/(1.+d*d/(uBeamP[i].w*uBeamP[i].w))*uNight;}
    return e;
  }`,dd={transparent:!0,depthWrite:!1,blending:qi,blendSrc:Pn,blendDst:Pn,blendSrcAlpha:zr,blendDstAlpha:Pn},mh={transparent:!0,depthWrite:!1,blending:qi,blendSrc:Hr,blendDst:kr,blendSrcAlpha:zr,blendDstAlpha:Pn};function pd(i){let e=ji(404),t={uWorld:it.uWorld,uTime:it.uTime,uNight:it.uNight,uLamps:it.uLamps,uBeamP:it.uBeamP,uBeamD:it.uBeamD,uBeamC:it.uBeamC},n=()=>{let y=new Vi;return y.setAttribute("position",new He([-1,0,0,1,0,0,1,1,0,-1,0,0,1,1,0,-1,1,0],3)),y},s=y=>new fn(new Float32Array(y*4).map(()=>e()),4);function r(y,T){let w=new $e(y,T);return w.frustumCulled=!1,w.renderOrder=20,w.visible=!1,w.userData.effect=!0,i.add(w),w}let o=n();o.setAttribute("seed",s(3600)),o.instanceCount=3600;let a={uWind:{value:new D}},l=r(o,new _t({...dd,side:dt,uniforms:{...t,...a},vertexShader:ph+`attribute vec4 seed;uniform vec3 uWind;varying vec3 vC;varying float vY;
      void main(){
        vec3 box=vec3(170.,90.,170.);vec3 fall=vec3(14.,-150.-40.*seed.w,6.);
        vec3 p=seed.xyz*box+fall*uTime;p=mod(p-cameraPosition+box*.5,box)-box*.5+cameraPosition;
        vec3 way=fall-uWind;float len=min(length(way)*.017,7.);vec3 dir=normalize(way);
        vec3 side=normalize(cross(dir,normalize(p-cameraPosition)))*(.014+.014*seed.w);
        vec3 at=p-dir*len*position.y+side*position.x;
        float d=distance(p,cameraPosition);
        vC=(lightAt(p)*.62+vec3(.022,.026,.034))*smoothstep(8.,24.,d)*smoothstep(85.,45.,d)*step(.2,p.y);vY=position.y;
        gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);
      }`,fragmentShader:"varying vec3 vC;varying float vY;void main(){gl_FragColor=vec4(vC*sin(vY*3.14),0.);}"})),c=n();c.setAttribute("seed",s(520)),c.instanceCount=520;let h=r(c,new _t({...dd,side:dt,uniforms:t,vertexShader:ph+`attribute vec4 seed;varying vec3 vC;varying vec2 q;varying float vT;
      void main(){float k=uTime*(2.2+seed.z)+seed.w*9.,n=floor(k);vT=fract(k);
        vec2 r=fract(seed.xy+vec2(.7548,.5698)*n);vec2 at=mod(r*150.-cameraPosition.xz+75.,150.)-75.+cameraPosition.xz;
        vec3 right=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);float s=.25+.7*vT;
        vec3 p=vec3(at.x,.12,at.y);q=position.xy;
        vC=(lightAt(p)*.8+vec3(.02))*(1.-vT)*smoothstep(75.,30.,distance(p,cameraPosition));
        gl_Position=projectionMatrix*viewMatrix*vec4(p+right*q.x*s+vec3(0.,q.y*s*1.3,0.),1.);}`,fragmentShader:`varying vec3 vC;varying vec2 q;varying float vT;
      void main(){float d=abs(q.y-(.15+1.1*abs(q.x)*abs(q.x)));float a=smoothstep(.16,.0,d)*smoothstep(1.,.6,abs(q.x))*step(.25,fract(q.x*3.+vT));gl_FragColor=vec4(vC*a,0.);}`})),u=420,f=n(),d=new fn(new Float32Array(u*4),4),p=new fn(new Float32Array(u*4),4);d.setUsage(ai),p.setUsage(ai),f.setAttribute("place",d),f.setAttribute("ink",p),f.instanceCount=0;let x=r(f,new _t({...mh,side:dt,uniforms:t,vertexShader:ph+`attribute vec4 place,ink;varying vec4 vC;varying vec2 q;
      void main(){q=vec2(position.x,position.y*2.-1.);vec3 right=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
        vec3 p=place.xyz+(right*q.x+up*q.y)*place.w;vC=vec4(ink.rgb*(lightAt(place.xyz)*.55+mix(vec3(.35),vec3(.02),uNight)),ink.a);
        if(ink.a>1.5)vC=vec4(ink.rgb*4.,1.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:"varying vec4 vC;varying vec2 q;void main(){float r=length(q);float a=smoothstep(1.,.1,r);gl_FragColor=vec4(vC.rgb,vC.a*a*a);}"}));x.renderOrder=18;let m=[],g=new Oe,_=0;function M(y,T,w,v,S,I,R,N){if(f.instanceCount>=u)return;let U=f.instanceCount++;d.setXYZW(U,y,T,w,v),p.setXYZW(U,S,I,R,N)}return{wind:a.uWind.value,update(y,T,w,v){if(l.visible=h.visible=y>=8,f.instanceCount=0,y>=8)for(let S of w){let I=Math.hypot(S.vx,S.vz);if(!(I<35||S.air>1||S.far>260))for(S.owed=Math.min(4,(S.owed||0)+T*I*(S.player?.55:.22));S.owed>1&&m.length<u*.8;){S.owed--;let R=_++%2*2-1,N=Math.cos(S.a),U=Math.sin(S.a);m.push({x:S.x-N*8-U*R*3.6,y:.7,z:S.z-U*8+N*R*3.6,vx:S.vx*.42+(e()-.5)*12,vy:7+e()*9,vz:S.vz*.42+(e()-.5)*12,t:0,life:.45+e()*.4})}}for(let S=m.length-1;S>=0;S--){let I=m[S];if(I.t+=T,I.t>I.life||y<8){m.splice(S,1);continue}I.x+=I.vx*T,I.y=Math.max(.3,I.y+I.vy*T),I.z+=I.vz*T,I.vx*=.94,I.vz*=.94,I.vy-=22*T;let R=I.t/I.life;M(I.x,I.y,I.z,1+4.2*R,.9,.95,1,.17*(1-R))}for(let S of v||[]){g.set(S.col);let I=S.col==="#ffd27a",R=Math.max(0,S.life/S.max);M(S.x,I?1.5+4*R:5+6*(1-R),S.y,I?.35:Math.max(1.2,S.size*.8),g.r,g.g,g.b,I?2:R*.5)}x.visible=f.instanceCount>0,d.needsUpdate=p.needsUpdate=!0}}}var Qi=8,N_=dn,gh=6,U_="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",xl=`uniform highp sampler2D tDepth;uniform mat4 uInvProj,uInvView;
  float raw(vec2 uv){return textureLod(tDepth,uv,0.).x;}
  vec3 viewAt(vec2 uv,float z){vec4 p=uInvProj*vec4(vec3(uv,z)*2.-1.,1.);return p.xyz/p.w;}
  vec3 viewPos(vec2 uv){return viewAt(uv,raw(uv));}
  float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}`,ui=(i,e)=>new _t({vertexShader:U_,fragmentShader:`varying vec2 vUv;
`+i,uniforms:e,depthTest:!1,depthWrite:!1});function md(i){let e=new Ws,t=(P=0,B=0)=>new Me(P,B),n=(P={})=>new qt(4,4,{type:N_,depthBuffer:!1,...P}),s=n({depthBuffer:!0,samples:4});s.depthTexture=new Bn(4,4,Mn);let r=n({depthBuffer:!0,generateMipmaps:!0,minFilter:Kt}),o=n({type:on}),a=o.clone(),l=n(),c=n(),h=n(),u=n(),f=Array.from({length:gh},()=>n()),d=Array.from({length:gh-1},()=>n()),p={tDepth:{value:s.depthTexture},uInvProj:{value:new tt},uInvView:{value:new tt},uFrame:{value:0},uHalf:{value:t()}},x=ui(xl+`uniform mat4 uProj;uniform vec2 uHalf;uniform float uFrame;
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
    }`,{...p,uProj:{value:new tt}}),m=ui(xl+`uniform sampler2D tMap;uniform vec2 uStep;
    void main(){float z=-viewPos(vUv).z;vec4 sum=vec4(0.);float total=0.;
      for(int i=-3;i<=3;i++){vec2 uv=vUv+uStep*float(i);float w=exp(-float(i*i)*.16)*exp(-abs(-viewPos(uv).z-z)/(z*.02+.25));sum+=textureLod(tMap,uv,0.)*w;total+=w;}
      gl_FragColor=sum/total;}`,{...p,tMap:{value:null},uStep:{value:t()}}),g=ui(xl+`uniform sampler2D uLamps;uniform highp sampler2DArray uTexA;uniform vec2 uWorld;uniform vec3 uEye;uniform float uTime,uFrame;
    uniform vec4 uBeamP[${ln}],uBeamD[${ln}];uniform vec3 uBeamC[${ln}];
    void main(){
      float z=raw(vUv);vec3 end=(uInvView*vec4(viewAt(vUv,min(z,.99999)),1.)).xyz,ray=end-uEye;float far_=min(length(ray),560.);ray=normalize(ray);
      float j=ign(gl_FragCoord.xy+uFrame*5.588);vec3 sum=vec3(0.);float before=0.;
      const int N=28;
      for(int i=0;i<N;i++){
        float t=(float(i)+j)/float(N);t=far_*t*mix(.35,1.,t);float dt=t-before;before=t;vec3 p=uEye+ray*t;
        if(p.y<0.||p.y>95.)continue;
        float mist=exp(-p.y/34.)*(.35+1.3*texture(uTexA,vec3(p.xz*.0042+vec2(uTime*.006,uTime*.003)+p.y*.004,6.)).r);
        vec4 e=textureLod(uLamps,p.xz/uWorld,0.);
        float drop=(26.4-p.y)/26.4;vec3 c=e.rgb*.055*smoothstep(1.35,.4,p.y/26.4);
        if(drop>0.){float r=1.6+19.*drop;c+=vec3(1.,.60,.27)*pow(e.a+1e-9,90./(r*r))*(1.5/(1.+6.*drop));}
        for(int b=0;b<5;b++){if(b==1||uBeamP[b].w<=0.)continue;
          vec3 v=p-uBeamP[b].xyz;float d=length(v)+.01;float k=smoothstep(uBeamD[b].w+.02,1.,dot(v/d,uBeamD[b].xyz));c+=uBeamC[b]*k*k*.038/(1.+d*d/1700.)*smoothstep(1.,7.,d);}
        sum+=c*mist*dt*.0165;
      }
      gl_FragColor=vec4(sum,1.);
    }`,{...p,uLamps:it.uLamps,uTexA:it.uTexA,uWorld:it.uWorld,uTime:it.uTime,uBeamP:it.uBeamP,uBeamD:it.uBeamD,uBeamC:it.uBeamC,uEye:{value:new D}}),_=ui(`uniform sampler2D tScene,tAo,tAir;uniform float uAo,uAir;
    void main(){vec4 c=texture2D(tScene,vUv);float ao=texture2D(tAo,vUv).r;vec3 k=c.rgb*mix(1.,ao,clamp(c.a,0.,1.)*uAo);
      gl_FragColor=vec4(min(k+texture2D(tAir,vUv).rgb*uAir,vec3(60.)),1.);}`,{tScene:{value:s.texture},tAo:{value:o.texture},tAir:{value:l.texture},uAo:{value:0},uAir:{value:0}}),M=ui(xl+`uniform sampler2D tScene;uniform mat4 uBefore,uNow;uniform vec4 uCars[${Qi}];uniform vec2 uMove[${Qi}];uniform vec4 uHero;uniform float uFrame;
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
    }`,{...p,tScene:{value:h.texture},uBefore:{value:new tt},uNow:{value:new tt},uHero:{value:new lt},uCars:{value:Array.from({length:Qi},()=>new lt)},uMove:{value:Array.from({length:Qi},()=>t())}}),y=ui(`uniform sampler2D tMap;uniform vec2 uTexel;uniform float uFirst;
    vec3 s(vec2 o){vec3 c=min(textureLod(tMap,vUv+o*uTexel,0.).rgb,vec3(24.));if(uFirst>0.){float l=max(c.r,max(c.g,c.b));c*=max(l-.95,0.)/max(l,.001);c/=1.+l*.05;}return c;}
    void main(){gl_FragColor=vec4(s(vec2(0.))*.25+(s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*.125+(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,-2.))+s(vec2(0.,2.)))*.0625,1.);}`,{tMap:{value:null},uTexel:{value:t()},uFirst:{value:0}}),T=ui(`uniform sampler2D tMap,tBase;uniform vec2 uTexel;uniform float uKeep;
    void main(){vec3 c=vec3(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)c+=textureLod(tMap,vUv+vec2(x,y)*uTexel,0.).rgb*(x==0?2.:1.)*(y==0?2.:1.)/16.;
      gl_FragColor=vec4(texture2D(tBase,vUv).rgb+c*uKeep,1.);}`,{tMap:{value:null},tBase:{value:null},uTexel:{value:t()},uKeep:{value:.85}}),w=ui(`uniform sampler2D tMap,tBloom;uniform float uBloom,uExposure,uFilm,uSoft,uFrame;uniform vec2 uSize;
    vec3 aces(vec3 v){v=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*v;v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.4329510)+.238081);
      return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*v,0.,1.);}
    float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    vec3 shot(vec2 uv){return texture2D(tMap,uv).rgb+texture2D(tBloom,uv).rgb*uBloom;}
    void main(){
      vec2 d=vUv-.5;float r2=dot(d,d);vec3 c=shot(vUv);
      if(uFilm>0.){vec2 off=d*smoothstep(.18,.5,r2)*.0075;c.r=shot(vUv+off).r;c.b=shot(vUv-off).b;}
      c*=uExposure;
      if(uFilm>0.){
        c*=1.-smoothstep(.12,.62,r2)*.5;
        c=aces(c*1.55);float l=dot(c,vec3(.2126,.7152,.0722));
        c=mix(vec3(l),c,1.02);
        // sombras para o azul-petr\xF3leo, luzes para o \xE2mbar; cores fortes (o carro) quase n\xE3o mudam
        float sat=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b)),keep=1.-smoothstep(.25,.6,sat);
        c+=keep*(vec3(-.014,.012,.016)*(1.-smoothstep(0.,.35,l))*smoothstep(0.,.05,l)+vec3(.040,.012,-.040)*smoothstep(.25,.8,l));
        c=clamp(c,0.,1.);c=mix(c,c*c*(3.-2.*c),.22);
      }else if(uSoft>0.)c=mix(c,.7+.3*(1.-exp(-(c-.7)/.3)),step(.7,c));
      c=clamp(c,0.,1.);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));
      float g=h(gl_FragCoord.xy+fract(uFrame*.6180339)*917.)-.5;c+=g*(uFilm>0.?.024*(1.-.5*dot(c,vec3(.333))):1./255.);
      gl_FragColor=vec4(c,1.);
    }`,{tMap:{value:null},tBloom:{value:d[0].texture},uBloom:{value:0},uExposure:{value:1},uFilm:{value:0},uSoft:{value:0},uFrame:p.uFrame,uSize:{value:t()}}),v=ui("uniform sampler2D tMap;void main(){float a=texture2D(tMap,vUv).r;gl_FragColor=vec4(vec3(pow(a,1./2.2)),1.);}",{tMap:{value:o.texture}}),S=new tt,I=t(),R=0,N=0,U=!0;function L(P,B){e.material=P,i.setRenderTarget(B),e.render(i)}return{main:s,mirror:r,cars:M.uniforms.uCars.value,moves:M.uniforms.uMove.value,hero:M.uniforms.uHero.value,resize(P,B){if(P=Math.max(16,Math.round(P)),B=Math.max(16,Math.round(B)),P===R&&B===N)return;R=P,N=B;let q=Math.ceil(R/2),k=Math.ceil(N/2);for(let se of[s,h,u])se.setSize(R,N);for(let se of[r,o,a,l,c])se.setSize(q,k);f.forEach((se,W)=>se.setSize(Math.max(2,R>>W+1),Math.max(2,N>>W+1))),d.forEach((se,W)=>se.setSize(Math.max(2,R>>W+1),Math.max(2,N>>W+1))),p.uHalf.value.set(q,k)},cut(){U=!0},render(P,B,q,k=!1){p.uFrame.value=(p.uFrame.value+1)%64,p.uInvProj.value.copy(P.projectionMatrixInverse),p.uInvView.value.copy(P.matrixWorld);let se=B>=4,W=B>=7,ae=B>=8,K=B>=6,be=(J,te,re)=>{for(let[_e,ue,we,le]of[[J,te,re/J.width,0],[te,J,0,re/J.height]])m.uniforms.tMap.value=_e.texture,m.uniforms.uStep.value.set(we,le),L(m,ue)};if(se&&(x.uniforms.uProj.value.copy(P.projectionMatrix),L(x,o),be(o,a,1)),k&&se){L(v,null);return}W&&(g.uniforms.uEye.value.copy(P.position),L(g,l),be(l,c,1.5));let ze=s;if((se||W)&&(_.uniforms.uAo.value=se?1:0,_.uniforms.uAir.value=W?1:0,L(_,h),ze=h),S.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),ae&&!U&&(M.uniforms.tScene.value=ze.texture,M.uniforms.uNow.value.copy(S),L(M,u),ze=u),M.uniforms.uBefore.value.copy(S),U=!1,K){let J=ze;f.forEach((te,re)=>{y.uniforms.tMap.value=J.texture,y.uniforms.uTexel.value.set(1/J.width,1/J.height),y.uniforms.uFirst.value=re?0:1,L(y,te),J=te});for(let te=gh-2;te>=0;te--)T.uniforms.tMap.value=J.texture,T.uniforms.tBase.value=f[te].texture,T.uniforms.uTexel.value.set(1/J.width,1/J.height),L(T,d[te]),J=d[te]}w.uniforms.tMap.value=ze.texture,w.uniforms.uBloom.value=K?q.bloom:0,w.uniforms.uExposure.value=q.exposure,w.uniforms.uFilm.value=B>=9?1:0,w.uniforms.uSoft.value=B>=3?1:0,L(w,null)}}}var xd=["Visual original","Cidade detalhada","Materiais","Luz do entardecer","Oclus\xE3o","Ch\xE3o molhado","Noite acesa","Luz no ar","Chuva e velocidade","Cinema"],gd={day:{sun:"#ffe6bd",power:3.1,way:[-1,.68,-.45],env:1.25,fog:"#c3d0d3",density:45e-5,fall:.004,exposure:1,bloom:0},dusk:{sun:"#ff8a42",power:3.4,way:[-1,.3,-.45],env:1.6,fog:"#5a5366",density:.00105,fall:.012,exposure:1.65,bloom:0},night:{sun:"#7f9bd6",power:.1,way:[-.5,.8,.4],env:.85,fog:"#17120f",density:.00135,fall:.01,exposure:1.25,bloom:.15}};function vd({renderer:i,scene:e,camera:t,legacy:n,city:s,atlas:r,surface:o,lamps:a,fixtures:l}){ad(i);let c=new fl({camera:t,parent:e,cascades:3,maxFar:720,mode:"practical",shadowMapSize:1536,shadowBias:-4e-4,lightFar:1500,lightMargin:420,lightIntensity:1});c.lights.forEach(le=>{le.visible=!1,le.shadow.normalBias=.35}),ld(c);let h=md(i),u=fd(i,e),f=pd(e),d={uMirrorMap:{value:h.mirror.texture},uMirrorMatrix:{value:new tt},uMirror:{value:0}},p=ud(e,s,r,o,a,l,d),x=0,m=gd.day,g=1,_=1,M=0,y=0,T=60,w=[],v=[],S=null,I=-1,R=0,N=0,U=0,L=new Ct(new Bt(1,1).rotateX(-Math.PI/2),new _t({...mh,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:"varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;void main(){vec2 d=max(abs(q)-vec2(.55),0.)/.45;float a=1.-smoothstep(0.,1.,length(d));gl_FragColor=vec4(0.,0.,0.,a*a*.72);}"}),220);L.frustumCulled=!1,L.count=0,L.renderOrder=5,L.userData.effect=!0,e.add(L);let P=new vt;function B(le,Se,Ne,ke,j){x<4||L.count>=220||(P.position.set(le,.62,Se),P.rotation.set(0,-Ne,0),P.scale.set(ke,1,j),P.updateMatrix(),L.setMatrixAt(L.count++,P.matrix))}let q=new Map;function k(){I=n.children.length,n.traverse(le=>{if(!le.isMesh&&!le.isSprite&&!le.isLight&&!le.isLine)return;q.has(le)||q.set(le,{material:le.material,visible:le.visible,real:null});let Se=q.get(le),Ne=le.userData.keep||le.isSprite&&s.geo;if(x===0){le.visible=Se.visible,le.material&&(le.material=Se.material);return}if(le.visible=!!Ne,!!Ne){if(le.isSprite){Se.real??(Se.real=Object.assign(Se.material.clone(),{color:new Oe("#fff")})),le.material=Se.real,Se.real.color.setScalar(x>=6?.32:x>=3?.5:.9);return}if(le.userData.roads){le.material=p.marking,le.userData.floor=!0,le.receiveShadow=!0;return}Se.real??(Se.real=Array.isArray(Se.material)?Se.material.map(ke=>no(ke)):no(Se.material)),le.material=Se.real,le.receiveShadow=!0}})}function se(le){le=Math.max(0,Math.min(9,Math.round(le)||0));let Se=x;x=le;let Ne=le>=6?"night":le>=3?"dusk":"day";m=gd[Ne],it.uLevel.value=le,it.uPbr.value=le>=2?1:0,it.uDusk.value=le>=3?1:0,it.uWet.value=le>=5?1:0,it.uNight.value=le>=6?1:0,it.uRain.value=le>=8?1:0,it.uFogColor.value.set(m.fog),it.uFogDensity.value=m.density,it.uFogFall.value=m.fall,le>=7&&(it.uFogColor.value.set("#3b281a"),it.uFogDensity.value=.0016),d.uMirror.value=le>=5?1:0;let ke=le>0;return p.root.visible=u.dome.visible=L.visible=ke,u.sunDirection.set(...m.way).normalize(),c.lightDirection.set(...m.way).normalize().negate(),c.lights.forEach((j,me)=>{j.visible=ke&&(le<6||me===0),j.castShadow=le<6,j.color.set(m.sun),j.intensity=m.power}),e.environment=ke?u.environment(Ne):null,e.environmentIntensity=m.env,e.fog=ke?null:n.userData.fog,e.background=ke?null:n.userData.background,k(),Se!==le&&(h.cut(),N=M=y=U=0,_=1),ke||f.update(0,0,[],null),le}function W(le){w=[],S=null,L.count=0,it.uTime.value=le.time%3600,x>0&&n.children.length!==I&&k(),p.root.updateMatrixWorld();let Se=performance.now(),Ne=(Se-R)/1e3;if(R=Se,!(!(Ne>0)||Ne>1.5)){if((N+=Ne)<2){T=1/Ne;return}T+=(1/Ne-T)*Math.min(1,Ne*2.5),M=T<31?M+Ne:0,y=T>54?y+Ne:0,M>1.2&&g>.5&&(_=Math.min(_,g),g=Math.max(.5,g*(T<20?.72:.86)),M=0),U=g<=.5&&T<22?U+Ne:0,y>5&&g<_*.95&&(g=Math.min(_*.95,g*1.1),y=0)}}function ae(le,Se,Ne,ke,j){let me=le.userData,Ee=Math.max(j.dt,.001),Ce=me.x===void 0||Math.hypot(Se-me.x,Ne-me.z)>40,G=Ce?0:Se-me.x,X=Ce?0:Ne-me.z;me.x=Se,me.z=Ne;let de=me.flags;de.uBrake.value=j.brake?1:0,de.uPower.value=1;let ve=me.item??(me.item={});Object.assign(ve,{x:Se,z:Ne,a:ke,mx:G,mz:X,vx:G/Ee,vz:X/Ee,...j}),w.push(ve),j.air<1&&!j.boat&&B(Se,Ne,ke,j.length*1.16,j.width*1.42)}function K(le){let Se=it.uBeamP.value,Ne=it.uBeamD.value,ke=it.uBeamC.value;for(let G of Se)G.w=0;if(x<6)return;let j=w.filter(G=>!G.player&&G.far<330).sort((G,X)=>G.far-X.far).slice(0,3),me=(G,X,de)=>{let ve=Math.cos(X.a),V=Math.sin(X.a),O=X.length/2;Se[G].set(X.x+ve*O,3.3+X.air,X.z+V*O,X.player?62:46),Ne[G].set(ve*.995,-.085,V*.995,0).normalize(),Ne[G].w=X.slim?.95:.89,ke[G].set(1,.86,.62).multiplyScalar(de)},Ee=(G,X,de)=>{let ve=Math.cos(X.a),V=Math.sin(X.a),O=X.length/2;Se[G].set(X.x-ve*O,3.2+X.air,X.z-V*O,15),Ne[G].set(-ve,-.25,-V,0).normalize(),Ne[G].w=.25,ke[G].set(1,.05,.03).multiplyScalar(de*(X.brake?2.4:1))},Ce=w.find(G=>G.player);Ce&&!Ce.boat&&(me(0,Ce,5),Ee(1,Ce,.7)),j.forEach((G,X)=>{G.boat||(me(2+X,G,3),Ee(5+X,G,.45))})}let be=new $t,ze=new gn,J=new lt,te=new lt,re=new D;function _e(){be.copy(t,!1),be.position.set(t.position.x,-t.position.y,t.position.z),t.getWorldDirection(re),re.y*=-1,be.up.set(0,1,0).applyQuaternion(t.quaternion),be.up.y*=-1,be.lookAt(re.add(be.position)),be.updateMatrixWorld(),be.projectionMatrix.copy(t.projectionMatrix),d.uMirrorMatrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(be.projectionMatrix).multiply(be.matrixWorldInverse),ze.setComponents(0,1,0,-.02).applyMatrix4(be.matrixWorldInverse),J.set(ze.normal.x,ze.normal.y,ze.normal.z,ze.constant);let le=be.projectionMatrix.elements;te.set((Math.sign(J.x)+le[8])/le[0],(Math.sign(J.y)+le[9])/le[5],-1,(1+le[10])/le[14]),J.multiplyScalar(2/J.dot(te)),le[2]=J.x,le[6]=J.y,le[10]=J.z+1,le[14]=J.w,be.projectionMatrixInverse.copy(be.projectionMatrix).invert();let Se=[];e.traverseVisible(ke=>{(ke.userData.floor||ke.userData.effect||ke.userData.mirror===!1)&&Se.push(ke)});for(let ke of Se)ke.visible=!1;u.dome.position.copy(be.position);let Ne=i.shadowMap.autoUpdate;i.shadowMap.autoUpdate=!1,d.uMirror.value=0,i.setRenderTarget(h.mirror),i.clear(),i.render(e,be),i.shadowMap.autoUpdate=Ne,d.uMirror.value=1;for(let ke of Se)ke.visible=!0}let ue=new Me;function we(le,Se,Ne,ke){i.info.autoReset=!1,i.info.reset();let j=le.player;p.sync(i,j.x,j.y,Se,Ne),K(j),f.wind.set(le.vx||0,0,le.vz||0),f.update(x,Math.min(le.dt,.05),w,S),L.instanceMatrix.needsUpdate=!0,i.getDrawingBufferSize(ue);let me=Math.min(1,1920/ue.x)*g;h.resize(ue.x*me,ue.y*me);let Ee=w.filter(Ce=>!Ce.player).sort((Ce,G)=>Ce.far-G.far);for(let Ce=0;Ce<Qi;Ce++){let G=Ee[Ce];G?(h.cars[Ce].set(G.x,0,G.z,G.length*.6),h.moves[Ce].set(G.mx,G.mz)):h.cars[Ce].w=0}h.hero.set(j.x,4+le.flightHeight,j.y,le.walking?6:le.heroSize||12.5),t.updateMatrixWorld(),x<6?(c.camera.aspect!==c.aspect_&&(c.aspect_=c.camera.aspect,c.updateFrustums()),c.update()):(c.lights[0].position.set(...m.way).multiplyScalar(100).add(c.lights[0].target.position.set(j.x,0,j.y)),c.lights[0].target.updateMatrixWorld()),x>=5&&_e(),u.dome.position.copy(t.position),i.setRenderTarget(h.main),i.clear(),i.render(e,t),h.render(t,x,m,ke),i.info.autoReset=!0}return se(0),{setLevel:se,begin:W,car:ae,ground:B,render:we,smoke(le){S=le},height:p.height,clearSight:p.clearSight,pbr:Zt,realize:no,get level(){return x},get fps(){return T},get struggling(){return U>4},stats:()=>({nivel:x,pecas:p.parts.count,chamadas:i.info.render.calls,triangulos:i.info.render.triangles,resolucao:+g.toFixed(2)})}}var pe={paint:0,glass:1,rubber:2,rim:3,plastic:4,head:5,tail:6,chrome:7,sign:8,plate:9,cabin:10,cloth:11,skin:12};function yd(i){let e=i.index?i.toNonIndexed():i;for(let t of Object.keys(e.attributes))t!=="position"&&t!=="normal"&&e.deleteAttribute(t);return e}var Zn=class{constructor(e=!1){this.list=[],this.simple=e}add(e,t,n="#fff"){let s=yd(e),r=s.attributes.position.count,o=new Oe(n),a=new Float32Array(r*3),l=new Float32Array(r).fill(t);for(let c=0;c<r;c++)o.toArray(a,c*3);return s.setAttribute("color",new Ft(a,3)),s.setAttribute("kind",new Ft(l,1)),this.list.push(s),this}box(e,t,n,s,r,o,a,l,c=.18){return this.add((this.simple?new ct(s,r,o):new hi(s,r,o,1,Math.min(c,s*.45,r*.45,o*.45))).translate(e,t,n),a,l)}tube(e,t,n,s,r,o=n){let a=new D(...e),l=new D(...t),c=a.distanceTo(l),h=new ut(o,n,c,this.simple?4:9);return h.applyQuaternion(new vn().setFromUnitVectors(new D(0,1,0),l.clone().sub(a).normalize())).translate((a.x+l.x)/2,(a.y+l.y)/2,(a.z+l.z)/2),this.add(h,s,r)}limb(e,t,n,s,r){let o=new D(...e),a=new D(...t),l=new Rs(n,o.distanceTo(a),this.simple?1:3,this.simple?5:9);return l.applyQuaternion(new vn().setFromUnitVectors(new D(0,1,0),a.clone().sub(o).normalize())).translate((o.x+a.x)/2,(o.y+a.y)/2,(o.z+a.z)/2),this.add(l,s,r)}ball(e,t,n,s,r,o,a,l){return this.add(new Rn(1,this.simple?8:16,this.simple?5:11).scale(s,r,o).translate(e,t,n),a,l)}wheel(e,t,n,s){let r=Math.sign(t)||1;if(this.simple)return this.add(new ut(n,n,s,10).rotateX(Math.PI/2).translate(e,n,t),pe.rubber,"#101113").add(new ut(n*.6,n*.6,s+.06,8).rotateX(Math.PI/2).translate(e,n,t),pe.rim,"#aeb1b4");this.add(new Cn(n*.8,n*.24,8,22).scale(1,1,s/(n*.48)).translate(e,n,t),pe.rubber,"#101113"),this.add(new ut(n*.66,n*.66,s*.7,20).rotateX(Math.PI/2).translate(e,n,t),pe.plastic,"#0b0c0d");for(let o=0;o<5;o++)this.add(new ct(n*.62,n*.2,.16).translate(n*.33,0,0).rotateZ(o*Math.PI*.4+.3).translate(e,n,t+r*s*.42),pe.rim,"#c9ccd0");return this.add(new Cn(n*.62,n*.06,6,22).translate(e,n,t+r*s*.42),pe.rim,"#d6d9dc"),this.add(new ut(n*.15,n*.15,.24,10).rotateX(Math.PI/2).translate(e,n,t+r*s*.44),pe.rim,"#8f9396"),this}done(){let e=jt(this.list);return this.list.forEach(t=>t.dispose()),e.computeBoundingSphere(),e}};function vl(i,e,t,n,{arches:s=[],curve:r=6,simple:o=!1}={}){o&&(r=3);let a=new Ls;a.moveTo(...i[0]);for(let h=1;h<i.length;h++){let u=i[h];u.length===4?a.quadraticCurveTo(...u):a.lineTo(...u)}for(let[h,u,f]of s)a.absarc(h,u,f,0,Math.PI,!1);a.closePath();let l=yd(new Dr(a,{depth:e-t*2,bevelEnabled:!0,bevelThickness:t,bevelSize:t*.8,bevelOffset:-t*.8,bevelSegments:o?1:3,curveSegments:r,steps:o?1:4}));l.translate(0,0,-(e-t*2)/2);let c=l.attributes.position;for(let h=0;h<c.count;h++)c.setZ(h,c.getZ(h)*n(c.getX(h),c.getY(h)));return l.computeVertexNormals(),F_(l,.62)}function F_(i,e){let t=i.attributes.position,n=i.attributes.normal,s=new Map,r=new D,o=new D,a=new Float32Array(n.count*3),l=c=>`${Math.round(t.getX(c)*60)},${Math.round(t.getY(c)*60)},${Math.round(t.getZ(c)*60)}`;for(let c=0;c<t.count;c++){let h=l(c);s.has(h)||s.set(h,[]),s.get(h).push(c)}for(let c of s.values())for(let h of c){r.fromBufferAttribute(n,h);let u=new D;for(let f of c)o.fromBufferAttribute(n,f),r.dot(o)>e&&u.add(o);u.normalize().toArray(a,h*3)}return i.setAttribute("normal",new Ft(a,3)),i}function O_(i,{taxi:e,escola:t,viatura:n},s){let r=new Zn(s),o=c=>1-.16*Math.pow(Math.min(1,Math.abs(c)/10.3),5),a=vl([[-9.9,1.15],[-10.3,1.7],[-10.35,3.5],[-10.15,4.35,-9.7,4.42],[-6.9,4.62],[4.2,4.42],[8.6,3.95],[10.2,3.62,10.3,2.9],[10.25,1.6],[9.9,1.05],[8.35,1.05]],9.4,.62,(c,h)=>o(c)*(h>3?1-.03*(h-3)*(h-3):1-.02*(3-h)),{arches:[[6.25,1.35,2.12],[-6.35,1.35,2.12]],curve:12,simple:s});r.add(a,pe.paint,i);let l=(c,h)=>1-.078*Math.max(0,h-4.3);r.add(vl([[-7.35,4.3],[-5.3,6.75],[-4.6,7.28,-3.2,7.36],[-.4,7.42],[1.3,7.36,1.9,6.95],[5.35,4.3]],8.5,.42,l,{curve:8,simple:s}),pe.glass,i),r.add(vl([[-5.05,7.02],[-4.5,7.42,-3.2,7.5],[-.4,7.56],[1.2,7.5,1.75,7.12]],6.75,.2,()=>1,{curve:8,simple:s}),pe.paint,i);for(let c of[-1,1]){r.box(1.55,4.95,c*4.75,1.05,.72,.72,pe.paint,i,.25),r.box(1.1,4.95,c*4.75,.1,.5,.5,pe.chrome,"#fff",.04),r.box(-10.12,3.42,c*3.12,.62,.92,2.35,pe.tail,"#ff2a1c",.22),r.box(9.72,3.18,c*3.18,1,.8,2.15,pe.head,"#fff4d8",.28),r.box(9.98,1.75,c*3.3,.4,.5,1.1,pe.head,"#ffdca0",.15),r.box(-.2,1.22,c*4.4,10.4,.46,.5,pe.plastic,"#141618",.16),r.box(.35,3.86,c*4.78,.95,.2,.16,pe.chrome,"#fff",.06),r.box(-3,3.86,c*4.72,.95,.2,.16,pe.chrome,"#fff",.06),r.tube([-10.5,1.12,c*2.9],[-9.2,1.12,c*2.9],.26,pe.chrome,"#fff");for(let h of[-6.35,6.25])r.wheel(h,c*3.95,1.62,1.3)}return r.box(-10.25,1.65,0,.6,.95,8,pe.plastic,"#17191c",.25),r.box(10.08,1.6,0,.6,.8,7.6,pe.plastic,"#17191c",.25),r.box(10.18,2.62,0,.3,.72,3.7,pe.plastic,"#0a0b0c",.1),r.box(10.32,2.62,0,.12,.1,3.4,pe.chrome,"#fff",.04),r.box(-10.42,2.72,0,.16,.78,2.5,pe.plate,"#fff",.05),r.box(-9.95,4.42,0,.5,.18,7.4,pe.paint,i,.08),r.box(-.4,1.6,0,17,1,7,pe.plastic,"#08090a",.3),r.tube([-5.9,7.2,1.2],[-7.1,9.1,1.2],.05,pe.plastic,"#101113"),e&&r.box(-.9,8.15,0,1.5,1.15,4.2,pe.sign,"#ffc53d",.2),t&&r.box(-.9,8.1,0,1.4,1.1,4.6,pe.sign,"#ff6a4a",.2),n&&(r.box(-1,7.85,0,1.7,.5,6.4,pe.plastic,"#121316",.15),r.box(-1,8.2,-1.9,1.5,.62,2.4,pe.cabin,"#ff2a30",.2),r.box(-1,8.2,1.9,1.5,.62,2.4,pe.cabin,"#2a5cff",.2)),r.done()}function B_(i,e,t){let n=new Zn(t),s=e==="onibus",r=e==="vlt",o=e==="ambulancia",a=r?30:s?24:21,l=r?8.7:9.4,c=r?9.4:s?11.4:9.6,h=-a/2,u=a/2,f=r?[[u-3.4,c],[u-.4,c-.6,u-.1,c*.5]]:s?[[u-1,c],[u-.1,c-.1,u,c-1.2]]:[[u-7.8,c],[u-6.6,c,u-5.6,c-1.2],[u-2.9,4.9],[u-.2,4.4,u,3.2]],d=r?[]:[[u-(s?5.2:3.6),1.6,2.35],[h+(s?5.4:4.4),1.6,2.35]];n.add(vl([[h+.3,1.1],[h,1.6],[h,c-1],[h,c,h+1,c],...f,[u,1.7],[u-.3,1.1]],l,.7,(x,m)=>1-.012*Math.max(0,m-4),{arches:d,curve:10,simple:t}),pe.paint,i);let p=r||s;for(let x of[-1,1]){let m=x*(l/2-.12)*.964;if(p)for(let g=h+2.4;g<u-3.2;g+=3.7)n.box(g+.6,c*.64,m,3.35,c*.33,.34,pe.cabin,"#ffd9a0",.15);else n.box(u-5.7,6.45,m+x*.02,3.1,2.5,.3,pe.glass,"#fff",.14),n.box(-2.6,4.1,m,a*.62,.75,.3,pe.paint,o?"#d3262c":"#e9e6dc",.08);if(p&&n.box(u-2.1,c*.62,m,2.3,c*.36,.36,pe.glass,"#fff",.15),o&&(n.box(-4,6.9,m+x*.02,3.4,.9,.32,pe.paint,"#d3262c",.06),n.box(-4,6.9,m+x*.03,.9,3.4,.32,pe.paint,"#d3262c",.06)),r&&n.box(0,2.3,m,a-3,.6,.3,pe.paint,"#f1efe8",.08),r)for(let g of[-10,-6.5,6.5,10])n.wheel(g,x*2.9,1.2,.7);else for(let[g]of d)n.wheel(g,x*(l/2-.7),1.8,1.4);n.box(h-.02,c*.3,x*(l*.4),.4,1.9,.9,pe.tail,"#ff2a1c",.14),n.box(u-(p?.02:.5),p?2.7:3.3,x*l*.34,.6,1,1.8,pe.head,"#fff4d8",.2),n.box(u-(p?.4:4.4),p?c*.72:6.1,x*(l/2+.55),.5,1.5,.9,pe.plastic,"#101214",.18)}if(r)n.box(u-.75,c*.62,0,.5,c*.42,l*.78,pe.glass,"#fff",.2),n.box(0,c+.2,0,a*.5,.6,l*.6,pe.plastic,"#3b4046",.2);else if(s)n.box(u-.18,c*.6,0,.5,c*.44,l*.88,pe.glass,"#fff",.2),n.box(u-.15,c-1.1,0,.5,1,l*.6,pe.sign,"#ffb52e",.12),n.box(-3,c+.3,0,6,.8,5,pe.plastic,"#b9bcbd",.25),n.box(h+.02,c*.7,0,.3,c*.22,l*.7,pe.glass,"#fff",.15);else if(n.add(new hi(.3,4.3,l*.84,2,.12).rotateZ(.62).translate(u-4.35,6.55,0),pe.glass,"#fff"),n.box(h+.02,6.6,0,.3,2.6,l*.72,pe.glass,"#fff",.12),o)for(let x of[-1,1])n.box(3.2,c+.45,x*2.2,1.7,.8,2.8,pe.cabin,x>0?"#ff2a30":"#ff5a3a",.22);return n.box(h-.05,3.1,0,.18,.85,2.6,pe.plate,"#fff",.05),n.box(h-.05,1.7,0,.5,.9,l*.86,pe.plastic,"#131518",.2),n.box(u-.05,1.7,0,.5,.9,l*.86,pe.plastic,"#131518",.2),n.box(0,1.5,0,a-2,1,l*.72,pe.plastic,"#08090a",.3),n.done()}function Md(i,e,t){let n=[-1.2,t,0],s=[.7,t+3.5,0];i.limb(n,s,1,pe.cloth,e),i.ball(1.15,t+5.1,0,1.15,1.2,1.05,pe.paint,"#e8e6de"),i.ball(1.65,t+5.05,0,.78,.55,.82,pe.glass,"#fff");for(let r of[-1,1])i.limb([.4,t+2.9,r*1.05],[1.7,t+1.5,r*1.75],.36,pe.cloth,e),i.limb([1.7,t+1.5,r*1.75],[3.3,t+1.35,r*1.7],.3,pe.skin,"#8a5a3c"),i.limb([-1,t,r*.75],[1.3,t-.9,r*1.25],.52,pe.cloth,"#2a3546"),i.limb([1.3,t-.9,r*1.25],[.2,t-3,r*1.15],.4,pe.cloth,"#2a3546"),i.box(.5,t-3.4,r*1.15,1.3,.5,.62,pe.plastic,"#15161a",.2)}function z_(i,e){let t=new Zn;for(let n of[-4.7,4.8]){t.add(new Cn(1.75,.46,9,26).translate(n,2.15,0),pe.rubber,"#101113"),t.add(new Cn(1.4,.12,6,22).translate(n,2.15,0),pe.rim,"#c9ccd0");for(let s=0;s<6;s++)t.tube([n,2.15,0],[n+1.4*Math.cos(s*1.047),2.15+1.4*Math.sin(s*1.047),0],.07,pe.rim,"#c9ccd0");t.add(new ut(.75,.75,.5,14).rotateX(Math.PI/2).translate(n,2.15,0),pe.chrome,"#fff")}t.box(0,2.6,0,3.1,2,1.6,pe.plastic,"#25282c",.4);for(let n=0;n<4;n++)t.box(.1,2.1+n*.42,0,2.7,.14,1.95,pe.chrome,"#fff",.05);t.ball(1.4,4.75,0,2.1,.95,1.05,pe.paint,i),t.ball(-2.3,4.65,0,2.6,.42,.95,pe.plastic,"#111214"),t.box(-4.7,4.75,0,1.9,.55,1.05,pe.paint,i,.22);for(let n of[-1,1])t.tube([4.8,2.15,n*.55],[3.2,6.2,n*.55],.16,pe.chrome,"#fff"),t.tube([-4.7,2.15,n*.6],[-.8,2.4,n*.6],.2,pe.plastic,"#202326"),t.tube([3.1,6.3,0],[2.7,6.6,n*2],.13,pe.plastic,"#111"),t.tube([2.7,6.6,n*1.7],[2.5,7.4,n*2],.05,pe.plastic,"#111"),t.box(2.5,7.5,n*2.1,.12,.5,.75,pe.chrome,"#fff",.05);return t.tube([.8,1.6,1.1],[-5.2,2.2,1.25],.3,pe.chrome,"#fff",.36),t.ball(4,5.6,0,.62,.66,.7,pe.head,"#fff4d8"),t.box(3.7,6.3,0,.5,.8,1.3,pe.paint,i,.2),t.box(4.8,4.2,0,2.2,.16,.7,pe.paint,i,.08),t.box(-5.75,4.75,0,.4,.5,1.2,pe.tail,"#ff2a1c",.12),t.box(-5.9,3.7,0,.1,.75,1.2,pe.plate,"#fff",.03),e&&t.box(-4,7.1,0,3.9,3.9,3.9,pe.paint,typeof e=="string"?e:i,.3),Md(t,e?typeof e=="string"?e:i:"#3b5568",5),t.done()}function H_(i,e){let t=new Zn;for(let l of[-4.1,4.1]){t.add(new Cn(2,.17,7,28).translate(l,2.15,0),pe.rubber,"#101113"),t.add(new Cn(1.8,.07,5,24).translate(l,2.15,0),pe.rim,"#d6d9dc");for(let c=0;c<10;c++)t.tube([l,2.15,0],[l+1.8*Math.cos(c*.628),2.15+1.8*Math.sin(c*.628),0],.025,pe.rim,"#c9ccd0")}let n=[-4.1,2.15,0],s=[-.3,2.1,0],r=[-1.5,5.2,0],o=[2.9,5.5,0],a=[4.1,2.15,0];for(let[l,c]of[[n,s],[n,r],[s,r],[s,o],[r,o],[o,a]])t.tube(l,c,.16,pe.paint,i);return t.tube(r,[-1.7,6,0],.12,pe.chrome,"#fff"),t.ball(-1.7,6.1,0,1,.24,.5,pe.plastic,"#111"),t.tube([2.8,6.3,-1.6],[2.8,6.3,1.6],.12,pe.plastic,"#111"),t.tube(o,[2.8,6.3,0],.13,pe.chrome,"#fff"),t.box(3.3,5.9,0,.4,.45,.5,pe.head,"#fff4d8",.12),t.box(-2.3,5.3,0,.2,.4,.4,pe.tail,"#ff2a1c",.06),e&&t.box(-2.6,9.1,0,2.8,3.7,3.5,pe.paint,typeof e=="string"?e:i,.3),Md(t,"#d8d2c4",6.2),t.done()}function k_(i){let e=new Zn;e.ball(2.2,5,0,5.6,3.25,3.3,pe.paint,i),e.ball(4.2,5.5,0,3.9,2.5,2.75,pe.glass,"#fff"),e.tube([-1.5,5.8,0],[-12.5,6.6,0],1.25,pe.paint,i,.45),e.box(-12.2,8,0,1.7,4,.35,pe.paint,i,.15),e.box(-10.6,6.5,0,1.4,.2,4.6,pe.paint,i,.08),e.box(.6,8.4,0,4.2,1.7,2.2,pe.paint,i,.5),e.tube([1,8.8,0],[1,10.2,0],.28,pe.chrome,"#fff");for(let t of[-1,1]){e.tube([-3.6,.7,t*3.2],[6.2,.7,t*3.2],.24,pe.chrome,"#fff");for(let n of[-1,3.6])e.tube([n,.8,t*3.2],[n,3,t*1.9],.2,pe.chrome,"#fff");e.box(1.4,4.4,t*3.05,2.6,.5,.3,pe.paint,"#f1ead8",.08)}return e.ball(-12.9,7.2,.4,.25,.25,.25,pe.tail,"#ff2a1c"),e.ball(6.9,3.2,0,.5,.4,.5,pe.head,"#fff4d8"),e.add(new ut(1.7,1.7,.08,20).rotateX(Math.PI/2).translate(-12.6,6.9,.45),pe.glass,"#fff"),e.done()}function G_(i){let e=new Zn;return hl(null,i,(t,n,s,r,o,a,l,c,h)=>{n.type==="BoxGeometry"?e.box(s,r,o,a,l,c,/^#(3|2|4)/.test(h)?pe.cabin:pe.paint,/^#(3|2|4)/.test(h)?"#ffcf96":h,.2):e.add(n.clone().scale(a,l,c).translate(s,r,o),pe.paint,h)}),e.done()}var V_=`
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
`,xh=new Map;function Sd(i,e){let t=i+":"+e;if(!xh.has(t)){let n={uBrake:{value:0},uPower:{value:1},uSiren:{value:0},uDetail:{value:i?1:0}},s=Zt("veiculo",{vertexColors:!0,transparent:e,depthWrite:!e},{uniforms:n,vertexPars:"attribute float kind;varying float vKind;varying vec3 vObj,vObjN;",vertex:"vKind=kind;vObj=position;vObjN=normal;",pars:"uniform float uBrake,uPower,uDetail,uSiren;varying float vKind;varying vec3 vObj,vObjN;",body:V_});s.userData.flags=n,xh.set(t,s)}return xh.get(t)}var vh=new Map;function bd(i,e,t,n=!1){let s=e?"viatura":i.art,r=[s,i.body,i.bag,n].join(":");vh.has(r)||vh.set(r,["car","taxi","escola","viatura"].includes(s)?O_(i.body,{[s]:!0},n):s==="moto"?z_(i.body,i.bag):s==="bike"?H_(i.body,i.bag):s==="helicoptero"?k_(i.body):s==="barca"?G_(i.body):B_(i.body,s,n));let o=new Dt,a=["car","taxi","escola","viatura"].includes(s),l=Sd(a,t),c=l.clone();c.onBeforeCompile=(u,f)=>{l.onBeforeCompile(u,f),Object.assign(u.uniforms,c.userData.flags)},c.customProgramCacheKey=()=>"real:veiculo",c.defines={...l.defines},c.userData.flags={uBrake:{value:0},uPower:{value:1},uSiren:{value:0},uDetail:{value:a?1:0}};let h=new $e(vh.get(r),c);if(h.castShadow=h.receiveShadow=!0,o.add(h),o.userData.flags=c.userData.flags,o.userData.shell=h,s==="taxi"&&o.add(_d("T\xC1XI",["#ffc53d","#1b120a"])),s==="escola"&&o.add(_d("ESCOLA",["#ff6a4a","#fff6e6"])),s==="helicoptero"){let u=new Zn;for(let d=0;d<4;d++)u.add(new hi(15,.1,.85,1,.04).translate(8,0,0).rotateY(d*Math.PI/2),pe.plastic,"#16181b");let f=new $e(u.done(),c);f.name="rotor",f.position.set(1,10.2,0),o.add(f)}return o}var _h=new Map;function _d(i,e){if(!_h.has(i)){let n=document.createElement("canvas");n.width=256,n.height=72;let s=n.getContext("2d");s.fillStyle=e[0],s.fillRect(0,0,256,72),s.font="900 56px Arial",s.textAlign="center",s.textBaseline="middle",s.fillStyle=e[1],s.fillText(i,128,39,236);let r=new Yt(n);r.colorSpace=bt,_h.set(i,Zt("luminoso",{map:r,roughness:.4},{body:"glow=diffuseColor.rgb*mix(uDusk*.4,1.25,uNight);diffuseColor.rgb*=.5;"}))}let t=new Dt;for(let n of[-1,1]){let s=new $e(new Bt(3.7,.95),_h.get(i));s.rotation.y=n*Math.PI/2,s.position.set(-.9+n*.77,8.15,0),t.add(s)}return t}var yh=new Map;function Ed(){let i=(f,d)=>{if(!yh.has(f)){let p=new Zn;d(p),yh.set(f,p.done())}return yh.get(f)},e=Sd(!1,!1),t=new Dt,n=i("leg",f=>{f.limb([0,-.3,0],[0,-1.7,.05],.52,pe.cloth,"#2b3646"),f.limb([0,-1.9,.05],[0,-3.1,-.05],.4,pe.cloth,"#2b3646"),f.box(0,-3.55,.28,.75,.45,1.35,pe.plastic,"#1a1a1c",.2)}),s=i("arm",f=>{f.limb([0,0,0],[.12,-1.2,0],.36,pe.cloth,"#fff"),f.limb([.12,-1.4,0],[.12,-2.4,.2],.27,pe.skin,"#9a6a49")}),r=i("torso",f=>{f.add(new Rs(1,1.6,4,12).scale(1.12,1,.72).translate(0,5.05,0),pe.cloth,"#fff")}),o=i("skin",f=>{f.ball(0,7.55,0,.78,.95,.84,pe.skin,"#a5714e"),f.tube([0,6.4,0],[0,7,0],.34,pe.skin,"#a5714e")}),a=i("hair",f=>{f.ball(0,7.85,-.12,.86,.86,.9,pe.cloth,"#fff")}),l=()=>{let f=e.clone();return f.onBeforeCompile=e.onBeforeCompile,f.customProgramCacheKey=()=>"real:veiculo",f.defines={...e.defines},f},c=l(),h=l(),u=(f,d,p,x)=>{let m=new $e(f,d);return m.position.set(p,x,0),m.castShadow=m.receiveShadow=!0,t.add(m),m};return t.userData={legs:[u(n,e,-.55,4),u(n,e,.55,4)],arms:[u(s,c,-1.35,6.1),u(s,c,1.35,6.1)],shirt:c,crown:h,real:!0},u(r,c,0,0),u(o,e,0,0),u(a,h,0,0),t}function wd(i,e,t,n,s){let{legs:r,arms:o}=i.userData,a=Math.sin(n*2.4);r[0].rotation.x=.55*a,r[1].rotation.x=-.55*a,o[0].rotation.x=-.45*a,o[1].rotation.x=.45*a,o[1].rotation.z=s?2.6+.3*Math.sin(n*3):.06,o[0].rotation.z=-.06,i.userData.shirt.color.set(e),i.userData.crown.color.set(t)}function W_({canvas:i,surface:e,atlas:t,city:n,overhead:s,lamps:r}){let o=new ol({canvas:i,antialias:!0,powerPreference:"high-performance"});o.shadowMap.enabled=!0,o.shadowMap.type=Wi,o.setPixelRatio(Math.min(window.devicePixelRatio,1.6));let a=new si,l=new $t(s?40:60,1,.45,5500),c=new Oe("#a9d8e6"),h=new Oe("#16263e"),u=new Dt;a.add(u);let f=a.background=c.clone(),d=a.fog=new mr(c,420,2300);u.userData={background:f,fog:d};let p=new Br("#fffae6","#9fabb4",1.6),x=new Gi("#ffe2ab",2.05);x.castShadow=!0,x.shadow.mapSize.set(1024,1024);function m(){let V=s?330:250;Object.assign(x.shadow.camera,{left:-V,right:V,top:V,bottom:-V,near:1,far:1250}),x.shadow.camera.updateProjectionMatrix()}m(),x.shadow.bias=-16e-5,x.shadow.normalBias=.16,u.add(x,x.target,p);let g=Nf(a),_=(n.geo?Jf:Ff)(u,n,t,e,r),M=new Dt,y=new rn({color:"#ffda42",side:dt}),T=new $e(new Nr(.91,1,64).rotateX(-Math.PI/2),y),w=new $e(new ut(.95,.95,1,48,1,!0),new rn({color:"#ffdb56",transparent:!0,opacity:.11,depthWrite:!1,side:dt})),v=new D,S=new D;M.add(T,w),M.visible=!1,a.add(M);let I=new $e(new Rn(3900,28,16),new _t({side:zt,depthWrite:!1,uniforms:{dark:{value:0}},vertexShader:"varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;uniform float dark;void main(){
      vec3 d=normalize(dir);float t=smoothstep(-.10,.36,d.y);
      vec3 day=mix(vec3(.94,.86,.71),vec3(.15,.55,.80),t);
      float disk=smoothstep(.9991,.9995,dot(d,normalize(vec3(-1.,.68,-.45))));
      vec3 c=mix(day,vec3(1.,.95,.78),disk);
      gl_FragColor=vec4(mix(c,mix(vec3(.025,.044,.08),vec3(.006,.012,.03),t),dark),1.);
      #include <colorspace_fragment>
    }`}));u.add(I);let R=new Ct(new Wn(1,0),new Pt({color:"#789e91",flatShading:!0}),64),N=new vt;for(let V=0;V<64;V++){let O=V*Math.PI/32,C=2100+Math.sin(V*19)*190;N.position.set(t.width/2+C*Math.cos(O),-49,t.height/2+C*Math.sin(O)),N.scale.set(265,140+80*Math.sin(V*4),300),N.rotation.y=V,N.updateMatrix(),R.setMatrixAt(V,N.matrix)}n.geo||u.add(R);let U=document.createElement("canvas");U.className="world-labels",i.after(U);let L=U.getContext("2d"),P=new D,B=new Map,q={plain:[],real:[]},k=null,se=!1,W=0,ae=0,K=null,be=0,ze=NaN,J=NaN,te=-1,re=0,_e=0;function ue(){re=innerWidth,_e=innerHeight,o.setSize(re,_e,!1),U.width=re,U.height=_e,l.aspect=re/_e,l.updateProjectionMatrix()}function we(V){(re!==innerWidth||_e!==innerHeight)&&ue(),K=V,ae=0,g.begin(),k&&k.begin(V);for(let Te of B.values())Te.used=0;let O=V.player,C=!Number.isFinite(ze)||Math.hypot(O.x-ze,O.y-J)>36,ne=Math.atan2(Math.sin(O.a-be),Math.cos(O.a-be));be=C?O.a:be+ne*(1-Math.exp(-Math.max(0,V.dt)*8)),ze=O.x,J=O.y;let Y=s?0:70,Ie=Math.round((O.x+Math.cos(be)*Y)/2)*2,Q=Math.round((O.y+Math.sin(be)*Y)/2)*2;x.target.position.set(Ie,0,Q),x.position.set(Ie-420,286,Q-189);let Ue=V.flightHeight;if(s){let We=Math.max(195,Math.min(320,innerHeight/2.6))/(2*Math.tan(l.fov*Math.PI/360)),A=V.focus.x,b=V.focus.y;l.position.set(A,We+Ue,b+We*.095),n.geo?_.clearSight(A,b,l.position,Ue+4):_.showAll(),l.lookAt(A,Ue,b)}else{let Te=Math.cos(be),We=Math.sin(be),A=V.landing?1-Ri.smoothstep(V.landing.distance,14,115):0,b=(V.walking?30:45)+A*30,z=0,xe=0,ce=0;if(se&&k.level>=8){let ie=Math.hypot(O.vx||0,O.vy||0);W=C?ie:W+(ie-W)*(1-Math.exp(-Math.max(0,V.dt)*2.6)),z=Ri.clamp((ie-W)*.11,-5,9);let he=Math.max(0,ie-70)*9e-4,Ae=V.time;xe=he*(Math.sin(Ae*31)+.6*Math.sin(Ae*53+1)),ce=he*(Math.sin(Ae*37+2)+.6*Math.sin(Ae*61))}l.position.set(O.x-(b+z)*Te-(3+xe)*We,Ue+10+b*.29+A*33+ce,O.y-(b+z)*We+(3+xe)*Te),se&&k.level?k.clearSight(O.x,O.y,l.position):_.clearSight(O.x,O.y,l.position,Ue+4,!0);let ge=(V.walking?15:25)*(1-A),ye=V.landing?G(V.landing.pad.x,V.landing.pad.y):Ue;l.lookAt(O.x+ge*Te,Ue+(V.walking?4:6.3)-A*(Ue-ye)*.48,O.y+ge*We)}I.position.copy(l.position),I.material.uniforms.dark.value=V.dark,l.updateMatrixWorld(),L.clearRect(0,0,re,_e),M.visible=!!V.landing,V.landing&&le(V.landing),te!==V.dark&&(x.shadow.autoUpdate=V.dark<.99,te=V.dark,f.copy(c).lerp(h,V.dark),d.color.copy(f),x.intensity=2.05-1.77*V.dark,p.intensity=1.4-.88*V.dark)}function le(V){let{pad:O,radius:C,inside:ne,stopped:Y}=V,Ie=G(O.x,O.y)+.55,Q=ne&&Y?"#65f5a7":"#ffda42";y.color.set(Q),w.material.color.set(Q),M.position.set(O.x,Ie,O.y),T.scale.set(C,1,C);let Ue=Ri.clamp(V.distance*.2,12,54);if(w.scale.set(C,Ue,C),w.position.y=Ue/2,v.set(O.x,Ie,O.y).project(l),S.set(O.x,Ie+Ue,O.y).project(l),V.distance<62&&(P.set(K.player.x,Ie,K.player.y).project(l),P.z>-1&&P.z<1&&v.z>-1&&v.z<1)){let z=(P.x+1)*re/2,xe=(1-P.y)*_e/2;L.save(),L.beginPath(),L.moveTo(z,xe),L.lineTo((v.x+1)*re/2,(1-v.y)*_e/2),L.setLineDash([4,4]),L.strokeStyle="#fff",L.lineWidth=2,L.stroke(),L.setLineDash([]),L.beginPath(),L.moveTo(z-7,xe),L.lineTo(z+7,xe),L.moveTo(z,xe-7),L.lineTo(z,xe+7),L.lineWidth=4,L.strokeStyle="#192027",L.stroke(),L.lineWidth=2,L.strokeStyle="#fff",L.stroke(),L.restore()}if(S.z>-1&&S.z<1&&Math.abs(S.x)<.96&&Math.abs(S.y)<.92){let z=(S.x+1)*re/2,xe=(1-S.y)*_e/2;L.save(),L.strokeStyle=Q,L.lineWidth=2,v.z>-1&&v.z<1&&(L.beginPath(),L.moveTo(z,xe),L.lineTo((v.x+1)*re/2,(1-v.y)*_e/2),L.stroke()),L.fillStyle="#172129",L.beginPath(),L.arc(z,xe,12,0,Math.PI*2),L.fill(),L.stroke(),L.fillStyle=Q,L.font="bold 16px monospace",L.textAlign="center",L.fillText("H",z,xe+5),L.restore()}L.save(),L.textAlign="center",L.font="bold 16px monospace";let Te=O.name+" \xB7 "+V.remaining,We=Math.max(L.measureText(Te).width,L.measureText(V.instruction).width)+30,A=re/2,b=Math.max(14,_e*.065);L.fillStyle="rgba(14,23,29,.94)",L.fillRect(A-We/2,b,We,56),L.fillStyle=Q,L.fillRect(A-We/2,b,3,56),L.fillText(Te,A,b+21),L.fillStyle="#fff",L.font="15px monospace",L.fillText(V.instruction,A,b+43),ne&&Y&&(L.fillStyle=Q,L.fillRect(A-We/2,b+53,We*V.progress,3)),L.restore()}function Se(V,O,C,ne,Y,Ie,Q,Ue){if(Math.hypot(O-K.player.x,C-K.player.y)>(s?650:1050))return;let Te=se&&k.level>0,We=Te&&!Ie&&Math.hypot(O-K.player.x,C-K.player.y)>150,A=[V.body,V.art,V.bag,Q,Ue<1,Te,We].join(":");B.has(A)||B.set(A,{used:0,models:[]});let b=B.get(A),z=b.models[b.used++];if(Te){z||(z=bd(V,Q,Ue<1,We),a.add(z),b.models.push(z));let ce=Ie?K.flightHeight:0,ge=z.getObjectByName("rotor"),ye=z.userData;Ue<1&&(ye.shell.material.opacity=Ue),ge&&(ge.rotation.y=K.flying?K.time*28:0);let ie=Q||V.art==="viatura"?Q||K.siren:null;ie!==null&&(ye.flags.uSiren.value=ie?1+Math.floor(K.time*8)%2:0),z.visible=!0,z.position.set(O,.02+ce,C),z.rotation.y=-ne,k.car(z,O,C,ne,{player:Ie,brake:Y,air:ce,dt:K.dt,far:Math.hypot(O-K.player.x,C-K.player.y),length:V.img.width,width:V.img.height,slim:V.art==="moto"||V.art==="bike",boat:V.art==="barca"});return}if(!z){z=ed(V,Q),z.traverse(ye=>{ye.isMesh&&(ye.castShadow=!0)});let ce=new $e(new br(1,20).rotateX(-Math.PI/2),new rn({color:"#151927",transparent:!0,opacity:.23,depthWrite:!1}));ce.scale.set(V.img.width*.53,1,V.img.height*.55),ce.position.set(.8,-.23,.7),z.add(ce),z.userData.contactShadow=ce,Ue<1&&z.traverse(ye=>{ye.material&&(ye.material=ye.material.clone(),ye.material.transparent=!0,ye.material.depthWrite=!1)});let ge=new $e(new ct(.35,.72,V.art==="moto"||V.art==="bike"?1.2:4.8),new rn({color:"#ff4744"}));if(ge.position.set(-V.img.width/2-.16,2.65,0),z.add(ge),z.userData.brake=ge,Q||V.art==="viatura"){let ye=new $e(new ct(1.8,1.02,3.2),new rn({color:"#ff4246"}));ye.position.set(-1,8,1.7),z.add(ye),z.userData.beacon=ye}a.add(z),b.models.push(z)}z.visible=!0,z.userData.contactShadow.visible=!(Ie&&K.flying),Ue<1&&z.traverse(ce=>{ce.material?.transparent&&(ce.material.opacity=Ue)}),z.userData.brake.visible=Y&&V.art!=="helicoptero"&&V.art!=="barca",z.userData.beacon&&(z.userData.beacon.visible=Q||K.siren,z.userData.beacon.material.color.set(Math.floor(K.time*8)%2?"#398cff":"#ff4149"));let xe=z.getObjectByName("rotor");xe&&(xe.rotation.y=K.flying?K.time*28:0),z.position.set(O,.34+(Ie?K.flightHeight:0),C),z.rotation.y=-ne}function Ne(V,O,C,ne,Y,Ie){let Q=se&&k.level>0,Ue=Q?q.real:q.plain,Te=Ue[ae++];Te||(Te=Q?Ed():td(),Ue.push(Te),a.add(Te)),(Q?wd:nd)(Te,C,ne,Y,Ie),Te.visible=!0,Te.position.set(V,.38,O),Te.rotation.y=s?0:Math.PI/2-be,Q&&(Te.rotation.y=ke(Te,V,O),k.ground(V,O,0,4.4,4.4))}function ke(V,O,C){let ne=V.userData,Y=O-(ne.x??O),Ie=C-(ne.z??C),Q=Math.hypot(Y,Ie);return Q>.02&&Q<6&&(ne.turn=Math.atan2(Y,Ie)),ne.x=O,ne.z=C,ne.turn??(O*7+C)%6.28}function j(V,O,C,ne,Y=14){L.font="bold "+Y+"px monospace",L.textAlign="center",L.lineWidth=3,L.strokeStyle="rgba(0,0,0,.8)",L.strokeText(V,O,C),L.fillStyle=ne,L.fillText(V,O,C)}function me(V,O,C,ne,Y=13){P.set(O,Y,C).project(l),P.z>=-1&&P.z<=1&&j(V,(P.x+1)*re/2,(1-P.y)*_e/2,ne)}function Ee(V,O){let C=K.player,ne=V.x-C.x,Y=V.y-C.y;if(Math.hypot(ne,Y)<=40)return;let Q=s?Math.atan2(Y,ne):Math.atan2(-(Math.cos(be)*ne+Math.sin(be)*Y),-Math.sin(be)*ne+Math.cos(be)*Y);P.set(C.x,K.flightHeight+5,C.y).project(l);let Ue=Math.min(65,_e*.1);L.save(),L.translate((P.x+1)*re/2+Ue*Math.cos(Q),(1-P.y)*_e/2+Ue*Math.sin(Q)),L.rotate(Q),L.imageSmoothingEnabled=!1,L.drawImage(O,-9,-9,18,18),L.restore()}function Ce(V,O){let C=se&&k.level>0;C||_.sync(V,O,K.dark);for(let ne of B.values())for(let Y=ne.used;Y<ne.models.length;Y++)ne.models[Y].visible=!1;for(let ne of[q.plain,q.real])for(let Y=ne===q.real===C?ae:0;Y<ne.length;Y++)ne[Y].visible=!1;if(g.finish(),C){let ne=K.player;k.render(Object.assign(K,{vx:ne.vx,vz:ne.vy}),V,O)}else o.setRenderTarget(null),o.render(a,l);K=null}let G=(V,O)=>se&&k.level?k.height(V,O):_.height(V,O),X=9;function de(V){V&&!k&&(k=vd({renderer:o,scene:a,camera:l,legacy:u,city:n,atlas:t,surface:e,lamps:r,fixtures:_.fixtures})),se=V,k&&ve(X,!1)}function ve(V,O=!0){O&&(X=V),k&&(k.setLevel(se?V:0),g.dress(se&&V>0?k:null),M.userData.effect=!0,o.setPixelRatio(se&&V>0?Math.min(window.devicePixelRatio,1.25):Math.min(window.devicePixelRatio,1.6)),re=0,te=-1)}return{LEVELS:xd,setRealistic:de,setLevel:ve,smoke:V=>{se&&k.smoke(V)},stats:()=>k?.stats(),get level(){return se?X:0},get bare(){return se&&X>0},get fps(){return k?.fps||0},get struggling(){return!!k?.struggling},get cruise(){return se&&X>0&&!n.geo?150:0},setOverhead(V){s=V,l.fov=V?40:60,l.updateProjectionMatrix(),m()},begin:we,finish:Ce,vehicle:Se,person:Ne,props:g,direction:Ee,worldText:me,announcement:V=>j(V,re/2,_e*.42,"#ffd23f",42),height:G,floatText:(V,O,C,ne)=>me(V,O,C,ne,15),show(V){i.hidden=U.hidden=!V}}}return Fd(X_);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
