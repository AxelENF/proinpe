import { useId, useMemo, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import './blur-reveal.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const splitText = (text, animateBy) => {
  if (animateBy === 'letters') {
    return Array.from(text).map((value, index) => ({
      key: `${value}-${index}`,
      value: value === ' ' ? '\u00A0' : value,
    }));
  }

  return text.trim().split(/\s+/).map((value, index) => ({
    key: `${value}-${index}`,
    value,
  }));
};

/**
 * Reveal headline copy by word or letter without adding another motion runtime.
 * It renders fully readable markup first; GSAP only enhances it when motion is allowed.
 */
export function BlurReveal({
  text,
  as: Tag = 'p',
  className = '',
  animateBy = 'words',
  direction = 'up',
  delay = 0.075,
  duration = 0.62,
  trigger = true,
  once = true,
  threshold = 'top 88%',
  onComplete,
}) {
  const rootRef = useRef(null);
  const labelId = useId();
  const segments = useMemo(() => splitText(text, animateBy), [animateBy, text]);
  const directionY = direction === 'down' ? -28 : 28;

  useGSAP(() => {
    const root = rootRef.current;
    const words = root?.querySelectorAll('[data-blur-reveal-segment]');

    if (!words?.length) return undefined;

    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(words, { clearProps: 'all' });
    });

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const reveal = gsap.fromTo(
        words,
        { autoAlpha: 0, y: directionY, filter: 'blur(10px)' },
        {
          autoAlpha: 1,
          y: 0,
          filter: 'blur(0px)',
          duration,
          ease: 'power3.out',
          stagger: delay,
          paused: trigger,
          immediateRender: false,
          onComplete,
        },
      );

      if (trigger) {
        reveal.scrollTrigger = ScrollTrigger.create({
          animation: reveal,
          trigger: root,
          start: threshold,
          toggleActions: once ? 'play none none none' : 'play reverse play reverse',
          once,
        });
      }
    });

    return () => media.revert();
  }, {
    dependencies: [delay, directionY, duration, onComplete, once, threshold, trigger],
    scope: rootRef,
    revertOnUpdate: true,
  });

  return (
    <Tag
      ref={rootRef}
      className={`blur-reveal ${className}`.trim()}
      aria-labelledby={labelId}
    >
      <span id={labelId} className="sr-only">{text}</span>
      <span className="blur-reveal__visual" aria-hidden="true">
        {segments.map((segment, index) => (
          <span key={segment.key} data-blur-reveal-segment className="blur-reveal__segment">
            {segment.value}
            {animateBy === 'words' && index < segments.length - 1 ? '\u00A0' : null}
          </span>
        ))}
      </span>
    </Tag>
  );
}

export default BlurReveal;
