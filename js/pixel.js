'use strict';
// Câmera "Pixel 2D", o desenho do Bandeira 2: tudo no canvas do jogo, visto de cima.
// Tem as mesmas funções da cena 3D (src/view.js), e o main.js usa uma ou outra.

const PixelStage = {
  frame: null, marks: null, trees: null, tree: null,
  show(on) { canvas.hidden = !on; },
  begin(frame) { this.frame = frame; },
  // Na Tijuca, as faixas da rua e as árvores são objetos da cena 3D. Aqui elas são desenhadas por cima do mapa.
  ground() {
    if (!city.geo) return;
    if (!this.marks) {
      this.marks = [];
      city.realGraph.markings((x, y, dx, dy, start, end, left, right, center) => this.marks.push({
        x: x + dx * (start + end) / 2 - dy * (left + right) / 2, y: y + dy * (start + end) / 2 + dx * (left + right) / 2,
        a: Math.atan2(dy, dx), w: end - start, h: Math.max(1, right - left), color: center ? '#ebc463' : '#dcd9c8' }));
      this.trees = city.geo.trees.map(([x, z]) => city.project(x, z));
      const [tree, g] = makeCanvas(18, 18);
      pxCircle(g, 11, 11, 6, 'rgba(0,0,0,0.28)');
      drawTree(g, 0, 0, Math.random, PIXEL_ART);
      this.tree = tree;
    }
    const seen = (p) => p.x > camX - 12 && p.y > camY - 12 && p.x < camX + view.w + 12 && p.y < camY + view.h + 12;
    for (const m of this.marks) if (seen(m)) {
      ctx.save(); ctx.translate(m.x - camX, m.y - camY); ctx.rotate(m.a);
      ctx.fillStyle = m.color; ctx.fillRect(-m.w / 2, -m.h / 2, m.w, m.h); ctx.restore();
    }
    for (const t of this.trees) if (seen(t)) ctx.drawImage(this.tree, Math.round(t.x - camX) - 8, Math.round(t.y - camY) - 8);
  },
  finish() {},
  height() { return 0; },
  setOverhead() {},

  vehicle(spr, x, y, a, braking, isPlayer) {
    const sx = Math.round(x - camX), sy = Math.round(y - camY);
    const hw = spr.img.width >> 1, hh = spr.img.height >> 1;
    if (sx < -hw - 5 || sy < -hw - 5 || sx > view.w + hw + 5 || sy > view.h + hw + 5) return;
    ctx.save(); ctx.translate(sx + 1, sy + 2); ctx.rotate(a); ctx.drawImage(spr.shadow, -hw, -hh); ctx.restore();
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(a); ctx.drawImage(braking ? spr.brake : spr.img, -hw, -hh); ctx.restore();
    if (!isPlayer || !this.frame.flying) return;
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(time * 28);
    ctx.fillStyle = '#34404a'; ctx.fillRect(-17, -1, 34, 2);
    ctx.fillStyle = '#fff3ba'; ctx.fillRect(-17, -1, 3, 2); ctx.fillRect(14, -1, 3, 2);
    ctx.restore();
  },
  // seta que gira em volta do veículo
  direction(target, icon) {
    const dx = target.x - player.x, dy = target.y - player.y;
    if (Math.hypot(dx, dy) <= 40) return;
    const a = Math.atan2(dy, dx);
    ctx.save();
    ctx.translate(Math.round(player.x + Math.cos(a) * 22 - camX), Math.round(player.y + Math.sin(a) * 22 - camY));
    ctx.rotate(a); ctx.drawImage(icon, -4, -4); ctx.restore();
  },
  text(text, x, y, color, shadow = 1) {
    ctx.textAlign = 'center';
    ctx.fillStyle = '#000'; ctx.fillText(text, x + shadow, y + shadow);
    ctx.fillStyle = color; ctx.fillText(text, x, y);
  },
  worldText(text, x, y, color, lift = 11) {
    ctx.font = '12px VT323, monospace';
    this.text(text, Math.round(x - camX), Math.round(y - camY) - lift, color);
  },
  floatText(text, x, y, color, alpha) {
    ctx.globalAlpha = alpha;
    this.worldText(text, x, y, color, 0);
    ctx.globalAlpha = 1;
  },
  announcement(text) {
    ctx.font = '48px VT323, monospace';
    this.text(text, Math.round(view.w / 2), Math.round(view.h / 2) - 24, '#ffd23f', 2);
  },
};
