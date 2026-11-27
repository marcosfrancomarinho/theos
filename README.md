# Theos

Blog em React, TypeScript, Tailwind CSS 4 e React Router. A publicação “O infinito como presente de Deus” apresenta a versão condensada solicitada pelo autor, com introdução e quatro capítulos independentes.

## Desenvolvimento e validação

```sh
yarn install
yarn dev
yarn build
yarn verify:routes
```

A verificação renderiza as rotas, confere todos os blocos Markdown (incluindo introdução, listas, citações e destaques), verifica a navegação e compara o texto com o SHA-256 da versão condensada.

## Conteúdo

Os arquivos em `src/content/publications/*.md` são carregados automaticamente. O front matter entre `---` usa JSON, válido também como YAML. Contém título, subtítulo, autor, slug, categoria, tags, destaque, status e imagens.

Os títulos dos capítulos aceitam `## N. Título` ou `## Capítulo N — Título`. O texto anterior ao primeiro capítulo é a introdução, exibida no início da primeira página de leitura. Um separador `---` após os capítulos permite informações finais opcionais. O tempo de leitura é calculado a 200 palavras por minuto, sem cortar o conteúdo para atingir uma duração fixa.

Cada item de `chapterImages` tem `src`, `alt`, `caption` e `source`. `chapterRedirects` mapeia endereços antigos para os slugs atuais.

## Leitura

A capa abre diretamente o primeiro capítulo. Cada capítulo mantém sua URL e o texto completo em uma área com rolagem. A imagem fica separada do título e do texto; créditos aparecem abaixo dela. O layout não possui navbar superior.

O sumário e os ajustes ficam recolhidos. O menu “Aa” permite alterar o tamanho da fonte, ativar modo foco e copiar o link. Há navegação anterior/próximo, pontos de capítulo, teclas esquerda/direita e gesto horizontal sobre a imagem. Fotografias e ilustrações podem ser ampliadas. As animações respeitam `prefers-reduced-motion`.

No celular, imagem e texto ficam empilhados, com controles na base e suporte à área segura da tela. Os títulos usam Chakra Petch pelo Google Fonts; Manrope é servida localmente e também funciona como alternativa.

## Hospedagem

Publique `dist/` com fallback para `index.html`. O arquivo `public/_redirects` fornece a regra para hospedagens compatíveis. Outros servidores precisam de uma reescrita equivalente para permitir acesso direto aos capítulos.

## Imagens

Há observações astronômicas da NASA, ESA/Webb e ESO, e ilustrações identificadas nas legendas. As imagens externas dependem de internet.

As artes religiosas e a visualização da imensidão do universo foram criadas com a ferramenta integrada image_gen e salvas em:

- `public/images/deus-e-universo.png`
- `public/images/deus-e-terra.png`
- `public/images/universo-imensidao.png`
- `public/images/terra-noite-e-aurora.png`
- `public/images/horizonte-da-eternidade.png`

Os prompts completos estão em `public/images/illustrations.json` e `public/images/chapter-revisions.json`. São representações simbólicas, não fotografias astronômicas.

As animações incluem transições de página, revelação de parágrafos ao rolar, brilhos de fundo, menus com entrada suave e efeitos nos controles. A preferência de movimento reduzido desativa esses efeitos e mantém todo o texto visível.

O primeiro capítulo apresenta a escala Terra → Sistema Solar → Via Láctea → universo observável, com estimativas de estrelas, planetas e galáxias e links para as fontes da NASA.

O primeiro capítulo inclui uma conta interativa com três cenários de galáxias. Os operandos e o resultado são destacados em sequência; o leitor pode comparar quantidades e repetir a animação. A multiplicação usa BigInt para evitar arredondamentos. `chapterCalculations` guarda as opções e explicações no front matter do Markdown. O resultado é identificado como cenário hipotético.
