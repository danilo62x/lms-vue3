# LMS Cursos / Vue 3

[Read in English](./README.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE) ![Free](https://img.shields.io/badge/price-free-brightgreen)

LMS completo em Vue 3 + TypeScript + Vite 6 + Tailwind CSS v4: catálogo, página do curso, player de aula, progresso, quizzes e certificados. i18n pt-BR/en/es, PWA, dark mode.

## Destaques

- Catálogo de cursos com filtros e busca
- Página do curso: currículo, instrutor, avaliações
- Player de aula com vídeo, progresso e marcar concluída
- Quizzes com correção e certificados
- Dashboard do aluno com progresso (vue3-apexcharts)
- i18n pt-BR/en/es, PWA, dark mode

## Telas em destaque

- Catálogo: Cursos com filtros e busca
- Curso: Currículo, instrutor, avaliações
- Player: Vídeo, currículo, progresso
- Dashboard: Progresso e certificados

## Stack

- Vue 3
- TypeScript
- Vite 6
- Tailwind CSS v4
- Pinia
- Vue Router 4
- ApexCharts
- VeeValidate

## Requisitos

- Node.js 20 ou mais novo, com npm

## Como rodar

```bash
npm install
npm run dev
```

O servidor de desenvolvimento mostra a URL local para abrir.

Conta de demonstração:

- `aluno@cursos.com` / `demo123`

## Build de produção

```bash
npm run build
```

Gera o pacote de produção em `dist/`; para conferir localmente, `npm run preview`. Qualquer hospedagem estática serve; para as rotas no cliente, redirecione caminhos desconhecidos para `index.html`.

## Estrutura do projeto

```
src/
├── assets/  styles
├── components/  course, layout, learn, ui
├── composables/
├── data/
├── i18n/  locales
├── lib/
├── router/
├── stores/
├── views/  app, public
```

## Outras tecnologias

Este template também existe em outras 4 tecnologias, com as mesmas telas e a mesma identidade visual. Todas são gratuitas:

- React 19: https://github.com/danilo62x/lms-react
- Angular 19: https://github.com/danilo62x/lms-angular
- Laravel 11: https://github.com/danilo62x/lms-laravel
- HTML estático: https://github.com/danilo62x/lms-html

Mais templates gratuitos (painéis admin, sistemas por segmento e apps Flutter): https://github.com/danilo62x?tab=repositories

## Licença

[MIT](./LICENSE), copyright 2026 Danilo Quinelato.
