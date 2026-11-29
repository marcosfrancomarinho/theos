import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import Markdown from 'react-markdown'
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { Site } from '../src/App'
import { chapterPath, postPath, publications } from '../src/content'
import { totalPlanets } from '../src/planetMath'
import cosmicScaleImage from '../src/assets/escala-cosmica-realista.webp'

const render = (path: string) => renderToString(<MemoryRouter initialEntries={[path]}><Site /></MemoryRouter>)
let checked = 0
const home = render('/')
assert.ok(home.includes('Começar a leitura'))
assert.ok(!home.includes('aria-label="Principal"'), 'A barra de navegação superior deve estar ausente')
assert.ok(home.includes('hero-brand'), 'A marca deve estar integrada à capa'); checked++
for (const post of publications) {
  assert.equal(post.chapters.length, 4)
  assert.equal(post.chapters[0].slug, 'nosso-pequeno-lugar-no-universo')
  assert.equal(post.chapters[1].slug, 'o-pecado-e-as-barreiras-de-hoje')
  assert.ok(post.minutes <= 6, 'A leitura deve continuar concisa')
  assert.ok(render(postPath(post)).includes('Ler o primeiro capítulo')); checked++
  const paths = post.chapters.map(c => chapterPath(post, c))
  assert.equal(new Set(paths).size, post.chapters.length)
  assert.ok([...home.matchAll(/<a\b[^>]*>/g)].some(([a]) => a.includes('class="button ') && a.includes(`href="${paths[0]}"`)), 'Leitura deve abrir diretamente o primeiro capítulo')
  if (publications.length > 1) assert.ok([...home.matchAll(/<a\b[^>]*>/g)].some(([a]) => a.includes('class="publication-card ') && a.includes(`href="${paths[0]}"`)), 'Card deve abrir diretamente o primeiro capítulo')
  else assert.ok(!home.includes('publication-card'), 'Uma única publicação não deve ser repetida abaixo da capa')
  for (const [index, chapter] of post.chapters.entries()) {
    const html = render(paths[index])
    assert.ok(html.includes(chapter.title), paths[index])
    assert.ok(!html.includes('Explore esta ideia'), 'Painéis extras devem estar removidos')
    assert.ok(html.includes('reading-settings'), 'Ajustes devem ficar no menu discreto')
    assert.ok(!html.includes('<header'), 'Capítulos devem ocupar a tela sem cabeçalho')
    for (const control of ['chapter-stage', 'reading-scroll', 'Conforto de leitura', 'Ampliar imagem', 'Escolher capítulo', 'Modo foco', 'Copiar link']) assert.ok(html.includes(control), `Controle ausente: ${control}`)
    assert.ok(html.includes(chapter.image.src.replaceAll('&', '&amp;')), 'imagem do capítulo')
    if (index === 0) {
      assert.ok(html.includes(cosmicScaleImage), 'As quatro imagens realistas devem aparecer na sequência explicativa')
    }
    // Every Markdown block must be present, including lists, emphasis, and the introduction.
    const paragraphs = chapter.body.split(/\n\s*\n/)
    for (const paragraph of [...(index === 0 ? post.introduction.split(/\n\s*\n/) : []), ...paragraphs]) {
      const markup = renderToString(<Markdown>{paragraph}</Markdown>)
      assert.ok(html.includes(markup), `Bloco ausente: ${paragraph.slice(0, 65)}`)
    }
    if (index === 0) {
      assert.ok(html.includes('Nossa galáxia abriga o Sistema Solar'), 'A explicação da Via Láctea deve permanecer na legenda')
      assert.ok(html.includes('planet-estimate'), 'O primeiro capítulo deve manter o quadro interativo de planetas')
      assert.ok(html.includes('2 trilhões'), 'O quadro deve usar a estimativa de 2 trilhões de galáxias')
      assert.ok(!html.includes('Escolha quantas galáxias imaginar'), 'O cálculo deve aparecer sem seletor de cenários')
      assert.deepEqual(chapter.calculation?.galaxyOptions, [{ label: '2 trilhões', value: '2000000000000' }])
      assert.ok(!/\d/.test(chapter.body), 'O texto do primeiro capítulo deve explicar a escala sem números')
    }
    if (index === 0) assert.ok(html.includes('O que nos impede de ir além?'))
    if (index > 0) assert.ok(html.includes(paths[index - 1]))
    if (index < paths.length - 1) assert.ok(html.includes(paths[index + 1]))

    if (index === post.chapters.length - 1) { assert.ok(html.includes('infinity-path')); assert.ok(html.includes('outros seres e civilizações')); assert.ok(html.includes('só depois do julgamento poderíamos conhecê-los')) }
    assert.ok(!html.includes('Reflexões semelhantes'))
    if (index === post.chapters.length - 1) assert.ok(html.includes('E a eternidade, a oportunidade de desfrutá-lo.'))
    const imagePanel = html.match(/<section class="chapter-visual[^"]*"[\s\S]*?<\/section>/)?.[0]
    assert.ok(imagePanel && !imagePanel.includes('<h1'), 'O título deve ficar fora da imagem')
    checked++
    console.log(`OK ${paths[index]} — ${paragraphs.length} parágrafos preservados`)
  }
  assert.ok(render(`${postPath(post)}/capitulo-inexistente`).includes('Esta página não foi encontrada.')); checked++
}
for (const path of ['/rota-inexistente', '/publicacoes/inexistente', '/publicacoes/inexistente/inexistente']) { assert.ok(render(path).includes('Esta página não foi encontrada.')); checked++ }
console.log(`${checked} rotas verificadas; navegação, conteúdo integral e imagens configuradas. Leitura: ${publications[0].minutes} min.`)

const official = readFileSync('src/content/publications/o-infinito-como-presente-de-deus.md', 'utf8').split('---').slice(2).join('---').trim()
assert.equal(createHash('sha256').update(official).digest('hex'), 'dda20e6b995cdb80e971bffac0d659332b5a27a30f56b6b4156c6a11556295c9', 'O texto deve corresponder integralmente à edição com os quatro capítulos narrativos')
console.log('Texto integral conferido por SHA-256, incluindo introdução e quatro capítulos.')

assert.equal(totalPlanets('2000000000000', '100000000000'), 200_000_000_000_000_000_000_000n)
assert.equal(totalPlanets('100000000000', '100000000000'), 10_000_000_000_000_000_000_000n)
assert.equal(totalPlanets('1000000000000', '100000000000'), 100_000_000_000_000_000_000_000n)
console.log('Três cenários de cálculo verificados com inteiros exatos.')
