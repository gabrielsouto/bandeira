# Cartografia da Tijuca

A base de ruas, contornos de edificações, áreas verdes e o traçado da rota em `tijuca.json` são derivados de **© OpenStreetMap contributors**. O conjunto cartográfico é disponibilizado sob a [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/). [Créditos do OpenStreetMap](https://www.openstreetmap.org/copyright).

## Geometria

A [extração da API do OpenStreetMap](https://api.openstreetmap.org/api/0.6/map?bbox=-43.222,-22.922,-43.209,-22.912) foi recortada à caixa da rota com margem de 110 metros em cada lado. Cada ponto usa metros a leste e ao sul da origem geográfica indicada em `meta.origin` (longitude e latitude). Os contornos de edificações são anéis externos de vias fechadas mapeadas. Os polígonos omitem a repetição do primeiro ponto no final.

As larguras usam a medida cadastrada, uma estimativa pelo número de faixas ou uma largura típica da classe viária. As alturas usam a altura cadastrada, três metros por andar informado ou uma aproximação visual estável quando ambos faltam. A aparência de fachadas não consta destes dados.

As posições de 103 árvores vêm de nós OSM marcados com `natural=tree`. A altura, a copa e a espécie não foram medidas no recorte.

## Rota

O [serviço OSRM para carros do FOSSGIS](https://routing.openstreetmap.de/routed-car/route/v1/driving/-43.211446,-22.917624;-43.21141,-22.91725;-43.216831,-22.918852;-43.219634,-22.913751?overview=full&geometries=geojson&steps=true) calculou o percurso na malha OSM. Um ponto intermediário sobre a Barão de Ubá fixa a conversão solicitada. Os endereços de referência são Haddock Lobo 135, Campos Sales 52 e Ibituruna 27. Cada parada indica o ponto sobre a pista e o índice do vértice correspondente da rota. A marca de endereço separada permite indicar o lado do destino e serve como aproximação da fachada.

O percurso soma aproximadamente 2,16 km e passa pela Barão de Ubá, João Paulo I, Doutor Satamini, Afonso Pena, Haddock Lobo, Campos Sales e Ibituruna. O arquivo permite executar o jogo sem consultar serviços de mapas durante a partida.

## Ortofoto municipal de 2024

A imagem `tijuca-orto.webp` é um recorte do [Mosaico de trueortofotos de 2024 do Instituto Pereira Passos, Prefeitura da Cidade do Rio de Janeiro](https://pgeo3.rio.rj.gov.br/arcgis/rest/services/Imagens/Mosaico_2024/ImageServer/info/iteminfo), distribuído pelo IPP com [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). O voo ocorreu no primeiro semestre de 2024 e a resolução original RGB é de 15 cm.

A imagem arquivada é uma referência para os modelos dos colégios. A extensão da imagem e a URL de exportação estão em `tijuca-orto.json`. Durante a partida o jogo desenha pavimento, calçadas, praças e coberturas com a geometria do mapa.

## Superfícies jogáveis

O arquivo `tijuca-ruas.json` reúne os passeios estimados e os contornos usados para o desenho e a colisão. As calçadas seguem a união das pistas, com cantos contínuos nos cruzamentos. A largura dos passeios, a pintura viária e o mobiliário são escolhas de representação. O arquivo combina as vias e edificações OSM com edificações adicionais do cadastro IPP/PCRJ de 2013, creditado abaixo. Cada contorno adicional tem o código municipal no campo `ipp`. O preparo pode ser reproduzido com Python, Shapely e `tools/prepare-streets.py`, passando a extração de feições municipais em GeoJSON WGS84 do recorte. O gerador reserva o espaço da pista ao recortar contornos conflitantes e conserva pátios internos.

## Altura das edificações

O [cadastro Edificações (2013), IPP/PCRJ](https://www.arcgis.com/home/item.html?id=124f1607b57d4292af5c0dfc2ff8572c) e seus [atributos de altimetria](https://services5.arcgis.com/mgrvZxGU0bSJbVld/arcgis/rest/services/Quadras_Lotes_Edificacoes/FeatureServer/0) são licenciados em [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Adaptamos as cotas ao mapa do jogo associando a geometria de cada prédio já existente a uma única edificação municipal. O cruzamento só aceitou interseção correspondente a pelo menos 80% da área de cada um dos dois polígonos, altura plausível e classe de edificação principal ou galpão. Marquises, caixas d'água e projeções secundárias foram excluídas.

Dos 842 contornos existentes, 465 atenderam ao critério. Em 267 deles, o valor municipal medido substituiu a estimativa. Nos outros 198, o modelo preserva a altura explicitamente mapeada no OSM. Atributos e correspondência por índice constam em `edificacoes-ipp.json`: código do prédio, cotas de base e de topo, altura, interseção sobre união (`iou`) e uso efetivo da altura (`used`). O cadastro retrata 2013 e a ortofoto retrata 2024.
