import { useRef } from 'react';
import type { AstroImage } from '../../content';

export function AstroFigure({ image }: { image: AstroImage }) {
  const dialog = useRef<HTMLDialogElement>(null)
  return <figure className="astro-figure my-10"><button className="image-trigger" type="button" aria-label={`Ampliar imagem: ${image.alt}`} onClick={() => dialog.current?.showModal()}><img src={image.src} alt={image.alt} className="aspect-[16/9] w-full object-cover" fetchPriority="high" /></button><figcaption><a href={image.source} target="_blank" rel="noreferrer">{image.caption}</a></figcaption><dialog ref={dialog} className="image-dialog" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}><div className="dialog-content"><button type="button" className="dialog-close" aria-label="Fechar imagem" onClick={() => dialog.current?.close()}>Fechar <span aria-hidden="true">×</span></button><img src={image.src} alt={image.alt} loading="lazy" /><p>{image.caption}</p></div></dialog></figure>
}
