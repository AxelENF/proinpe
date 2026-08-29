import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Calculator, MessageSquareText } from 'lucide-react';
import './mobile-floating-bar.css';

export default function MobileFloatingBar() {
  const location = useLocation();

  // No mostrar la barra en la intranet o si está en rutas específicas donde pueda estorbar
  if (location.pathname === '/intranet') return null;

  const whatsappMessage = encodeURIComponent(
    'Hola PROINPE, me interesa cotizar alimento balanceado para mi granja/forrajera. ¿Me pueden compartir información de precios y dosificación?'
  );
  const whatsappUrl = `https://wa.me/522371040000?text=${whatsappMessage}`;

  return (
    <aside aria-label="Acciones rápidas B2B para dispositivos móviles" className="mobile-floating-bar-wrapper">
      <div className="mobile-floating-bar">
        <Link to="/herramientas" className="mobile-bar-btn btn-secondary-bar">
          <Calculator size={17} />
          <span>Simulador ROI</span>
        </Link>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-bar-btn btn-primary-bar"
        >
          <MessageSquareText size={17} />
          <span>Cotizar Pedido</span>
        </a>
      </div>
    </aside>
  );

}
