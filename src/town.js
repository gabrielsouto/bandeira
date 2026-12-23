import * as THREE from 'three';

function canvasTexture(canvas) {
  const tex=new THREE.CanvasTexture(canvas);
  tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=4;
  return tex;
}
function facade(index) {
  const canvas=document.createElement('canvas');canvas.width=128;canvas.height=128;
  const g=canvas.getContext('2d');
  const colors=['#ecd3ae','#e5ddcc','#d6b5a7','#bbcebf','#d6c5ae','#d9d7cc','#c1cad5','#e5be94'];
  g.fillStyle=colors[index];g.fillRect(0,0,128,128);
  for(let j=0;j<2;j++) for(let i=0;i<2;i++){
    const x=i*64+10,y=j*64+12;
    g.fillStyle='#acaaa0';g.fillRect(x-2,y-2,44,36);
    g.fillStyle=['#587680','#768e92','#506970'][(i+j+index)%3];g.fillRect(x,y,40,32);
    g.fillStyle='#9fada6';g.fillRect(x+19,y,2,32);
    g.fillStyle='#f2e2c6';g.fillRect(x-3,y+33,46,4);
    if((index+j)%3===0){g.fillStyle='#c3b8a6';g.fillRect(x+28,y+39,11,6);}
  }
  const tex=canvasTexture(canvas);tex.wrapS=tex.wrapT=THREE.RepeatWrapping;
  return new THREE.MeshLambertMaterial({map:tex,side:THREE.DoubleSide});
}

function buildings(scene,data) {
  const buckets=Array.from({length:9},()=>({p:[],uv:[]}));
  const materials=Array.from({length:8},(_,i)=>facade(i));
  materials.push(new THREE.MeshLambertMaterial({color:0xc3b9a7,side:THREE.DoubleSide}));
  function vertex(batch,x,h,z,u,v){batch.p.push(x,h,z);batch.uv.push(u,v);}
  for(const [idx,building] of data.entries()){
    let ring=building.points;
    if(ring.length>3&&ring[0][0]===ring.at(-1)[0]&&ring[0][1]===ring.at(-1)[1])ring=ring.slice(0,-1);
    if(ring.length<3)continue;
    const height=building.height||10, wall=buckets[idx%8], roof=buckets[8];
    for(let i=0;i<ring.length;i++){
      const a=ring[i],b=ring[(i+1)%ring.length],w=Math.max(.5,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/6)*.5),h=Math.max(.5,Math.round(height/3)*.5);
      const quad=[[...a,0,0,0],[...b,0,w,0],[...b,height,w,h],[...a,height,0,h]];
      for(const j of [0,2,1,0,3,2]){
        const [x,z,y,u,v]=quad[j];vertex(wall,x,y,z,u,v);
      }
    }
    for(const tri of THREE.ShapeUtils.triangulateShape(ring.map(([x,z])=>new THREE.Vector2(x,z)),[])){
      for(const j of tri){const [x,z]=ring[j];vertex(roof,x,height,z,0,0);}
    }
  }
  buckets.forEach((bucket,i)=>{
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(bucket.p,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(bucket.uv,2));geo.computeVertexNormals();
    const mesh=new THREE.Mesh(geo,materials[i]);mesh.castShadow=mesh.receiveShadow=true;scene.add(mesh);
  });
}

function ground(scene,data) {
  const points=data.roads.flatMap(r=>r.points);
  const xs=points.map(p=>p[0]),zs=points.map(p=>p[1]);
  const left=Math.min(...xs)-45,top=Math.min(...zs)-45,w=Math.max(...xs)-left+45,h=Math.max(...zs)-top+45;
  const canvas=document.createElement('canvas'),scale=Math.min(3,4096/Math.max(w,h));
  canvas.width=Math.ceil(w*scale);canvas.height=Math.ceil(h*scale);
  const g=canvas.getContext('2d');g.scale(scale,scale);g.translate(-left,-top);
  g.fillStyle='#c6c3ad';g.fillRect(left,top,w,h);
  function trace(line){g.beginPath();line.forEach(([x,z],i)=>i?g.lineTo(x,z):g.moveTo(x,z));}
  for(const park of data.parks){trace(park.points);g.fillStyle='#8cac68';g.fill();}
  g.lineCap=g.lineJoin='round';
  for(const [extra,color] of [[4.6,'#acaa95'],[4.1,'#ded4bc'],[0,'#555959']]){
    g.strokeStyle=color;
    for(const road of data.roads){trace(road.points);g.lineWidth=road.width+extra;g.stroke();}
  }
  g.lineCap='butt';g.setLineDash([3,5]);g.lineWidth=.17;
  for(const road of data.roads){
    if(road.width<6.5)continue;
    trace(road.points);g.strokeStyle=road.oneway?'#eee3bd':'#f1cc71';g.stroke();
  }
  g.setLineDash([]);
  // Os pontos compartilhados pelas vias definem os braços de cada cruzamento.
  const nodes=new Map();
  for(const road of data.roads)for(let i=0;i<road.points.length;i++){
    const p=road.points[i],key=p.join(',');
    if(!nodes.has(key))nodes.set(key,{names:new Set(),arms:new Map()});
    const node=nodes.get(key);node.names.add(road.name);
    for(const j of [i-1,i+1]){
      const next=road.points[j];if(!next)continue;
      node.arms.set(next.join(','),{p,next,width:road.width});
    }
  }
  g.fillStyle='#e6e2ce';
  for(const node of nodes.values()){
    if(node.names.size<2||node.arms.size<3)continue;
    const offset=Math.max(...Array.from(node.arms.values(),arm=>arm.width))*.55+2.5;
    for(const {p,next,width} of node.arms.values()){
      const dx=next[0]-p[0],dz=next[1]-p[1];if(Math.hypot(dx,dz)<offset+3)continue;
      g.save();g.translate(...p);g.rotate(Math.atan2(dz,dx));
      for(let across=-width/2+.4;across<width/2-.3;across+=.95)g.fillRect(offset,across,2.4,.48);
      g.restore();
    }
  }
  const mesh=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:canvasTexture(canvas)}));
  mesh.rotation.x=-Math.PI/2;mesh.position.set(left+w/2,-.025,top+h/2);mesh.receiveShadow=true;scene.add(mesh);
}
const signPole=new THREE.CylinderGeometry(.07,.09,1,6);
const metal=new THREE.MeshLambertMaterial({color:'#566569'});
export function sign(scene,text,color,x,z,height=4) {
  const pole=new THREE.Mesh(signPole,metal);
  pole.scale.y=height;pole.position.set(x,height/2,z);scene.add(pole);
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=72;
  const g=canvas.getContext('2d');g.fillStyle=color;g.fillRect(0,0,512,72);
  g.strokeStyle='#f5efd6';g.lineWidth=3;g.strokeRect(5,5,502,62);
  g.fillStyle='#fff9df';g.textAlign='center';g.textBaseline='middle';g.font='bold 33px Arial';g.fillText(text,256,37,480);
  const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTexture(canvas)}));
  sprite.scale.set(5.3,.75,1);sprite.position.set(x,height,z);scene.add(sprite);
}
function trees(scene,data,nearRoad){
  const sites=[];
  for(const park of data.parks){
    const pts=park.points;
    const xs=pts.map(p=>p[0]),zs=pts.map(p=>p[1]);
    for(let x=Math.min(...xs)+3;x<Math.max(...xs);x+=10)for(let z=Math.min(...zs)+3;z<Math.max(...zs);z+=11){
      let inside=false;
      for(let i=0,j=pts.length-1;i<pts.length;j=i++){
        const [u,v]=pts[i],[s,t]=pts[j];if((v>z)!==(t>z)&&x<(s-u)*(z-v)/(t-v)+u)inside=!inside;
      }
      if(inside)sites.push([x,z]);
    }
  }
  const taken=new Set();
  for(const road of data.roads) {
    for(let i=1;i<road.points.length;i++) {
      const a=road.points[i-1],b=road.points[i],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
      for(let s=12;s<len-8;s+=24) {
        const side=(i%2?1:-1)*(road.width/2+.95),x=a[0]+(dx*s-dz*side)/len,z=a[1]+(dz*s+dx*side)/len;
        const key=Math.floor(x/5)+','+Math.floor(z/5);
        if(!taken.has(key)&&(nearRoad(x,z)?.edge??0)>.5){sites.push([x,z]);taken.add(key);}
      }
    }
  }
  const tmp=new THREE.Object3D();
  for(const [geometry,trunk] of [[new THREE.CylinderGeometry(.16,.25,3.8,7),true],[new THREE.IcosahedronGeometry(1,0),false]]){
    const mesh=new THREE.InstancedMesh(geometry,new THREE.MeshLambertMaterial({flatShading:true}),sites.length);
    sites.forEach(([x,z],i)=>{
      const r=1.8+(i%7)*.13;tmp.position.set(x,trunk?1.9:4.7,z);tmp.scale.set(trunk?1:r,trunk?1:r*1.12,trunk?1:r);
      tmp.rotation.y=i;tmp.updateMatrix();mesh.setMatrixAt(i,tmp.matrix);mesh.setColorAt(i,new THREE.Color(trunk?'#896b4b':['#599056','#699f62','#517f51'][i%3]));
    });
    mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh);
  }
}

function streetLights(scene,data,nearRoad){
  const points=[];
  for(const road of data.roads) {
    if(road.width<6)continue;
    for(let i=1;i<road.points.length;i++){
      const a=road.points[i-1],b=road.points[i],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
      for(let s=18;s<len-6;s+=38){
        const side=road.width/2+1.1,x=a[0]+(dx*s+dz*side)/len,z=a[1]+(dz*s-dx*side)/len;
        if((nearRoad(x,z)?.edge??0)>.65)points.push([x,z,-Math.atan2(dz,dx)]);
      }
    }
  }
  const tmp=new THREE.Object3D(),box=new THREE.BoxGeometry();
  for(const [w,h,d,y,offset,col] of [[.14,6.7,.14,3.35,0,'#626f6c'],[.12,.14,1.5,6.68,.7,'#586767'],[.48,.18,.9,6.58,1.35,'#e9e2c8']]){
    const mesh=new THREE.InstancedMesh(box,new THREE.MeshLambertMaterial({color:col}),points.length);
    points.forEach(([x,z,a],i)=>{tmp.rotation.y=a;tmp.scale.set(w,h,d);tmp.position.set(x+Math.sin(a)*offset,y,z+Math.cos(a)*offset);tmp.updateMatrix();mesh.setMatrixAt(i,tmp.matrix);});
    mesh.castShadow=true;scene.add(mesh);
  }
}

export function createTown(scene,data,nearRoad) {
  ground(scene,data);buildings(scene,data.buildings);trees(scene,data,nearRoad);streetLights(scene,data,nearRoad);
  const color=new THREE.Color();
  for(let i=0;i<24;i++){
    const a=i*Math.PI/12, h=110+(Math.sin(i*13.4)+1)*85;
    const mesh=new THREE.Mesh(new THREE.ConeGeometry(540,h,7),new THREE.MeshLambertMaterial({color:color.setHSL(.435,.12,.48+.03*Math.sin(i)).clone(),flatShading:true}));
    mesh.position.set(-400+Math.cos(a)*2050,h/2-40,-210+Math.sin(a)*2050);scene.add(mesh);
  }
}
