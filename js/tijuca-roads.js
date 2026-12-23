'use strict';
// Nós highway=traffic_signals do mesmo recorte © OpenStreetMap contributors, ODbL.
// Coordenadas locais em metros, na projeção de data/tijuca.json.
const TIJUCA_TRAFFIC_SIGNALS = [[-746.5, -390.3], [-96.6, -181.4], [-884.4, 68.1], [-684.7, -125.4], [-478.3, -536.6], [-894.2, 53.3], [-857.7, 73.6], [-855.3, -455.3], [-778.7, -348.7], [-784.6, -345.3], [-880.4, -312.0], [-722.3, -135.5], [-775.4, 392.6], [-750.1, 402.0], [-193.4, 379.7], [-105.9, 317.7], [24.5, 222.9], [-823.4, 183.2], [-817.4, 163.4]];
// A circulação usa os nós compartilhados das vias. Os vértices intermediários
// conservam as curvas originais do levantamento sem virar cruzamentos fictícios.
function tijucaRoadGraph(city) {
  if (city.realGraph) return city.realGraph;
  const nodes=[], edges=[], keys=new Map(), counts=new Map();
  const key=p=>p.join(',');
  for(const road of city.realRoads) for(const p of road.points){
    const k=key(p);counts.set(k,(counts.get(k)||0)+1);
  }
  const signalPoints=TIJUCA_TRAFFIC_SIGNALS.map(([x,z])=>city.project(x,z));
  const signalVertices=new Set();
  for(const pos of signalPoints){
    let best=null,min=8;
    for(const r of city.realRoads)for(const p of r.points){
      const d=Math.hypot(p[0]-pos.x,p[1]-pos.y);if(d<min){min=d;best=p;}
    }
    if(best)signalVertices.add(key(best));
  }
  function node(p){
    const k=key(p);
    if(!keys.has(k)){
      const n={id:nodes.length,x:p[0],y:p[1],incoming:[],outgoing:[]};
      nodes.push(n);keys.set(k,n);
    }
    return keys.get(k);
  }
  const cardinal=angle=>(Math.round(angle/(Math.PI/2))+4)%4;
  function directed(road,points){
    const from=node(points[0]),to=node(points.at(-1));
    const lengths=[0],angles=[];
    for(let k=1;k<points.length;k++){
      const dx=points[k][0]-points[k-1][0],dy=points[k][1]-points[k-1][1];
      lengths.push(lengths.at(-1)+Math.hypot(dx,dy));angles.push(Math.atan2(dy,dx));
    }
    const edge={id:edges.length,from,to,road,points,lengths,angles,length:lengths.at(-1),
      dout:cardinal(angles[0]),din:cardinal(angles.at(-1))};
    edges.push(edge);from.outgoing.push(edge);to.incoming.push(edge);
  }
  for(const road of city.realRoads){
    const points=road.points.filter((p,i,arr)=>!i || key(p)!==key(arr[i-1]));
    let start=0;
    for(let k=1;k<points.length;k++){
      if(k<points.length-1&&counts.get(key(points[k]))===1&&!signalVertices.has(key(points[k])))continue;
      const part=points.slice(start,k+1);start=k;
      directed(road,part);if(!road.oneway)directed(road,part.slice().reverse());
    }
  }
  // Ruas de saída do recorte continuam dirigíveis. Um NPC só nasce num
  // trecho do qual possa continuar por uma via no sentido permitido.
  const active=new Set(edges);
  let changed;
  do{
    changed=false;
    for(const e of active)if(!e.to.outgoing.some(next=>active.has(next))){active.delete(e);changed=true;}
  }while(changed);
  const routable=edges.filter(e=>active.has(e));
  for(const n of nodes){
    n.options=n.outgoing.filter(e=>active.has(e));
    n.arms=new Set([...n.incoming.map(e=>e.from.id),...n.outgoing.map(e=>e.to.id)]).size;
    n.radius=Math.min(20,Math.max(5,...[...n.incoming,...n.outgoing].map(e=>e.road.width*.45)));
  }
  // Cabeças independentes mapeadas na mesma esquina usam um único ciclo.
  const signalNodes=new Set();
  for(const pos of signalPoints){
    let best=null,min=Infinity;
    for(const n of nodes){
      if(!n.incoming.length)continue;
      const d=Math.hypot(n.x-pos.x,n.y-pos.y);
      const cost=d+(n.arms<3?75:0);
      if(d<110 && cost<min){min=cost;best=n;}
    }
    if(best)signalNodes.add(best);
  }
  function pointAt(e,along,lane=0) {
    const s=Math.max(0,Math.min(e.length,along));
    let k=0;while(k+1<e.angles.length && e.lengths[k+1]<s)k++;
    const a=e.angles[k],fx=Math.cos(a),fy=Math.sin(a),ds=s-e.lengths[k];
    const width=e.road.width;
    const offset=e.road.oneway?Math.max(0,(width/2-7)-lane*13):Math.max(2,width/4-lane*12);
    return {x:e.points[k][0]+fx*ds-fy*offset,y:e.points[k][1]+fy*ds+fx*offset,a};
  }
  function nearest(x,y,heading,candidates=routable){
    let best=null, score=Infinity;
    for(const e of candidates)for(let k=0;k<e.angles.length;k++){
      const a=e.angles[k],fx=Math.cos(a),fy=Math.sin(a);
      const dx=x-e.points[k][0],dy=y-e.points[k][1];
      const ds=Math.max(0,Math.min(e.lengths[k+1]-e.lengths[k],dx*fx+dy*fy));
      const distance=Math.hypot(dx-ds*fx,dy-ds*fy);
      const cost=distance+(heading===undefined?0:9*(1-Math.cos(heading-a)));
      if(cost<score){
        score=cost;best={edge:e,along:e.lengths[k]+ds,distance,side:dy*fx-dx*fy,a};
      }
    }
    return best;
  }
  function laneCount(e){
    return Math.max(1,Math.min(3,Math.floor(e.road.width/(e.road.oneway?14:28))));
  }
  function entry(e){return e.length-Math.min(e.to.radius,e.length*.22);}
  function exit(e){return Math.min(e.from.radius,e.length*.22);}
  // Faixas do eixo e travessias. A cena 3D e o Pixel 2D desenham as mesmas: cada uma vai de start a end
  // ao longo de (dx, dz) a partir de (x, z), entre left e right. center = faixa do meio de via de mão dupla.
  function markings(mark){
    const marked=new Set();
    for(const e of edges){
      const width=e.road.width;
      if(width<25||!e.road.name)continue;
      const key=[e.points[0].join(','),e.points.at(-1).join(',')].sort().join('/');
      if(marked.has(key))continue;
      marked.add(key);
      const junction=n=>n.arms>=3&&new Set([...n.incoming,...n.outgoing].map(a=>a.road.name).filter(Boolean)).size>=2;
      const start=junction(e.from)?e.from.radius+18:0,end=e.length-(junction(e.to)?e.to.radius+18:0);
      for(let i=0;i<e.angles.length;i++){
        const [x,z]=e.points[i],base=e.lengths[i],dx=Math.cos(e.angles[i]),dz=Math.sin(e.angles[i]);
        const first=Math.max(base,start),last=Math.min(e.lengths[i+1],end);
        for(let s=Math.floor(first/22)*22;s<last;s+=22){
          const a=Math.max(first,s),b=Math.min(last,s+9);
          if(b>a)mark(x,z,dx,dz,a-base,b-base,-.4,.4,!e.road.oneway);
        }
      }
      for(const [node,next] of [[e.from,e.points[1]],[e.to,e.points.at(-2)]]){
        if(!junction(node)||e.length<node.radius+24)continue;
        const angle=Math.atan2(next[1]-node.y,next[0]-node.x);
        for(let n=-width/2+1.6;n<width/2-2;n+=3.9)
          mark(node.x,node.y,Math.cos(angle),Math.sin(angle),node.radius+4,node.radius+12,n,n+2,false);
      }
    }
  }
  return city.realGraph={nodes,edges,routable,signalNodes,pointAt,nearest,laneCount,entry,exit,markings};
}
