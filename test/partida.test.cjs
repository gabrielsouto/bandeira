'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

// Armazenamento do navegador que sobrevive de uma "abertura" do jogo para a outra.
function storage(initial = {}) {
  const data = new Map(Object.entries(initial).map(([k, v]) => [k, typeof v === 'string' ? v : JSON.stringify(v)]));
  return { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, String(v)), removeItem: (k) => data.delete(k) };
}

function open(localStorage, sessionStorage = storage(), search = '') {
  const context = vm.createContext({
    window: { addEventListener(type, fn) { context['on' + type] = fn; } },
    localStorage, sessionStorage, URLSearchParams, URL, toast() {}, addFloater() {},
    location: { search, href: 'https://exemplo.test/' + search, reload() { context.reloaded = true; }, replace() { context.reloaded = true; } },
    Sfx: { cash() {}, door() {}, ding() {}, bad() {}, tone() {} },
    GAME: { mode: 'solo' }, HUD: {}, Nav: { clear() {} }, Easy: { solo: true }, World: { schools: [], risks: [] },
    Garagem: undefined, mode: 'play', time: 0, gameMin: 600, traffic: { cars: [] },
    player: { x: 0, y: 0, a: 0, speed: 0, p: {} },
  });
  const run = (source) => vm.runInContext(source, context);
  delete context.Garagem;
  for (const file of ['util', 'city', 'partida', 'vehicles', 'peds', 'traffic', 'rides', 'carcare', 'delivery', 'parcels', 'passeador', 'autoescola', 'garagem'])
    run(readFileSync(join(__dirname, '..', 'js', file + '.js'), 'utf8'));
  run(`var S = Partida.load(); var CITY = S.city; var city = generateCity(S.seed);
    Rides.init(city); Delivery.city = city;
    function activeJob() { return Veh.cur.school ? Autoescola : Veh.cur.parcels ? Parcels : Rides; }
    function applyVehicle() {} function jobHello() {}`);
  return { context, run };
}
const plain = (value) => JSON.parse(JSON.stringify(value));
const car = (fuel) => ({ spare: true, fuel, health: 90, wear: 5, temp: 50, problems: {} });

test('a corrida com passageiro a bordo volta igual ao fechar e abrir o jogo', () => {
  const disk = storage();
  const first = open(disk);
  const before = plain(first.run(`Garagem.takeVehicle('taxi');
    Rides.offer = null; while (!(Rides.offer = Rides.makeOffer(500, 500)));
    Rides.state = 'offer'; Rides.accept(); Rides.state = 'onTrip'; Rides.ride.t = 12; Rides.ride.hits = 2;
    Object.assign(player, { x: 512, y: 300, a: 1.5 }); S.money = 432.1; S.car.fuel = 17; gameMin = 1234;
    writeSave(); Rides.ride`));

  const second = open(disk);
  assert.equal(second.run('S.vehicle'), 'taxi');
  second.run(`Partida.place(); Garagem.takeVehicle('taxi'); Partida.resume()`);
  assert.deepEqual(plain(second.run('Rides.ride')), before);
  assert.equal(second.run('Rides.state'), 'onTrip');
  assert.deepEqual(plain(second.run('[player.x, player.y, player.a, S.money, S.car.fuel, S.clock]')), [512, 300, 1.5, 432.1, 17, 1234]);
});

test('trocar de modalidade pausa o serviço sem multa e o devolve na volta, também para restaurante e rota', () => {
  const { run } = open(storage());
  run(`Delivery.rests = [{ name: 'Pizzaria', door: city.curbs[0], menu: [['Pizza', 'quente']] }];
    Garagem.takeVehicle('comida66');
    Rides.ride = { order: true, name: 'Ana', rest: Delivery.rests[0], pick: { x: 1, y: 2 }, drop: { x: 3, y: 4 }, hits: 1 }; Rides.state = 'boarding';
    Garagem.switchTo('xopi');`);
  assert.equal(run('Rides.state'), 'idle');
  run(`Parcels.route = { stops: [{ n: 1, status: 'pending' }], t: 5, cur: null, loaded: 1 }; Parcels.route.cur = Parcels.route.stops[0]; Parcels.state = 'stopping';
    player.speed = 90; player.vF = 90; Garagem.switchTo('comida66');`);
  assert.equal(run('player.speed'), 0);
  assert.equal(run('Parcels.state'), 'idle');
  assert.equal(run('Rides.state'), 'toPickup');
  assert.equal(run('Rides.ride.rest === Delivery.rests[0]'), true);
  assert.equal(run(`Partida.pending('xopi') && !Partida.pending('comida66') && !Partida.pending('taxi')`), true);
  run(`Garagem.switchTo('xopi')`);
  assert.equal(run('Parcels.state'), 'route');
  assert.equal(run('Parcels.route.cur'), null);
  assert.equal(run('S.money'), 150);
});

test('o carro da autoescola não entra na garagem nem gasta o do jogador', () => {
  const { run } = open(storage());
  run(`Garagem.takeVehicle('uber'); S.car.fuel = 9; Garagem.switchTo('escola')`);
  assert.equal(run('S.car.fuel'), 100);
  run(`Garagem.switchTo('uber')`);
  assert.equal(run('S.car.fuel'), 9);
  assert.equal(run(`'escola' in S.garage`), false);
});

test('cada cidade guarda o seu lugar e os seus serviços, e o dinheiro é um só', () => {
  const disk = storage(), session = storage();
  const first = open(disk, session);
  first.run(`Garagem.takeVehicle('uber'); Object.assign(player, { x: 700, y: 310 }); S.money = 500;
    S.busRoute = { stops: [], index: 2, aboard: [] }; Partida.changeCity('tijuca')`);
  assert.equal(first.context.reloaded, true);
  first.run('S.money = 1; writeSave()'); // a página que está saindo não grava por cima

  const second = open(disk, session);
  assert.equal(second.run('CITY'), 'tijuca');
  assert.deepEqual(plain(second.run('Partida.next')), { play: true, vehicle: 'uber' });
  assert.equal(second.run('S.money'), 500);
  assert.equal(second.run('S.busRoute ?? S.pos ?? null'), null);
  second.run(`Garagem.takeVehicle('uber'); S.money = 650; Object.assign(player, { x: 40, y: 50 }); Partida.changeCity('original')`);

  const third = open(disk, session);
  assert.equal(third.run('S.money'), 650);
  assert.equal(third.run('S.busRoute.index'), 2);
  assert.equal(third.run('S.pos.x'), 700);
  assert.equal(third.run('S.worlds.tijuca.pos.x'), 40);
  assert.equal(open(disk, session).run('Partida.next'), null);
});

test('a primeira abertura soma os quatro jogos antigos sem alterar os saves deles', () => {
  const old = (money, earned, more) => ({ v: 1, seed: 20261118, money, earned, ratings: [4], garage: {}, car: car(50), rides: 2, ...more });
  const saves = {
    'bandeira2-save-v1': old(400, 300, { vehicle: 'taxi', carSlot: 'taxi', garage: { bike: car(12) }, busRoute: { stops: [], index: 1, aboard: [] } }),
    'bandeira4-save-v1': old(100, 20, { vehicle: 'uber', carSlot: 'uber' }),
    'bandeira5-save-v1': old(1000, 900, { vehicle: 'barcas', carSlot: 'barcas', airPad: 1, ferryRun: { position: 5 } }),
    'bandeira3-autoescola': { best: [3, 1], cnh: false }, 'bandeira5-autoescola': { best: [1, 2, 2], cnh: true },
  };
  const disk = storage(saves);
  const { run } = open(disk);
  assert.equal(run('S.money'), 150 + 250 - 50 + 850);
  assert.equal(run('S.earned'), 1220);
  assert.equal(run('S.rides'), 6);
  assert.equal(run('CITY'), 'tijuca');
  assert.equal(run('S.vehicle'), 'barcas');
  assert.deepEqual(plain(run('[S.airPad, S.ferryRun.position, S.worlds.original.busRoute.index]')), [1, 5, 1]);
  assert.deepEqual(plain(run('Object.keys(S.garage).sort()')), ['comida66', 'taxi', 'uber']);
  assert.deepEqual(plain(run('S.school')), { best: [3, 2, 2], cnh: true });
  for (const key in saves) assert.equal(disk.getItem(key), JSON.stringify(saves[key]));
  // depois de salvar, os antigos não entram de novo na conta
  run(`Garagem.takeVehicle('uber'); S.money = 77; writeSave()`);
  assert.equal(open(disk).run('S.money'), 77);
});

test('save ausente, corrompido ou bloqueado começa um jogo novo, e recomeçar apaga tudo', () => {
  const disk = storage({ 'bandeira-save-v1': '{quebrado' });
  const { run } = open(disk);
  assert.equal(run('S.money'), 150);
  run(`Garagem.takeVehicle('uber'); S.money = 900; S.school.cnh = true; writeSave(); Partida.reset()`);
  const again = open(disk);
  assert.deepEqual(plain(again.run('[S.money, S.school.cnh, S.vehicle ?? null]')), [150, false, null]);
  const blocked = { getItem() { throw Error('bloqueado'); }, setItem() { throw Error('bloqueado'); }, removeItem() { throw Error('bloqueado'); } };
  assert.equal(open(blocked, blocked).run(`Garagem.takeVehicle('uber'); writeSave(); S.money`), 150);
});

test('com o jogo aberto em duas abas, a que ficou para trás para de salvar', () => {
  const disk = storage();
  const { run, context } = open(disk);
  run(`Garagem.takeVehicle('uber'); writeSave()`);
  context.onstorage({ key: 'bandeira-save-v1' });
  run('S.money = 1; writeSave()');
  assert.equal(open(disk).run('S.money'), 150);
});
