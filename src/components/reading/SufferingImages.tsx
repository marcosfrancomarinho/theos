import warImage from '../../assets/guerra.webp';
import hungerImage from '../../assets/fome.webp';
import greedImage from '../../assets/ganancia.webp';

export function SufferingImages() {
  const scenes = [
    { title: 'Guerra', description: 'Onde era pra ter vida, ficam os escombros.', src: warImage, alt: 'Rua com prédios destruídos, escombros e fumaça ao fundo, representando as consequências da guerra.' },
    { title: 'Fome', description: 'O prato vazio de quem precisava ter o que comer.', src: hungerImage, alt: 'Prato vazio numa mesa simples, com um armário sem comida ao fundo.' },
    { title: 'Ganância', description: 'O pecado de querer tudo pra si e deixar o outro sem nada.', src: greedImage, alt: 'Mãos juntando dinheiro para si enquanto outra mão permanece vazia, representando a ganância.' },
  ];
  return (
    <section className='cosmic-scale' aria-labelledby='suffering-title'>
      <h3 id='suffering-title'>O sofrimento que a gente conhece</h3>
      <ul className='cosmic-scale-grid'>
        {scenes.map((scene) => (
          <li key={scene.title}>
            <figure>
              <div className='cosmic-scale-image cosmic-scale-home'>
                <img src={scene.src} alt={scene.alt} loading='lazy' width='1024' height='1024' />
              </div>
              <figcaption><h4>{scene.title}</h4><p>{scene.description}</p></figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <p className='cosmic-scale-note'>Imagens ilustrativas criadas com IA.</p>
    </section>
  );
}
