'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

// As duas cidades, com o que o modo 3D realista usa para montar prédios e postes.
function cities() {
  const load = path => readFileSync(join(__dirname, '..', path), 'utf8');
  const context = vm.createContext({ geo: JSON.parse(load('data/tijuca.json')), streets: JSON.parse(load('data/tijuca-ruas.json')), RADAR_FINE: 0 });
  for (const file of ['util', 'city', 'tijuca-city', 'tijuca-roads']) vm.runInContext(load('js/' + file + '.js'), context);
  return vm.runInContext(`
    const original=generateCity(20261118), tijuca=createTijucaCity(geo,17,T,streets);tijucaRoadGraph(tijuca);
    const lamps=[];
    for(let i=0;i<original.NX;i++)for(let j=0;j<original.NY;j++)lamps.push({x:original.xs[i]*16-3,y:original.ys[j]*16-3,r:46});
    ({original:{city:original,lamps},tijuca:{city:tijuca,lamps:[],fixtures:[]}})`, context);
}

test('no modo realista, prédios ficam no lugar e olham para fora', async () => {
  const { Buildings } = await import('../src/real/city.js');
  for (const { city } of Object.values(cities())) {
    const buildings = new Buildings(city);
    assert.ok(buildings.list.length > 200);
    let walls = 0, wrong = 0;
    for (const b of buildings.list) for (const w of buildings.walls(b)) {
      if (w.L < 8 || b.rings.length > 1) continue;
      const x = (w.a[0] + w.c[0]) / 2, z = (w.a[1] + w.c[1]) / 2;
      const only = (px, pz) => { const found = buildings.at(px, pz); return found === b; };
      walls++;
      if (only(x + w.n[0], z + w.n[1]) && !only(x - w.n[0], z - w.n[1])) wrong++;
    }
    assert.ok(walls > 800);
    assert.equal(wrong, 0);
  }
});

test('no modo realista, nenhum poste fica na pista nem dentro de um prédio', async () => {
  const { Buildings, lampSites } = await import('../src/real/city.js');
  for (const [name, { city, lamps, fixtures }] of Object.entries(cities())) {
    const buildings = new Buildings(city), sites = lampSites(city, lamps, fixtures, buildings);
    assert.ok(sites.length > 100, name);
    for (const [x, z] of sites) {
      assert.notEqual(city.tileAtPx(x, z), 1, name + ' tem poste na pista');
      assert.equal(buildings.at(x, z), null, name + ' tem poste dentro de prédio');
    }
  }
});

test('no modo realista, o carro bate no poste e não atravessa', () => {
  const context = vm.createContext({});
  for (const file of ['util', 'car']) vm.runInContext(readFileSync(join(__dirname, '..', 'js', file + '.js'), 'utf8'), context);
  const run = posts => vm.runInContext(`(posts => {
    const c = { x: 0, y: 0, a: 0, vx: 90, vy: 0, speed: 90 }, open = { solid: () => false };
    let hit = 0;
    for (let k = 0; k < 120; k++) { c.x += c.vx / 60; c.y += c.vy / 60; hit = Math.max(hit, collidePlayer(c, open, [], false, posts)); }
    return { x: c.x, hit };
  })`, context)(posts);
  const free = run(undefined), stopped = run([[60, 0]]);
  assert.ok(free.x > 150 && free.hit === 0);
  assert.ok(stopped.x < 55 && stopped.hit > 60);
});

test('a chuva vai e volta com o relógio do jogo, e o chão seca depois', () => {
  const context = vm.createContext({});
  for (const file of ['util', 'clima']) vm.runInContext(readFileSync(join(__dirname, '..', 'js', file + '.js'), 'utf8'), context);
  const { rainy, longest, jump, drying } = vm.runInContext(`(() => {
    let rainy = 0, dry = 0, longest = 0, jump = 0, drying = false;
    const days = 30 * 1440;
    for (let m = 0; m < days; m++) {
      const r = Clima.rain(m);
      jump = Math.max(jump, Math.abs(r - Clima.rain(m + 1)));
      if (r > 0) { rainy++; dry = 0; } else { dry++; longest = Math.max(longest, dry); if (Clima.wet(m) > 0.3) drying = true; }
    }
    return { rainy: rainy / days, longest, jump, drying };
  })()`, context);
  assert.ok(rainy > 0.08 && rainy < 0.4, 'fração com chuva: ' + rainy);
  assert.ok(longest < 2880, 'maior seca, em minutos: ' + longest);
  assert.ok(jump < 0.1 && drying);
});

test('o modo realista sobe devagar e desiste quando o aparelho não aguenta', async () => {
  const { createPace } = await import('../src/real/pace.js');
  const orders = (ms, seconds) => {
    let now = 0;
    const pace = createPace(() => now), list = [];
    pace.run(true);
    for (let t = 0; t < seconds * 1000; t += ms) { now += ms; pace.tick(); const o = pace.take(); if (o) list.push([o, now]); }
    return { list, pace };
  };
  const fast = orders(16, 10);
  assert.ok(fast.list.length && fast.list.every(([o]) => o === 'subir') && fast.pace.steady);
  assert.ok(fast.list[0][1] > 1500);
  assert.equal(orders(60, 10).list[0][0], 'descer');
  // quadros de vários segundos são o pior caso e precisam contar
  const frozen = orders(3000, 30);
  assert.equal(frozen.list[0][0], 'socorro');
  assert.equal(frozen.pace.steady, false);
});
