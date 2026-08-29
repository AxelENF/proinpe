import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function useGsapAnimations() {
  useEffect(() => {
    const ctx = gsap.context(() => {

      // ─────────────────────────────────────────────────
      // 1. Revelar elementos .gsap-reveal (fade + slide-up)
      // ─────────────────────────────────────────────────
      document.querySelectorAll('.gsap-reveal').forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, y: 32 },
          {
            opacity: 1, y: 0,
            duration: 0.72, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
          }
        );
      });

      // ─────────────────────────────────────────────────
      // 2. Revelar elementos .gsap-reveal-left (fade + slide-from-left)
      // ─────────────────────────────────────────────────
      document.querySelectorAll('.gsap-reveal-left').forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, x: -40 },
          {
            opacity: 1, x: 0,
            duration: 0.75, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
          }
        );
      });

      // ─────────────────────────────────────────────────
      // 3. Revelar elementos .gsap-reveal-right (fade + slide-from-right)
      // ─────────────────────────────────────────────────
      document.querySelectorAll('.gsap-reveal-right').forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, x: 40 },
          {
            opacity: 1, x: 0,
            duration: 0.75, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
          }
        );
      });

      // ─────────────────────────────────────────────────
      // 4. Stagger reveal para grids .gsap-stagger-grid
      // ─────────────────────────────────────────────────
      document.querySelectorAll('.gsap-stagger-grid').forEach((grid) => {
        const cards = Array.from(grid.children);
        if (cards.length > 0) {
          gsap.fromTo(cards,
            { opacity: 0, y: 36, scale: 0.96 },
            {
              opacity: 1, y: 0, scale: 1,
              duration: 0.6, stagger: 0.1, ease: 'power2.out',
              scrollTrigger: { trigger: grid, start: 'top 86%', toggleActions: 'play none none none' },
            }
          );
        }
      });

      // ─────────────────────────────────────────────────
      // 5. Float suave en hero (costal image)
      // ─────────────────────────────────────────────────
      const floatEls = document.querySelectorAll('.gsap-float');
      if (floatEls.length > 0) {
        gsap.to('.gsap-float', {
          y: -10, duration: 3.2, repeat: -1, yoyo: true, ease: 'power1.inOut',
        });
      }

      // ─────────────────────────────────────────────────
      // 6. Counter-up animado .gsap-counter
      //    El elemento debe tener data-target="2000" (valor final numérico)
      //    y data-suffix="+" para agregar sufijo
      // ─────────────────────────────────────────────────
      document.querySelectorAll('.gsap-counter').forEach((el) => {
        const target = parseFloat(el.dataset.target || '0');
        const suffix = el.dataset.suffix || '';
        const prefix = el.dataset.prefix || '';
        const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;
        const counter = { val: 0 };

        gsap.to(counter, {
          val: target,
          duration: 1.8,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' },
          onUpdate() {
            el.textContent = prefix + counter.val.toFixed(decimals) + suffix;
          },
          onComplete() {
            el.textContent = prefix + target.toFixed(decimals) + suffix;
          },
        });
      });

      // ─────────────────────────────────────────────────
      // 7. Scale-in para badges / chips .gsap-badge
      // ─────────────────────────────────────────────────
      document.querySelectorAll('.gsap-badge').forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, scale: 0.75, y: 8 },
          {
            opacity: 1, scale: 1, y: 0,
            duration: 0.55, ease: 'back.out(1.5)',
            scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none none' },
          }
        );
      });

      // ─────────────────────────────────────────────────
      // 8. Tabla FCR — filas que se iluminan en secuencia
      // ─────────────────────────────────────────────────
      const fcrTable = document.querySelector('.fcr-table-reveal');
      if (fcrTable) {
        const rows = fcrTable.querySelectorAll('tbody tr');
        gsap.fromTo(rows,
          { opacity: 0, x: -18 },
          {
            opacity: 1, x: 0,
            duration: 0.45, stagger: 0.07, ease: 'power2.out',
            scrollTrigger: { trigger: fcrTable, start: 'top 82%', toggleActions: 'play none none none' },
          }
        );
      }

      // ─────────────────────────────────────────────────
      // 9. Parallax suave en la imagen de hero
      // ─────────────────────────────────────────────────
      const heroParallax = document.querySelector('.gsap-hero-parallax');
      if (heroParallax) {
        gsap.to(heroParallax, {
          y: -60,
          ease: 'none',
          scrollTrigger: {
            trigger: heroParallax,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.2,
          },
        });
      }

      // ─────────────────────────────────────────────────
      // 10. Section title underline draw — .gsap-title-draw
      //     Requiere un span.title-underline-bar dentro del h2
      // ─────────────────────────────────────────────────
      document.querySelectorAll('.gsap-title-draw').forEach((el) => {
        const bar = el.querySelector('.title-underline-bar');
        if (bar) {
          gsap.fromTo(bar,
            { scaleX: 0, transformOrigin: 'left center' },
            {
              scaleX: 1, duration: 0.6, ease: 'power3.out',
              scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
            }
          );
        }
        gsap.fromTo(el,
          { opacity: 0, y: 20 },
          {
            opacity: 1, y: 0, duration: 0.65, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
          }
        );
      });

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
      rotateX: 0, rotateY: 0, scale: 1, y: 0,
      duration: 0.5, ease: 'power3.out', overwrite: 'auto',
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
