'use strict';
// Adaptador da cartografia métrica para as unidades do simulador (16 unidades por tile).
function createTijucaCity(geo, seed, T, streets) {
  if (streets) geo = {...geo, ...streets};
  const originX=-956, originZ=-562, geoScale=4, W=275, H=258, tile=16;
  const project=(x,z)=>({x:(x-originX)*geoScale,y:(z-originZ)*geoScale});
  const pair=([x,z])=>[(x-originX)*geoScale,(z-originZ)*geoScale];
  const tiles=new Uint8Array(W*H),heightMap=new Float32Array(W*H);
  const get=(i,j)=>i<0||j<0||i>=W||j>=H?T.WATER:tiles[j*W+i];
  const realRoads=geo.roads.map(r=>({...r,width:r.width*geoScale,points:r.points.map(pair)}));
  const curbs=[],pedTiles=[],roadTiles=[],buildings=[],places=[];
  const eachTile=(x0,y0,x1,y1,fn)=>{
    for(let j=Math.max(0,Math.floor(y0/tile));j<=Math.min(H-1,Math.floor(y1/tile));j++)
      for(let i=Math.max(0,Math.floor(x0/tile));i<=Math.min(W-1,Math.floor(x1/tile));i++)fn(i,j,(i+.5)*tile,(j+.5)*tile);
  };
  // Narrow phase uses the same outer rings and courtyards as the 3D walls.
  const obstacles = new Map(), cellSize = 64;
  function addObstacle(rings) {
    const shape = rings.map(ring=>ring.map(pair));
    const all = shape.flat();
    const xs = all.map(p=>p[0]), ys = all.map(p=>p[1]);
    for(let i=Math.floor(Math.min(...xs)/cellSize);i<=Math.floor(Math.max(...xs)/cellSize);i++)
      for(let j=Math.floor(Math.min(...ys)/cellSize);j<=Math.floor(Math.max(...ys)/cellSize);j++){
        const key=i+','+j;
        if(!obstacles.has(key))obstacles.set(key,[]);
        obstacles.get(key).push(shape);
      }
  }
  function buildingContact(x,y,radius) {
    let hit=null;
    const nearby=new Set();
    for(let i=Math.floor((x-radius)/cellSize);i<=Math.floor((x+radius)/cellSize);i++)
      for(let j=Math.floor((y-radius)/cellSize);j<=Math.floor((y+radius)/cellSize);j++)
        for(const shape of obstacles.get(i+','+j)||[])nearby.add(shape);
    for(const shape of nearby){
      let inside=false,nearest=Infinity,nx=0,ny=0;
      for(const ring of shape)for(let k=0,l=ring.length-1;k<ring.length;l=k++){
        const [a,b]=ring[l],[c,d]=ring[k],dx=c-a,dy=d-b,dd=dx*dx+dy*dy;
        if(!dd)continue;
        if((b>y)!==(d>y)&&x<a+(y-b)*dx/dy)inside=!inside;
        const t=Math.max(0,Math.min(1,((x-a)*dx+(y-b)*dy)/dd));
        const ex=x-a-t*dx,ey=y-b-t*dy,dist=Math.hypot(ex,ey);
        if(dist<nearest){nearest=dist;nx=dist?ex/dist:-dy/Math.sqrt(dd);ny=dist?ey/dist:dx/Math.sqrt(dd);}
      }
      const pen=radius+(inside?nearest:-nearest);
      if(pen>1e-6&&(!hit||pen>hit.pen))hit={nx:inside?-nx:nx,ny:inside?-ny:ny,pen};
    }
    return hit;
  }
  function fillPolygon(local,value,h=0,holes=[]){
    const pts=local.map(pair),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
    const rings=[pts,...holes.map(hole=>hole.map(pair))];
    const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
    eachTile(x0,y0,x1,y1,(i,j,x,y)=>{
      let inside=false;
      for(const ring of rings)for(let k=0,last=ring.length-1;k<ring.length;last=k++){
        const [a,b]=ring[k],[c,d]=ring[last];
        if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside;
      }
      if(inside){tiles[j*W+i]=value;heightMap[j*W+i]=h;}
    });
    return {x0:Math.floor(x0/tile),x1:Math.floor(x1/tile),y0:Math.floor(y0/tile),y1:Math.floor(y1/tile)};
  }
  for(const park of geo.parks)fillPolygon(park.points,T.PLAZA);
  for(const [index,b] of geo.buildings.entries()){
    addObstacle([b.points,...(b.holes||[])]);
    const bd=fillPolygon(b.points,T.BUILDING,b.height*geoScale,b.holes);
    buildings.push({...bd,index,i:Math.floor(bd.x0/6),j:Math.floor(bd.y0/6),color:index%12,style:index%4});
  }
  // A pista e o meio-fio têm precedência sobre imprecisões dos contornos dos telhados.
  for(const road of realRoads){
    for(let k=1;k<road.points.length;k++){
      const [x,y]=road.points[k-1],[u,v]=road.points[k],dx=u-x,dy=v-y,l2=dx*dx+dy*dy||1,rad=road.width/2+tile;
      eachTile(Math.min(x,u)-rad,Math.min(y,v)-rad,Math.max(x,u)+rad,Math.max(y,v)+rad,(i,j,px,py)=>{
        const t=Math.max(0,Math.min(1,((px-x)*dx+(py-y)*dy)/l2)),d=Math.hypot(px-x-t*dx,py-y-t*dy);
        const cell=j*W+i;
        if(d<=road.width/2+1.5)tiles[cell]=T.ROAD;
        else if(d<=rad&&tiles[cell]!==T.ROAD&&tiles[cell]!==T.BUILDING)tiles[cell]=T.SIDEWALK;
      });
    }
  }
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){
    const k=j*W+i;
    if(i<2||j<2||i>=W-2||j>=H-2){tiles[k]=T.WATER;continue;}
    if(tiles[k]===T.ROAD)roadTiles.push({x:i,y:j});
    if(tiles[k]===T.PLAZA||tiles[k]===T.SIDEWALK)pedTiles.push({x:i,y:j});
    if(tiles[k]===T.SIDEWALK&&[get(i+1,j),get(i-1,j),get(i,j+1),get(i,j-1)].includes(T.ROAD)&&!buildingContact(i*tile+8,j*tile+8,5))
      curbs.push({x:i*tile+8,y:j*tile+8});
  }
  function nearest(points,x,y){return points.reduce((a,b)=>(b.x-x)**2+(b.y-y)**2<(a.x-x)**2+(a.y-y)**2?b:a);}
  function streetAt(x,y){
    let best=Infinity,street;
    for(const road of realRoads)for(let i=1;i<road.points.length;i++){
      const [a,b]=road.points[i-1],[c,d]=road.points[i],dx=c-a,dy=d-b;
      const t=Math.max(0,Math.min(1,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy||1)));
      const dist=(x-a-t*dx)**2+(y-b-t*dy)**2;
      if(dist<best){best=dist;street=road;}
    }
    return street;
  }
  for(const [kind,name,u,v] of [['posto','Auto Posto Estrela',.42,.5],['posto','Posto Bandeirante',.68,.25],['posto','Posto Preço Baixo',.2,.75],['oficina','Mecânica do Zé',.32,.22],['oficina','Auto Center Rapidão',.62,.71],['oficina','Oficina Dois Irmãos',.8,.42],['lavajato','Lava Jato Brilho Total',.2,.45],['lavajato','Lava Rápido do Tião',.75,.84]]){
    const p=nearest(curbs,u*W*tile,v*H*tile),tx=Math.floor(p.x/tile),ty=Math.floor(p.y/tile);
    places.push({kind,name,side:'top',cheap:name.includes('Baixo'),x0:tx,x1:tx,y0:ty,y1:ty,cx:p.x,cy:p.y});
    tiles[ty*W+tx]=T.LOT;
  }
  const spawn=project(0,0),schoolSites=geo.stops.slice(1).map(s=>{
    const p=project(s.x,s.z),address=pair(s.addressPoint);
    const bd=buildings.reduce((a,b)=>{
      const dist=k=>Math.hypot((k.x0+k.x1+1)*8-address[0],(k.y0+k.y1+1)*8-address[1]);
      return dist(a)<dist(b)?a:b;
    });
    return {name:s.name,bd,b:bd,...p,horiz:false,extra:[],zone:{x0:p.x-25,x1:p.x+25,y0:p.y-58,y1:p.y+58}};
  });
  const blocks=buildings.slice().sort((a,b)=>(a.x1-a.x0)*(a.y1-a.y0)-(b.x1-b.x0)*(b.y1-b.y0));
  return {geo,seed,T,W,H,originX,originZ,geoScale,project,heightMap,tiles,realRoads,streetAt,spawn,schoolSites,buildingContact,addObstacle,
    curbs,pedTiles,roadTiles,buildings,blocks,places,get,nearest,nearestCurb:(x,y)=>nearest(curbs,x,y),
    xs:[],ys:[],wx:[],wy:[],NX:0,NY:0,hSeg:[],vSeg:[],onCoast:()=>false,
    tileAtPx:(x,y)=>get(Math.floor(x/tile),Math.floor(y/tile)),
    solid(i,j){const t=get(i,j);return t===T.BUILDING||t===T.WATER||t===T.TREE;},
    placeAt(x,y){return places.find(p=>Math.abs(p.cx-x)<14&&Math.abs(p.cy-y)<14)||null;}
  };
}
if(typeof module!=='undefined')module.exports={createTijucaCity};
