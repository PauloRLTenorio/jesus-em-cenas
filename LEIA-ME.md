# Jesus em Cenas

Versão em cenas animadas e tocáveis do livro **Vida de Jesus**, com pouco texto, muita imagem, movimento calmo, som e voz opcionais. Segue o roteiro em `roteiro.md`. Vai entrar na página `estudos-biblicos` como mais um cartão.

## Estado (06/12/2026)
- [x] Roteiro (14 cenas, todas do livro) — `roteiro.md`
- [x] Pedidos para o Gemini — `pedidos-gemini/`; folhas 1 a 5 geradas e recortadas (52 personagens/objetos em `assets/sprites/`, 12 cenários em `assets/fundos/`)
- [x] **Roteiro completo montado: 13 cenas + tela inicial** — Belém, Nazaré, batismo, bom Pastor, Hosana, crianças, última ceia, Getsêmani, cruz (só símbolo), túmulo vazio, paz seja convosco, ascensão, lar florido. Abrir: `ABRIR-OFFLINE.command` do `../` e `http://localhost:8788/jesus-em-cenas/`
- [x] Som sintetizado (`js/som.js`) e voz única: a do navegador (`speechSynthesis`, mesma lógica do site VJ, ritmo 0,92, lê o texto da cena); a gravação `audio/voz/Luciana/` só entra se o aparelho não tiver voz em português. Ambos desligados no começo
- [x] Voz escolhida pelo Paulo (06/12/2026): só a do navegador, sem botão para trocar; as outras gravações foram apagadas
- [ ] **Paulo:** gerar a folha 2F só de aves (`pedidos-gemini/2f-folha-aves-voando.txt` → `folha-2f-aves.jpg`; 3 posições de asa por ave; a 2E deu aves com 4 asas). Da 2E só se aproveita o Jesus no jumentinho
- [ ] **Paulo:** gerar a folha 2E (`pedidos-gemini/2e-folha-jumentinho-e-aves.txt` → `imagens-do-gemini/folha-2e-jumentinho-e-aves.jpg`): Jesus montado no jumentinho (substitui o Jesus sentado na cena Hosana) e aves com asas esticadas, 2 posições (cena do lar florido; hoje usa pombas)
- [ ] **Paulo:** gerar a folha 2G (`pedidos-gemini/2g-folha-serrando-e-dormindo.txt` → `imagens-do-gemini/folha-2g-serrando.jpg`): Jesus menino serrando (cena Nazaré: começa sem ferramenta, ao tocar aparece serrando) e Pedro/Tiago dormindo (cena Getsêmani: hoje só o João dorme)
- [ ] **Paulo:** testar com a criança (reação a movimento/som) e dizer o que ajustar
- [ ] **Paulo:** testar com a criança e dizer o que ajustar (ritmo, sons, o que assusta ou agrada)
- [ ] Repositório + GitHub Pages (`noindex` até o "coloca em produção"); cartão em `../estudos-biblicos/estudos.json` (capa já feita: `capas/jesus-em-cenas.jpg`); `offline.html` e `COMO-ABRIR-OFFLINE.txt` já têm a entrada

## Como funciona
- `js/cenas.js`: lista `CENAS` (fundo, personagens com posição x/y/altura em %, texto, link do trecho, uma ação por toque). Para criar cena nova, copie uma existente.
- `_trabalho/recortar.py` (`sprites`, `nomear`, `fundos`) corta as folhas do Gemini; `_trabalho/nomes.json` dá nome a cada recorte; `_trabalho/gerar_voz.py` grava a narração. Depois do `nomear`, rodar `_trabalho/alinhar_aves.py` (alinha pelo olho os 3 quadros de cada ave/pomba, para não "pular" de tamanho ao bater asas).
- `_trabalho/` não vai ao GitHub. A voz toca por Web Audio (o servidor local do Mac não serve áudio direito ao Safari).

## Regras
- Palavras próprias (nada de copiar o texto do livro) + link para o trecho exato no site do EGW.
- Pasta `imagens-do-gemini/`: imagens originais; **não** colocar texto do livro aqui.
- Calmo e previsível: avança só com toque, nada começa sozinho, botões grandes, sem susto, opção de reduzir movimento, som e voz desligados no início.
- Sem build, caminhos relativos, funciona sem internet (igual CSRA/VJ).

## Ajustes feitos após o 1º teste (06/12/2026)
- Grilos: eram tom puro pulsando (parecia apito/sino); agora são pios de ruído, irregulares e baixinhos. Sino das ações e pios dos pássaros mais suaves. Se ainda incomodar, remover `grilos` de `AMBIENTES.noite` em `js/som.js`.
- Voz: só a do navegador (a do site VJ). Botão "Trocar voz" removido a pedido dele.
- Aves do lar florido: provisoriamente pombas (asas abertas).

## Ideias futuras (não fazer sem pedir)
- Dica de toque mais clara (mão animada + voz "toque em Jesus"; hoje qualquer toque na cena aciona e só o brilho marca o item).
- Versão mais próxima de vídeo (cenário em camadas com câmera, personagens por partes, clipes de vídeo de IA, ou Remotion para MP4) e uma história por capítulo de *O Desejado de Todas as Nações* (ID 1813).


## Folha 2G (06/12/2026)
Nazaré refeita (Jesus menino sem ferramenta; ao tocar, aparece serrando, 2 quadros alternados + som de serra) e Getsêmani com os três dormindo. Depois do `nomear`, rodar também `_trabalho/alinhar_serra.py` (alinha os 2 quadros pelo cavalete).
