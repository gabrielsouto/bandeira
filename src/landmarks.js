import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Cada modelo usa eixos com +z voltado para a rua e +x ao longo da fachada.
function frontage(stop) {
  const dx = stop.x - stop.addressPoint[0], dz = stop.z - stop.addressPoint[1];
  const length = Math.hypot(dx, dz), nx = dx / length, nz = dz / length;
  return {
    angle: Math.atan2(nx, nz),
    project([x,z]) {
      x -= stop.x; z -= stop.z;
      return [x*nz-z*nx, x*nx+z*nz];
    }
  };
}

function frontBounds(building, frame) {
  const points = building.points.map(p => frame.project(p));
  const xs = points.map(p => p[0]), zs = points.map(p => p[1]);
  return {left:Math.min(...xs),right:Math.max(...xs),front:Math.max(...zs),back:Math.min(...zs)};
}

function locateHouse(buildings, frame, midpoint) {
  let result = null, best = Infinity;
  for (const [index,building] of buildings.entries()) {
    const b = frontBounds(building, frame);
    const cx = (b.left+b.right)/2;
    const width = b.right-b.left, depth = b.front-b.back;
    if (width<6 || width>16 || depth<9 || depth>29 || b.front > -7 || b.front < -25) continue;
    const score = Math.abs(cx-midpoint);
    if (score < 3.2 && score < best) { best=score;result={index,b}; }
  }
  return result;
}

function pensiLayout(data) {
  const stop = data.stops.find(s=>s.street==='Rua Ibituruna');
  if (!stop) return null;
  const frame = frontage(stop);
  const houses = [3.1,31.1].map((center,i)=>{
    const existing = locateHouse(data.buildings,frame,center);
    // O segundo casarão fica no lado de numeração crescente, perto do nº 35.
    return existing || {index:-1,b:{left:center-5.1,right:center+5.1,front:i?-18.7:-17.7,back:-35.2}};
  });
  return {stop,frame,houses};
}

export function replacedBuildings(data) {
  const layout = pensiLayout(data);
  return new Set(layout ? layout.houses.map(h=>h.index).filter(index=>index>=0) : []);
}

// Detalhes opacos compartilham uma geometria e uma chamada de desenho por marco.
function modelParts() {
  const parts = [];
  function add(geometry, tint) {
    const g=geometry.index ? geometry.toNonIndexed() : geometry;
    if(g!==geometry)geometry.dispose();
    g.deleteAttribute('uv');g.computeVertexNormals();
    const color=new THREE.Color(tint), n=g.attributes.position.count, rgb=new Float32Array(n*3);
    for(let i=0;i<n;i++)color.toArray(rgb,3*i);
    g.setAttribute('color',new THREE.BufferAttribute(rgb,3));parts.push(g);
  }
  function box(x,y,z,w,h,d,color) {
    add(new THREE.BoxGeometry(w,h,d).translate(x,y,z),color);
  }
  function face(a,b,c,color) {
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute([...a,...b,...c],3));
    add(geo,color);
  }
  return {box,face,finish() {
    const geo=mergeGeometries(parts);parts.forEach(g=>g.dispose());
    const mesh=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}));
    mesh.castShadow=true;mesh.receiveShadow=true;return mesh;
  }};
}

function hipRoof(parts,b,eave,rise,color) {
  const {left:l,right:r,front:f,back:k}=b,mid=(l+r)/2;
  const inset=Math.min((r-l)*.48,(f-k)*.41);
  const a=[l,eave,f],c=[r,eave,f],d=[r,eave,k],e=[l,eave,k];
  const h=[mid,eave+rise,f-inset],j=[mid,eave+rise,k+inset];
  for(const [v1,v2,v3] of [[a,c,h],[c,d,j],[c,j,h],[d,e,j],[e,a,h],[e,h,j]])parts.face(v1,v2,v3,color);
}

function colonialHouse(parts,b) {
  const {left,right,front,back}=b,width=right-left,mid=(right+left)/2;
  const pale='#e7e0d3', trim='#f6efdf',iron='#404847',glass='#56696c';
  const box=parts.box;
  box(mid,3.8,(front+back)/2,width,7.6,front-back,pale);
  hipRoof(parts,b,7.6,1.7,'#a95e3a');
  box(mid,7.53,front,width+.44,.3,.55,trim);
  box(mid,3.65,front,width+.16,.24,.28,trim);
  for(const edge of [left+.18,right-.18])box(edge,3.7,front+.09,.32,7.3,.24,trim);
  const count=3;
  for(let i=0;i<count;i++) {
    const x=left+(i+.5)*width/count;
    for(const y of [1.82,5.68]) {
      box(x,y,front+.1,1.65,2.27,.18,trim);
      box(x,y,front+.21,1.26,1.98,.12,glass);
      box(x,y,front+.29,.08,2,.04,trim);box(x,y+.32,front+.29,1.23,.085,.04,trim);
    }
    box(x,4.5,front+.35,1.85,.14,.72,trim);box(x,5.18,front+.7,1.85,.08,.07,iron);
    for(let k=-3;k<=3;k++)box(x+k*.26,4.84,front+.7,.045,.67,.05,iron);
  }
}

function entranceScreen(parts,left,right,z) {
  const width=right-left,center=(right+left)/2,yellow='#f7bc17',steel='#373c37',box=parts.box;
  const top=7.65, opening=width*.49, doorHeight=2.85;
  // Painel com vazios reais na entrada e entre as lâminas.
  for(let i=0;i<=48;i++) {
    const x=left+width*i/48;
    const bottom=Math.abs(x-center)<opening/2?doorHeight:.24;
    box(x,(bottom+top)/2,z,.055,top-bottom,.10,yellow);
  }
  for(let row=0;row<=40;row++){
    const y=.24+(top-.24)*row/40;
    if(y>=doorHeight)box(center,y,z,width,.047,.095,yellow);
    else for(const side of [-1,1])box(center+side*(width+opening)/4,y,z,(width-opening)/2,.047,.095,yellow);
  }
  for(let i=0;i<=8;i++) {
    const x=left+width*i/8, bottom=Math.abs(x-center)<opening/2-.02?doorHeight:0;
    box(x,(bottom+top)/2,z,.115,top-bottom,.17,yellow);
  }
  for(const y of [3.06,5.35,top])box(center,y,z,width,.14,.18,yellow);
  for(let i=0;i<4;i++){
    const x=left+width*(i+.23)/4, y=i%2?6.9:5.3;
    parts.face([x,y,z+.10],[x+width*.15,y-1.65,z+.10],[x,y-1.65,z+.10],yellow);
  }
  // Pérgola no pátio, com a mesma modulação da estrutura frontal.
  for(let i=0;i<=12;i++)box(left+width*i/12,3.15,z-2.4,.09,.13,4.9,steel);
  for(const end of [left+.15,right-.15]){
    box(end,1.55,z-4.8,.12,3.1,.12,steel);box(end,1.55,z,.12,3.1,.12,steel);
  }
  for(const side of [-1,1]) {
    const x=center+side*(opening/2+1.0);
    box(x,.24,z+2.7,2,.48,1.3,yellow);box(x,.56,z+2.4,1.55,.19,.94,'#846243');
  }
}

function putModel(scene,mesh,stop,frame,name) {
  mesh.name=name;mesh.userData.keep=true;mesh.rotation.y=frame.angle;mesh.position.set(stop.x,0,stop.z);scene.add(mesh);
}

export function applyLandmarks(scene,data,addObstacle) {
  const campus=pensiLayout(data);
  if(campus) {
    const parts=modelParts(),[first,second]=campus.houses.map(h=>h.b);
    colonialHouse(parts,first);colonialHouse(parts,second);
    entranceScreen(parts,first.right,second.left,Math.max(first.front,second.front)+.12);
    putModel(scene,parts.finish(),campus.stop,campus.frame,'Pensi · Ibituruna');
    const sin=Math.sin(campus.frame.angle),cos=Math.cos(campus.frame.angle);
    function obstacle(left,right,back,front){
      addObstacle([[[left,back],[right,back],[right,front],[left,front]].map(([x,z])=>
        [campus.stop.x+x*cos+z*sin,campus.stop.z-x*sin+z*cos])]);
    }
    for(const b of [first,second])obstacle(b.left,b.right,b.back,b.front);
    const front=Math.max(first.front,second.front)+.12;
    const gap=(second.left-first.right)*.255;
    obstacle(first.right,first.right+gap,front-.1,front+.1);
    obstacle(second.left-gap,second.left,front-.1,front+.1);
  }
  const iam=data.stops.find(s=>s.street==='Rua Campos Sales');
  if(!iam)return;
  const frame=frontage(iam),parts=modelParts();let count=0;
  for(const building of data.buildings) {
    const b=frontBounds(building,frame),cx=(b.left+b.right)/2,cz=(b.front+b.back)/2;
    // Dois corpos escolares com telhas cerâmicas no mosaico IPP 2024.
    if(Math.min(Math.abs(cx+4),Math.abs(cx+15.3))>2.25 || Math.abs(cz+23.4)>4 || b.right-b.left>14)continue;
    hipRoof(parts,b,building.height+.06,2.05,'#a35f3f');count++;
  }
  if(count)putModel(scene,parts.finish(),iam,frame,'Instituto Agostinho Moreira · coberturas');
}
