'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

function driver() {
  const load = path => readFileSync(join(__dirname, '..', path), 'utf8');
  const context = vm.createContext({ geo: JSON.parse(load('data/tijuca.json')), streets: JSON.parse(load('data/tijuca-ruas.json')), RADAR_FINE: 0 });
  const run = source => vm.runInContext(source, context);
  for (const file of ['util', 'city', 'tijuca-city', 'tijuca-roads', 'car', 'traffic', 'semaforo', 'autoescola']) {
    run(load('js/' + file + '.js'));
  }
  run('Math.random=mulberry32(17); const city=createTijucaCity(geo,17,T,streets), graph=tijucaRoadGraph(city); Signals.init(city);');
  return run;
}

test('o trânsito atravessa junções e continua sobre os segmentos da Tijuca', () => {
  const run = driver();
  const result = run(`
    const traffic=new Traffic(city,30), ids=traffic.cars.map(c=>c.edge.id);
    const player={...city.spawn,a:0,vx:0,vy:0};
    Date.now=()=>30000;
    traffic.stopFn=(...args)=>Signals.npcStop(...args);
    for(let k=0;k<450;k++)traffic.update(1/30,player);
    ({
      cars:traffic.cars.length,
      crossed:traffic.cars.filter((c,i)=>c.edge.id!==ids[i]).length,
      outside:traffic.cars.filter(c=>{
        const hit=graph.nearest(c.x,c.y,undefined,graph.edges);
        return !Number.isFinite(c.a)||hit.distance>hit.edge.road.width/2+2;
      }).length
    })`);
  assert.equal(result.cars,30); assert.ok(result.crossed>0); assert.equal(result.outside,0);
});

test('o carro cabe no percurso da Haddock Lobo até o Pensi, incluindo as curvas',()=>{
  const run=driver();
  const blocked=run(`
    let blocked=null;
    for(let i=1;i<geo.route.length&&!blocked;i++){
      const p=city.project(...geo.route[i-1]),q=city.project(...geo.route[i]);
      const dx=q.x-p.x,dy=q.y-p.y,len=Math.hypot(dx,dy);
      for(let s=0;s<=len&&!blocked;s+=2){
        const car=makePlayer(p.x+dx*s/len,p.y+dy*s/len,Math.atan2(dy,dx));
        const x=car.x,y=car.y;
        collidePlayer(car,city,[],false);
        if(Math.hypot(x-car.x,y-car.y)>.05)blocked={i,s};
      }
    }
    blocked`);
  assert.equal(blocked,null);
});

test('um carro acelerando contra a fachada na Barão de Ubá para no contorno desenhado',()=>{
  const run=driver();
  const result=run(`
    const e=graph.edges.find(e=>e.road.name==='Rua Barão de Ubá'&&e.length>95);
    const start=graph.pointAt(e,e.length*.5),a=start.a+Math.PI/2;
    const dx=Math.cos(a),dy=Math.sin(a);
    let distance=0;
    while(distance<300&&!city.buildingContact(start.x+dx*distance,start.y+dy*distance,.05))distance+=.25;
    const car=makePlayer(start.x,start.y,a);
    const modifiers={power:1,accelMul:1,brakeMul:1,dragMul:1,speedMul:1,gripMul:1,steerBias:0};
    let hit=false;
    for(let i=0;i<480;i++){
      stepPlayer(car,{up:true},1/60,modifiers);
      if(collidePlayer(car,city,[],true)>0)hit=true;
    }
    ({hit,distance,advance:(car.x-start.x)*dx+(car.y-start.y)*dy,
      inside:!!city.buildingContact(car.x+dx*CARP.off,car.y+dy*CARP.off,CARP.r-.02)})
  `);
  assert.ok(result.distance<300);
  assert.ok(result.hit&&result.advance>3&&result.advance<result.distance);
  assert.equal(result.inside,false);
});

test('um sinal oblíquo usa a mesma aproximação para o semáforo do NPC e para a multa do jogador', () => {
  const run=driver();
  const result=run(`
    const s=Signals.list.find(s=>s.heads.some(h=>Math.abs(h.a.dx*h.a.dy)>.25));
    const h=s.heads.find(h=>Math.abs(h.a.dx*h.a.dy)>.25);
    Date.now=()=>1000*(SIG_GREEN+SIG_YELLOW+1-s.off-(h.d%2?SIG_HALF:0)+SIG_CYCLE*10);
    const car=t=>({x:s.node.x-t*h.a.dx,y:s.node.y-t*h.a.dy,speed:40});
    let fines=0;Signals.ranRed=()=>fines++;
    Signals.update(.02,car(s.node.radius+3));
    Signals.update(.02,car(s.node.radius-1));
    Signals.update(.02,car(s.node.radius-3));
    ({fines,stop:Signals.npcStop(s.i,0,h.d,60)})`);
  assert.equal(result.fines,1);assert.equal(result.stop,true);
});

test('as aulas apontam cruzamentos e vagas pertencentes ao grafo real',()=>{
  const run=driver();
  assert.ok(run(`
    Autoescola.init(city);
    Array.from({length:40}).every(()=>{
      const e=R.pick(graph.routable),car=graph.pointAt(e,e.length*.35);
      const route=Autoescola.buildRoute(car,5,2);
      const park=graph.nearest(route.park.x,route.park.y);
      return route.nodes.length>0 && route.nodes.every(nd=>graph.nodes[nd.i]===nd.realNode) &&
        park.distance<=park.edge.road.width/2;
    })`));
});
