import cosmicScaleImage from '../../assets/escala-cosmica-realista.webp';
import neighborhoodImage from '../../assets/nossa-rua-e-casa.webp';

export function CosmicScale() {
  const steps = [
    { title: 'Nossa rua, nossa casa', description: 'Aqui começa a viagem: na rua onde a gente mora. A gente quer conhecer o universo, mas ainda grita “quem é?” quando batem no portão.', image: 'home', src: neighborhoodImage, alt: 'Ilustração de uma casa com telhado de barro, portão e árvore na calçada de uma rua de bairro.' },
    { title: 'Terra', description: 'Nosso planeta, onde vivemos.', image: 'earth', alt: 'Ilustração da Terra vista do espaço, com oceanos, continentes e nuvens.' },
    { title: 'Sistema Solar', description: 'O Sol e os planetas que giram ao seu redor, incluindo a Terra.', image: 'solar', alt: 'Ilustração do Sol e dos oito planetas do Sistema Solar em suas órbitas.' },
    { title: 'Via Láctea', description: 'Nossa galáxia abriga o Sistema Solar, cerca de 100 a 400 bilhões de estrelas e pelo menos 100 bilhões de planetas.', planetSource: 'https://science.nasa.gov/missions/hubble/the-milky-way-contains-at-least-100-billion-planets-according-to-survey/', source: 'https://science.nasa.gov/universe/stories/quick-reads/how-big-is-our-galaxy-the-milky-way/', image: 'galaxy', alt: 'Representação da Via Láctea vista de fora, com um centro luminoso e braços em espiral.' },
    { title: 'Universo', description: 'A Via Láctea é uma entre muitas galáxias. Algumas estimativas chegam a 2 trilhões de galáxias no universo observável — a parte que conseguimos observar.', source: 'https://www.nasa.gov/missions/roman-space-telescope/nasas-roman-telescope-will-observe-thousands-of-newfound-cosmic-voids/', image: 'universe', alt: 'Representação de muitas galáxias distantes espalhadas pelo universo.' },
  ];
  return (
    <section className='cosmic-scale' aria-labelledby='cosmic-scale-title'>
      <h3 id='cosmic-scale-title'>Da nossa casa à imensidão</h3>
      <p className='cosmic-scale-intro'>Da nossa rua pra Terra, da Terra pro Sistema Solar… bora ver até onde vai esse endereço!</p>
      <ol className='cosmic-scale-grid'>
        {steps.map((step) => (
          <li key={step.image}>
            <figure>
              <div className={`cosmic-scale-image cosmic-scale-${step.image}`}>
                <img src={step.src ?? cosmicScaleImage} alt={step.alt} loading='lazy' decoding='async' width='1024' height='1024' />
              </div>
              <figcaption>
                <h4>{step.title}</h4>
                <p>{step.description}</p>
                {step.planetSource && <a className='mt-2 mr-3 inline-block text-sm underline underline-offset-4' href={step.planetSource} target='_blank' rel='noreferrer'>Planetas: NASA<span className='sr-only'> (abre em nova aba)</span></a>}
                {step.source && <a className='mt-2 inline-block text-sm underline underline-offset-4' href={step.source} target='_blank' rel='noreferrer'>Fonte: NASA<span className='sr-only'> (abre em nova aba)</span></a>}
              </figcaption>
            </figure>
          </li>
        ))}
      </ol>
      <p className='cosmic-scale-note'>Ilustrações artísticas criadas com IA. Os tamanhos e as distâncias não estão em escala; a Via Láctea é uma representação vista de fora.</p>
    </section>
  );
}
