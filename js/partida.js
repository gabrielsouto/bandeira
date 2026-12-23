'use strict';
// A partida do solo: o que é salvo, em qual cidade ela está e o que fica em pausa numa troca.
// Dinheiro, nota, contadores e garagem são um só. O que tem lugar no mapa (posição, serviços em andamento)
// pertence à cidade: ao trocar de cidade ele vai para S.worlds e volta quando o jogador voltar.

const SAVE_KEY = 'bandeira-save-v1';
const RESUME_KEY = 'bandeira-seguir'; // só entre um recarregamento e outro (troca de cidade)
const CITIES = {
  original: { name: 'Cidade original' },
  tijuca: { name: 'Tijuca' },
};
const COUNTERS = ['rides', 'parcels', 'envios', 'rescues', 'ocorrencias', 'busPassengers', 'vltTrips', 'ferryTrips', 'airTrips', 'dogWalks', 'schoolLegs'];
// serviço em andamento de cada modalidade que já guarda o próprio estado em S
const JOB_STATE = { escolar: 'schoolRoute', passeador: 'dogWalk', aereo: 'flight', barcas: 'ferryRun', vlt: 'vltRun', onibus: 'busRoute',
  envios: 'shipment', ambulancia: 'rescue', policia: 'ocorrencia', gincana: 'gincana' };
const WORLD_KEYS = [...Object.values(JOB_STATE), 'airPad', 'ferryDock', 'pos', 'paused'];

function defaultSave() {
  return { v: 1, seed: 20261118, city: 'original', money: 150, ratings: [5, 5, 5, 5, 5], ...Object.fromEntries(COUNTERS.map(k => [k, 0])),
    garage: {}, earned: 0, aura: 0, paused: {}, worlds: {}, school: { best: [], cnh: false },
    car: { spare: true, fuel: 70, health: 100, wear: 8, temp: 50, problems: { flat: false, overheat: false, brakes: false, battery: false, dirty: false } } };
}

function writeSave() {
  // só o solo grava; numa sala, S é um estado à parte
  if (mode === 'title' || GAME.mode !== 'solo' || Partida.locked) return;
  Partida.capture();
  Partida.store();
}

const Partida = {
  saved: null, locked: false, stale: false, warned: false, next: null,

  read(key, area = 'localStorage') {
    try { return JSON.parse(globalThis[area].getItem(key)); } catch (e) { return null; }
  },
  store() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); return true; } catch (e) {
      if (!this.warned) toast('O navegador não deixou salvar o jogo. Libere o armazenamento deste site.', 'bad');
      this.warned = true;
      return false;
    }
  },
  // preferência do jogador; na primeira vez vale a que ele usava nos jogos separados
  pref(name) {
    try {
      for (const game of ['bandeira', 'bandeira5', 'bandeira4', 'bandeira3', 'bandeira2']) {
        const value = localStorage.getItem(game + '-' + name);
        if (value !== null) return value;
      }
    } catch (e) { /* storage bloqueado */ }
    return null;
  },
  setPref(name, value) { try { localStorage.setItem('bandeira-' + name, value); } catch (e) { /* storage bloqueado */ } },

  // completa um save com o que versões mais antigas não tinham
  normalize(s) {
    if (!s || s.v !== 1 || !Number.isFinite(s.money) || !s.car) return null;
    // Garagens antigas guardavam carros, vans e bikes pelo tipo de carroceria.
    const oldSlots = { car: 'uber', van: 'escolar', bike: 'comida66' };
    const garage = Object.fromEntries(Object.entries(s.garage || {}).map(([key, car]) => [oldSlots[key] || key, car]));
    const carSlot = s.vehicle || oldSlots[s.carSlot] || s.carSlot || 'uber';
    const base = defaultSave();
    if (!VEHICLES[s.vehicle]) s = { ...s, vehicle: undefined };
    return { ...base, ...s, garage, carSlot, dogWalk: Passeador.restore(s.dogWalk), car: { ...base.car, ...s.car } };
  },

  load() {
    this.next = this.read(RESUME_KEY, 'sessionStorage');
    try { sessionStorage.removeItem(RESUME_KEY); } catch (e) { /* storage bloqueado */ }
    const s = this.normalize(this.read(SAVE_KEY)) || this.importOld() || defaultSave();
    // link de sala sem cidade é dos jogos anteriores, que só tinham a original
    const params = new URLSearchParams(location.search), asked = params.get('cidade') || (params.get('sala') && 'original');
    this.enterCity(s, CITIES[asked] ? asked : CITIES[s.city] ? s.city : 'original');
    this.saved = s;
    return s;
  },

  // Primeira abertura: junta o que foi ganho nos jogos separados, que ficam no mesmo endereço. Eles não são alterados.
  importOld() {
    const olds = [2, 3, 4, 5].map(n => ({ city: n === 5 ? 'tijuca' : 'original', s: this.normalize(this.read(`bandeira${n}-save-v1`)) })).filter(o => o.s);
    const schools = [2, 3, 4, 5].map(n => this.read(`bandeira${n}-autoescola`)).filter(p => p && Array.isArray(p.best));
    if (!olds.length && !schools.length) return null;
    const s = defaultSave(), start = s.money;
    for (const p of schools) {
      p.best.forEach((stars, i) => { s.school.best[i] = Math.max(s.school.best[i] || 0, stars || 0); });
      s.school.cnh ||= !!p.cnh;
    }
    if (!olds.length) return s;
    // o jogo em que mais se ganhou manda na garagem, na nota e no lugar onde a partida recomeça
    olds.sort((a, b) => (b.s.earned || 0) - (a.s.earned || 0));
    for (const { s: old, city } of olds) {
      s.money += old.money - start;
      for (const key of ['earned', 'aura', ...COUNTERS]) s[key] += old[key] || 0;
      for (const [slot, car] of [[old.carSlot, old.car], ...Object.entries(old.garage)]) s.garage[slot] ||= car;
      s.worlds[city] ||= Object.fromEntries(WORLD_KEYS.filter(k => old[k] != null).map(k => [k, old[k]]));
    }
    const { s: main, city } = olds[0];
    Object.assign(s, { ratings: main.ratings, vehicle: main.vehicle || main.carSlot, job: main.job, carSlot: main.carSlot, imported: true });
    s.money = Math.max(CREDIT_LIMIT, Math.round(s.money * 100) / 100);
    s.car = s.garage[s.carSlot]; delete s.garage[s.carSlot];
    Object.assign(s, { city }, s.worlds[city]); delete s.worlds[city];
    return s;
  },

  enterCity(s, key) {
    if (s.city === key) return;
    s.worlds[s.city] = Object.fromEntries(WORLD_KEYS.filter(k => s[k] != null).map(k => [k, s[k]]));
    for (const k of WORLD_KEYS) delete s[k];
    Object.assign(s, { paused: {}, city: key }, s.worlds[key]);
    delete s.worlds[key];
  },

  // ---------- salvar e retomar ----------
  capture() {
    S.clock = gameMin;
    S.pos = { x: player.x, y: player.y, a: player.a };
    S.care = { legs: Care.legs, stallT: Care.stallT, overheated: Care.overheated };
    const service = activeJob().snapshot?.();
    if (service) S.paused[Veh.key] = service; else delete S.paused[Veh.key];
  },
  // carro no lugar em que ficou, já com a cidade pronta
  place() {
    const p = S.pos;
    if (!p || ![p.x, p.y, p.a].every(Number.isFinite)) return;
    Object.assign(player, { x: clamp(p.x, 0, city.W * TILE), y: clamp(p.y, 0, city.H * TILE), a: p.a });
  },
  // ninguém volta dentro de um prédio, na água ou em cima de outro carro
  clearSpot() {
    if (!Veh.cur.guided && city.solid(Math.floor(player.x / TILE), Math.floor(player.y / TILE))) {
      const distance = t => Math.hypot((t.x + 0.5) * TILE - player.x, (t.y + 0.5) * TILE - player.y);
      const road = city.roadTiles.reduce((a, b) => distance(a) < distance(b) ? a : b);
      player.x = (road.x + 0.5) * TILE; player.y = (road.y + 0.5) * TILE;
    }
    traffic.cars = traffic.cars.filter(car => Math.hypot(car.x - player.x, car.y - player.y) > 60);
  },
  // guarda o serviço da modalidade atual para continuar depois, sem multa
  pause() {
    const job = activeJob(), service = job.snapshot?.();
    if (service) S.paused[Veh.key] = service; else delete S.paused[Veh.key];
    if (job.shelve) job.shelve(); else if (job.offer) job.decline();
  },
  resume() {
    const service = S.paused[Veh.key];
    delete S.paused[Veh.key];
    return !!service && activeJob().restore(service);
  },
  pending(key) { return !!(S.paused[key] || S[JOB_STATE[key]]); },

  // ---------- trocar de cidade e recomeçar (recarregam a página) ----------
  reload(next) {
    this.locked = true;
    try { sessionStorage.setItem(RESUME_KEY, JSON.stringify(next)); } catch (e) { /* abre na tela inicial */ }
    const url = new URL(location.href);
    url.searchParams.delete('cidade');
    if (url.href === location.href) location.reload(); else location.replace(url);
  },
  changeCity(key) {
    if (key === S.city) return;
    const play = mode !== 'title';
    if (play) this.capture();
    this.enterCity(S, key);
    if (!this.store()) { this.enterCity(S, CITY); return; }
    this.reload({ play, vehicle: Veh.key });
  },
  reset() {
    S = { ...defaultSave(), city: S.city };
    if (this.store()) this.reload({});
  },

  summary() {
    if (!S.vehicle) return '';
    const clock = Number.isFinite(S.clock) ? ' · ' + clockStr(S.clock) : '';
    return `Jogo salvo: ${fmtMoney(S.money)} · ${VEHICLES[S.vehicle].name}${clock}`;
  },
  cityMenu() {
    showModal('CIDADE', 'O dinheiro e a garagem vão com você. Cada cidade guarda onde você parou e os serviços em andamento.',
      Object.entries(CITIES).map(([key, { name }]) => ({ label: name + (key === CITY ? ' (atual)' : ''), disabled: key === CITY,
        run: () => this.changeCity(key) })));
  },
};

// O jogo aberto em outra aba passou a salvar: esta para, para não apagar o que a outra ganhou.
if (typeof window !== 'undefined') window.addEventListener('storage', (e) => {
  if (e.key !== SAVE_KEY || typeof mode === 'undefined' || GAME.mode !== 'solo') return;
  if (mode === 'title') { Partida.stale = true; return; }
  if (Partida.locked) return;
  Partida.locked = true;
  toast('O jogo foi aberto em outra aba. Esta aba parou de salvar.', 'warn');
});
