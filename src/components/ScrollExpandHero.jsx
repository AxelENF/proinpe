import { useId, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import './scroll-expand-hero.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Documentary hero that opens a framed image into an immersive visual.
 * Desktop uses a CSS sticky stage plus one scoped ScrollTrigger; compact viewports
 * intentionally render a static, accessible composition without pinning.
 */
export function ScrollExpandHero({
  image,
  alt,
  eyebrow,
  title,
  description,
  actions,
  className = '',
  children,
}) {
  const rootRef = useRef(null);
  const imageRef = useRef(null);
  const titleId = useId();

  useGSAP(() => {
    const root = rootRef.current;
    const frame = root?.querySelector('[data-scroll-expand-frame]');
    const media = imageRef.current;
    const content = root?.querySelector('[data-scroll-expand-content]');

    if (!root || !frame || !media || !content) return undefined;

    const mediaQuery = gsap.matchMedia();
    const resetToStatic = () => {
      gsap.set([frame, media, content], { clearProps: 'all' });
    };

    mediaQuery.add('(prefers-reduced-motion: reduce)', resetToStatic);

    mediaQuery.add('(prefers-reduced-motion: no-preference) and (max-width: 767px)', resetToStatic);

    mediaQuery.add('(prefers-reduced-motion: no-preference) and (min-width: 768px)', () => {
      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.65,
          invalidateOnRefresh: true,
        },
      });

      timeline
        .fromTo(
          frame,
          { clipPath: 'inset(8% 8% 8% 8% round 30px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 0.78 },
        )
        .fromTo(media, { scale: 1.14 }, { scale: 1, duration: 0.78 }, 0)
        .to(content, { yPercent: -16, autoAlpha: 0, duration: 0.42 }, 0.4);
    });

    return () => mediaQuery.revert();
  }, { scope: rootRef });

  const refreshAfterLoad = () => ScrollTrigger.refresh();

  return (
    <section
      ref={rootRef}
      className={`scroll-expand-hero ${className}`.trim()}
      aria-labelledby={titleId}
    >
      <div className="scroll-expand-hero__track">
        <div className="scroll-expand-hero__stage">
          <div className="scroll-expand-hero__frame" data-scroll-expand-frame>
            <img
              ref={imageRef}
              className="scroll-expand-hero__media"
              src={image}
              alt={alt}
              onLoad={refreshAfterLoad}
              draggable="false"
            />
            <div className="scroll-expand-hero__scrim" aria-hidden="true" />
          </div>

          <div className="scroll-expand-hero__content" data-scroll-expand-content>
            {eyebrow ? <p className="scroll-expand-hero__eyebrow">{eyebrow}</p> : null}
            <h1 id={titleId} className="scroll-expand-hero__title">{title}</h1>
            {description ? <p className="scroll-expand-hero__description">{description}</p> : null}
            {actions ? <div className="scroll-expand-hero__actions">{actions}</div> : null}
            {children}
          </div>

          <span className="scroll-expand-hero__hint" aria-hidden="true">Desliza para conocer PROINPE</span>
        </div>
      </div>
    </section>
  );
}

export default ScrollExpandHero;
