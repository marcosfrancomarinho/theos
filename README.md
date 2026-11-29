# Theos

Site de reflexões sobre fé e universo, feito com React, TypeScript, Tailwind CSS 4 e React Router.

## Desenvolvimento

```sh
yarn install
yarn dev
yarn build
yarn lint
yarn verify:routes
```

A verificação renderiza as rotas, confere o conteúdo Markdown completo, a navegação, as imagens e o cálculo de planetas. O SHA-256 registra a versão atual do texto; atualize-o ao revisar a publicação.

## Estrutura

- `src/pages/`: página inicial, apresentação da publicação, leitura dos capítulos e página 404.
- `src/components/layout/`: rodapé e foco ao navegar.
- `src/components/reading/`: imagens, sumário, navegação, ajustes de leitura, cálculo e texto.
- `src/components/effects/`: efeitos de fundo e animações de entrada.
- `src/content.ts`: tipos, carregamento das publicações, slugs e tempo de leitura.
- `src/content/publications/`: publicações em Markdown com metadados JSON entre `---`.
- `src/assets/`: imagens WebP importadas pelos componentes.
- `public/images/`: capas e imagens dos capítulos em WebP, com registros dos prompts.
- `src/App.tsx`: rotas e composição geral do site.
- `src/App.css` e `src/index.css`: estilos responsivos e estilos globais.

## Conteúdo e leitura

Os títulos dos capítulos aceitam `## N. Título` ou `## Capítulo N — Título`. O texto anterior ao primeiro capítulo é a introdução. Um separador `---` após os capítulos permite um encerramento adicional. O tempo de leitura é calculado a 200 palavras por minuto.

A capa abre o primeiro capítulo. A página inicial evita repetir o card quando existe apenas uma publicação. Cada capítulo tem URL própria, navegação anterior/próximo e sumário. O menu “Aa” permite mudar a fonte, ativar modo foco e copiar o link. As imagens principais podem ser ampliadas. Há suporte a teclado, gestos na imagem e preferência por movimento reduzido.

Em celulares e tablets na vertical, imagem e texto ficam empilhados. Os controles respeitam a área segura da tela. A fonte Manrope é local; Chakra Petch vem do Google Fonts, com alternativa local.

O primeiro capítulo apresenta a sequência casa → Terra → Sistema Solar → Via Láctea → universo. A conta interativa usa um cenário hipotético de 2 trilhões de galáxias e 100 bilhões de planetas por galáxia, calculado com BigInt. Não é uma contagem real de planetas.

As imagens são ilustrações criadas com IA, identificadas nas legendas. Os registros de prompts ficam em `public/images/*.json`.

## Hospedagem

Publique `dist/` com fallback para `index.html`. O arquivo `public/_redirects` inclui a regra para serviços compatíveis. Outros servidores precisam de reescrita equivalente para permitir acesso direto aos capítulos.
