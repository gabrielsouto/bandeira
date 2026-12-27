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
