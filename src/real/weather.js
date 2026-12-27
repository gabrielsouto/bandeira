import * as THREE from 'three';
import { U, BEAMS } from './materials.js';
import { random } from './parts.js';

const LIGHT=`
  uniform vec2 uWorld;uniform float uTime,uNight;uniform sampler2D uLamps;
  uniform vec4 uBeamP[${BEAMS}],uBeamD[${BEAMS}];uniform vec3 uBeamC[${BEAMS}];
  vec3 lightAt(vec3 p){
    vec3 e=texture2D(uLamps,p.xz/uWorld).rgb*(p.y<26.?1.:exp((26.-p.y)/10.))*uNight;
    for(int i=0;i<${BEAMS};i++){if(uBeamP[i].w<=0.)continue;vec3 v=p-uBeamP[i].xyz;float d=length(v)+.01;
      e+=uBeamC[i]*.4*smoothstep(uBeamD[i].w,1.,dot(v/d,uBeamD[i].xyz))/(1.+d*d/(uBeamP[i].w*uBeamP[i].w))*uNight;}
    return e;
  }`;
// soma luz sem mexer no alfa, que guarda a parte da luz do céu
export const ADD={transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor};
export const COVER={transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.SrcAlphaFactor,blendDst:THREE.OneMinusSrcAlphaFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor};

export function createWeather(scene){
  const rnd=random(404),lights={uWorld:U.uWorld,uTime:U.uTime,uNight:U.uNight,uLamps:U.uLamps,uBeamP:U.uBeamP,uBeamD:U.uBeamD,uBeamC:U.uBeamC};
  const quad=()=>{const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-1,0,0,1,0,0,1,1,0,-1,0,0,1,1,0,-1,1,0],3));return g;};
  const seeds=n=>new THREE.InstancedBufferAttribute(new Float32Array(n*4).map(()=>rnd()),4);
  function mesh(g,material){const m=new THREE.Mesh(g,material);m.frustumCulled=false;m.renderOrder=20;m.visible=false;m.userData.effect=true;scene.add(m);return m;}

  // ---------- chuva: uma caixa em volta da câmera que se repete ----------
  const drops=quad();drops.setAttribute('seed',seeds(3600));drops.instanceCount=3600;
  const wind={uWind:{value:new THREE.Vector3()}};
  const rain=mesh(drops,new THREE.ShaderMaterial({...ADD,side:THREE.DoubleSide,uniforms:{...lights,...wind},
    vertexShader:LIGHT+`attribute vec4 seed;uniform vec3 uWind;varying vec3 vC;varying float vY;
      void main(){
        vec3 box=vec3(170.,90.,170.);vec3 fall=vec3(14.,-150.-40.*seed.w,6.);
        vec3 p=seed.xyz*box+fall*uTime;p=mod(p-cameraPosition+box*.5,box)-box*.5+cameraPosition;
        vec3 way=fall-uWind;float len=min(length(way)*.017,7.);vec3 dir=normalize(way);
        vec3 side=normalize(cross(dir,normalize(p-cameraPosition)))*(.014+.014*seed.w);
        vec3 at=p-dir*len*position.y+side*position.x;
        float d=distance(p,cameraPosition);
        vC=(lightAt(p)*.62+mix(vec3(.11,.12,.13),vec3(.022,.026,.034),uNight))*smoothstep(8.,24.,d)*smoothstep(85.,45.,d)*step(.2,p.y);vY=position.y;
        gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);
      }`,
    fragmentShader:'varying vec3 vC;varying float vY;void main(){gl_FragColor=vec4(vC*sin(vY*3.14),0.);}'}));

  // ---------- respingos no chão ----------
  const hits=quad();hits.setAttribute('seed',seeds(520));hits.instanceCount=520;
  const splash=mesh(hits,new THREE.ShaderMaterial({...ADD,side:THREE.DoubleSide,uniforms:lights,
    vertexShader:LIGHT+`attribute vec4 seed;varying vec3 vC;varying vec2 q;varying float vT;
      void main(){float k=uTime*(2.2+seed.z)+seed.w*9.,n=floor(k);vT=fract(k);
        vec2 r=fract(seed.xy+vec2(.7548,.5698)*n);vec2 at=mod(r*150.-cameraPosition.xz+75.,150.)-75.+cameraPosition.xz;
        vec3 right=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);float s=.25+.7*vT;
        vec3 p=vec3(at.x,.12,at.y);q=position.xy;
        vC=(lightAt(p)*.8+mix(vec3(.14),vec3(.02),uNight))*(1.-vT)*smoothstep(75.,30.,distance(p,cameraPosition));
        gl_Position=projectionMatrix*viewMatrix*vec4(p+right*q.x*s+vec3(0.,q.y*s*1.3,0.),1.);}`,
    fragmentShader:`varying vec3 vC;varying vec2 q;varying float vT;
      void main(){float d=abs(q.y-(.15+1.1*abs(q.x)*abs(q.x)));float a=smoothstep(.16,.0,d)*smoothstep(1.,.6,abs(q.x))*step(.25,fract(q.x*3.+vT));gl_FragColor=vec4(vC*a,0.);}`}));

  // ---------- névoa atrás dos pneus, fumaça e faíscas ----------
  const MAX=420,cloud=quad(),place=new THREE.InstancedBufferAttribute(new Float32Array(MAX*4),4),ink=new THREE.InstancedBufferAttribute(new Float32Array(MAX*4),4);
  place.setUsage(THREE.DynamicDrawUsage);ink.setUsage(THREE.DynamicDrawUsage);cloud.setAttribute('place',place);cloud.setAttribute('ink',ink);cloud.instanceCount=0;
  const mist=mesh(cloud,new THREE.ShaderMaterial({...COVER,side:THREE.DoubleSide,uniforms:lights,
    vertexShader:LIGHT+`attribute vec4 place,ink;varying vec4 vC;varying vec2 q;
      void main(){q=vec2(position.x,position.y*2.-1.);vec3 right=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
        vec3 p=place.xyz+(right*q.x+up*q.y)*place.w;vC=vec4(ink.rgb*(lightAt(place.xyz)*.55+mix(vec3(.35),vec3(.02),uNight)),ink.a);
        if(ink.a>1.5)vC=vec4(ink.rgb*4.,1.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader:'varying vec4 vC;varying vec2 q;void main(){float r=length(q);float a=smoothstep(1.,.1,r);gl_FragColor=vec4(vC.rgb,vC.a*a*a);}'}));
  mist.renderOrder=18;
  const spray=[],tone=new THREE.Color();let turn=0;
  function put(x,y,z,size,r,g,b,a){
    if(cloud.instanceCount>=MAX)return;const i=cloud.instanceCount++;
    place.setXYZW(i,x,y,z,size);ink.setXYZW(i,r,g,b,a);
  }
  return {wind:wind.uWind.value,
    update(level,dt,cars,particles,fall=0,wet=0){
      rain.visible=level>0&&fall>.02;splash.visible=level>=8&&fall>.02;cloud.instanceCount=0;
      drops.instanceCount=Math.ceil(3600*fall);hits.instanceCount=Math.ceil(520*fall);
      if(level>=8&&wet>.3)for(const car of cars){
        const speed=Math.hypot(car.vx,car.vz);if(speed<35||car.air>1||car.far>260)continue;
        car.owed=Math.min(4,(car.owed||0)+dt*speed*(car.player?.55:.22));
        while(car.owed>1&&spray.length<MAX*.8){
          car.owed--;const s=(turn++%2)*2-1,c=Math.cos(car.a),n=Math.sin(car.a);
          spray.push({x:car.x-c*8-n*s*3.6,y:.7,z:car.z-n*8+c*s*3.6,vx:car.vx*.42+(rnd()-.5)*12,vy:7+rnd()*9,vz:car.vz*.42+(rnd()-.5)*12,t:0,life:.45+rnd()*.4});
        }
      }
      for(let i=spray.length-1;i>=0;i--){
        const p=spray[i];p.t+=dt;if(p.t>p.life||level<8){spray.splice(i,1);continue;}
        p.x+=p.vx*dt;p.y=Math.max(.3,p.y+p.vy*dt);p.z+=p.vz*dt;p.vx*=.94;p.vz*=.94;p.vy-=22*dt;
        const k=p.t/p.life;put(p.x,p.y,p.z,1+4.2*k,.9,.95,1,.17*(1-k));
      }
      for(const p of particles||[]){
        tone.set(p.col);const spark=p.col==='#ffd27a',k=Math.max(0,p.life/p.max);
        put(p.x,spark?1.5+4*k:5+6*(1-k),p.y,spark?.35:Math.max(1.2,p.size*.8),tone.r,tone.g,tone.b,spark?2:k*.5);
      }
      mist.visible=cloud.instanceCount>0;place.needsUpdate=ink.needsUpdate=true;
    }};
}
