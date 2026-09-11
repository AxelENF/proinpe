import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ArrowUpRight, Check, Sprout } from 'lucide-react';
import './proinpe-experience-hero.css';

gsap.registerPlugin(useGSAP);

const AUTOPLAY_DELAY = 8000;
const SWIPE_THRESHOLD = 48;

const heroSlides = [
  {
    id: 'planta',
    image: '/images/proinpe-plant-hero-documentary.png',
    imagePosition: 'center',
    label: 'Alimento balanceado · Valle de Puebla',
    title: 'La energía que acompaña cada etapa productiva.',
    copy: 'Una presencia reconocible, alimento balanceado y atención regional en una sola operación.',
    detail: 'Planta matriz · Tecamachalco',
  },
  {
    id: 'porcino',
    image: '/images/proinpe-porcino-documentary.png',
    imagePosition: 'center',
    label: 'Fórmulas por especie',
    title: 'Nutrición que se nota en el ritmo de tu granja.',
    copy: 'Una línea pensada para acompañar el desarrollo productivo con una presencia clara, cercana y reconocible.',
    detail: 'Porcino · Avícola · Bovino · Ovino',
  },
  {
    id: 'producto',
    image: '/images/pellets.png',
    imagePosition: 'center',
    label: 'Presentación reconocible',
    title: 'Un producto que el productor identifica al instante.',
    copy: 'El costal PROINPE conserva su esencia y gana un espacio visual a la altura de la operación.',
    detail: 'Presentación de 40 kg',
  },
  {
    id: 'cobertura',
    image: '/images/farm_aerial.png',
    imagePosition: 'center',
    label: 'Atención regional',
    title: 'Cerca de la operación que mantiene tu producción en marcha.',
    copy: 'Una marca hecha para el campo, con presencia en los puntos donde el trabajo sucede.',
    detail: 'Cobertura · Valle de Puebla',
  },
];

const formatSlideNumber = (value) => String(value).padStart(2, '0');

export default function ProinpeExperienceHero() {
  const rootRef = useRef(null);
  const pointerStartX = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const slide = heroSlides[activeSlide];
  const progress = `${((activeSlide + 1) / heroSlides.length) * 100}%`;

  const { contextSafe } = useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
    timeline
      .fromTo('[data-hero-backdrop]',
        { autoAlpha: 0.72, scale: 1.065 },
        { autoAlpha: 1, scale: 1.015, duration: 0.86 },
        0,
      )
      .fromTo('[data-hero-enter]',
        { autoAlpha: 0, y: 24 },
        { autoAlpha: 1, y: 0, duration: 0.56, stagger: 0.075 },
        0.12,
      );

    return () => timeline.kill();
  }, { scope: rootRef, dependencies: [activeSlide], revertOnUpdate: true });

  const changeSlide = contextSafe((nextIndex) => {
    const normalizedIndex = (nextIndex + heroSlides.length) % heroSlides.length;
    setActiveSlide(normalizedIndex);
  });

  const showPreviousSlide = contextSafe(() => changeSlide(activeSlide - 1));
  const showNextSlide = contextSafe(() => changeSlide(activeSlide + 1));

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return undefined;

    const timer = window.setInterval(() => {
      setActiveSlide((currentSlide) => (currentSlide + 1) % heroSlides.length);
    }, AUTOPLAY_DELAY);

    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

  const handlePointerDown = (event) => {
    pointerStartX.current = event.clientX;
  };

  const handlePointerUp = contextSafe((event) => {
    if (pointerStartX.current === null) return;

    const difference = event.clientX - pointerStartX.current;
    pointerStartX.current = null;

    if (Math.abs(difference) < SWIPE_THRESHOLD) return;
    changeSlide(activeSlide + (difference > 0 ? -1 : 1));
  });

  const handleKeyDown = contextSafe((event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showPreviousSlide();
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      showNextSlide();
    }
  });

  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false);
  };

  return (
    <section ref={rootRef} className="proinpe-experience" aria-label="Presentación principal PROINPE">
      <div
        className="proinpe-experience__canvas"
        role="region"
        aria-roledescription="carrusel"
        aria-label={`PROINPE: diapositiva ${activeSlide + 1} de ${heroSlides.length}`}
        tabIndex="0"
        onBlur={handleBlur}
        onFocus={() => setIsPaused(true)}
        onKeyDown={handleKeyDown}
        onPointerCancel={() => { pointerStartX.current = null; }}
        onPointerDown={handlePointerDown}
        onPointerEnter={() => setIsPaused(true)}
        onPointerLeave={() => setIsPaused(false)}
        onPointerUp={handlePointerUp}
      >
        <img
          className="proinpe-experience__background"
          data-hero-backdrop
          src={slide.image}
          alt=""
          aria-hidden="true"
          style={{ objectPosition: slide.imagePosition }}
        />
        <div className="proinpe-experience__scrim" aria-hidden="true" />
        <div className="proinpe-experience__grain" aria-hidden="true" />

        <div className="proinpe-experience__inner">
          <div className="proinpe-experience__stage" key={slide.id}>
            <div className="proinpe-experience__view proinpe-experience__home">
              <span className="proinpe-experience__eyebrow" data-hero-enter>
                <Sprout size={14} aria-hidden="true" /> {slide.label}
              </span>
              <h1 data-hero-enter>{slide.title}</h1>
              <p data-hero-enter>{slide.copy}</p>
              <div className="proinpe-experience__actions" data-hero-enter>
                <a href="#showroom" className="proinpe-experience__primary-action">
                  Conocer la línea <span><ArrowUpRight size={16} aria-hidden="true" /></span>
                </a>
                <button type="button" onClick={showNextSlide} className="proinpe-experience__secondary-action">Ver otra perspectiva</button>
              </div>
            </div>
          </div>

          <div className="proinpe-experience__lower" data-hero-enter>
            <div className="proinpe-experience__proof">
              <p><span className="proinpe-experience__proof-mark">P</span>{slide.detail}</p>
              <ul>
                {['Planta real', 'Saco de 40 kg', 'Atención regional'].map((item) => (
                  <li key={item}><span><Check size={12} strokeWidth={3} aria-hidden="true" /></span>{item}</li>
                ))}
              </ul>
            </div>

            <div className="proinpe-experience__rail" aria-label="Controles de diapositivas">
              <span className="proinpe-experience__rail-count" aria-live="polite">
                {formatSlideNumber(activeSlide + 1)} <span>/ {formatSlideNumber(heroSlides.length)}</span>
              </span>
              <span className="proinpe-experience__rail-progress" aria-hidden="true">
                <span style={{ width: progress }} />
              </span>
              <div className="proinpe-experience__rail-actions">
                <button type="button" onClick={showPreviousSlide}>Anterior</button>
                <button type="button" onClick={showNextSlide}>Siguiente</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
