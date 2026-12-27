import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { pbr, MAT } from './materials.js';

// Cada tipo de peça da cidade é um único InstancedMesh. Só entram as peças perto do veículo.
export const CELL=96;
export function random(seed){
  let s=seed>>>0;
  return ()=>{s=(s+0x6D2B79F5)>>>0;let t=Math.imul(s^(s>>>15),1|s);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};
}
function boxes(list){
  const all=list.map(([x,y,z,w,h,d,rot])=>{
    const g=new THREE.BoxGeometry(w,h,d);if(rot)g.rotateX(rot);return g.translate(x,y,z);
  });
  const g=mergeGeometries(all);all.forEach(a=>a.dispose());return g;
}
// As geometrias olham para +z (para fora da parede) e medem 1 x 1 quando são esticadas.
function shapes(){
  const rail=[[0,-.5,.5,1,.07,1],[0,.5,.97,1,.05,.06]];
  for(let i=0;i<=8;i++)rail.push([-.49+i*.1225,0,.97,.018,1,.035]);
  for(const s of [-.49,.49])rail.push([s,.5,.5,.02,.05,1],[s,0,.5,.02,1,.035]);
  const wire=new THREE.CatmullRomCurve3(Array.from({length:9},(_,i)=>new THREE.Vector3(i/8,-.09*(i/8)*(1-i/8),0)));
  const dish=new THREE.SphereGeometry(1.5,10,5,0,Math.PI*2,0,1).rotateX(1.9).translate(0,3.4,0);
  const leaf=leaves();
  return {
    janela:boxes([[-.5,0,.12,.07,1.05,.34],[.5,0,.12,.07,1.05,.34],[0,.5,.12,1.05,.06,.34],[0,0,-.05,.045,1,.12],[0,.17,-.05,1,.03,.12],[0,-.53,.28,1.2,.06,.95]]),
    friso:new THREE.BoxGeometry(1,1,1).translate(0,0,.5),
    ar:mergeGeometries([new RoundedBoxGeometry(3.3,2.3,1.9,1,.2).translate(0,0,1),new THREE.CylinderGeometry(.8,.8,.12,14).rotateX(Math.PI/2).translate(.5,0,1.98)].map(clean)),
    varanda:boxes(rail),
    cano:mergeGeometries([new THREE.CylinderGeometry(.36,.36,1,8,1).translate(0,.5,.5)].map(clean)),
    toldo:boxes([[0,0,.5,1,.035,1.1,.42],[0,-.26,1,1,.16,.03]]),
    placa:new THREE.BoxGeometry(1,1,1),
    poste:mergeGeometries([new THREE.CylinderGeometry(.34,.62,36,9).translate(0,18,0),new THREE.BoxGeometry(5.6,.4,.4).translate(0,34.6,0),new THREE.CylinderGeometry(1,1.15,1.6,10).translate(0,.8,0),
      new THREE.CylinderGeometry(.22,.3,10,7).rotateX(Math.PI/2-.12).translate(0,26.3,4.6),new RoundedBoxGeometry(1.5,.62,3.4,1,.25).translate(0,26.7,10),
      new THREE.BoxGeometry(1.3,2,.9).translate(0,7,.5)].map(clean)),
    lampada:new THREE.SphereGeometry(1,8,4).scale(.62,.22,1.45).translate(0,26.36,10),
    fio:new THREE.TubeGeometry(wire,10,.00062,3),
    caixa:mergeGeometries([new THREE.CylinderGeometry(4.2,3.7,5.6,14).translate(0,5.4,0),new THREE.CylinderGeometry(2.4,4.3,1,14).translate(0,8.7,0)].map(clean)),
    apoio:boxes([[-2.4,1.3,-2.4,.7,2.6,.7],[2.4,1.3,-2.4,.7,2.6,.7],[-2.4,1.3,2.4,.7,2.6,.7],[2.4,1.3,2.4,.7,2.6,.7]]),
    antena:mergeGeometries([new THREE.CylinderGeometry(.09,.13,9,5).translate(0,4.5,0),dish,new THREE.BoxGeometry(3.6,.1,.1).translate(0,8.3,0),new THREE.BoxGeometry(2.6,.1,.1).translate(0,7.5,0)].map(clean)),
    tronco:new THREE.CylinderGeometry(.55,1,1,8).translate(0,.5,0),
    folhas:leaf,
    lixeira:mergeGeometries([new THREE.CylinderGeometry(1.05,.85,3,12).translate(0,3.1,0),new THREE.CylinderGeometry(1.2,1.2,.4,12).translate(0,4.7,0),new THREE.CylinderGeometry(.18,.18,2,6).translate(0,1,0)].map(clean)),
  };
}
function clean(g){const n=g.index?g.toNonIndexed():g;for(const k of Object.keys(n.attributes))if(!['position','normal','uv'].includes(k))n.deleteAttribute(k);return n;}
function leaves(){
  const rnd=random(91),all=[],p=new THREE.Vector3();
  for(let i=0;i<34;i++){
    const a=rnd()*6.283,u=rnd()*1.7-.7,r=Math.sqrt(1-Math.min(1,u*u)),k=.62+.3*rnd();
    p.set(r*Math.cos(a),u*.8,r*Math.sin(a));
    const g=new THREE.PlaneGeometry(1.05,1.05).rotateZ(rnd()*6).rotateY(a+1.57+(rnd()-.5)*1.6).rotateX((rnd()-.5)*1.2).translate(p.x*k,p.y*k,p.z*k);
    const n=g.attributes.normal,q=g.attributes.position;
    for(let j=0;j<4;j++){p.fromBufferAttribute(q,j).normalize();n.setXYZ(j,p.x,p.y*.8+.35,p.z);}
    all.push(g);
  }
  return mergeGeometries(all);
}
function leafTexture(){
  const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),rnd=random(5);
  for(let i=0;i<190;i++){
    const a=rnd()*6.28,r=Math.sqrt(rnd())*100,l=15+rnd()*16,v=.55+rnd()*.6;
    g.save();g.translate(128+r*Math.cos(a),128+r*Math.sin(a));g.rotate(rnd()*6.28);
    g.fillStyle=`rgb(${v*92|0},${v*128|0},${v*58|0})`;g.beginPath();g.ellipse(0,0,l,l*.42,0,0,7);g.fill();
    g.strokeStyle='rgba(20,35,14,.45)';g.lineWidth=1.4;g.beginPath();g.moveTo(-l,0);g.lineTo(l,0);g.stroke();g.restore();
  }
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;
}

export const SIGNS=['PADARIA','FARMÁCIA','LANCHES','HOTEL','BAR DO ZÉ','AÇAÍ','PASTEL','CHAVEIRO','MERCADINHO','PIZZARIA','SALÃO','ÓTICA','PET SHOP','LIVRARIA','BOTECO','CAFÉ',
  'POSTO','OFICINA','LAVA JATO','RECARGA'];
export const PLACE_SIGN={posto:16,oficina:17,lavajato:18,recarga:19};
export const SIGN_COLORS=['#ffb84a','#ff4a35','#ffe2b0','#4fe0e6'];
function signTexture(){
  // coluna esquerda: placas deitadas; direita: as mesmas em pé
  const c=document.createElement('canvas');c.width=2048;c.height=2048;const g=c.getContext('2d');
  g.textAlign='center';g.textBaseline='middle';
  SIGNS.forEach((text,i)=>{
    const color=i>=16?['#ff4a35','#ffb84a','#4fe0e6','#4fe0e6'][i-16]:SIGN_COLORS[(i*7+(i>>2))%4],full=i%3===1||i>=16;
    const draw=(x,y,w,h,vertical)=>{
      g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
      g.fillStyle=full?color:'#0b0c10';g.fillRect(x,y,w,h);
      const ink=full?(color==='#ff4a35'?'#fff3dc':'#1b120a'):color;
      g.strokeStyle=ink;g.lineWidth=5;if(!full)g.strokeRect(x+9,y+9,w-18,h-18);
      g.fillStyle=ink;
      if(vertical){const n=text.length,step=Math.min(w*.92,(h-30)/n);g.font=`900 ${step*.92}px Arial`;[...text].forEach((l,k)=>g.fillText(l,x+w/2,y+h/2+(k-(n-1)/2)*step));}
      else{g.font=`900 ${h*.66}px Arial`;g.fillText(text,x+w/2,y+h*.53,w-44);}
      g.restore();
    };
    draw((i%2)*512,Math.floor(i/2)*204.8,512,102.4*1.25,false);
    draw(1024+(i%10)*102.4,Math.floor(i/10)*1024,102.4,1024*.62,true);
  });
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;
}
export function signRect(i,vertical){
  return vertical?[.5+(i%10)*.05,1-Math.floor(i/10)*.5-.31,.05,.31]:[(i%2)*.25,1-Math.floor(i/2)*.1-.0625,.25,.0625];
}

function partMaterials(){
  const plain=(name,layer,tint,opt={})=>pbr('peca-'+name,opt.params||{},{pars:opt.pars||'',uniforms:opt.uniforms||{},body:`
    if(uPbr>0.){vec3 c,n;float r,a;surface(${layer}.,planar(vWP,N)*${tint.size||'.12'},N,${tint.bump||'.5'},c,n,r,a);
      N=n;cavity=a;roughnessFactor=r;diffuseColor.rgb*=c*${tint.gain||'1.3'}*mix(.72,1.12,cloud(planar(vWP,N)*.013).g);
      roughnessFactor=mix(roughnessFactor,roughnessFactor*.6,uWet*max(N.y,.2));}
    ${opt.body||''}`,ambient:'mix(.6,1.,smoothstep(0.,70.,vWP.y))'});
  const signs=signTexture();
  return {
    janela:plain('janela',MAT.plaster,{gain:'1.5',bump:'.15'}),friso:plain('friso',MAT.plaster,{}),ar:plain('ar',MAT.metal,{gain:'1.1'}),
    varanda:plain('varanda',MAT.metal,{}),cano:plain('cano',MAT.metal,{gain:'1.'}),toldo:plain('toldo',MAT.plaster,{gain:'1.4',bump:'.15'},{params:{side:THREE.DoubleSide}}),
    placa:pbr('placa',{},{uniforms:{uSigns:{value:signs}},vertexPars:'attribute vec4 slot;varying vec3 vSign;varying vec4 vSlot;',
      vertex:'vSign=position;vSlot=slot;',pars:'uniform sampler2D uSigns;varying vec3 vSign;varying vec4 vSlot;',
      body:`vec2 q=vSign.xy+.5;if(vSign.z<0.)q.x=1.-q.x;
        bool face=abs(vSign.z)>.47&&max(abs(vSign.x),abs(vSign.y))<.485;
        diffuseColor.rgb=vec3(.06);roughnessFactor=.5;
        if(face){vec3 t=texture2D(uSigns,vSlot.xy+q*vSlot.zw).rgb;diffuseColor.rgb=t*.55;roughnessFactor=.3;
          float tubes=.86+.14*cos(q.x*28.);glow=t*tubes*mix(uDusk*.25,2.1,uNight);}`}),
    poste:plain('poste',MAT.metal,{gain:'.9'}),
    lampada:pbr('lampada',{},{body:'diffuseColor.rgb=vec3(.7);glow=vec3(1.,.60,.25)*(uNight*13.+(1.-uNight)*uDusk*.6);'}),
    fio:pbr('fio',{roughness:.6}),
    caixa:plain('caixa',MAT.plaster,{gain:'1.4',bump:'.1'}),apoio:plain('apoio',MAT.plaster,{}),antena:plain('antena',MAT.metal,{}),
    tronco:plain('tronco',MAT.soil,{gain:'2.2',size:'.2',bump:'1.2'}),
    folhas:pbr('folhas',{map:leafTexture(),alphaTest:.42,side:THREE.DoubleSide},{body:`N=normalize(vWN);roughnessFactor=.6;
      if(uPbr<1.)diffuseColor.rgb=vec3(.10,.22,.07);else diffuseColor.rgb*=.75*mix(.6,1.2,cloud(vWP.xz*.03).g);`}),
    lixeira:plain('lixeira',MAT.metal,{gain:'1.'}),
  };
}

// alcance (unidades), capacidade, sombra, aparece no reflexo
const TYPES={janela:[270,7000,0,0],friso:[420,2600,1,0],ar:[240,1200,0,0],varanda:[420,2200,1,1],cano:[300,1200,0,0],toldo:[380,700,1,1],
  placa:[760,1500,1,1],poste:[800,420,1,1],lampada:[1300,1100,0,1],fio:[460,700,0,0],caixa:[620,420,1,0],apoio:[420,320,1,0],antena:[420,320,0,0],
  tronco:[620,900,1,1],folhas:[620,900,1,1],lixeira:[300,160,1,1]};

export class Parts{
  constructor(scene,fill){
    this.fill=fill;this.cells=new Map();this.batches={};this.key='';this.count=0;
    const geometry=shapes(),material=partMaterials(),color=new THREE.Color('#fff');
    for(const [type,[reach,max,cast,mirror]] of Object.entries(TYPES)){
      const mesh=new THREE.InstancedMesh(geometry[type],material[type],max);
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);mesh.setColorAt(0,color);mesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
      if(type==='placa')mesh.geometry.setAttribute('slot',new THREE.InstancedBufferAttribute(new Float32Array(max*4),4));
      mesh.name=type;mesh.count=0;mesh.frustumCulled=false;mesh.castShadow=!!cast;mesh.receiveShadow=true;mesh.userData.mirror=!!mirror;
      scene.add(mesh);this.batches[type]={mesh,reach,max};
    }
  }
  forget(){this.cells.clear();this.key='';}
  cell(i,j){
    const key=i+','+j;
    if(!this.cells.has(key)){const lists={};this.fill(i,j,(type,matrix,color,slot)=>(lists[type]??=[]).push([matrix,color,slot]));this.cells.set(key,lists);}
    return this.cells.get(key);
  }
  update(x,z){
    const ci=Math.floor(x/CELL),cj=Math.floor(z/CELL),key=ci+','+cj;
    if(key===this.key)return;
    this.key=key;const span=Math.ceil(1300/CELL),order=[];
    for(let i=-span;i<=span;i++)for(let j=-span;j<=span;j++)order.push([Math.max(0,Math.hypot(i,j)-.7)*CELL,ci+i,cj+j]);
    order.sort((a,b)=>a[0]-b[0]);
    for(const b of Object.values(this.batches))b.mesh.count=0;
    for(const [d,i,j] of order){
      const lists=this.cell(i,j);
      for(const type in lists){
        const {mesh,reach,max}=this.batches[type];if(d>reach)continue;
        for(const [matrix,color,slot] of lists[type]){
          if(mesh.count>=max)break;
          matrix.toArray(mesh.instanceMatrix.array,mesh.count*16);color.toArray(mesh.instanceColor.array,mesh.count*3);
          if(slot)mesh.geometry.attributes.slot.array.set(slot,mesh.count*4);
          mesh.count++;
        }
      }
    }
    this.count=0;
    for(const {mesh} of Object.values(this.batches)){
      this.count+=mesh.count;mesh.visible=mesh.count>0;
      for(const a of [mesh.instanceMatrix,mesh.instanceColor,mesh.geometry.attributes.slot])if(a){a.clearUpdateRanges();a.addUpdateRange(0,mesh.count*a.itemSize);a.needsUpdate=true;}
    }
  }
}
