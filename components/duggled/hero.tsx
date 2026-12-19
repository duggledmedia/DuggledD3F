'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, MousePointer2, Pause, Play, X } from 'lucide-react';
import { advisory, projectServices } from '@/lib/service-catalog';
import styles from './hero.module.css';

function project(id: string) {
  const item = projectServices.find(service => service.id === id)!;
  return { ...item, url: '/servicios/' + item.id };
}

const slides = [
  { step: 'Idea', lines: ['Del caos', 'al orden.'], service: { ...advisory, url: '/asesoramiento-digital' },
    text: '¿Tenés una idea y no sabés por dónde arrancar? Definimos juntos qué hacer primero.' },
  { step: 'Diseño', lines: ['Tu idea', 'toma forma.'], service: project('web-corporativa'),
    text: 'Diseñamos una web que muestra lo que hacés y le da a tu cliente un camino claro para contactarte.' },
  { step: 'Alcance', lines: ['Que te vean.', 'Que te elijan.'], service: project('meta-ads'),
    text: 'Con anuncios en Instagram y Facebook, llevamos tu propuesta a quienes podrían convertirse en clientes.' },
  { step: 'Conexión', lines: ['De la consulta', 'al turno.'], service: project('web-agenda'),
    text: 'Tus clientes eligen el día y la hora desde tu web. La confirmación les llega automáticamente.' },
  { step: 'Negocio', lines: ['De la vidriera', 'al carrito.'], service: project('tienda-online'),
    text: 'Conectamos tu catálogo, los pagos y los envíos para que tus clientes puedan comprar en un solo lugar.' },
];
const number = (i: number) => String(i + 1).padStart(2, '0');

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const renderState = useRef({ index: 0, x: 0, y: 0, visible: true, reduced: false, paused: false, direction: 1 });
  const swipe = useRef<{x:number; y:number} | null>(null);
  const blockClick = useRef(false);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [hover, setHover] = useState(false);
  const [open, setOpen] = useState(false);
  const [reading, setReading] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [autoOverride, setAutoOverride] = useState(false);
  const slide = slides[index];
  const stopped = paused || (reduced && !autoOverride);
  const playing = visible && !stopped && !hover && !open && !reading;

  useEffect(() => {
    const section = root.current!;
    const state = renderState.current;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let inView = true;
    const motion = () => {
      state.reduced = media.matches;
      setReduced(media.matches);
      setAutoOverride(false);
    };
    const visibility = () => {
      state.visible = inView && !document.hidden;
      setVisible(state.visible);
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      visibility();
    }, {threshold: 0});
    observer.observe(section);
    motion();
    visibility();
    document.addEventListener('visibilitychange', visibility);
    media.addEventListener('change', motion);

    let disposed = false;
    let dispose: (() => void) | undefined;
    const host = section.querySelector<HTMLElement>('[data-sculpture]')!;
    import('@/lib/hero-sculpture').then(({ mountSculpture }) => {
      if (!disposed) dispose = mountSculpture(host, state);
    }).catch(() => { /* The layered CSS mark remains interactive without WebGL. */ });
    return () => {
      disposed = true;
      dispose?.();
      observer.disconnect();
      media.removeEventListener('change', motion);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);

  useEffect(() => { renderState.current.paused = stopped; }, [stopped]);

  function select(next: number, manual = true) {
    renderState.current.direction = next < index ? -1 : 1;
    const target = (next + slides.length) % slides.length;
    renderState.current.index = target;
    setIndex(target);
    setOpen(false);
    setHover(false);
    setReading(false);
    if (manual) setPaused(true);
  }

  // Keep the elapsed fraction when the visitor is reading or the tab is hidden.
  const elapsed = useRef(0);
  useEffect(() => { elapsed.current = 0; }, [index]);
  useEffect(() => {
    if (!playing) return;
    let start = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      elapsed.current += Math.min(250, now - start);
      start = now;
      if (progress.current) progress.current.style.transform = 'scaleX(' + Math.min(1, elapsed.current / 8000) + ')';
      if (elapsed.current >= 8000) {
        window.clearInterval(timer);
        select(index + 1, false);
      }
    }, 50);
    return () => window.clearInterval(timer);
  }, [index, playing]); // eslint-disable-line react-hooks/exhaustive-deps

  function move(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType === 'touch') return;
    const node = event.currentTarget;
    const bounds = node.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    renderState.current.x = x;
    renderState.current.y = y;
    node.style.setProperty('--lens-x', (50 + x * 63) + '%');
    node.style.setProperty('--lens-y', (50 + y * 50) + '%');
    node.style.setProperty('--tilt', (x * 25) + 'deg');
    if (!hover) setHover(true);
  }
  function leave() {
    renderState.current.x = renderState.current.y = 0;
    setHover(false);
  }
  function keys(event: KeyboardEvent<HTMLElement>) {
    if (event.key === 'Escape') { setOpen(false); leave(); return; }
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    select(index + (event.key === 'ArrowRight' ? 1 : -1));
  }

  return <section id="inicio" className={styles.hero} ref={root} aria-label="Servicios de Duggled" aria-roledescription="carrusel"
    onKeyDown={keys}
    onFocus={event => { if (event.target.matches(':focus-visible') && !event.target.hasAttribute('data-play')) setPaused(true); }}
    onPointerDown={event => {
      blockClick.current = false;
      if (event.pointerType === 'touch') swipe.current = {x:event.clientX, y:event.clientY};
    }}
    onPointerCancel={() => { swipe.current = null; }}
    onPointerUp={event => {
      if (!swipe.current) return;
      const dx = event.clientX - swipe.current.x, dy = event.clientY - swipe.current.y;
      swipe.current = null;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        blockClick.current = true;
        select(index + (dx < 0 ? 1 : -1));
      }
    }}
    onClickCapture={event => {
      if (blockClick.current && event.detail !== 0) { event.preventDefault(); event.stopPropagation(); blockClick.current = false; }
    }}>
    <div className={styles.top}>
      <a href="#inicio" className={styles.signature} aria-label="Duggled, inicio"><span className="brand-mark" />duggled.</a>
      <nav aria-label="Secciones principales"><a href="#servicios">Servicios</a><a href="#trabajos">Trabajos</a><a href="#nosotros">Nosotros</a></nav>
    </div>
    <div className={styles.stage}>
      <div className={styles.copy} aria-live={stopped ? 'polite' : 'off'} aria-atomic="true">
        <div key={slide.step} className={styles.words}>
          <p className={styles.eyebrow}><span />{number(index)} &nbsp;/&nbsp; {slide.step}</p>
          <h1 className={index > 1 ? styles.long : undefined}>{slide.lines[0]}<br/><em>{slide.lines[1]}</em></h1>
          <p className={styles.summary}>{slide.text}</p>
        </div>
        <div className={styles.actions}>
          <Link className={styles.action} href={slide.service.url} onMouseEnter={() => setReading(true)} onMouseLeave={() => setReading(false)}>
            {slide.service.label}<ArrowUpRight size={21} aria-hidden="true"/>
          </Link>
          <a className={styles.all} href="#servicios">Ver servicios <ArrowDown size={16} aria-hidden="true"/></a>
        </div>
      </div>
      <button type="button" className={styles.visual} data-slide={index} data-rest={stopped || !visible} data-hover={hover} data-open={open}
        aria-label={(open ? 'Ocultar' : 'Descubrir') + ' la imagen de ' + slide.service.label} aria-pressed={open}
        onPointerEnter={move} onPointerMove={move} onPointerLeave={leave}
        onClick={() => { setOpen(!open); leave(); }}>
        <span className={styles.light} />
        <span className={styles.model} data-sculpture="" aria-hidden="true">
          <span className={styles.fallback} key={slide.step}>{Array.from({length: 13}, (_, i) =>
            <i key={i} style={{ transform: 'translateZ(' + (i * 4 - 24) + 'px)' }} />)}</span>
        </span>
        <span className={styles.aperture} aria-hidden="true">
          <span className={styles.art} key={slide.service.id} style={{backgroundImage: 'url("' + slide.service.image + '")'}}/>
        </span>
        <span className={styles.rim} />
        <span className={styles.hint} aria-hidden="true">
          {open ? <><X size={15}/> Volver a la D</> : hover ? <><MousePointer2 size={15}/> Clic para ver más</> :
            <><MousePointer2 size={15}/><span>Explorá la D</span></>}
        </span>
      </button>
    </div>
    <div className={styles.bottom}>
      <nav className={styles.steps} aria-label="Etapas">
        {slides.map((item,i) => <button type="button" key={item.step} aria-label={item.step + ' · ' + item.service.label}
          onClick={() => select(i)} aria-current={index===i ? 'step' : undefined}>
          <span className={styles.track}>{i===index && <span ref={progress}/>}</span>
          <span className={styles.count}>{number(i)}</span>{item.step}
        </button>)}
      </nav>
      <div className={styles.controls}>
        <button type="button" data-play="" aria-label={stopped ? 'Reproducir carrusel' : 'Pausar carrusel'}
          onClick={() => { setAutoOverride(true); setPaused(!stopped); setOpen(false); leave(); }}>
          {stopped ? <Play size={16} fill="currentColor"/> : <Pause size={15} fill="currentColor"/>}
        </button>
        <button type="button" aria-label="Etapa anterior" onClick={() => select(index - 1)}><ArrowLeft size={21}/></button>
        <button type="button" aria-label="Etapa siguiente" onClick={() => select(index + 1)}><ArrowRight size={21}/></button>
      </div>
    </div>
  </section>;
}
