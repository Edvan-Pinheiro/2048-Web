# 2048 Web

<p align="left">
  <img src="https://img.shields.io/badge/Linguagem-JavaScript-0088FF?style=flat-square" alt="Linguagem JavaScript" />
  <img src="https://img.shields.io/badge/Licenca-MIT-0D1117?style=flat-square" alt="Licenca MIT" />
  <img src="https://img.shields.io/badge/Release-v1.0.0-0088FF?style=flat-square" alt="Release v1.0.0" />
  <a href="https://edvan.org/projetos/projeto/2048/" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/Demo-Online-0D1117?style=flat-square" alt="Demonstracao ao Vivo" /></a>
</p>

Implementacao leve do classico jogo 2048 em HTML5, CSS3 e JavaScript puro com identidade visual em escala azul, suporte a teclado e gestos touch, placar persistente no navegador e modo Continue apos atingir o bloco 2048.

---

## Funcionalidades

- Grade 4x4 com movimentacao fluida por setas do teclado no desktop ou gestos de arraste em telas touch.
- Persistencia local de pontuacao atual e recorde via armazenamento do navegador (`local_storage_manager.js`).
- Modo Continue habilitado apos formar o bloco 2048 e reinicio rapido de partida.
- Compatibilidade independente no navegador e integracao modular dentro do ecossistema Web-N-OS.
- Preservacao integral da licenca MIT original (`LICENSE.txt`) com customizacao visual propria.

---

## Tecnologias

| Tecnologia | Papel no Projeto |
| :--- | :--- |
| **HTML5** | Estrutura semantica do tabuleiro e placar |
| **CSS3 / SCSS** | Estilizacao responsiva em paleta azul e animacoes de blocos |
| **JavaScript (ES)** | Motor de matriz 4x4 (`game_manager.js`, `grid.js`, `tile.js`, `html_actuator.js`) |
| **LocalStorage API** | Salvamento automatico do estado da partida e melhor pontuacao |

---

## Estrutura do Projeto

```text
2048-Web/
├── js/
│   ├── animframe_polyfill.js
│   ├── application.js
│   ├── bind_polyfill.js
│   ├── classlist_polyfill.js
│   ├── game_manager.js
│   └── ... (+5 arquivos)
├── meta/
│   ├── apple-touch-icon.png
│   ├── apple-touch-startup-image-640x1096.png
│   └── apple-touch-startup-image-640x920.png
├── style/
│   ├── fonts/
│   ├── helpers.scss
│   ├── main.css
│   └── main.scss
├── favicon.ico
├── index.html
├── LICENSE
├── LICENSE.txt
├── Rakefile
└── README.md
```

---

## Como Executar Localmente

1. Clone o repositorio ou baixe o pacote ZIP da Release `v1.0.0`:

```bash
git clone https://github.com/Edvan-Pinheiro/2048-Web.git
cd 2048-Web
```

2. Abra o arquivo `index.html` diretamente no navegador ou inicie um servidor HTTP local:

```bash
python3 -m http.server 8000
```

3. Acesse `http://localhost:8000` no navegador.

---

## Demonstracao ao Vivo

- **Aplicacao / Demo:** [https://edvan.org/projetos/projeto/2048/](https://edvan.org/projetos/projeto/2048/)
- **Pagina do Projeto:** [https://edvan.org/projetos/2048/](https://edvan.org/projetos/2048/)
- **Portfolio Oficial:** [edvan.org](https://edvan.org)

---

## Licenca

Distribuido sob a licenca **MIT**. Consulte o arquivo [LICENSE](./LICENSE) para mais detalhes.

---

Desenvolvido por **[Edvan Pinheiro](https://edvan.org)** · [oi.edvan.org](https://oi.edvan.org) · [contato@edvan.org](mailto:contato@edvan.org)
