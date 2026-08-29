import React, { useRef, useEffect } from 'react';
import { apply3DTilt } from '../hooks/useGsapAnimations';

/**
 * TiltCard — Wrapper que aplica 3D magnetic tilt via GSAP a cualquier card.
 * Incluye un glow interno radial que sigue al cursor.
 *
 * Usage:
 *   <TiltCard className="your-card-class" style={...}>
 *     {children}
 *   </TiltCard>
 */
export default function TiltCard({ children, className = '', style = {}, as: Tag = 'div', ...rest }) {
  const cardRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const cleanup = apply3DTilt(cardRef.current, glowRef.current);
    return cleanup;
  }, []);

  return (
    <Tag
      ref={cardRef}
      className={className}
      style={{
        position: 'relative',
        transformStyle: 'preserve-3d',
        willChange: 'transform',
        ...style,
      }}
      {...rest}
    >
      {/* Glow interno que sigue al cursor */}
      <div
        ref={glowRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 'inherit',
          opacity: 0,
          pointerEvents: 'none',
          zIndex: 0,
          transition: 'opacity 0.2s ease',
        }}
      />
      {/* Contenido elevado por encima del glow */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        {children}
      </div>
    </Tag>
  );
}
