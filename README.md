# 2048 Web

<p align="center">
  <img src="./docs/assets/banner_hero_1600x900.png" alt="2048 Web - Quebra-cabeca 4x4 em Tema Azul Espacial" width="100%" />
</p>

<p align="left">
  <img src="https://img.shields.io/badge/HTML5-CSS3%20%2B%20JS%20Puro-316AF1?style=flat-square" alt="HTML5 CSS3 e JS Puro" />
  <img src="https://img.shields.io/badge/Matriz-4x4%20%2B%20Desfazer-ED2EAD?style=flat-square" alt="Matriz 4x4 e Desfazer" />
  <img src="https://img.shields.io/badge/Licenca-MIT-0D1117?style=flat-square" alt="Licenca MIT" />
  <a href="https://edvan.org/projetos/2048/" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/Projeto-edvan.org-0088FF?style=flat-square" alt="Pagina no edvan.org" /></a>
</p>

Implementacao do classico quebra-cabeca 2048 em HTML5, CSS3 e JavaScript puro com paleta em escala azul espacial, ciano, roxo e magenta (`#000922` / `#19236E` / `#ED2EAD`), preservando a licenca MIT original (`LICENSE.txt`), com suporte a teclado (`Setas`, `WASD`, `Z`, `R`), gestos swipe, botao **Desfazer** e persistencia segura em `localStorage`.

---

## O que o projeto entrega

- **Jogabilidade 4x4 fiel e responsiva:** deslize e fusao de blocos com spawn ponderado (`2` ou `4`), placar **PONTOS** / **RECORDE** em tempo real e transicoes suaves com fonte local `Clear Sans`.
- **Controles completos (Desktop e Touch):** teclas de seta, `WASD`, atalhos Vim (`H/J/K/L`), **`Z`** para desfazer jogada, **`R`** para reiniciar e swipe via Pointer Events no mobile sem disparo duplo.
- **Botao Desfazer e modo Continue:** restauracao da jogada anterior (matriz e pontuacao) e possibilidade de continuar pontuando apos alcancar o bloco **2048**.
- **Persistencia segura e acessivel:** recuperacao protegida com `try/catch` contra estados corrompidos no `localStorage`, botoes semanticos focaveis, contraste AAA no bloco `128` (`#062134` em `#72CAED`) e tema azul preservado em telas mobile.

---

## Capturas Reais da Aplicacao

| Tela inicial (Desktop) | Partida ativa com Desfazer | Vitoria no bloco 2048 | Versao mobile 390x844 |
| :---: | :---: | :---: | :---: |
| ![Tela inicial desktop](./docs/prints/01_tela_inicial.png) | ![Gameplay em andamento](./docs/prints/02_gameplay.png) | ![Tela de vitoria 2048](./docs/prints/03_recursos_ou_pontuacao.png) | ![Mobile responsivo](./docs/prints/04_mobile.png) |

---

## Tecnologias e Estrutura

| Tecnologia | Papel no Projeto |
| :--- | :--- |
| **HTML5 semantico** | Tabuleiro 4x4, placar acessivel (`aria-live`) e dialogo de vitoria/derrota |
| **CSS3** | Paleta azul espacial, fonte `Clear Sans` local (WOFF) e responsividade mobile |
| **JavaScript puro** | Motor `GameManager`, `Grid`, `Tile`, `HTMLActuator`, `KeyboardInputManager` e `LocalStorageManager` |

```text
2048-Web/
├── docs/
│   ├── assets/
│   │   ├── banner_hero_1600x900.png
│   │   ├── icone_512.png
│   │   ├── promo_1x1.png
│   │   └── promo_9x16.png
│   └── prints/
│       ├── 01_tela_inicial.png
│       ├── 02_gameplay.png
│       ├── 03_recursos_ou_pontuacao.png
│       └── 04_mobile.png
├── js/
│   ├── animframe_polyfill.js
│   ├── application.js
│   ├── bind_polyfill.js
│   ├── classlist_polyfill.js
│   ├── game_manager.js
│   ├── grid.js
│   ├── html_actuator.js
│   ├── keyboard_input_manager.js
│   ├── local_storage_manager.js
│   └── tile.js
├── meta/
├── style/
├── favicon.ico
├── index.html
├── LICENSE
├── LICENSE.txt
└── README.md
```

---

## Como Executar Localmente

1. Clone o repositorio:

```bash
git clone https://github.com/Edvan-Pinheiro/2048-Web.git
cd 2048-Web
```

2. Inicie um servidor HTTP local (recomendado para carregamento da fonte `Clear Sans`):

```bash
python3 -m http.server 8000
```

3. Acesse `http://localhost:8000` no navegador.

---

## Demonstracao e Portfolio

- **Pagina do Projeto:** [https://edvan.org/projetos/2048/](https://edvan.org/projetos/2048/)
- **Aplicacao Original:** [https://edvan.org/projetos/projeto/2048/](https://edvan.org/projetos/projeto/2048/)
- **Portfolio Oficial:** [https://edvan.org](https://edvan.org)

---

## Licenca

Base adaptada sob a licenca **MIT** original preservada em [LICENSE.txt](./LICENSE.txt) e [LICENSE](./LICENSE).

---

Desenvolvido por **[Edvan Pinheiro](https://edvan.org)** · [contato@edvan.org](mailto:contato@edvan.org)
