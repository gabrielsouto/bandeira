import * as THREE from 'three';
import { applyLandmarks, replacedBuildings } from './landmarks.js';
import { sign } from './town.js';

function canvasTexture(canvas, dynamic) {
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.magFilter = THREE.LinearFilter;
  map.minFilter = dynamic ? THREE.LinearFilter : THREE.LinearMipmapLinearFilter;
  map.generateMipmaps = !dynamic;
  map.anisotropy = dynamic ? 1 : 4;
  return map;
}

const vertexId = 'attribute float buildingId; varying float id;';
const fragmentId = `varying float id; uniform vec4 hiddenIds;
  bool hidden(){return any(lessThan(abs(vec4(id)-hiddenIds),vec4(0.25)));}`;

function paintedMaterial(atlas, frame, hiddenIds) {
  const uniforms = {
    hiddenIds,
    atlas: {value:canvasTexture(atlas, false)},
    localFrame: {value:canvasTexture(frame, true)},
    dimensions: {value:new THREE.Vector2(atlas.width, atlas.height)},
    region: {value:new THREE.Vector4(0, 0, 1, 1)},
    darkness: {value:0},
    outsideWater: {value:0}
  };
  const material = new THREE.ShaderMaterial({
    uniforms, side:THREE.DoubleSide,
    vertexShader:vertexId + `varying vec2 world;
      void main(){
        id=buildingId;
        vec4 p=modelMatrix*vec4(position,1.);
        world=p.xz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,
    fragmentShader:fragmentId + `uniform sampler2D atlas,localFrame;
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
      }`
  });
  material.defaultAttributeValues.buildingId = [0];
  return material;
}

function containsPoint(x, z, ring) {
  let inside = false;
  for(let i=0,j=ring.length-1; i<ring.length; j=i++){
    const [ax,az]=ring[i], [bx,bz]=ring[j];
    if((az>z)!==(bz>z) && x<(bx-ax)*(z-az)/(bz-az)+ax) inside=!inside;
  }
  return inside;
}

function buildingGeometry(city, omitted) {
  const walls=[], colors=[], wallUV=[], wallIds=[], roofs=[], roofIds=[];
  const bins=new Map(), cell=32;
  const neutral=['#eed5ad','#dcac90','#aac3b5','#d9c9ad','#dca488','#a7bec6','#e5d8bc','#c3baac'].map(c=>new THREE.Color(c));
  const sx=x=>(x-city.originX)*city.geoScale;
  const sz=z=>(z-city.originZ)*city.geoScale;

  city.geo.buildings.forEach((building,index)=>{
    const pts=building.points;
    if(pts.length<3)return;
    const id=index+1, h=building.height*city.geoScale;
    const xs=pts.map(p=>p[0]),zs=pts.map(p=>p[1]);
    const holes=building.holes||[];
    const b={id,pts,holes,h,replaced:omitted.has(index)};
    for(let ix=Math.floor(Math.min(...xs)/cell);ix<=Math.floor(Math.max(...xs)/cell);ix++){
      for(let iz=Math.floor(Math.min(...zs)/cell);iz<=Math.floor(Math.max(...zs)/cell);iz++){
        const key=ix+','+iz;
        if(!bins.has(key)) bins.set(key,[]);
        bins.get(key).push(b);
      }
    }
    if(b.replaced)return;
    const tint=neutral[index%neutral.length];
    for(const ring of [pts,...holes])for(let i=0;i<ring.length;i++){
      const [ax,az]=ring[i], [bx,bz]=ring[(i+1)%ring.length];
      const length=Math.hypot(ax-bx,az-bz);
      if(length<.05)continue;
      const direction=.84+.14*Math.abs((bx-ax)/length);
      const corners=[[sx(ax),0,sz(az),0,0],[sx(bx),0,sz(bz),length,0],
        [sx(bx),h,sz(bz),length,building.height],[sx(ax),h,sz(az),0,building.height]];
      for(const j of [0,1,2,0,2,3]){
        const [x,y,z,u,v]=corners[j];walls.push(x,y,z);wallUV.push(u,v);
        wallIds.push(id);colors.push(tint.r*direction,tint.g*direction,tint.b*direction);
      }
    }
    const vectorRing=ring=>ring.map(([x,z])=>new THREE.Vector2(x,z));
    const vertices=pts.concat(...holes);
    for(const tri of THREE.ShapeUtils.triangulateShape(vectorRing(pts),holes.map(vectorRing))){
      for(const j of tri){
        roofs.push(sx(vertices[j][0]),h,sz(vertices[j][1]));roofIds.push(id);
      }
    }
  });

  function geometry(position,ids){
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(position,3));
    g.setAttribute('buildingId',new THREE.Float32BufferAttribute(ids,1));
    g.computeBoundingSphere();
    return g;
  }
  const wallGeometry=geometry(walls,wallIds);
  wallGeometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  wallGeometry.setAttribute('uv',new THREE.Float32BufferAttribute(wallUV,2));
  function at(x,z){
    const u=x/city.geoScale+city.originX, v=z/city.geoScale+city.originZ;
    const list=bins.get(Math.floor(u/cell)+','+Math.floor(v/cell));
    let highest=null;
    if(list)for(const b of list)if((!highest||highest.h<b.h)&&containsPoint(u,v,b.pts)&&!b.holes.some(h=>containsPoint(u,v,h)))highest=b;
    return highest;
  }
  return {walls:wallGeometry, roofs:geometry(roofs,roofIds), at};
}

function roadsideTrees(group, sites) {
  if(!sites?.length)return;
  const timber=new THREE.MeshLambertMaterial({color:'#846a50'});
  const foliage=new THREE.MeshLambertMaterial({flatShading:true});
  const stems=new THREE.InstancedMesh(new THREE.CylinderGeometry(.20,.31,1,7),timber,sites.length);
  const crowns=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),foliage,sites.length);
  const pose=new THREE.Object3D();
  const greens=['#577955','#68814f','#537458','#6b8759'].map(c=>new THREE.Color(c));
  sites.forEach(([x,z],i)=>{
    const h=5.1+(i%7)*.55, r=h*.37;
    pose.position.set(x,h*.34,z);pose.rotation.y=i;pose.scale.set(1,h*.68,1);
    pose.updateMatrix();stems.setMatrixAt(i,pose.matrix);
    pose.position.y=h*.78;pose.scale.set(r,h*.34,r*.92);
    pose.updateMatrix();crowns.setMatrixAt(i,pose.matrix);crowns.setColorAt(i,greens[i%greens.length]);
  });
  stems.castShadow=crowns.castShadow=true;
  group.add(stems,crowns);
}

function raisedSidewalks(city,scene,painted){
  const top=[],edges=[],height=.16*city.geoScale;
  for(const rings of city.geo.sidewalks){
    const loops=rings.map(r=>r.map(([x,z])=>{
      const p=city.project(x,z);return new THREE.Vector2(p.x,p.y);
    }));
    const vertices=loops.flat();
    for(const tri of THREE.ShapeUtils.triangulateShape(loops[0],loops.slice(1)))
      for(const idx of tri){const p=vertices[idx];top.push(p.x,height,p.y);}
    for(const loop of loops)for(let i=0;i<loop.length;i++){
      const a=loop[i],b=loop[(i+1)%loop.length];
      edges.push(a.x,0,a.y,b.x,0,b.y,b.x,height,b.y,a.x,0,a.y,b.x,height,b.y,a.x,height,a.y);
    }
  }
  function mesh(vertices,material){
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
    const m=new THREE.Mesh(g,material);scene.add(m);return m;
  }
  const surface=mesh(top,painted);
  const edge=mesh(edges,new THREE.MeshLambertMaterial({color:'#a69a81',side:THREE.DoubleSide}));
  edge.geometry.computeVertexNormals();
  return surface;
}

function roadMarkings(scene,graph){
  const vertices=[],colors=[];
  const white=new THREE.Color('#dcd9c8'),yellow=new THREE.Color('#ebc463');
  graph.markings((x,z,dx,dz,start,end,left,right,center)=>{
    const tint=center?yellow:white,corners=[[start,left],[end,left],[end,right],[start,right]];
    for(const k of [0,1,2,0,2,3]){
      const [s,n]=corners[k];
      vertices.push(x+dx*s-dz*n,.12,z+dz*s+dx*n);colors.push(tint.r,tint.g,tint.b);
    }
  });
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  const material=new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide});
  g.computeVertexNormals();
  const mesh=new THREE.Mesh(g,material);mesh.userData={keep:true,roads:true};scene.add(mesh);
  return material;
}

function streetFurniture(group,city,geometry){
  const sites=city.geo.trees.slice(),streetSigns=new Set();
  const plaza=city.geo.parks.find(p=>p.name==='Praça Afonso Pena');
  if(plaza){
    const corner=plaza.points.reduce((best,p)=>p[1]>best[1]?p:best);
    sign(group,plaza.name,'#316b55',corner[0],corner[1],2.85);
  }
  const featured=new Set(['Rua Haddock Lobo','Rua Barão de Ubá','Rua Campos Sales','Rua Ibituruna','Rua Afonso Pena','Rua Doutor Satamini']);
  const graph=city.realGraph;
  const fixtures=[];
  for(const e of graph.edges){
    if(!e.road.name||e.from.arms<3||e.length<78)continue;
    const angle=e.angles[0],dx=Math.cos(angle),dz=Math.sin(angle);
    const offset=e.road.width/2+5,along=e.from.radius+17;
    const wx=e.from.x+dx*along-dz*offset,wz=e.from.y+dz*along+dx*offset;
    if(geometry.at(wx,wz)||city.tileAtPx(wx,wz)===city.T.ROAD)continue;
    const x=wx/city.geoScale+city.originX,z=wz/city.geoScale+city.originZ;
    if(featured.has(e.road.name)&&!streetSigns.has(e.road.name)){
      streetSigns.add(e.road.name);
      sign(group,e.road.name,'#205677',x,z,3.05);
    }else if(!sites.some(p=>Math.hypot(p[0]-x,p[1]-z)<12)) sites.push([x,z]);
    if(e.road.oneway||e.from.id<e.to.id)for(let s=52;s<e.length-14;s+=135){
      const at=graph.pointAt(e,s);
      const extra=(e.road.oneway?Math.min(e.road.width/2,7):e.road.width/4)+4.4;
      const wx=at.x-Math.sin(at.a)*extra,wz=at.y+Math.cos(at.a)*extra;
      if(!geometry.at(wx,wz)&&city.tileAtPx(wx,wz)!==city.T.ROAD)
        fixtures.push([wx/city.geoScale+city.originX,wz/city.geoScale+city.originZ,at.a]);
    }
  }
  roadsideTrees(group,sites);
  const pose=new THREE.Object3D();
  function batch(w,h,d,y,inset,tint){
    const objects=new THREE.InstancedMesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:tint}),fixtures.length);
    fixtures.forEach(([x,z,a],i)=>{
      pose.rotation.y=-a;pose.position.set(x+Math.sin(a)*inset,y,z-Math.cos(a)*inset);
      pose.updateMatrix();objects.setMatrixAt(i,pose.matrix);
    });
    objects.castShadow=true;group.add(objects);
  }
  batch(.14,5.8,.14,2.9,0,'#59665f');
  batch(.12,.12,1.45,5.77,.66,'#64706b');
  batch(.45,.16,.77,5.7,1.35,'#d9cfb2');
  return fixtures;
}

export function makeCity(scene, city, atlas, frame, lamps) {
  const hiddenIds={value:new THREE.Vector4(-1,-1,-1,-1)};
  const painted=paintedMaterial(atlas,frame,hiddenIds), uniforms=painted.uniforms;
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(atlas.width+14000,atlas.height+14000).rotateX(-Math.PI/2),painted);
  ground.position.set(atlas.width/2,0,atlas.height/2);scene.add(ground);
  const shade=new THREE.ShadowMaterial({color:0x292e30,opacity:.29,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
  const shadowGround=new THREE.Mesh(ground.geometry,shade);
  shadowGround.position.copy(ground.position);shadowGround.receiveShadow=true;scene.add(shadowGround);

  const sidewalks=raisedSidewalks(city,scene,painted);
  const markings=roadMarkings(scene,city.realGraph);
  const sidewalkShadow=new THREE.Mesh(sidewalks.geometry,shade);
  sidewalkShadow.receiveShadow=true;scene.add(sidewalkShadow);

  // Roof markings and helipads use the same projection as the ground map.
  const geometry=buildingGeometry(city,replacedBuildings(city.geo));
  const roofs=new THREE.Mesh(geometry.roofs,painted);
  roofs.castShadow=true;scene.add(roofs);
  const wallsMaterial=new THREE.ShaderMaterial({
    uniforms:{hiddenIds,darkness:uniforms.darkness},side:THREE.DoubleSide,vertexColors:true,
    vertexShader:vertexId+`varying vec3 tint;varying vec2 meters;
      void main(){id=buildingId;tint=color;meters=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:fragmentId+`uniform float darkness;varying vec3 tint;varying vec2 meters;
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
      }`
  });
  const walls=new THREE.Mesh(geometry.walls,wallsMaterial);
  walls.castShadow=true;scene.add(walls);
  const localGroup=new THREE.Group();
  localGroup.position.set(-city.originX*city.geoScale,0,-city.originZ*city.geoScale);
  localGroup.scale.setScalar(city.geoScale);scene.add(localGroup);
  const fixtures=streetFurniture(localGroup,city,geometry);
  applyLandmarks(localGroup,city.geo,city.addObstacle);

  let fw=frame.width,fh=frame.height,places=city.places.length;
  function sync(x,z,dark){
    if(fw!==frame.width||fh!==frame.height){
      uniforms.localFrame.value.dispose();uniforms.localFrame.value=canvasTexture(frame,true);
      fw=frame.width;fh=frame.height;
    }
    if(places!==city.places.length){
      places=city.places.length;uniforms.atlas.value.needsUpdate=true;
    }
    uniforms.localFrame.value.needsUpdate=true;
    uniforms.region.value.set(x,z,fw,fh);uniforms.darkness.value=dark;
    markings.color.setRGB(1-dark*.68,1-dark*.65,1-dark*.58);
    uniforms.outsideWater.value=typeof Veh!=='undefined' && Veh.job==='barcas'?1:0;
    shade.opacity=.29*(1-dark);shadowGround.visible=dark<.99;
  }
  function clearSight(x,z,eye,targetHeight=0,follow=false){
    const ids=[],dx=eye.x-x,dz=eye.z-z,dy=eye.y-targetHeight;
    for(let t=.06;t<=1;t+=.045){
      const b=geometry.at(x+dx*t,z+dz*t);
      if(!b||b.h<=targetHeight+dy*t)continue;
      // Fachadas específicas conservam a sua geometria: a câmera aproxima-se.
      if(follow || b.replaced || (!ids.includes(b.id)&&ids.length===4)){
        const safe=Math.max(.04,t-.07);
        eye.set(x+dx*safe,follow?eye.y:targetHeight+dy*safe,z+dz*safe);
        break;
      }
      if(!ids.includes(b.id))ids.push(b.id);
    }
    hiddenIds.value.set(ids[0]??-1,ids[1]??-1,ids[2]??-1,ids[3]??-1);
  }
  function height(x,z){
    const i=Math.floor(x/16),j=Math.floor(z/16);
    if(i<0||j<0||i>=city.W||j>=city.H)return 0;
    return geometry.at(x,z)?.h ?? city.heightMap?.[j*city.W+i] ?? 0;
  }
  return {sync,clearSight,height,fixtures};
}
