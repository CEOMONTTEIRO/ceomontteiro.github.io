# Portfólio de Mateus Monteiro

**[Abrir o site](https://ceomontteiro.github.io/)**

Site de uma página, em laranja, preto e branco. O nome no topo é interativo: puxe a alça e as letras mudam de largura.

## Tecnologias

React, JavaScript, HTML, CSS e Tailwind CSS. O Vite gera os arquivos finais e o GitHub Actions publica no GitHub Pages.

## Como rodar

Precisa do Node.js 22 ou superior.

```sh
npm install
npm run dev      # abre o site para desenvolvimento
npm test         # roda os testes
npm run build    # gera a versão final em dist/
```

## Onde mexer

| Arquivo | O que tem |
| :-- | :-- |
| `src/data/portfolio.js` | Textos, tecnologias e links |
| `src/components/` | Cada seção do site, uma por arquivo |
| `src/lib/stretch.js` | Conta que transforma o arraste em largura de letra |
| `src/index.css` | Cores, títulos e animações |
| `scripts/prerender.js` | Deixa o HTML pronto antes de publicar |

## Créditos

Fonte Archivo, via Fontsource. O retrato do topo é uma versão digital criada por IA a partir de fotos do Mateus.
