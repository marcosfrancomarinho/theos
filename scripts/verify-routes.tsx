import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import Markdown from 'react-markdown'
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { Site } from '../src/App'
import { chapterPath, postPath, publications } from '../src/content'
import { totalPlanets } from '../src/planetMath'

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
  assert.ok(post.minutes <= 5, "A edição com cálculos deve continuar concisa")
  assert.ok(render(postPath(post)).includes('Ler o primeiro capítulo')); checked++
  const paths = post.chapters.map(c => chapterPath(post, c))
  assert.equal(new Set(paths).size, post.chapters.length)
  assert.ok([...home.matchAll(/<a\b[^>]*>/g)].some(([a]) => a.includes('class="button ') && a.includes(`href="${paths[0]}"`)), 'Leitura deve abrir diretamente o primeiro capítulo')
  assert.ok([...home.matchAll(/<a\b[^>]*>/g)].some(([a]) => a.includes('class="publication-card ') && a.includes(`href="${paths[0]}"`)), 'Card deve abrir diretamente o primeiro capítulo')
  for (const [index, chapter] of post.chapters.entries()) {
    const html = render(paths[index])
    assert.ok(html.includes(chapter.title), paths[index])
    assert.ok(!html.includes('Explore esta ideia'), 'Painéis extras devem estar removidos')
    assert.ok(html.includes('reading-settings'), 'Ajustes devem ficar no menu discreto')
    assert.ok(!html.includes('<header'), 'Capítulos devem ocupar a tela sem cabeçalho')
    for (const control of ['chapter-stage', 'reading-scroll', 'Conforto de leitura', 'Ampliar imagem', 'Escolher capítulo', 'Modo foco', 'Copiar link']) assert.ok(html.includes(control), `Controle ausente: ${control}`)
    assert.ok(html.includes(chapter.image.src.replaceAll('&', '&amp;')), 'imagem do capítulo')
    // Every Markdown block must be present, including lists, emphasis, and the introduction.
    const paragraphs = chapter.body.split(/\n\s*\n/)
    for (const paragraph of [...(index === 0 ? post.introduction.split(/\n\s*\n/) : []), ...paragraphs]) {
      const markup = renderToString(<Markdown>{paragraph}</Markdown>)
      assert.ok(html.includes(markup), `Bloco ausente: ${paragraph.slice(0, 65)}`)
    }
    if (index === 0) { assert.ok(html.includes('Nossa galáxia se chama Via Láctea.')); assert.ok(html.replace(/<[^>]+>/g, '').includes('200 sextilhões')); assert.ok(html.includes('Uma conta para imaginar')); assert.ok(html.includes('200.000.000.000.000.000.000.000')) }
    if (index === 0) assert.ok(html.includes('O que nos impede de ir além?'))
    if (index > 0) assert.ok(html.includes(paths[index - 1]))
    if (index < paths.length - 1) assert.ok(html.includes(paths[index + 1]))

    if (index === post.chapters.length - 1) { assert.ok(html.includes('infinity-path')); assert.ok(html.includes('outros seres e civilizações')); assert.ok(html.includes('só depois do julgamento poderíamos conhecê-los')) }
    assert.ok(!html.includes('Reflexões semelhantes'))
    if (index === post.chapters.length - 1) assert.ok(html.includes('E a eternidade, a oportunidade de desfrutá-lo.'))
    const imagePanel = html.match(/<section class="chapter-visual"[\s\S]*?<\/section>/)?.[0]
    assert.ok(imagePanel && !imagePanel.includes('<h1'), 'O título deve ficar fora da imagem')
    checked++
    console.log(`OK ${paths[index]} — ${paragraphs.length} parágrafos preservados`)
  }
  assert.ok(render(`${postPath(post)}/capitulo-inexistente`).includes('Esta página não foi encontrada.')); checked++
}
for (const path of ['/rota-inexistente', '/publicacoes/inexistente', '/publicacoes/inexistente/inexistente']) { assert.ok(render(path).includes('Esta página não foi encontrada.')); checked++ }
console.log(`${checked} rotas verificadas; navegação, conteúdo integral e imagens configuradas. Leitura: ${publications[0].minutes} min.`)

const official = readFileSync('src/content/publications/o-infinito-como-presente-de-deus.md', 'utf8').split('---').slice(2).join('---').trim()
assert.equal(createHash('sha256').update(official).digest('hex'), 'c2a33ed65fa499d8b7c6a135bd7d757a76c296430bdba011a98295030d1a821d', 'O texto deve corresponder integralmente à versão condensada desta edição')
console.log('Texto integral conferido por SHA-256, incluindo introdução e quatro capítulos.')

assert.equal(totalPlanets('2000000000000', '100000000000'), 200_000_000_000_000_000_000_000n)
assert.equal(totalPlanets('100000000000', '100000000000'), 10_000_000_000_000_000_000_000n)
assert.equal(totalPlanets('1000000000000', '100000000000'), 100_000_000_000_000_000_000_000n)
console.log('Três cenários de cálculo verificados com inteiros exatos.')
