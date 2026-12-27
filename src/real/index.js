import * as THREE from 'three';
import { CSM } from 'three/addons/csm/CSM.js';
import { U, pbr, realize, prepareTextures, useShadows } from './materials.js';
import { createCity } from './city.js';
import { createSky } from './sky.js';
import { createWeather, COVER } from './weather.js';
import { createPipeline, BLUR_CARS } from './pipeline.js';
import { createPace } from './pace.js';

// Modo realista. Todo efeito fica atrás de um número só, o nível, de 0 (o 3D de sempre) a 9.
export const LEVELS=['Visual original','Cidade detalhada','Materiais','Sombras e neblina','Oclusão','Reflexos no chão','Noite acesa','Luz no ar','Respingos e velocidade','Cinema'];
const LOOKS={
  day:{sun:'#ffe6bd',power:3.3,way:[-1,1.25,-.45],env:1.55,fog:'#c3d0d3',density:.00045,fall:.004,exposure:1.0,bloom:0},
  dusk:{sun:'#ff8a42',power:3.4,way:[-1,.30,-.45],env:1.6,fog:'#5a5366',density:.00105,fall:.012,exposure:1.85,bloom:0},
  night:{sun:'#7f9bd6',power:.10,way:[-.5,.8,.4],env:.85,fog:'#3b281a',density:.0016,fall:.010,exposure:1.25,bloom:.15}
};

export function createReal({renderer,scene,camera,legacy,city,atlas,surface,lamps,fixtures}){
  const csm=new CSM({camera,parent:scene,cascades:3,maxFar:720,mode:'practical',shadowMapSize:1536,shadowBias:-.0004,lightFar:1500,lightMargin:420,lightIntensity:1});
  csm.lights.forEach(l=>{l.visible=false;l.shadow.normalBias=.35;});
  useShadows(csm);
  const pipeline=createPipeline(renderer),sky=createSky(renderer,scene),weather=createWeather(scene);
  const mirrorUniforms={uMirrorMap:{value:pipeline.mirror.texture},uMirrorMatrix:{value:new THREE.Matrix4()},uMirror:{value:0}};
  const town=createCity(scene,city,atlas,surface,lamps,fixtures,mirrorUniforms);
  const pace=createPace();
  let allShadows=true,level=0,fps=60,cars=[],particles=null,legacyCount=-1;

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
      if(o.isSprite){s.real??=Object.assign(s.material.clone(),{color:new THREE.Color('#fff')});o.material=s.real;moodKey='';return;}
      if(o.userData.roads){o.material=town.marking;o.userData.floor=true;o.receiveShadow=true;return;}
      s.real??=Array.isArray(s.material)?s.material.map(m=>realize(m)):realize(s.material);o.material=s.real;o.receiveShadow=true;
    });
  }
  // ---------- hora e tempo ----------
  // A hora vem do relógio do jogo e a chuva também: dia, fim de tarde e noite se misturam aos poucos.
  const mood={dusk:0,night:0,rain:0,wet:0},ease=THREE.MathUtils.smoothstep,lerp=THREE.MathUtils.lerp;
  const TONES=Object.fromEntries(Object.entries(LOOKS).map(([k,l])=>[k,{sun:new THREE.Color(l.sun),fog:new THREE.Color(l.fog),way:new THREE.Vector3(...l.way).normalize()}]));
  const GREY=new THREE.Color('#7d868b'),look={sun:new THREE.Color(),fog:new THREE.Color(),way:new THREE.Vector3()};
  let shadowed=false,mirrored=false,moodKey='',seenAt=-1e9;
  // `force` escolhe a montagem das luzes na hora de preparar os programas
  function ambience(force){
    const {dusk,night,rain,wet}=mood,n=level,on=n>0,grey=rain*(1-night);
    for(const k of ['power','env','density','fall','exposure','bloom'])look[k]=lerp(lerp(LOOKS.day[k],LOOKS.dusk[k],dusk),LOOKS.night[k],night);
    // os materiais com textura são mais escuros que as cores lisas do nível 1
    if(n>=2)look.exposure*=1+(1-night)*(.75*(1-dusk)+.35*rain);
    look.sun.copy(TONES.day.sun).lerp(TONES.dusk.sun,dusk);look.fog.copy(TONES.day.fog).lerp(TONES.dusk.fog,dusk).lerp(GREY,grey*.7*(1-dusk*.5)).lerp(TONES.night.fog,night);
    if(n>=2)look.fog.multiplyScalar(1-.3*(1-dusk)*(1-night));
    look.way.copy(TONES.day.way).lerp(TONES.dusk.way,dusk).normalize();look.density*=1+grey*1.4;look.night=night;look.env*=1-.2*grey;
    // o sol apaga antes de a lua acender; de noite não há sombra de sol para calcular
    look.power=lerp(LOOKS.day.power,LOOKS.dusk.power,dusk)*(1-ease(night,0,.85))*(1-.85*rain);
    const moon=night>=.85;if(moon){look.sun.copy(TONES.night.sun);look.way.copy(TONES.night.way);look.power=LOOKS.night.power*ease(night,.85,1);}
    shadowed=force??(n>=3&&!moon);
    U.uLevel.value=n;U.uPbr.value=n>=2?1:0;U.uDusk.value=dusk;U.uNight.value=night;U.uWet.value=wet;U.uRain.value=rain;
    U.uFogColor.value.copy(look.fog);U.uFogDensity.value=look.density;U.uFogFall.value=look.fall;
    sky.sunDirection.copy(look.way);csm.lightDirection.copy(look.way).negate();
    csm.lights.forEach((l,i)=>{l.visible=on&&(shadowed||i===0);l.castShadow=shadowed;l.color.copy(look.sun);l.intensity=look.power;});
    if(!on)return;
    const key=[Math.round(dusk*10),Math.round(night*10),Math.round(rain*4)].join();
    scene.environment=sky.environment(key);scene.environmentIntensity=look.env;
    if(key!==moodKey){moodKey=key;for(const s of swap.values())if(s.real?.isSpriteMaterial)s.real.color.setScalar(lerp(lerp(.9,.5,dusk),.32,night));}
  }
  function enter(n,force){
    level=n;const on=n>0;town.root.visible=sky.dome.visible=contact.visible=on;
    scene.fog=on?null:legacy.userData.fog;scene.background=on?null:legacy.userData.background;if(!on)scene.environment=null;
    dress();ambience(force);if(!on)weather.update(0,0,[],null);
  }
  // o espelho do chão custa um desenho a mais da cidade: só quando há poça ou água por perto
  function wantsMirror(x,z){
    if(level<5)return false;if(mood.wet>.05)return true;
    for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++)if(city.tileAtPx(x+i*60,z+j*60)===4)return true;
    return false;
  }
  function setLevel(n){
    const before=level;enter(n);
    if(before!==n){pipeline.cut();pace.rest();allShadows=true;}
  }

  // ---------- preparo ----------
  // Compilar tudo de uma vez trava a tela (e, em alguns notebooks, o computador). Aqui os programas
  // vão para a placa de um em um, enquanto o jogo continua desenhando o nível anterior.
  const made=new Set(),done=new Set(),bench=new THREE.Scene(),card=new THREE.Mesh(new THREE.PlaneGeometry(2,2)),eye0=new THREE.Camera();
  card.frustumCulled=false;bench.add(card);
  const pause=ms=>new Promise(go=>setTimeout(go,ms));
  async function ready(material){
    if(made.has(material))return;
    card.material=material;await into(null,()=>renderer.compileAsync(bench,eye0));made.add(material);
  }
  // o programa depende de onde se desenha: na tela ou num alvo intermediário
  function into(target,work){const before=renderer.getRenderTarget();renderer.setRenderTarget(target);const result=work();renderer.setRenderTarget(before);return result;}
  // com sombra de sol e sem ela são programas diferentes; do nível 3 em diante a hora do dia pede os dois
  const families=n=>n>=3?[true,false]:[false];
  function prepared(n){return n===0||done.has(n);}
  async function prepare(n,current,extras){
    await prepareTextures(renderer,ready);
    for(const shade of families(n)){
      if(done.has(shade))continue;
      const kinds=new Map(),guests=extras();
      const visit=o=>{
        if(!o.isMesh&&!o.isSprite)return;
        for(const m of [o.material].flat()){
          // do cenário antigo só interessa o que continua em cena neste modo
          if(!m.isShaderMaterial&&!o.isSprite&&!m.customProgramCacheKey().startsWith('real:'))continue;
          const key=[m.customProgramCacheKey?.()||'',m.type,m.isShaderMaterial?m.uuid:'',!!m.map,m.vertexColors,m.flatShading,m.transparent,m.side,m.alphaTest,!!o.isInstancedMesh,!!o.instanceColor].join();
          if(!kinds.has(key))kinds.set(key,o);
        }
      };
      let was=level;enter(n,shade);scene.traverse(o=>{if(!legacy.getObjectById(o.id)||o.visible)visit(o);});guests.forEach(g=>g.traverse(visit));enter(was);
      for(const o of kinds.values()){
        if(!current())return false;
        was=level;enter(n,shade);
        const wait=into(pipeline.main,()=>renderer.compileAsync(o,camera,scene));
        enter(was);await wait;await pause(0);
      }
      done.add(shade);
    }
    for(const m of pipeline.needs(n)){if(!current())return false;await ready(m);}
    done.add(n);return true;
  }

  // ---------- quem está em cena ----------
  function begin(state){
    cars=[];particles=null;contact.count=0;U.uTime.value=state.time%3600;
    if(level>0&&legacy.children.length!==legacyCount)dress();
    town.root.updateMatrixWorld();
    const d=state.dark||0;mood.dusk=ease(d,0,.4);mood.night=ease(d,.45,1);mood.rain=state.rain||0;mood.wet=state.wet||0;
    if(level>0){
      ambience();const now=state.time;
      if(Math.abs(now-seenAt)>.5){seenAt=now;mirrored=wantsMirror(state.player.x,state.player.y);}
      mirrorUniforms.uMirror.value=mirrored?1:0;
    }
    fps=pace.tick();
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
    if(mood.night<=0)return;
    const near=level<6?[]:cars.filter(c=>!c.player&&c.far<330).sort((p,q)=>p.far-q.far).slice(0,3);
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

  const buffer=new THREE.Vector2();let turn=0;
  function render(state,ox,oz,onlyAo){
    renderer.info.autoReset=false;renderer.info.reset();
    const p=state.player;town.sync(renderer,p.x,p.y,ox,oz);lights(p);
    weather.wind.set(state.vx||0,0,state.vz||0);weather.update(level,Math.min(state.dt,.05),cars,particles,mood.rain,mood.wet);
    contact.instanceMatrix.needsUpdate=true;
    renderer.getDrawingBufferSize(buffer);const ratio=Math.min(1,1920/buffer.x)*pace.scale;pipeline.resize(buffer.x*ratio,buffer.y*ratio,pace.scale>=.85?4:2);
    const list=cars.filter(c=>!c.player).sort((a,b)=>a.far-b.far);
    for(let i=0;i<BLUR_CARS;i++){const c=list[i];if(c){pipeline.cars[i].set(c.x,0,c.z,c.length*.6);pipeline.moves[i].set(c.mx,c.mz);}else pipeline.cars[i].w=0;}
    pipeline.hero.set(p.x,4+state.flightHeight,p.y,state.walking?6:state.heroSize||12.5);
    camera.updateMatrixWorld();
    if(shadowed){if(csm.camera.aspect!==csm.aspect_){csm.aspect_=csm.camera.aspect;csm.updateFrustums();}csm.update();
      // a sombra de perto sai em todo quadro; as duas de longe se revezam
      turn++;csm.lights.forEach((l,i)=>{l.shadow.autoUpdate=false;l.shadow.needsUpdate=allShadows||i===0||turn%2===i-1;});allShadows=false;}
    else csm.lights[0].position.copy(look.way).multiplyScalar(100).add(csm.lights[0].target.position.set(p.x,0,p.y)),csm.lights[0].target.updateMatrixWorld();
    if(mirrored&&level>=5)reflect();
    sky.dome.position.copy(camera.position);
    renderer.setRenderTarget(pipeline.main);renderer.clear();renderer.render(scene,camera);
    pipeline.render(camera,level,look,onlyAo);
    renderer.info.autoReset=true;
  }
  setLevel(0);
  return {setLevel,prepared,prepare,pace,begin,car,ground,render,smoke(list){particles=list;},height:town.height,posts:town.posts,clearSight:town.clearSight,pbr,realize,
    get level(){return level;},get fps(){return fps;},
    stats:()=>({nivel:level,pecas:town.parts.count,chamadas:renderer.info.render.calls,triangulos:renderer.info.render.triangles,resolucao:+pace.scale.toFixed(2)})};
}
