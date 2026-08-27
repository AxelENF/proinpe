import React from 'react';
import { MapPin, Phone, Mail, ShieldCheck } from 'lucide-react';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '3rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
            <ShieldCheck style={{ color: 'var(--color-secondary)' }} size={28} />
            <div>
              <span className="brand-title" style={{ fontSize: '1.25rem', color: '#fff' }}>PROINPE</span>
              <span className="brand-subtitle" style={{ fontSize: '0.55rem', color: '#64748b' }}>Alimentos Balanceados · Tecamachalco, Puebla</span>
            </div>
          </div>
          <p style={{ fontSize: '0.82rem', lineHeight: '1.65', color: '#64748b', marginBottom: '1.25rem', maxWidth: '320px' }}>
            Fabricante líder de nutrición pecuaria de grado industrial en el Valle de Puebla desde 2008. Peletizado termo-controlado para cerdos, aves, bovinos y ovinos con FCR garantizado.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: '#64748b' }}>
              <Mail size={14} style={{ color: 'var(--color-secondary)', flexShrink: 0 }} />
              <span>ventas@proinpe.com.mx</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: '#64748b' }}>
              <Phone size={14} style={{ color: 'var(--color-secondary)', flexShrink: 0 }} />
              <span>(249) 103 1289 · (249) 688 2208</span>
            </div>
          </div>
        </div>

        <div>
          <h4 style={{ color: '#fff', marginBottom: '1rem', fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Sedes Operativas</h4>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <li style={{ display: 'flex', gap: '0.65rem', color: '#64748b', fontSize: '0.82rem' }}>
              <MapPin size={15} style={{ flexShrink: 0, color: 'var(--color-secondary)', marginTop: '1px' }} />
              <span><strong style={{ color: '#94a3b8' }}>Planta Matriz:</strong><br />Tecamachalco, Puebla. CP 75480</span>
            </li>
            <li style={{ display: 'flex', gap: '0.65rem', color: '#64748b', fontSize: '0.82rem' }}>
              <MapPin size={15} style={{ flexShrink: 0, color: 'var(--color-secondary)', marginTop: '1px' }} />
              <span><strong style={{ color: '#94a3b8' }}>Sucursal Tepeaca:</strong><br />Calle 19 Sur No. 310, Barrio San Sebastián</span>
            </li>
            <li style={{ display: 'flex', gap: '0.65rem', color: '#64748b', fontSize: '0.82rem' }}>
              <MapPin size={15} style={{ flexShrink: 0, color: 'var(--color-secondary)', marginTop: '1px' }} />
              <span><strong style={{ color: '#94a3b8' }}>CD Huixcolotla:</strong><br />Central de Abastos, Huixcolotla, Pue.</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 style={{ color: '#fff', marginBottom: '1rem', fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Atención Comercial</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.82rem', color: '#64748b' }}>
            <div>
              <span style={{ color: '#94a3b8', fontWeight: 600, display: 'block', marginBottom: '0.2rem' }}>Horario de Ventas</span>
              Lunes – Viernes<br />8:00 AM – 6:00 PM
            </div>
            <div>
              Sábados<br />8:00 AM – 2:00 PM
            </div>
            <div style={{ paddingTop: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              <span style={{ color: '#94a3b8', fontWeight: 600, display: 'block', marginBottom: '0.2rem' }}>Cobertura de Distribución</span>
              Puebla · Tlaxcala · Veracruz · Oaxaca
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} PROINPE Alimentos Balanceados. Todos los derechos reservados. Tecamachalco, Puebla, México.</p>
      </div>
    </footer>
  );
}

export default Footer;

