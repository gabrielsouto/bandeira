'use strict';
// Chuva do modo 3D realista. Segue o relógio do jogo, como o dia e a noite: em cada bloco de três horas
// um sorteio fixo diz se chove, quando começa e quanto dura. Só muda o visual, nunca a direção do carro.
const Clima = {
  BLOCK: 180, CHANCE: 0.36, RAMP: 14, DRYING: 80, // minutos do jogo
  forced: null, // ?chuva=0 ou ?chuva=1 fixa o tempo
  draw(n, k) {
    let h = Math.imul(n | 0, 374761393) ^ Math.imul(k, 668265263);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  },
  // 0 = seco, 1 = chovendo forte
  rain(min) {
    if (this.forced !== null) return this.forced;
    const n = Math.floor(min / this.BLOCK);
    if (this.draw(n, 1) >= this.CHANCE) return 0;
    const from = n * this.BLOCK + 5 + this.draw(n, 2) * 50, to = from + 60 + this.draw(n, 3) * 60;
    return clamp(Math.min(min - from, to - min) / this.RAMP, 0, 1) * (0.55 + 0.45 * this.draw(n, 4));
  },
  // o chão molha junto com a chuva e seca devagar depois dela
  wet(min) {
    if (this.forced !== null) return this.forced;
    let wet = 0;
    for (let ago = 0; ago < this.DRYING; ago += 5) wet = Math.max(wet, Math.min(1, this.rain(min - ago) * 1.6) * (1 - ago / this.DRYING));
    return wet;
  },
};
