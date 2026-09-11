import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';

import './flowing-locations.css';

gsap.registerPlugin(useGSAP);

const ACTIVE_STATUSES = new Set(['active', 'activa', 'activo', 'open', 'operativa']);

function getLocationName(item) {
  return item.name || item.title || item.text || 'Ubicación PROINPE';
}

function getLocationHref(item) {
  if (item.href || item.link || item.url || item.mapUrl) {
    return item.href || item.link || item.url || item.mapUrl;
  }

  if (item.address) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.address)}`;
  }

  if (item.phone) {
    return `tel:${String(item.phone).replace(/[^+\d]/g, '')}`;
  }

  return '/contacto';
}

function getLocationId(item, index) {
  return String(item.id || `${getLocationName(item)}-${index}`).replace(/[^a-zA-Z0-9_-]/g, '-');
}

function LocationItem({ item, index }) {
  const itemRef = useRef(null);
  const overlayRef = useRef(null);
  const marqueeRef = useRef(null);
  const name = getLocationName(item);
  const href = getLocationHref(item);
  const itemId = getLocationId(item, index);

  const canAnimate = () => (
    typeof window !== 'undefined'
    && window.matchMedia('(min-width: 641px)').matches
    && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const { contextSafe } = useGSAP(() => {}, { scope: itemRef });

  const revealOverlay = contextSafe((edge = 'bottom') => {
    if (!canAnimate() || !overlayRef.current || !marqueeRef.current) return;

    const fromY = edge === 'top' ? -104 : 104;
    gsap.killTweensOf([overlayRef.current, marqueeRef.current]);
    gsap.set(overlayRef.current, { autoAlpha: 1, yPercent: fromY });
    gsap.set(marqueeRef.current, { xPercent: 0 });
    gsap.to(overlayRef.current, {
      yPercent: 0,
      duration: 0.56,
      ease: 'expo.out',
      overwrite: true,
    });
    gsap.to(marqueeRef.current, {
      xPercent: -50,
      duration: 15,
      ease: 'none',
      repeat: -1,
      overwrite: true,
    });
  });

  const concealOverlay = contextSafe((edge = 'bottom') => {
    if (!canAnimate() || !overlayRef.current || !marqueeRef.current) return;

    gsap.killTweensOf(marqueeRef.current);
    gsap.to(overlayRef.current, {
      yPercent: edge === 'top' ? -104 : 104,
      autoAlpha: 0,
      duration: 0.42,
      ease: 'power3.inOut',
      overwrite: true,
    });
  });

  const edgeFromEvent = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    return event.clientY - rect.top < rect.height / 2 ? 'top' : 'bottom';
  };

  return (
    <li className="flowing-locations__item" ref={itemRef}>
      <a
        className="flowing-locations__link"
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noreferrer' : undefined}
        onMouseEnter={(event) => revealOverlay(edgeFromEvent(event))}
        onMouseLeave={(event) => concealOverlay(edgeFromEvent(event))}
        onFocus={() => revealOverlay('bottom')}
        onBlur={() => concealOverlay('bottom')}
        aria-describedby={`flowing-location-detail-${itemId}`}
      >
        <span className="flowing-locations__index" aria-hidden="true">0{index + 1}</span>
        <span className="flowing-locations__copy">
          <span className="flowing-locations__eyebrow">{item.type || item.label || 'Punto de atención'}</span>
          <span className="flowing-locations__name">{name}</span>
        </span>
        <span className="flowing-locations__action" aria-hidden="true">Ver ubicación <span>↗</span></span>
        <span id={`flowing-location-detail-${itemId}`} className="flowing-locations__sr-only">
          {item.address ? `${item.address}. ` : ''}{item.phone ? `Teléfono: ${item.phone}. ` : ''}Abrir ubicación.
        </span>
      </a>

      <div className="flowing-locations__overlay" ref={overlayRef} aria-hidden="true">
        <div className="flowing-locations__overlay-scrim" />
        {item.image ? <img className="flowing-locations__image" src={item.image} alt="" /> : null}
        <div className="flowing-locations__marquee-viewport">
          <div className="flowing-locations__marquee" ref={marqueeRef}>
            {[0, 1, 2, 3].map((repeat) => (
              <span className="flowing-locations__marquee-part" key={repeat}>
                <span>{name}</span>
                <span className="flowing-locations__marquee-dot">•</span>
                <span>{item.type || item.label || 'PROINPE'}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </li>
  );
}

export default function FlowingLocations({ items = [] }) {
  const activeLocations = items.filter(item => (
    item?.active === true
    || item?.isActive === true
    || ACTIVE_STATUSES.has(String(item?.status ?? '').toLowerCase())
  ));

  if (activeLocations.length === 0) return null;

  return (
    <nav className="flowing-locations" aria-label="Ubicaciones operativas">
      <ol className="flowing-locations__list">
        {activeLocations.map((item, index) => (
          <LocationItem item={item} index={index} key={item.id || `${getLocationName(item)}-${index}`} />
        ))}
      </ol>
    </nav>
  );
}
