# Bandeira

Dirija pela cidade, atenda chamadas e ganhe dinheiro em 22 modalidades. Este repositório reúne em um só jogo o [Bandeira 2](https://github.com/gabrielsouto/bandeira2), o [3](https://github.com/gabrielsouto/bandeira3), o [4](https://github.com/gabrielsouto/bandeira4) e o [5](https://github.com/gabrielsouto/bandeira5).

**[Jogar](https://gabrielsouto.github.io/bandeira/)** · [Manual do jogador](https://gabrielsouto.github.io/bandeira/ajuda.html)

| Pixel 2D | 3D de cima | 3D atrás |
| --- | --- | --- |
| ![Cidade original em pixel, vista de cima](docs/pixel.jpg) | ![Cidade original em 3D, vista de cima](docs/cima.jpg) | ![Tijuca em 3D, com a câmera atrás do carro](docs/atras.jpg) |

## O que dá para escolher

Tudo é escolhido na tela inicial e pode mudar no meio do jogo.

| Tecla | Troca | Opções |
| --- | --- | --- |
| **J** | Modalidade | Rebu, 66, Táxi, Moto Rebu, euComida, 66Comida, Autoescola, Mercado Leve, Amazoom, Xopi, Van escolar, Carro elétrico, Rebu Envios, Ambulância, Ônibus urbano, VLT, Farmácia de bike, Barcas, Táxi aéreo, Polícia, Passeador de cachorros e Gincana da Rádio |
| **N** | Cidade | Cidade original (Bandeira 2, 3 e 4) ou Tijuca (Bandeira 5) |
| **F2** | Câmera | Pixel 2D (Bandeira 2), 3D de cima (3 e 5), 3D atrás do veículo (4 e 5) ou **3D realista** |

## Modo 3D realista

A câmera **3D realista** refaz a cidade, os veículos e a luz, sem mudar as regras, os comandos nem o lugar das ruas. Aqui os postes são sólidos, como as árvores.

![Noite de chuva no modo realista](docs/realista.jpg)

O dia, a tarde e a noite seguem o relógio do jogo. A chuva também: ela vai e volta ao longo das horas, e o chão seca aos poucos depois dela.

| Nível | O que entra |
| --- | --- |
| 0 | O 3D atrás de sempre |
| 1 | Prédios mais altos, com janelas, varandas, letreiros, fios e postes |
| 2 | Tijolo, reboco, asfalto e metal com relevo |
| 3 | Sombras do sol |
| 4 | Sombra nos cantos e embaixo dos veículos |
| 5 | Reflexo nas poças e na água |
| 6 | Brilho nas luzes e faróis dos outros carros |
| 7 | Luz visível na neblina, à noite |
| 8 | Respingos e borrão de velocidade |
| 9 | Cor e contraste de cinema |

No automático, o modo começa no nível 1 e sobe enquanto o aparelho aguenta. As teclas **0** a **9** fixam um nível, e um clique no painel à esquerda passa pelos níveis até voltar ao automático. Os efeitos são preparados em segundo plano, antes de entrar em cena. Se os quadros caem, o jogo reduz a resolução e o nível. Se nem o nível 1 couber, ou se a página fechar travada, ele volta para o 3D atrás.

Para comparar os níveis no mesmo instante, com o jogo aberto e o Playwright instalado: `node tools/capturar.mjs --cidade original --x 700 --y 664 --a 0 --niveis 0,9 --hora 21 --chuva 1`.

## Jogo salvo

O jogo se salva sozinho no navegador. **Continuar** devolve o dinheiro, a nota, a garagem, o relógio, o lugar no mapa e os serviços em andamento. Quem troca de modalidade ou de cidade não perde o serviço atual: ele fica em pausa até o jogador voltar.

Na primeira abertura, o jogo soma o que foi ganho nos quatro jogos separados, se eles foram jogados no mesmo navegador em `gabrielsouto.github.io`. Os saves antigos não são alterados.

## Rodar localmente

Com Node.js, execute `npm start` e abra <http://127.0.0.1:4170/>. O pacote 3D (`game.bundle.js`) e os mapas já estão incluídos. Depois de mexer em `src/`, rode `npm ci` e `npm run build`, e inclua o pacote novo no commit, porque o GitHub Pages serve os arquivos como estão.

| Parâmetro de URL | Uso |
| --- | --- |
| `cidade=original` ou `cidade=tijuca` | Abrir em uma das cidades |
| `camera=pixel`, `cima`, `atras` ou `real` | Abrir com uma das câmeras |
| `nivel=5` | Abrir o modo realista em um nível |
| `hora=21` | Começar o solo à noite |
| `chuva=1` ou `chuva=0` | Fixar o modo realista com ou sem chuva |
| `sala=TEST&turno=2` | Disputar um turno de dois minutos no servidor local |
| `lag=200&jitter=60` | Simular atraso na rede das salas |

**Testes.** `npm test` na raiz e em `server/`.

## Jogar com amigos

As salas usam WebSocket e Cloudflare Durable Objects. Para testar em rede local, execute também `npm ci` e `npm run dev` em `server/` (porta 8787).

O site publicado usa o servidor que já existia para o Bandeira 2, que só conhece a cidade original. Para ter salas na Tijuca, publique o servidor deste repositório com `npx wrangler login` e `npm run deploy` em `server/`, e depois atualize `NET_SERVER_PROD` e `NET_SERVER_CITIES` em [js/net.js](js/net.js).

## Onde encontrar o código

| Parte do jogo | Arquivos |
| --- | --- |
| Tela inicial, laço principal e menus | [index.html](index.html) · [js/main.js](js/main.js) · [js/hud.js](js/hud.js) |
| Save, pausa dos serviços e troca de cidade | [js/partida.js](js/partida.js) · [js/garagem.js](js/garagem.js) |
| Cidades | [js/city.js](js/city.js) (original) · [js/tijuca-city.js](js/tijuca-city.js) e [js/tijuca-roads.js](js/tijuca-roads.js) (Tijuca) · [js/render-city.js](js/render-city.js) (desenho do mapa) |
| Câmeras | [js/pixel.js](js/pixel.js) (2D) · [src/view.js](src/view.js) (3D) |
| Modo 3D realista | [src/real](src/real): cidade, veículos, texturas, céu, chuva, ritmo e efeitos de imagem · [js/clima.js](js/clima.js) (quando chove) |
| Modalidades | [js/vehicles.js](js/vehicles.js) e os demais arquivos de [js/](js/) |
| Salas | [server/src](server/src) · [js/multi.js](js/multi.js) · [js/net.js](js/net.js) |

## Mapa da Tijuca

As ruas, os prédios e as calçadas usam dados do OpenStreetMap e do Instituto Pereira Passos. Postos, oficinas, VLT, barcas e ocorrências são elementos do jogo. [Fontes e licenças da cartografia](data/FONTES.md) · [Referências da arquitetura](data/REFERENCIAS.md) · [Licença do Three.js](THREE-LICENSE.txt).
