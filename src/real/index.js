import * as THREE from 'three';
import { CSM } from 'three/addons/csm/CSM.js';
import { U, pbr, realize, prepareTextures, useShadows } from './materials.js';
import { createCity } from './city.js';
import { createSky } from './sky.js';
import { createWeather, COVER } from './weather.js';
import { createPipeline, BLUR_CARS } from './pipeline.js';

// Modo realista. Todo efeito fica atrás de um número só, o nível, de 0 (o 3D de sempre) a 9.
export const LEVELS=['Visual original','Cidade detalhada','Materiais','Luz do entardecer','Oclusão','Chão molhado','Noite acesa','Luz no ar','Chuva e velocidade','Cinema'];
const LOOKS={
  day:{sun:'#ffe6bd',power:3.1,way:[-1,.68,-.45],env:1.25,fog:'#c3d0d3',density:.00045,fall:.004,exposure:1.0,bloom:0},
  dusk:{sun:'#ff8a42',power:3.4,way:[-1,.30,-.45],env:1.6,fog:'#5a5366',density:.00105,fall:.012,exposure:1.65,bloom:0},
  night:{sun:'#7f9bd6',power:.10,way:[-.5,.8,.4],env:.85,fog:'#17120f',density:.00135,fall:.010,exposure:1.25,bloom:.15}
};

export function createReal({renderer,scene,camera,legacy,city,atlas,surface,lamps,fixtures}){
  prepareTextures(renderer);
  const csm=new CSM({camera,parent:scene,cascades:3,maxFar:720,mode:'practical',shadowMapSize:1536,shadowBias:-.0004,lightFar:1500,lightMargin:420,lightIntensity:1});
  csm.lights.forEach(l=>{l.visible=false;l.shadow.normalBias=.35;});
  useShadows(csm);
  const pipeline=createPipeline(renderer),sky=createSky(renderer,scene),weather=createWeather(scene);
  const mirrorUniforms={uMirrorMap:{value:pipeline.mirror.texture},uMirrorMatrix:{value:new THREE.Matrix4()},uMirror:{value:0}};
  const town=createCity(scene,city,atlas,surface,lamps,fixtures,mirrorUniforms);
  let level=0,look=LOOKS.day,scale=1,limit=1,slow=0,quick=0,fps=60,cars=[],stock=[],particles=null,legacyCount=-1,lastFrame=0,warm=0,struggling=0;

  // ---------- sombra de contato ----------
  const contact=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),new THREE.ShaderMaterial({...COVER,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4,
    vertexShader:'varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 q;void main(){vec2 d=max(abs(q)-vec2(.55),0.)/.45;float a=1.-smoothstep(0.,1.,length(d));gl_FragColor=vec4(0.,0.,0.,a*a*.72);}'}),220);
  contact.frustumCulled=false;contact.count=0;contact.renderOrder=5;contact.userData.effect=true;scene.add(contact);
  const pose=new THREE.Object3D();
  function ground(x,z,a,length,width){
    if(level<4||contact.count>=220)return;
    pose.position.set(x,.62,z);pose.rotation.set(0,-a,0);pose.scale.set(length,1,width);pose.updateMatrix();contact.setMatrixAt(contact.count++,pose.matrix);
  }

  // ---------- o que já existia ----------
  const swap=new Map();
  function dress(){
    // do cenário antigo ficam os marcos, as placas de rua e a orla; o resto é redesenhado
    legacyCount=legacy.children.length;
    legacy.traverse(o=>{
      if(!o.isMesh&&!o.isSprite&&!o.isLight&&!o.isLine)return;
      if(!swap.has(o))swap.set(o,{material:o.material,visible:o.visible,real:null});
      const s=swap.get(o),keep=o.userData.keep||(o.isSprite&&city.geo);
      if(level===0){o.visible=s.visible;if(o.material)o.material=s.material;return;}
      o.visible=!!keep;if(!keep)return;
      if(o.isSprite){s.real??=Object.assign(s.material.clone(),{color:new THREE.Color('#fff')});o.material=s.real;s.real.color.setScalar(level>=6?.32:level>=3?.5:.9);return;}
      if(o.userData.roads){o.material=town.marking;o.userData.floor=true;o.receiveShadow=true;return;}
      s.real??=Array.isArray(s.material)?s.material.map(m=>realize(m)):realize(s.material);o.material=s.real;o.receiveShadow=true;
    });
  }
  function setLevel(n){
    n=Math.max(0,Math.min(9,Math.round(n)||0));const before=level;level=n;
    const key=n>=6?'night':n>=3?'dusk':'day';look=LOOKS[key];
    U.uLevel.value=n;U.uPbr.value=n>=2?1:0;U.uDusk.value=n>=3?1:0;U.uWet.value=n>=5?1:0;U.uNight.value=n>=6?1:0;U.uRain.value=n>=8?1:0;
    U.uFogColor.value.set(look.fog);U.uFogDensity.value=look.density;U.uFogFall.value=look.fall;
    if(n>=7){U.uFogColor.value.set('#3b281a');U.uFogDensity.value=.0016;}
    mirrorUniforms.uMirror.value=n>=5?1:0;
    const on=n>0;town.root.visible=sky.dome.visible=contact.visible=on;
    sky.sunDirection.set(...look.way).normalize();csm.lightDirection.set(...look.way).normalize().negate();
    csm.lights.forEach((l,i)=>{l.visible=on&&(n<6||i===0);l.castShadow=n<6;l.color.set(look.sun);l.intensity=look.power;});
    scene.environment=on?sky.environment(key):null;scene.environmentIntensity=look.env;
    scene.fog=on?null:legacy.userData.fog;scene.background=on?null:legacy.userData.background;
    dress();if(before!==n){pipeline.cut();warm=slow=quick=struggling=0;limit=1;}
    if(!on)weather.update(0,0,[],null);
    return n;
  }

  // ---------- quem está em cena ----------
  function begin(state){
    cars=[];particles=null;contact.count=0;U.uTime.value=state.time%3600;
    if(level>0&&legacy.children.length!==legacyCount)dress();
    town.root.updateMatrixWorld();
    // Resolução automática: baixa quando os quadros atrasam, sobe quando sobra.
    // Conta pelo relógio: o jogo limita o próprio dt e esconderia um aparelho muito lento.
    const now=performance.now(),dt=(now-lastFrame)/1000;lastFrame=now;if(!(dt>0)||dt>1.5)return;
    // os primeiros segundos de cada nível não contam: a placa ainda está compilando
    if((warm+=dt)<2){fps=1/dt;return;}
    fps+=(1/dt-fps)*Math.min(1,dt*2.5);
    slow=fps<31?slow+dt:0;quick=fps>54?quick+dt:0;
    if(slow>1.2&&scale>.5){limit=Math.min(limit,scale);scale=Math.max(.5,scale*(fps<20?.72:.86));slow=0;}
    struggling=scale<=.5&&fps<22?struggling+dt:0;
    if(quick>5&&scale<limit*.95){scale=Math.min(limit*.95,scale*1.1);quick=0;}
  }
  function car(model,x,z,a,options){
    const memo=model.userData,dt=Math.max(options.dt,1e-3),jump=memo.x===undefined||Math.hypot(x-memo.x,z-memo.z)>40;
    const mx=jump?0:x-memo.x,mz=jump?0:z-memo.z;memo.x=x;memo.z=z;
    const flags=memo.flags;flags.uBrake.value=options.brake?1:0;flags.uPower.value=1;
    const item=memo.item??={};Object.assign(item,{x,z,a,mx,mz,vx:mx/dt,vz:mz/dt,...options});
    cars.push(item);
    if(options.air<1&&!options.boat)ground(x,z,a,options.length*1.16,options.width*1.42);
  }
  function lights(player){
    const P=U.uBeamP.value,D=U.uBeamD.value,C=U.uBeamC.value;for(const p of P)p.w=0;
    if(level<6)return;
    const near=cars.filter(c=>!c.player&&c.far<330).sort((p,q)=>p.far-q.far).slice(0,3);
    const head=(i,c,power)=>{const x=Math.cos(c.a),z=Math.sin(c.a),n=c.length/2;P[i].set(c.x+x*n,3.3+c.air,c.z+z*n,c.player?62:46);D[i].set(x*.995,-.085,z*.995,0).normalize();D[i].w=c.slim?.95:.89;C[i].set(1,.86,.62).multiplyScalar(power);};
    const tail=(i,c,power)=>{const x=Math.cos(c.a),z=Math.sin(c.a),n=c.length/2;P[i].set(c.x-x*n,3.2+c.air,c.z-z*n,15);D[i].set(-x,-.25,-z,0).normalize();D[i].w=.25;C[i].set(1,.05,.03).multiplyScalar(power*(c.brake?2.4:1));};
    const hero=cars.find(c=>c.player);
    if(hero&&!hero.boat){head(0,hero,5);tail(1,hero,.7);}
    near.forEach((c,i)=>{if(c.boat)return;head(2+i,c,3);tail(5+i,c,.45);});
  }

  // ---------- reflexo no chão ----------
  const eye=new THREE.PerspectiveCamera(),plane=new THREE.Plane(),clip=new THREE.Vector4(),corner=new THREE.Vector4(),look_=new THREE.Vector3();
  function reflect(){
    eye.copy(camera,false);eye.position.set(camera.position.x,-camera.position.y,camera.position.z);
    camera.getWorldDirection(look_);look_.y*=-1;
    // câmera espelhada no plano y = 0
    eye.up.set(0,1,0).applyQuaternion(camera.quaternion);eye.up.y*=-1;
    eye.lookAt(look_.add(eye.position));eye.updateMatrixWorld();eye.projectionMatrix.copy(camera.projectionMatrix);
    mirrorUniforms.uMirrorMatrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(eye.projectionMatrix).multiply(eye.matrixWorldInverse);
    // corta o que está abaixo do chão
    plane.setComponents(0,1,0,-.02).applyMatrix4(eye.matrixWorldInverse);clip.set(plane.normal.x,plane.normal.y,plane.normal.z,plane.constant);
    const m=eye.projectionMatrix.elements;corner.set((Math.sign(clip.x)+m[8])/m[0],(Math.sign(clip.y)+m[9])/m[5],-1,(1+m[10])/m[14]);
    clip.multiplyScalar(2/clip.dot(corner));m[2]=clip.x;m[6]=clip.y;m[10]=clip.z+1;m[14]=clip.w;
    eye.projectionMatrixInverse.copy(eye.projectionMatrix).invert();
    const hidden=[];
    scene.traverseVisible(o=>{if(o.userData.floor||o.userData.effect||o.userData.mirror===false)hidden.push(o);});
    for(const o of hidden)o.visible=false;
    sky.dome.position.copy(eye.position);
    const auto=renderer.shadowMap.autoUpdate;renderer.shadowMap.autoUpdate=false;mirrorUniforms.uMirror.value=0;
    renderer.setRenderTarget(pipeline.mirror);renderer.clear();renderer.render(scene,eye);
    renderer.shadowMap.autoUpdate=auto;mirrorUniforms.uMirror.value=1;for(const o of hidden)o.visible=true;
  }

  const buffer=new THREE.Vector2();
  function render(state,ox,oz,onlyAo){
    renderer.info.autoReset=false;renderer.info.reset();
    const p=state.player;town.sync(renderer,p.x,p.y,ox,oz);lights(p);
    weather.wind.set(state.vx||0,0,state.vz||0);weather.update(level,Math.min(state.dt,.05),cars,particles);
    contact.instanceMatrix.needsUpdate=true;
    renderer.getDrawingBufferSize(buffer);const ratio=Math.min(1,1920/buffer.x)*scale;pipeline.resize(buffer.x*ratio,buffer.y*ratio);
    const list=cars.filter(c=>!c.player).sort((a,b)=>a.far-b.far);
    for(let i=0;i<BLUR_CARS;i++){const c=list[i];if(c){pipeline.cars[i].set(c.x,0,c.z,c.length*.6);pipeline.moves[i].set(c.mx,c.mz);}else pipeline.cars[i].w=0;}
    pipeline.hero.set(p.x,4+state.flightHeight,p.y,state.walking?6:state.heroSize||12.5);
    camera.updateMatrixWorld();
    if(level<6){if(csm.camera.aspect!==csm.aspect_){csm.aspect_=csm.camera.aspect;csm.updateFrustums();}csm.update();}
    else csm.lights[0].position.set(...look.way).multiplyScalar(100).add(csm.lights[0].target.position.set(p.x,0,p.y)),csm.lights[0].target.updateMatrixWorld();
    if(level>=5)reflect();
    sky.dome.position.copy(camera.position);
    renderer.setRenderTarget(pipeline.main);renderer.clear();renderer.render(scene,camera);
    pipeline.render(camera,level,look,onlyAo);
    renderer.info.autoReset=true;
  }
  setLevel(0);
  return {setLevel,begin,car,ground,render,smoke(list){particles=list;},height:town.height,clearSight:town.clearSight,pbr,realize,
    get level(){return level;},get fps(){return fps;},get struggling(){return struggling>4;},
    stats:()=>({nivel:level,pecas:town.parts.count,chamadas:renderer.info.render.calls,triangulos:renderer.info.render.triangles,resolucao:+scale.toFixed(2)})};
}
