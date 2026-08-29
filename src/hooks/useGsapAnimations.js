import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function useGsapAnimations() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Revelar elementos .gsap-reveal
      const revealElements = document.querySelectorAll('.gsap-reveal');
      revealElements.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // 2. Stagger reveal para grids .gsap-stagger-grid
      const staggerGrids = document.querySelectorAll('.gsap-stagger-grid');
      staggerGrids.forEach((grid) => {
        const cards = grid.children;
        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { opacity: 0, y: 36, scale: 0.97 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.65,
              stagger: 0.1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: grid,
                start: 'top 86%',
                toggleActions: 'play none none none',
              },
            }
          );
        }
      });

      // 3. Float suave en hero
      const floatEls = document.querySelectorAll('.gsap-float');
      if (floatEls.length > 0) {
        gsap.to('.gsap-float', {
          y: -8,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: 'power1.inOut',
        });
      }
    });

    return () => ctx.revert();
  }, []);
}

// ── 3D Magnetic Tilt — mouse tracking por card individual ──────────────────
const TILT_STRENGTH = 10; // grados max
const LIFT_PX = 6;
const GLOW_OPACITY_MAX = 0.18;

export function apply3DTilt(cardEl, glowEl) {
  if (!cardEl) return;

  const onMouseMove = (e) => {
    if (window.matchMedia('(hover: none)').matches) return; // skip touch devices
    const rect = cardEl.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;

    const rotX = ((y - cy) / cy) * -TILT_STRENGTH;
    const rotY = ((x - cx) / cx) * TILT_STRENGTH;

    // Glow position
    const gx = (x / rect.width) * 100;
    const gy = (y / rect.height) * 100;

    gsap.to(cardEl, {
      rotateX: rotX,
      rotateY: rotY,
      transformPerspective: 900,
      scale: 1.025,
      y: -LIFT_PX,
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto',
    });

    if (glowEl) {
      gsap.to(glowEl, {
        opacity: GLOW_OPACITY_MAX,
        background: `radial-gradient(circle at ${gx}% ${gy}%, rgba(30,64,175,0.35) 0%, transparent 65%)`,
        duration: 0.2,
        ease: 'none',
        overwrite: 'auto',
      });
    }
  };

  const onMouseLeave = () => {
    gsap.to(cardEl, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      y: 0,
      duration: 0.5,
      ease: 'power3.out',
      overwrite: 'auto',
    });
    if (glowEl) {
      gsap.to(glowEl, { opacity: 0, duration: 0.3, ease: 'none', overwrite: 'auto' });
    }
  };

  cardEl.addEventListener('mousemove', onMouseMove);
  cardEl.addEventListener('mouseleave', onMouseLeave);

  return () => {
    cardEl.removeEventListener('mousemove', onMouseMove);
    cardEl.removeEventListener('mouseleave', onMouseLeave);
  };
}

// Legacy compat
export function handle3DTilt(e, element) {
  if (!element || window.innerWidth < 768) return;
  const rect = element.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const cx = rect.width / 2;
  const cy = rect.height / 2;
  gsap.to(element, {
    rotateX: ((y - cy) / cy) * -8,
    rotateY: ((x - cx) / cx) * 8,
    transformPerspective: 1000,
    ease: 'power1.out',
    duration: 0.4,
  });
}

export function reset3DTilt(element) {
  if (!element) return;
  gsap.to(element, { rotateX: 0, rotateY: 0, ease: 'power2.out', duration: 0.5 });
}
