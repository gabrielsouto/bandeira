'use strict';
// Escolhe a cidade da partida e só então liga o jogo: a Tijuca precisa dos arquivos do mapa.
const TijucaData = {};
const CITY = Partida.load().city;
(async () => {
  const button = document.getElementById('startbtn');
  button.disabled = true;
  async function json(name) {
    const response = await fetch('data/' + name + '.json');
    if (!response.ok) throw Error(name);
    return response.json();
  }
  if (CITY === 'tijuca') try {
    const [map, streets, rail] = await Promise.all([json('tijuca'), json('tijuca-ruas'), json('circuito-vlt')]);
    Object.assign(TijucaData, { map, streets, rail });
  } catch (error) {
    console.error(error);
    button.firstElementChild.textContent = 'Não consegui carregar a Tijuca';
    const other = document.createElement('button');
    other.className = 'ghost'; other.textContent = 'Jogar na cidade original';
    other.addEventListener('click', () => {
      const url = new URL(location.href);
      url.searchParams.set('cidade', 'original');
      location.replace(url);
    });
    button.after(other);
    return;
  }
  const script = document.createElement('script');
  script.src = 'js/main.js';
  script.onload = () => { button.disabled = false; };
  document.body.appendChild(script);
})();
