import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { buildFerry } from '../ferry.js';
import { pbr, MAT } from './materials.js';

// Cada vértice diz de que é feito: assim um veículo inteiro sai em uma única chamada de desenho.
const P={paint:0,glass:1,rubber:2,rim:3,plastic:4,head:5,tail:6,chrome:7,sign:8,plate:9,cabin:10,cloth:11,skin:12};

function strip(g){const n=g.index?g.toNonIndexed():g;for(const k of Object.keys(n.attributes))if(k!=='position'&&k!=='normal')n.deleteAttribute(k);return n;}
class Kit{
  // simple: o mesmo modelo com menos faces, para quem está longe
  constructor(simple=false){this.list=[];this.simple=simple;}
  add(geometry,part,color='#fff'){
    const g=strip(geometry),n=g.attributes.position.count,c=new THREE.Color(color),col=new Float32Array(n*3),kind=new Float32Array(n).fill(part);
    for(let i=0;i<n;i++)c.toArray(col,i*3);
    g.setAttribute('color',new THREE.BufferAttribute(col,3));g.setAttribute('kind',new THREE.BufferAttribute(kind,1));this.list.push(g);return this;
  }
  box(x,y,z,w,h,d,part,color,r=.18){return this.add((this.simple?new THREE.BoxGeometry(w,h,d):new RoundedBoxGeometry(w,h,d,1,Math.min(r,w*.45,h*.45,d*.45))).translate(x,y,z),part,color);}
  tube(a,b,r,part,color,r2=r){
    const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),L=A.distanceTo(B),g=new THREE.CylinderGeometry(r2,r,L,this.simple?4:9);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),B.clone().sub(A).normalize())).translate((A.x+B.x)/2,(A.y+B.y)/2,(A.z+B.z)/2);
    return this.add(g,part,color);
  }
  limb(a,b,r,part,color){
    const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),g=new THREE.CapsuleGeometry(r,A.distanceTo(B),this.simple?1:3,this.simple?5:9);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),B.clone().sub(A).normalize())).translate((A.x+B.x)/2,(A.y+B.y)/2,(A.z+B.z)/2);
    return this.add(g,part,color);
  }
  ball(x,y,z,w,h,d,part,color){return this.add(new THREE.SphereGeometry(1,this.simple?8:16,this.simple?5:11).scale(w,h,d).translate(x,y,z),part,color);}
  wheel(x,z,r,w){
    const s=Math.sign(z)||1;
    if(this.simple)return this.add(new THREE.CylinderGeometry(r,r,w,10).rotateX(Math.PI/2).translate(x,r,z),P.rubber,'#101113').add(new THREE.CylinderGeometry(r*.6,r*.6,w+.06,8).rotateX(Math.PI/2).translate(x,r,z),P.rim,'#aeb1b4');
    this.add(new THREE.TorusGeometry(r*.80,r*.24,8,22).scale(1,1,w/(r*.48)).translate(x,r,z),P.rubber,'#101113');
    this.add(new THREE.CylinderGeometry(r*.66,r*.66,w*.7,20).rotateX(Math.PI/2).translate(x,r,z),P.plastic,'#0b0c0d');
    for(let i=0;i<5;i++)this.add(new THREE.BoxGeometry(r*.62,r*.2,.16).translate(r*.33,0,0).rotateZ(i*Math.PI*.4+.3).translate(x,r,z+s*w*.42),P.rim,'#c9ccd0');
    this.add(new THREE.TorusGeometry(r*.62,r*.06,6,22).translate(x,r,z+s*w*.42),P.rim,'#d6d9dc');
    this.add(new THREE.CylinderGeometry(r*.15,r*.15,.24,10).rotateX(Math.PI/2).translate(x,r,z+s*w*.44),P.rim,'#8f9396');
    return this;
  }
  done(){const g=mergeGeometries(this.list);this.list.forEach(a=>a.dispose());g.computeBoundingSphere();return g;}
}
// Perfil lateral extrudado com quina arredondada e lados abaulados.
function hull(points,width,bevel,shape,{arches=[],curve=6,simple=false}={}){
  if(simple)curve=3;
  const s=new THREE.Shape();
  s.moveTo(...points[0]);
  for(let i=1;i<points.length;i++){const p=points[i];p.length===4?s.quadraticCurveTo(...p):s.lineTo(...p);}
  for(const [x,y,r] of arches)s.absarc(x,y,r,0,Math.PI,false); // da frente para trás, por baixo
  s.closePath();
  const g=strip(new THREE.ExtrudeGeometry(s,{depth:width-bevel*2,bevelEnabled:true,bevelThickness:bevel,bevelSize:bevel*.8,bevelOffset:-bevel*.8,bevelSegments:simple?1:3,curveSegments:curve,steps:simple?1:4}));
  g.translate(0,0,-(width-bevel*2)/2);
  const p=g.attributes.position;
  for(let i=0;i<p.count;i++)p.setZ(i,p.getZ(i)*shape(p.getX(i),p.getY(i)));
  g.computeVertexNormals();return smooth(g,.62);
}
// Suaviza as normais de faces vizinhas e conserva os vincos.
function smooth(g,limit){
  const p=g.attributes.position,n=g.attributes.normal,groups=new Map(),a=new THREE.Vector3(),b=new THREE.Vector3(),out=new Float32Array(n.count*3);
  const key=i=>`${Math.round(p.getX(i)*60)},${Math.round(p.getY(i)*60)},${Math.round(p.getZ(i)*60)}`;
  for(let i=0;i<p.count;i++){const k=key(i);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(i);}
  for(const list of groups.values())for(const i of list){
    a.fromBufferAttribute(n,i);const sum=new THREE.Vector3();
    for(const j of list){b.fromBufferAttribute(n,j);if(a.dot(b)>limit)sum.add(b);}
    sum.normalize().toArray(out,i*3);
  }
  g.setAttribute('normal',new THREE.BufferAttribute(out,3));return g;
}

function sedan(color,{taxi,escola,viatura},simple){
  const k=new Kit(simple),plan=(x)=>1-.16*Math.pow(Math.min(1,Math.abs(x)/10.3),5);
  const body=hull([[-9.9,1.15],[-10.3,1.7],[-10.35,3.5],[-10.15,4.35,-9.7,4.42],[-6.9,4.62],[4.2,4.42],[8.6,3.95],[10.2,3.62,10.3,2.9],[10.25,1.6],[9.9,1.05],[8.35,1.05]],
    9.4,.62,(x,y)=>plan(x)*(y>3?1-.03*(y-3)*(y-3):1-.02*(3-y)),{arches:[[6.25,1.35,2.12],[-6.35,1.35,2.12]],curve:12,simple});
  k.add(body,P.paint,color);
  const roof=(x,y)=>1-.078*Math.max(0,y-4.3);
  k.add(hull([[-7.35,4.3],[-5.3,6.75],[-4.6,7.28,-3.2,7.36],[-.4,7.42],[1.3,7.36,1.9,6.95],[5.35,4.3]],8.5,.42,roof,{curve:8,simple}),P.glass,color);
  k.add(hull([[-5.05,7.02],[-4.5,7.42,-3.2,7.5],[-.4,7.56],[1.2,7.5,1.75,7.12]],6.75,.2,()=>1,{curve:8,simple}),P.paint,color);
  for(const s of [-1,1]){
    k.box(1.55,4.95,s*4.75,1.05,.72,.72,P.paint,color,.25);k.box(1.1,4.95,s*4.75,.1,.5,.5,P.chrome,'#fff',.04);
    k.box(-10.12,3.42,s*3.12,.62,.92,2.35,P.tail,'#ff2a1c',.22);k.box(9.72,3.18,s*3.18,1.0,.8,2.15,P.head,'#fff4d8',.28);
    k.box(9.98,1.75,s*3.3,.4,.5,1.1,P.head,'#ffdca0',.15);
    k.box(-.2,1.22,s*4.4,10.4,.46,.5,P.plastic,'#141618',.16);
    k.box(.35,3.86,s*4.78,.95,.2,.16,P.chrome,'#fff',.06);k.box(-3.0,3.86,s*4.72,.95,.2,.16,P.chrome,'#fff',.06);
    k.tube([-10.5,1.12,s*2.9],[-9.2,1.12,s*2.9],.26,P.chrome,'#fff');
    for(const x of [-6.35,6.25])k.wheel(x,s*3.95,1.62,1.3);
  }
  k.box(-10.25,1.65,0,.6,.95,8.0,P.plastic,'#17191c',.25);k.box(10.08,1.6,0,.6,.8,7.6,P.plastic,'#17191c',.25);
  k.box(10.18,2.62,0,.3,.72,3.7,P.plastic,'#0a0b0c',.1);k.box(10.32,2.62,0,.12,.1,3.4,P.chrome,'#fff',.04);
  k.box(-10.42,2.72,0,.16,.78,2.5,P.plate,'#fff',.05);k.box(-9.95,4.42,0,.5,.18,7.4,P.paint,color,.08);
  k.box(-.4,1.6,0,17,1,7,P.plastic,'#08090a',.3);
  // bancos e motorista aparecem pelo vidro
  k.tube([-5.9,7.2,1.2],[-7.1,9.1,1.2],.05,P.plastic,'#101113');
  if(taxi)k.box(-.9,8.15,0,1.5,1.15,4.2,P.sign,'#ffc53d',.2);
  if(escola)k.box(-.9,8.1,0,1.4,1.1,4.6,P.sign,'#ff6a4a',.2);
  if(viatura){k.box(-1,7.85,0,1.7,.5,6.4,P.plastic,'#121316',.15);k.box(-1,8.2,-1.9,1.5,.62,2.4,P.cabin,'#ff2a30',.2);k.box(-1,8.2,1.9,1.5,.62,2.4,P.cabin,'#2a5cff',.2);}
  return k.done();
}
function boxy(color,art,simple){
  const k=new Kit(simple),bus=art==='onibus',rail=art==='vlt',amb=art==='ambulancia';
  const len=rail?30:bus?24:21,w=rail?8.7:9.4,h=rail?9.4:bus?11.4:9.6,x0=-len/2,x1=len/2;
  const nose=rail?[[x1-3.4,h],[x1-.4,h-.6,x1-.1,h*.5]]:bus?[[x1-1,h],[x1-.1,h-.1,x1,h-1.2]]:[[x1-7.8,h],[x1-6.6,h,x1-5.6,h-1.2],[x1-2.9,4.9],[x1-.2,4.4,x1,3.2]];
  const arches=(rail?[]:[[x1-(bus?5.2:3.6),1.6,2.35],[x0+(bus?5.4:4.4),1.6,2.35]]);
  k.add(hull([[x0+.3,1.1],[x0,1.6],[x0,h-1],[x0,h,x0+1,h],...nose,[x1,1.7],[x1-.3,1.1]],w,.7,(x,y)=>1-.012*Math.max(0,y-4),{arches,curve:10,simple}),P.paint,color);
  const cab=rail||bus;
  for(const s of [-1,1]){
    const z=s*(w/2-.12)*(1-.012*3);
    if(cab)for(let x=x0+2.4;x<x1-3.2;x+=3.7){k.box(x+.6,h*.64,z,3.35,h*.33,.34,P.cabin,'#ffd9a0',.15);}
    else{k.box(x1-5.7,6.45,z+s*.02,3.1,2.5,.3,P.glass,'#fff',.14);k.box(-2.6,4.1,z,len*.62,.75,.3,P.paint,amb?'#d3262c':'#e9e6dc',.08);}
    if(cab)k.box(x1-2.1,h*.62,z,2.3,h*.36,.36,P.glass,'#fff',.15);
    if(amb){k.box(-4,6.9,z+s*.02,3.4,.9,.32,P.paint,'#d3262c',.06);k.box(-4,6.9,z+s*.03,.9,3.4,.32,P.paint,'#d3262c',.06);}
    if(rail)k.box(0,2.3,z,len-3,.6,.3,P.paint,'#f1efe8',.08);
    if(!rail)for(const [x] of arches)k.wheel(x,s*(w/2-.7),1.8,1.4);else for(const x of [-10,-6.5,6.5,10])k.wheel(x,s*2.9,1.2,.7);
    k.box(x0-.02,h*.3,s*(w*.4),.4,1.9,.9,P.tail,'#ff2a1c',.14);k.box(x1-(cab?.02:.5),cab?2.7:3.3,s*w*.34,.6,1,1.8,P.head,'#fff4d8',.2);
    k.box(x1-(cab?.4:4.4),cab?h*.72:6.1,s*(w/2+.55),.5,1.5,.9,P.plastic,'#101214',.18);
  }
  if(rail){k.box(x1-.75,h*.62,0,.5,h*.42,w*.78,P.glass,'#fff',.2);k.box(0,h+.2,0,len*.5,.6,w*.6,P.plastic,'#3b4046',.2);}
  else if(bus){k.box(x1-.18,h*.6,0,.5,h*.44,w*.88,P.glass,'#fff',.2);k.box(x1-.15,h-1.1,0,.5,1,w*.6,P.sign,'#ffb52e',.12);k.box(-3,h+.3,0,6,.8,5,P.plastic,'#b9bcbd',.25);k.box(x0+.02,h*.7,0,.3,h*.22,w*.7,P.glass,'#fff',.15);}
  else{
    k.add(new RoundedBoxGeometry(.3,4.3,w*.84,2,.12).rotateZ(.62).translate(x1-4.35,6.55,0),P.glass,'#fff');
    k.box(x0+.02,6.6,0,.3,2.6,w*.72,P.glass,'#fff',.12);
    if(amb)for(const s of [-1,1])k.box(3.2,h+.45,s*2.2,1.7,.8,2.8,P.cabin,s>0?'#ff2a30':'#ff5a3a',.22);
  }
  k.box(x0-.05,3.1,0,.18,.85,2.6,P.plate,'#fff',.05);k.box(x0-.05,1.7,0,.5,.9,w*.86,P.plastic,'#131518',.2);k.box(x1-.05,1.7,0,.5,.9,w*.86,P.plastic,'#131518',.2);
  k.box(0,1.5,0,len-2,1,w*.72,P.plastic,'#08090a',.3);
  return k.done();
}
function rider(k,shirt,seat){
  const hip=[-1.2,seat,0],neck=[.7,seat+3.5,0];
  k.limb(hip,neck,1.0,P.cloth,shirt);k.ball(1.15,seat+5.1,0,1.15,1.2,1.05,P.paint,'#e8e6de');k.ball(1.65,seat+5.05,0,.78,.55,.82,P.glass,'#fff');
  for(const s of [-1,1]){
    k.limb([.4,seat+2.9,s*1.05],[1.7,seat+1.5,s*1.75],.36,P.cloth,shirt);k.limb([1.7,seat+1.5,s*1.75],[3.3,seat+1.35,s*1.7],.3,P.skin,'#8a5a3c');
    k.limb([-1,seat,s*.75],[1.3,seat-.9,s*1.25],.52,P.cloth,'#2a3546');k.limb([1.3,seat-.9,s*1.25],[.2,seat-3,s*1.15],.4,P.cloth,'#2a3546');k.box(.5,seat-3.4,s*1.15,1.3,.5,.62,P.plastic,'#15161a',.2);
  }
}
function motorbike(color,bag){
  const k=new Kit();
  for(const x of [-4.7,4.8]){k.add(new THREE.TorusGeometry(1.75,.46,9,26).translate(x,2.15,0),P.rubber,'#101113');k.add(new THREE.TorusGeometry(1.4,.12,6,22).translate(x,2.15,0),P.rim,'#c9ccd0');
    for(let i=0;i<6;i++)k.tube([x,2.15,0],[x+1.4*Math.cos(i*1.047),2.15+1.4*Math.sin(i*1.047),0],.07,P.rim,'#c9ccd0');k.add(new THREE.CylinderGeometry(.75,.75,.5,14).rotateX(Math.PI/2).translate(x,2.15,0),P.chrome,'#fff');}
  k.box(0,2.6,0,3.1,2,1.6,P.plastic,'#25282c',.4);for(let i=0;i<4;i++)k.box(.1,2.1+i*.42,0,2.7,.14,1.95,P.chrome,'#fff',.05);
  k.ball(1.4,4.75,0,2.1,.95,1.05,P.paint,color);k.ball(-2.3,4.65,0,2.6,.42,.95,P.plastic,'#111214');k.box(-4.7,4.75,0,1.9,.55,1.05,P.paint,color,.22);
  for(const s of [-1,1]){k.tube([4.8,2.15,s*.55],[3.2,6.2,s*.55],.16,P.chrome,'#fff');k.tube([-4.7,2.15,s*.6],[-.8,2.4,s*.6],.2,P.plastic,'#202326');k.tube([3.1,6.3,0],[2.7,6.6,s*2],.13,P.plastic,'#111');k.tube([2.7,6.6,s*1.7],[2.5,7.4,s*2],.05,P.plastic,'#111');k.box(2.5,7.5,s*2.1,.12,.5,.75,P.chrome,'#fff',.05);}
  k.tube([.8,1.6,1.1],[-5.2,2.2,1.25],.3,P.chrome,'#fff',.36);
  k.ball(4.0,5.6,0,.62,.66,.7,P.head,'#fff4d8');k.box(3.7,6.3,0,.5,.8,1.3,P.paint,color,.2);k.box(4.8,4.2,0,2.2,.16,.7,P.paint,color,.08);
  k.box(-5.75,4.75,0,.4,.5,1.2,P.tail,'#ff2a1c',.12);k.box(-5.9,3.7,0,.1,.75,1.2,P.plate,'#fff',.03);
  if(bag)k.box(-4.0,7.1,0,3.9,3.9,3.9,P.paint,typeof bag==='string'?bag:color,.3);
  rider(k,bag?(typeof bag==='string'?bag:color):'#3b5568',5.0);return k.done();
}
function bicycle(color,bag){
  const k=new Kit();
  for(const x of [-4.1,4.1]){k.add(new THREE.TorusGeometry(2,.17,7,28).translate(x,2.15,0),P.rubber,'#101113');k.add(new THREE.TorusGeometry(1.8,.07,5,24).translate(x,2.15,0),P.rim,'#d6d9dc');for(let i=0;i<10;i++)k.tube([x,2.15,0],[x+1.8*Math.cos(i*.628),2.15+1.8*Math.sin(i*.628),0],.025,P.rim,'#c9ccd0');}
  const A=[-4.1,2.15,0],B=[-.3,2.1,0],C=[-1.5,5.2,0],D=[2.9,5.5,0],E=[4.1,2.15,0];
  for(const [a,b] of [[A,B],[A,C],[B,C],[B,D],[C,D],[D,E]])k.tube(a,b,.16,P.paint,color);
  k.tube(C,[-1.7,6,0],.12,P.chrome,'#fff');k.ball(-1.7,6.1,0,1,.24,.5,P.plastic,'#111');k.tube([2.8,6.3,-1.6],[2.8,6.3,1.6],.12,P.plastic,'#111');k.tube(D,[2.8,6.3,0],.13,P.chrome,'#fff');
  k.box(3.3,5.9,0,.4,.45,.5,P.head,'#fff4d8',.12);k.box(-2.3,5.3,0,.2,.4,.4,P.tail,'#ff2a1c',.06);
  if(bag)k.box(-2.6,9.1,0,2.8,3.7,3.5,P.paint,typeof bag==='string'?bag:color,.3);
  rider(k,'#d8d2c4',6.2);return k.done();
}
function helicopter(color){
  const k=new Kit();
  k.ball(2.2,5,0,5.6,3.25,3.3,P.paint,color);k.ball(4.2,5.5,0,3.9,2.5,2.75,P.glass,'#fff');
  k.tube([-1.5,5.8,0],[-12.5,6.6,0],1.25,P.paint,color,.45);k.box(-12.2,8,0,1.7,4,.35,P.paint,color,.15);k.box(-10.6,6.5,0,1.4,.2,4.6,P.paint,color,.08);
  k.box(.6,8.4,0,4.2,1.7,2.2,P.paint,color,.5);k.tube([1,8.8,0],[1,10.2,0],.28,P.chrome,'#fff');
  for(const s of [-1,1]){k.tube([-3.6,.7,s*3.2],[6.2,.7,s*3.2],.24,P.chrome,'#fff');for(const x of [-1,3.6])k.tube([x,.8,s*3.2],[x,3,s*1.9],.2,P.chrome,'#fff');k.box(1.4,4.4,s*3.05,2.6,.5,.3,P.paint,'#f1ead8',.08);}
  k.ball(-12.9,7.2,.4,.25,.25,.25,P.tail,'#ff2a1c');k.ball(6.9,3.2,0,.5,.4,.5,P.head,'#fff4d8');
  k.add(new THREE.CylinderGeometry(1.7,1.7,.08,20).rotateX(Math.PI/2).translate(-12.6,6.9,.45),P.glass,'#fff');
  return k.done();
}
function ferry(color){
  const k=new Kit();
  buildFerry(null,color,(g,shape,x,y,z,w,h,d,c)=>{
    if(shape.type==='BoxGeometry')k.box(x,y,z,w,h,d,/^#(3|2|4)/.test(c)?P.cabin:P.paint,/^#(3|2|4)/.test(c)?'#ffcf96':c,.2);
    else k.add(shape.clone().scale(w,h,d).translate(x,y,z),P.paint,c);
  });
  return k.done();
}

const BODY=`
  int kind=int(vKind+.5);vec3 o=vObj;vec3 V=normalize(cameraPosition-vWP);
  roughnessFactor=.85;
  if(uPbr<1.){if(kind==1)diffuseColor.rgb=vec3(.045,.10,.12);if(kind==10)diffuseColor.rgb*=.4;
    if(kind==5||kind==6||kind==8)glow=diffuseColor.rgb*.35;}
  else{
    float grime=cloud(o.xz*.05+o.y*.04).g,fine=cloud(o.xy*.23+o.z*.17).b;
    if(kind==0){
      diffuseColor.rgb*=.72;roughnessFactor=.26+.12*grime;metalnessFactor=.12;
      if(uDetail>0.){
        // vãos das portas, capô e porta-malas, no lugar em que ficam num carro de verdade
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
        // desembaçador do vidro traseiro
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
`;
const materials=new Map();
function paint(detail,ghost){
  const key=detail+':'+ghost;
  if(!materials.has(key)){
    const flags={uBrake:{value:0},uPower:{value:1},uSiren:{value:0},uDetail:{value:detail?1:0}};
    const m=pbr('veiculo',{vertexColors:true,transparent:ghost,depthWrite:!ghost},{uniforms:flags,
      vertexPars:'attribute float kind;varying float vKind;varying vec3 vObj,vObjN;',vertex:'vKind=kind;vObj=position;vObjN=normal;',
      pars:'uniform float uBrake,uPower,uDetail,uSiren;varying float vKind;varying vec3 vObj,vObjN;',body:BODY});
    m.userData.flags=flags;materials.set(key,m);
  }
  return materials.get(key);
}
const shapes=new Map();
export function realVehicle(spr,police,ghost,simple=false){
  const art=police?'viatura':spr.art,key=[art,spr.body,spr.bag,simple].join(':');
  if(!shapes.has(key))shapes.set(key,
    ['car','taxi','escola','viatura'].includes(art)?sedan(spr.body,{[art]:true},simple):art==='moto'?motorbike(spr.body,spr.bag):art==='bike'?bicycle(spr.body,spr.bag):
    art==='helicoptero'?helicopter(spr.body):art==='barca'?ferry(spr.body):boxy(spr.body,art,simple));
  const group=new THREE.Group(),detail=['car','taxi','escola','viatura'].includes(art);
  // freio e faróis variam por carro: cada um tem o seu material, com o mesmo programa
  const base=paint(detail,ghost),material=base.clone();
  material.onBeforeCompile=(shader,r)=>{base.onBeforeCompile(shader,r);Object.assign(shader.uniforms,material.userData.flags);};
  material.customProgramCacheKey=()=>'real:veiculo';material.defines={...base.defines};
  material.userData.flags={uBrake:{value:0},uPower:{value:1},uSiren:{value:0},uDetail:{value:detail?1:0}};
  const shell=new THREE.Mesh(shapes.get(key),material);shell.castShadow=shell.receiveShadow=true;group.add(shell);
  group.userData.flags=material.userData.flags;group.userData.shell=shell;
  if(art==='taxi')group.add(label('TÁXI',['#ffc53d','#1b120a']));
  if(art==='escola')group.add(label('ESCOLA',['#ff6a4a','#fff6e6']));
  if(art==='helicoptero'){
    const k=new Kit();for(let i=0;i<4;i++)k.add(new RoundedBoxGeometry(15,.1,.85,1,.04).translate(8,0,0).rotateY(i*Math.PI/2),P.plastic,'#16181b');
    const rotor=new THREE.Mesh(k.done(),material);rotor.name='rotor';rotor.position.set(1,10.2,0);group.add(rotor);
  }
  return group;
}

// Texto do luminoso do teto, dos dois lados.
const labels=new Map();
function label(text,ink){
  if(!labels.has(text)){
    const c=document.createElement('canvas');c.width=256;c.height=72;const g=c.getContext('2d');g.fillStyle=ink[0];g.fillRect(0,0,256,72);
    g.font='900 56px Arial';g.textAlign='center';g.textBaseline='middle';g.fillStyle=ink[1];g.fillText(text,128,39,236);
    const map=new THREE.CanvasTexture(c);map.colorSpace=THREE.SRGBColorSpace;
    labels.set(text,pbr('luminoso',{map,roughness:.4},{body:'glow=diffuseColor.rgb*mix(uDusk*.4,1.25,uNight);diffuseColor.rgb*=.5;'}));
  }
  const g=new THREE.Group();
  for(const s of [-1,1]){const m=new THREE.Mesh(new THREE.PlaneGeometry(3.7,.95),labels.get(text));m.rotation.y=s*Math.PI/2;m.position.set(-.9+s*.77,8.15,0);g.add(m);}
  return g;
}

const personShape=new Map();
export function realPerson(){
  const make=(key,build)=>{if(!personShape.has(key)){const k=new Kit();build(k);personShape.set(key,k.done());}return personShape.get(key);};
  const m=paint(false,false),g=new THREE.Group();
  const leg=make('leg',k=>{k.limb([0,-.3,0],[0,-1.7,.05],.52,P.cloth,'#2b3646');k.limb([0,-1.9,.05],[0,-3.1,-.05],.4,P.cloth,'#2b3646');k.box(0,-3.55,.28,.75,.45,1.35,P.plastic,'#1a1a1c',.2);});
  const arm=make('arm',k=>{k.limb([0,0,0],[.12,-1.2,0],.36,P.cloth,'#fff');k.limb([.12,-1.4,0],[.12,-2.4,.2],.27,P.skin,'#9a6a49');});
  const torso=make('torso',k=>{k.add(new THREE.CapsuleGeometry(1.0,1.6,4,12).scale(1.12,1,.72).translate(0,5.05,0),P.cloth,'#fff');});
  const skin=make('skin',k=>{k.ball(0,7.55,0,.78,.95,.84,P.skin,'#a5714e');k.tube([0,6.4,0],[0,7,0],.34,P.skin,'#a5714e');});
  const hair=make('hair',k=>{k.ball(0,7.85,-.12,.86,.86,.9,P.cloth,'#fff');});
  // camisa e cabelo usam a cor do jogo, por instância
  const tinted=()=>{const t=m.clone();t.onBeforeCompile=m.onBeforeCompile;t.customProgramCacheKey=()=>'real:veiculo';t.defines={...m.defines};return t;};
  const shirt=tinted(),crown=tinted();
  const part=(geo,mat,x,y)=>{const o=new THREE.Mesh(geo,mat);o.position.set(x,y,0);o.castShadow=o.receiveShadow=true;g.add(o);return o;};
  g.userData={legs:[part(leg,m,-.55,4.0),part(leg,m,.55,4.0)],arms:[part(arm,shirt,-1.35,6.1),part(arm,shirt,1.35,6.1)],shirt,crown,real:true};
  part(torso,shirt,0,0);part(skin,m,0,0);part(hair,crown,0,0);return g;
}
export function poseReal(g,shirt,hair,anim,wave){
  const {legs,arms}=g.userData,s=Math.sin(anim*2.4);
  legs[0].rotation.x=.55*s;legs[1].rotation.x=-.55*s;arms[0].rotation.x=-.45*s;arms[1].rotation.x=.45*s;
  arms[1].rotation.z=wave?2.6+.3*Math.sin(anim*3):.06;arms[0].rotation.z=-.06;
  g.userData.shirt.color.set(shirt);g.userData.crown.color.set(hair);
}
