'use strict';

const TaxiAereo = {
  pads: [], dwell: 0, landingRadius: 14, stopSpeed: 0.5, dwellSeconds: 2,
  get state() { return S.flight ? 'route' : 'idle'; },
  init(city) {
    this.width = city.W * TILE;
    this.height = city.H * TILE;
    this.cruiseHeight=city.geo ? Math.max(...city.geo.buildings.map(b=>b.height*city.geoScale))+30 : 69;
    const roofs = city.buildings.map(b => ({
      x: (b.x0 + b.x1 + 1) * TILE / 2, y: (b.y0 + b.y1 + 1) * TILE / 2,
    }));
    if(city.geo){
      for(let k=roofs.length-1;k>=0;k--){
        const p=roofs[k],tx=Math.floor(p.x/TILE),ty=Math.floor(p.y/TILE);
        if(![[-1,0],[1,0],[0,0],[0,1],[0,-1]].every(([dx,dy])=>city.get(tx+dx,ty+dy)===T.BUILDING))roofs.splice(k,1);
      }
    }
    this.pads = [[0.2, 0.2, 'Noroeste'], [0.8, 0.3, 'Leste'], [0.5, 0.8, 'Sul']].map(([u, v, name]) => {
      const distance = p => Math.hypot(p.x - u * this.width, p.y - v * this.height);
      roofs.sort((a, b) => distance(a) - distance(b));
      return { ...roofs.shift(), name: 'Heliponto ' + name };
    });
    this.curbs = city.curbs;
  },
  origin() { return this.pads[S.airPad || 0]; },
  enter(car) {
    const p = S.flight || this.origin();
    Object.assign(car, { x: p.x, y: p.y, a: p.a || 0, speed: 0, vx: 0, vy: 0, vF: 0,
      vR: 0, throttle: 0, steer: 0, braking: true });
    this.dwell = 0;
  },
  leave(car) {
    this.enter(car);
    const distance = p => Math.hypot(p.x - car.x, p.y - car.y);
    const curb = this.curbs.reduce((best, p) => distance(p) < distance(best) ? p : best);
    car.x = curb.x; car.y = curb.y;
  },
  accept() {
    if (S.flight) return;
    const dest = ((S.airPad || 0) + R.i(1, this.pads.length - 1)) % this.pads.length;
    const from = this.origin(), to = this.pads[dest];
    S.flight = { x: from.x, y: from.y, a: Math.atan2(to.y - from.y, to.x - from.x),
      dest, boarded: false, fare: Math.round(25 + Math.hypot(to.x - from.x, to.y - from.y) / 25) };
    this.enter(player); writeSave();
    toast('Aguarde o embarque no heliponto.');
  },
  cancel() {
    if (!S.flight) return;
    S.flight = null; this.enter(player); writeSave();
    toast('Voo cancelado. Helicóptero de volta ao heliponto de origem.');
  },
  target() {
    const f = S.flight;
    return f && { ...(f.boarded ? this.pads[f.dest] : this.origin()), kind: f.boarded ? 'drop' : 'pick' };
  },
  drive(car, inp, dt) {
    const f = S.flight;
    if (!f?.boarded) return;
    car.a += (Number(!!inp.right) - Number(!!inp.left)) * 2.5 * dt;
    car.vF = guidedSpeed(car, inp, dt);
    car.vx = Math.cos(car.a) * car.vF; car.vy = Math.sin(car.a) * car.vF;
    car.x = clamp(car.x + car.vx * dt, 12, this.width - 12);
    car.y = clamp(car.y + car.vy * dt, 12, this.height - 12);
    car.speed = Math.abs(car.vF); car.throttle = inp.up ? 1 : 0; car.braking = !!inp.hb;
    Object.assign(f, { x: car.x, y: car.y, a: car.a });
  },
  landingGuide(car) {
    if (!S.flight?.boarded) return null;
    const pad = this.pads[S.flight.dest];
    const dx = pad.x - car.x, dy = pad.y - car.y, distance = Math.hypot(dx, dy);
    const inside = distance <= this.landingRadius;
    const stopped = car.speed <= this.stopSpeed;
    const turn = angDiff(car.a, Math.atan2(dy, dx));
    const brakingDistance = car.speed * car.speed / (2 * car.p.brake);
    let instruction;
    if (inside) instruction = stopped ? 'Mantenha parado · ' + Math.ceil(this.dwellSeconds - this.dwell) + ' s' : 'Sobre o H · segure Espaço';
    else if (car.speed > 20 && distance <= this.landingRadius + brakingDistance + car.speed * 0.45) instruction = 'Freie agora · Espaço';
    else if (Math.abs(turn) > 0.26) instruction = turn > 0 ? 'Vire à direita · D' : 'Vire à esquerda · A';
    else instruction = distance < 90 ? 'Avance devagar até o círculo' : 'Siga até o H marcado';
    return { pad, distance, radius: this.landingRadius, inside, stopped, instruction,
      remaining: inside ? 'Área de pouso' : kmStr(distance),
      progress: this.dwell / this.dwellSeconds };
  },
  update(dt, car) {
    const f = S.flight;
    if (!f) return;
    const p = this.target();
    if (car.speed > this.stopSpeed || Math.hypot(car.x - p.x, car.y - p.y) > this.landingRadius) { this.dwell = 0; return; }
    this.dwell += dt;
    if (this.dwell < this.dwellSeconds) return;
    this.dwell = 0;
    if (f.boarded) {
      S.money += f.fare; S.earned += f.fare; S.airTrips++;
      S.airPad = f.dest; S.flight = null; this.enter(car); Sfx.cash();
      toast('Pouso no ' + p.name + ' · +' + fmtMoney(f.fare), 'good');
    } else {
      f.boarded = true; Sfx.door(); toast('Passageiro a bordo. Siga para o ' + this.pads[f.dest].name + '.');
    }
    writeSave();
  },
  phoneHTML() {
    const f = S.flight;
    if (!f) return '<div class="ph-title">' + this.origin().name + '</div><div class="ph-btns"><button data-act="accept"><kbd>E</kbd> ACEITAR VOO</button></div>';
    const to = this.pads[f.dest];
    const guide = this.landingGuide(player);
    const status = guide ? guide.instruction + ' · ' + guide.remaining : 'Embarcando…';
    return '<div class="ph-title">' + to.name + '</div><div class="ph-row">' + status + ' · ' + fmtMoney(f.fare) + '</div><div class="ph-btns"><button data-act="cancel" class="ghost"><kbd>C</kbd> CANCELAR</button></div>';
  },
  drawWorld(g, cx, cy) {
    for (const p of this.pads) {
      const x = p.x - cx, y = p.y - cy;
      g.fillStyle = '#384958'; g.fillRect(x - 16, y - 16, 32, 32);
      g.strokeStyle = '#ffcf55'; g.strokeRect(x - 14, y - 14, 28, 28);
      g.fillStyle = '#fff4c8'; g.fillRect(x - 6, y - 8, 3, 16);
      g.fillRect(x + 3, y - 8, 3, 16); g.fillRect(x - 3, y - 2, 6, 3);
    }
    const p = this.target();
    if (p) pxDownArrow(g, p.x - cx, p.y - cy - 19, p.kind === 'pick' ? '#39ff88' : '#ffd23f');
  },
  drawMinimap(g, scale) {
    g.fillStyle = '#ffcf55';
    for (const p of this.pads) g.fillRect(p.x * scale - 1, p.y * scale - 1, 3, 3);
  },
  drawLandingRoute(g, scale) {
    if (!S.flight?.boarded) return;
    const p = this.pads[S.flight.dest], x = p.x * scale, y = p.y * scale;
    g.save();
    g.beginPath(); g.moveTo(player.x * scale, player.y * scale); g.lineTo(x, y);
    g.strokeStyle = '#242113'; g.lineWidth = 3; g.stroke();
    g.strokeStyle = '#ffda4c'; g.lineWidth = 1.5; g.setLineDash([4, 3]); g.stroke();
    g.setLineDash([]); g.beginPath(); g.arc(x, y, 7, 0, Math.PI * 2);
    g.fillStyle = '#292617'; g.fill(); g.strokeStyle = '#ffda4c'; g.stroke();
    g.fillStyle = '#fff4aa'; g.font = 'bold 10px monospace'; g.textAlign = 'center';
    g.textBaseline = 'middle'; g.fillText('H', x, y + 0.5); g.restore();
  },
};
