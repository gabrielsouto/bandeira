import * as THREE from 'three';
import { streetProps } from './street-props.js';
import { makeCity } from './city-original.js';
import { makeCity as makeTijuca } from './city-tijuca.js';
import { vehicleModel, personModel, posePerson } from './fleet.js';
import { createReal, LEVELS } from './real/index.js';
import { realVehicle, realPerson, poseReal } from './real/vehicles.js';

// A simulação em js/main.js continua dona de todos os estados do jogo.
// O desenho de cada frame envia exatamente os atores escolhidos pela modalidade.
export function create({canvas, surface, atlas, city, overhead, lamps}) {
  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.6));
  const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(overhead?40:60,1,.45,5500);
  const day=new THREE.Color('#a9d8e6'),night=new THREE.Color('#16263e');
  // O cenário de sempre fica num grupo só; o modo realista (src/real) troca esse grupo pelo dele.
  const legacy=new THREE.Group();scene.add(legacy);
  const background=scene.background=day.clone(),fog=scene.fog=new THREE.Fog(day,420,2300);legacy.userData={background,fog};
  const ambient=new THREE.HemisphereLight('#fffae6','#9fabb4',1.6);
  const sun=new THREE.DirectionalLight('#ffe2ab',2.05);
  sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
  function setReach(){
    const reach=overhead?330:250;
    Object.assign(sun.shadow.camera,{left:-reach,right:reach,top:reach,bottom:-reach,near:1,far:1250});
    sun.shadow.camera.updateProjectionMatrix();
  }
  setReach();sun.shadow.bias=-.00016;sun.shadow.normalBias=.16;
  legacy.add(sun,sun.target,ambient);
  const props=streetProps(scene);
  const town=(city.geo?makeTijuca:makeCity)(legacy,city,atlas,surface,lamps);
  const landingZone=new THREE.Group();
  const ringMaterial=new THREE.MeshBasicMaterial({color:'#ffda42',side:THREE.DoubleSide});
  const ring=new THREE.Mesh(new THREE.RingGeometry(.91,1,64).rotateX(-Math.PI/2),ringMaterial);
  const column=new THREE.Mesh(new THREE.CylinderGeometry(.95,.95,1,48,1,true),
    new THREE.MeshBasicMaterial({color:'#ffdb56',transparent:true,opacity:.11,depthWrite:false,side:THREE.DoubleSide}));
  const feet=new THREE.Vector3(),pin=new THREE.Vector3();
  landingZone.add(ring,column);landingZone.visible=false;scene.add(landingZone);
  const sky=new THREE.Mesh(new THREE.SphereGeometry(3900,28,16),new THREE.ShaderMaterial({
    side:THREE.BackSide,depthWrite:false,uniforms:{dark:{value:0}},
    vertexShader:'varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 dir;uniform float dark;void main(){
      vec3 d=normalize(dir);float t=smoothstep(-.10,.36,d.y);
      vec3 day=mix(vec3(.94,.86,.71),vec3(.15,.55,.80),t);
      float disk=smoothstep(.9991,.9995,dot(d,normalize(vec3(-1.,.68,-.45))));
      vec3 c=mix(day,vec3(1.,.95,.78),disk);
      gl_FragColor=vec4(mix(c,mix(vec3(.025,.044,.08),vec3(.006,.012,.03),t),dark),1.);
      #include <colorspace_fragment>
    }`
  }));
  legacy.add(sky);
  const skyBand=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,0),new THREE.MeshLambertMaterial({color:'#789e91',flatShading:true}),64);
  const dummy=new THREE.Object3D();
  for(let i=0;i<64;i++){
    const a=i*Math.PI/32,r=2100+Math.sin(i*19)*190;
    dummy.position.set(atlas.width/2+r*Math.cos(a),-49,atlas.height/2+r*Math.sin(a));
    dummy.scale.set(265,140+80*Math.sin(i*4),300);dummy.rotation.y=i;dummy.updateMatrix();skyBand.setMatrixAt(i,dummy.matrix);
  }
  if(!city.geo)legacy.add(skyBand);
  const announcer=document.createElement('canvas');
  announcer.className='world-labels';canvas.after(announcer);
  const ui=announcer.getContext('2d');
  const point=new THREE.Vector3(), pools=new Map(), people={plain:[],real:[]};
  let real=null,realistic=false,smoothSpeed=0;
  const alive=()=>realistic&&!!real&&real.level>0;
  let usedPeople=0,frame=null,heading=0,prevX=NaN,prevZ=NaN,lastDark=-1,width=0,height=0;
  function resize(){
    width=innerWidth;height=innerHeight;renderer.setSize(width,height,false);
    announcer.width=width;announcer.height=height;camera.aspect=width/height;camera.updateProjectionMatrix();
  }
  function begin(state){
    if(width!==innerWidth||height!==innerHeight)resize();
    frame=state;usedPeople=0;props.begin();if(real){real.begin(state);govern();}
    for(const pool of pools.values())pool.used=0;
    const p=state.player, jumped=!Number.isFinite(prevX)||Math.hypot(p.x-prevX,p.y-prevZ)>36;
    const da=Math.atan2(Math.sin(p.a-heading),Math.cos(p.a-heading));
    heading=jumped?p.a:heading+da*(1-Math.exp(-Math.max(0,state.dt)*8));
    prevX=p.x;prevZ=p.y;
    const ahead=overhead?0:70;
    const focusX=Math.round((p.x+Math.cos(heading)*ahead)/2)*2;
    const focusZ=Math.round((p.y+Math.sin(heading)*ahead)/2)*2;
    sun.target.position.set(focusX,0,focusZ);sun.position.set(focusX-420,286,focusZ-189);
    const air=state.flightHeight;
    if(overhead){
      const span=Math.max(195,Math.min(320,innerHeight/2.6));
      const high=span/(2*Math.tan(camera.fov*Math.PI/360));
      const x=state.focus.x,z=state.focus.y;
      camera.position.set(x,high+air,z+high*.095);if(city.geo)town.clearSight(x,z,camera.position,air+4);else town.showAll();camera.lookAt(x,air,z);
    }else{
      const fx=Math.cos(heading),fz=Math.sin(heading);
      // Conserve o helicóptero e a zona de toque no quadro, inclusive ao passar do H.
      const approach=state.landing?1-THREE.MathUtils.smoothstep(state.landing.distance,14,115):0;
      const back=(state.walking?30:45)+approach*30;
      let lag=0,sway=0,bob=0;
      if(alive()&&real.level>=8){
        // peso: a câmera fica para trás quando o veículo arranca e treme de leve em alta velocidade
        const speed=Math.hypot(p.vx||0,p.vy||0);smoothSpeed=jumped?speed:smoothSpeed+(speed-smoothSpeed)*(1-Math.exp(-Math.max(0,state.dt)*2.6));
        lag=THREE.MathUtils.clamp((speed-smoothSpeed)*.11,-5,9);const k=Math.max(0,speed-70)*.0009,t=state.time;
        sway=k*(Math.sin(t*31)+.6*Math.sin(t*53+1));bob=k*(Math.sin(t*37+2)+.6*Math.sin(t*61));
      }
      camera.position.set(p.x-(back+lag)*fx-(3+sway)*fz,air+10+back*.29+approach*33+bob,p.y-(back+lag)*fz+(3+sway)*fx);
      if(alive())real.clearSight(p.x,p.y,camera.position);else town.clearSight(p.x,p.y,camera.position,air+4,true);
      const lookAhead=(state.walking?15:25)*(1-approach);
      const roof=state.landing?height_(state.landing.pad.x,state.landing.pad.y):air;
      camera.lookAt(p.x+lookAhead*fx,air+(state.walking?4:6.3)-approach*(air-roof)*.48,p.y+lookAhead*fz);
    }
    sky.position.copy(camera.position);sky.material.uniforms.dark.value=state.dark;
    camera.updateMatrixWorld();
    ui.clearRect(0,0,width,height);
    landingZone.visible=Boolean(state.landing);
    if(state.landing)drawLanding(state.landing);
    if(lastDark!==state.dark){
      sun.shadow.autoUpdate=state.dark<.99;
      lastDark=state.dark;background.copy(day).lerp(night,state.dark);fog.color.copy(background);
      sun.intensity=2.05-1.77*state.dark;ambient.intensity=1.4-.88*state.dark;
    }
  }
  function drawLanding(guide){
    const {pad,radius,inside,stopped}=guide;
    const roof=height_(pad.x,pad.y)+.55;
    const tint=inside&&stopped?'#65f5a7':'#ffda42';
    ringMaterial.color.set(tint);column.material.color.set(tint);
    landingZone.position.set(pad.x,roof,pad.y);
    ring.scale.set(radius,1,radius);
    const beaconHeight=THREE.MathUtils.clamp(guide.distance*.2,12,54);
    column.scale.set(radius,beaconHeight,radius);column.position.y=beaconHeight/2;

    // A placa aponta para o centro exato do círculo mesmo quando o modelo encobre o H.
    feet.set(pad.x,roof,pad.y).project(camera);
    pin.set(pad.x,roof+beaconHeight,pad.y).project(camera);
    if(guide.distance<62){
      // A cruz mostra a projeção do helicóptero no plano do H, sem erro de perspectiva.
      point.set(frame.player.x,roof,frame.player.y).project(camera);
      if(point.z>-1 && point.z<1 && feet.z>-1 && feet.z<1){
        const x=(point.x+1)*width/2,y=(1-point.y)*height/2;
        ui.save();ui.beginPath();ui.moveTo(x,y);ui.lineTo((feet.x+1)*width/2,(1-feet.y)*height/2);
        ui.setLineDash([4,4]);ui.strokeStyle='#fff';ui.lineWidth=2;ui.stroke();ui.setLineDash([]);
        ui.beginPath();ui.moveTo(x-7,y);ui.lineTo(x+7,y);ui.moveTo(x,y-7);ui.lineTo(x,y+7);
        ui.lineWidth=4;ui.strokeStyle='#192027';ui.stroke();ui.lineWidth=2;ui.strokeStyle='#fff';ui.stroke();ui.restore();
      }
    }
    if(pin.z>-1 && pin.z<1 && Math.abs(pin.x)<.96 && Math.abs(pin.y)<.92){
      const px=(pin.x+1)*width/2, py=(1-pin.y)*height/2;
      ui.save();ui.strokeStyle=tint;ui.lineWidth=2;
      if(feet.z>-1 && feet.z<1){
        ui.beginPath();ui.moveTo(px,py);ui.lineTo((feet.x+1)*width/2,(1-feet.y)*height/2);ui.stroke();
      }
      ui.fillStyle='#172129';ui.beginPath();ui.arc(px,py,12,0,Math.PI*2);ui.fill();ui.stroke();
      ui.fillStyle=tint;ui.font='bold 16px monospace';ui.textAlign='center';ui.fillText('H',px,py+5);ui.restore();
    }
    ui.save();ui.textAlign='center';ui.font='bold 16px monospace';
    const title=pad.name+' · '+guide.remaining;
    const w=Math.max(ui.measureText(title).width,ui.measureText(guide.instruction).width)+30;
    const cx=width/2,top=Math.max(14,height*.065);
    ui.fillStyle='rgba(14,23,29,.94)';ui.fillRect(cx-w/2,top,w,56);
    ui.fillStyle=tint;ui.fillRect(cx-w/2,top,3,56);ui.fillText(title,cx,top+21);
    ui.fillStyle='#fff';ui.font='15px monospace';ui.fillText(guide.instruction,cx,top+43);
    if(inside&&stopped){ui.fillStyle=tint;ui.fillRect(cx-w/2,top+53,w*guide.progress,3);}
    ui.restore();
  }
  function vehicle(spr,x,z,a,brake,isPlayer,isPolice,alpha){
    if(isPlayer)sample=spr;
    if(Math.hypot(x-frame.player.x,z-frame.player.y)>(overhead?650:1050))return;
    const lifelike=alive();
    const simple=lifelike&&!isPlayer&&Math.hypot(x-frame.player.x,z-frame.player.y)>150;
    const key=[spr.body,spr.art,spr.bag,isPolice,alpha<1,lifelike,simple].join(':');
    if(!pools.has(key))pools.set(key,{used:0,models:[]});
    const pool=pools.get(key);
    let model=pool.models[pool.used++];
    if(lifelike){
      if(!model){model=realVehicle(spr,isPolice,alpha<1,simple);scene.add(model);pool.models.push(model);}
      const air=isPlayer?frame.flightHeight:0,rotor=model.getObjectByName('rotor'),flags=model.userData;
      if(alpha<1)flags.shell.material.opacity=alpha;
      if(rotor)rotor.rotation.y=frame.flying?frame.time*28:0;
      const lamps=isPolice||spr.art==='viatura'?isPolice||frame.siren:null;
      if(lamps!==null)flags.flags.uSiren.value=lamps?1+Math.floor(frame.time*8)%2:0;
      model.visible=true;model.position.set(x,.02+air,z);model.rotation.y=-a;
      real.car(model,x,z,a,{player:isPlayer,brake,air,dt:frame.dt,far:Math.hypot(x-frame.player.x,z-frame.player.y),length:spr.img.width,width:spr.img.height,
        slim:spr.art==='moto'||spr.art==='bike',boat:spr.art==='barca'});
      return;
    }
    if(!model){
      model=vehicleModel(spr,isPolice);
      model.traverse(part=>{if(part.isMesh)part.castShadow=true;});
      const shadow=new THREE.Mesh(new THREE.CircleGeometry(1,20).rotateX(-Math.PI/2),
        new THREE.MeshBasicMaterial({color:'#151927',transparent:true,opacity:.23,depthWrite:false}));
      shadow.scale.set(spr.img.width*.53,1,spr.img.height*.55);
      shadow.position.set(.8,-.23,.7);model.add(shadow);model.userData.contactShadow=shadow;
      if(alpha<1)model.traverse(m=>{if(m.material){m.material=m.material.clone();m.material.transparent=true;m.material.depthWrite=false;}});
      const lamp=new THREE.Mesh(new THREE.BoxGeometry(.35,.72,spr.art==='moto'||spr.art==='bike'?1.2:4.8),new THREE.MeshBasicMaterial({color:'#ff4744'}));
      lamp.position.set(-spr.img.width/2-.16,2.65,0);model.add(lamp);model.userData.brake=lamp;
      if(isPolice||spr.art==='viatura'){
        const beacon=new THREE.Mesh(new THREE.BoxGeometry(1.8,1.02,3.2),new THREE.MeshBasicMaterial({color:'#ff4246'}));
        beacon.position.set(-1,8,1.7);model.add(beacon);model.userData.beacon=beacon;
      }
      scene.add(model);pool.models.push(model);
    }
    model.visible=true;model.userData.contactShadow.visible=!(isPlayer&&frame.flying);
    if(alpha<1)model.traverse(m=>{if(m.material?.transparent)m.material.opacity=alpha;});
    model.userData.brake.visible=brake&&spr.art!=='helicoptero'&&spr.art!=='barca';
    if(model.userData.beacon){
      model.userData.beacon.visible=isPolice||frame.siren;
      model.userData.beacon.material.color.set(Math.floor(frame.time*8)%2?'#398cff':'#ff4149');
    }
    const rotor=model.getObjectByName('rotor');
    if(rotor)rotor.rotation.y=frame.flying?frame.time*28:0;
    model.position.set(x,.34+(isPlayer?frame.flightHeight:0),z);model.rotation.y=-a;
  }
  function person(x,z,shirt,hair,anim,wave){
    const lifelike=alive(),list=lifelike?people.real:people.plain;
    let model=list[usedPeople++];
    if(!model){model=lifelike?realPerson():personModel();list.push(model);scene.add(model);}
    (lifelike?poseReal:posePerson)(model,shirt,hair,anim,wave);model.visible=true;model.position.set(x,.38,z);
    model.rotation.y=overhead?0:Math.PI/2-heading;
    if(lifelike){model.rotation.y=walkway(model,x,z);real.ground(x,z,0,4.4,4.4);}
  }
  // no modo realista as pessoas olham para onde andam, não para a câmera
  function walkway(model,x,z){
    const m=model.userData,dx=x-(m.x??x),dz=z-(m.z??z),d=Math.hypot(dx,dz);
    if(d>.02&&d<6)m.turn=Math.atan2(dx,dz);m.x=x;m.z=z;return m.turn??(x*7+z)%6.28;
  }
  function textAt(text,x,y,color,size=14){
    ui.font='bold '+size+'px monospace';ui.textAlign='center';
    ui.lineWidth=3;ui.strokeStyle='rgba(0,0,0,.8)';ui.strokeText(text,x,y);ui.fillStyle=color;ui.fillText(text,x,y);
  }
  function worldText(text,x,z,color,lift=13){
    point.set(x,lift,z).project(camera);
    if(point.z>=-1&&point.z<=1)textAt(text,(point.x+1)*width/2,(1-point.y)*height/2,color);
  }
  function direction(target,icon){
    const p=frame.player,dx=target.x-p.x,dz=target.y-p.y,dist=Math.hypot(dx,dz);
    if(dist<=40)return;
    const a=overhead?Math.atan2(dz,dx):Math.atan2(-(Math.cos(heading)*dx+Math.sin(heading)*dz),-Math.sin(heading)*dx+Math.cos(heading)*dz);
    point.set(p.x,frame.flightHeight+5,p.y).project(camera);
    const radius=Math.min(65,height*.10);
    ui.save();ui.translate((point.x+1)*width/2+radius*Math.cos(a),(1-point.y)*height/2+radius*Math.sin(a));
    ui.rotate(a);ui.imageSmoothingEnabled=false;ui.drawImage(icon,-9,-9,18,18);ui.restore();
  }
  function finish(x,z){
    const lifelike=alive();
    if(!lifelike)town.sync(x,z,frame.dark);
    for(const pool of pools.values())for(let i=pool.used;i<pool.models.length;i++)pool.models[i].visible=false;
    for(const list of [people.plain,people.real])for(let i=(list===people.real)===lifelike?usedPeople:0;i<list.length;i++)list[i].visible=false;
    props.finish();
    if(lifelike){const p=frame.player;real.render(Object.assign(frame,{vx:p.vx,vz:p.vy}),x,z);}
    else{renderer.setRenderTarget(null);renderer.render(scene,camera);}
    frame=null;
  }
  // ---------- modo realista ----------
  const height_=(x,z)=>alive()?real.height(x,z):town.height(x,z);
  // `level` é o nível pedido; `real.level` é o que está na tela. Entre um e outro, a placa prepara os
  // efeitos em segundo plano e o jogo segue desenhando o que já funcionava.
  let level=1,auto=true,ceiling=9,busy=false,turn=0,gaveUp=false,dropped=false,sample=null;
  function apply(n){
    real.setLevel(n);props.dress(n>0?real:null);landingZone.userData.effect=true;
    // o resultado do modo realista já sai suavizado e em tamanho próprio
    renderer.setPixelRatio(n>0?Math.min(window.devicePixelRatio,1.25):Math.min(window.devicePixelRatio,1.6));width=0;lastDark=-1;
  }
  // um carro, um carro transparente e uma pessoa, para os programas deles também ficarem prontos
  const guests=()=>[...(sample?[realVehicle(sample,false,false),realVehicle(sample,false,true)]:[]),realPerson(),...props.samples(real)];
  async function show(){
    const mine=++turn,current=()=>mine===turn;
    if(!realistic){busy=false;if(real){real.pace.run(false);if(real.level)apply(0);}return;}
    if(!real||!real.prepared(level)){
      busy=true;real?.pace.run(false);
      try{
        await new Promise(go=>setTimeout(go,60));// deixa a tela mostrar o aviso antes
        if(!current())return;
        real??=createReal({renderer,scene,camera,legacy,city,atlas,surface,lamps,fixtures:town.fixtures});
        if(!await real.prepare(level,current,guests)||!current())return;
      }catch(error){console.error(error);if(current()){busy=false;gaveUp=true;}return;}
    }
    busy=false;apply(level);real.pace.run(level>0);
  }
  function setRealistic(on){if(on===realistic)return;realistic=on;gaveUp=false;show();}
  function setLevel(n){auto=false;level=n;show();}
  function setAuto(top=9){auto=true;ceiling=top;level=Math.min(1,top);show();}
  // sobe devagar, desce depressa e, se nem o nível 1 couber, desiste
  function govern(){
    if(busy||!alive())return;
    const order=real.pace.take();if(!order)return;
    if(order==='subir'){if(auto&&level<ceiling){level++;show();}else real.pace.sharpen();return;}
    if(order==='descer'&&!auto)return void(dropped=true);
    const next=order==='socorro'?level-3:level-1;
    if(next<1&&level<=1){gaveUp=true;return;}
    level=Math.max(1,next);ceiling=level;auto=true;dropped=true;show();
  }
  canvas.addEventListener('webglcontextlost',()=>{if(realistic)gaveUp=true;});
  return {LEVELS,setRealistic,setLevel,setAuto,posts:(x,z)=>alive()?[...real.posts(x,z),...props.poles.filter(p=>Math.hypot(p[0]-x,p[1]-z)<24)]:[],smoke:list=>{if(alive())real.smoke(list);},stats:()=>real?.stats(),sharp(){real.pace.fix();},
    get level(){return realistic?level:0;},get auto(){return auto;},get busy(){return busy;},get bare(){return alive();},get fps(){return real?.fps||0;},
    // ainda não se sabe se o aparelho aguenta o nível atual
    get trying(){return realistic&&level>0&&(busy||!real?.pace.steady);},get gaveUp(){return gaveUp;},
    // avisa uma vez só que o nível ficou pesado
    get dropped(){const d=dropped;dropped=false;return d;},
    // no realista os prédios da cidade original são mais altos: o helicóptero voa acima deles
    get cruise(){return alive()&&!city.geo?150:0;},setOverhead(value){overhead=value;camera.fov=value?40:60;camera.updateProjectionMatrix();setReach();},begin,finish,vehicle,person,props,direction,worldText,announcement:t=>textAt(t,width/2,height*.42,'#ffd23f',42),height:height_,
    floatText:(text,x,z,color)=>worldText(text,x,z,color,15),
    show(on){canvas.hidden=announcer.hidden=!on;}};
}
