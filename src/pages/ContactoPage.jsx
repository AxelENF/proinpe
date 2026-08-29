import React, { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle2, Send, ShieldCheck } from 'lucide-react';
import '../contacto-mobile.css';

function ContactoPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'ventas',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="contacto-page fade-in" style={{ paddingTop: '8rem', paddingBottom: '4rem' }}>
      {/* Header Contacto */}
      <section className="section-container" style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <span className="badge-premium">Contacto Directo</span>
        <h1 className="hero-title" style={{ fontSize: '3rem', margin: '1rem 0', color: 'var(--color-primary)' }}>
          Contacta con el <span style={{ color: 'var(--color-secondary)' }}>Líder Nutricional</span> de Puebla
        </h1>
        <p className="text-secondary" style={{ fontSize: '1.2rem', maxWidth: '750px', margin: '0 auto', lineHeight: '1.6' }}>
          Estamos listos para atender tus requerimientos de alimento comercial, contratos de maquila bajo demanda o asesoramiento técnico en granja.
        </p>
      </section>

      {/* Formulario y Sedes */}
      <section className="section-container grid-2">
        {/* Formulario de Contacto */}
        <div className="glass-card card-3d-frame" style={{ background: '#ffffff' }}>
          {!submitted ? (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <h3 style={{ color: 'var(--text-primary)', fontSize: '1.5rem', marginBottom: '0.5rem' }}>Enviar Mensaje</h3>
              
              <div className="form-group">
                <label>Nombre Completo:</label>
                <input 
                  type="text" 
                  name="name" 
                  required 
                  value={formData.name} 
                  onChange={handleInputChange} 
                  placeholder="Ej. Ing. Carlos Mendoza" 
                  className="form-control"
                  style={{ background: '#ffffff', color: 'var(--text-primary)', border: '1px solid var(--border-light)' }}
                />
              </div>

              <div className="grid-2" style={{ margin: 0 }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label>Correo Electrónico:</label>
                  <input 
                    type="email" 
                    name="email" 
                    required 
                    value={formData.email} 
                    onChange={handleInputChange} 
                    placeholder="correo@ejemplo.com" 
                    className="form-control"
                    style={{ background: '#ffffff', color: 'var(--text-primary)', border: '1px solid var(--border-light)' }}
                  />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label>Teléfono (Móvil):</label>
                  <input 
                    type="tel" 
                    name="phone" 
                    required 
                    value={formData.phone} 
                    onChange={handleInputChange} 
                    placeholder="2491234567" 
                    className="form-control"
                    style={{ background: '#ffffff', color: 'var(--text-primary)', border: '1px solid var(--border-light)' }}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Motivo del Contacto:</label>
                <select 
                  name="subject" 
                  value={formData.subject} 
                  onChange={handleInputChange} 
                  className="form-control"
                  style={{ background: '#ffffff', color: 'var(--text-primary)', border: '1px solid var(--border-light)' }}
                >
                  <option value="ventas">Ventas de Alimento Comercial</option>
                  <option value="maquila">Cotización de Maquila / Fórmulas Propias</option>
                  <option value="soporte">Asistencia Veterinaria en Campo</option>
                  <option value="distribuidor">Solicitud de Red de Distribuidores</option>
                </select>
              </div>

              <div className="form-group">
                <label>Mensaje o Requerimientos Específicos:</label>
                <textarea 
                  name="message" 
                  required 
                  rows="4" 
                  value={formData.message} 
                  onChange={handleInputChange} 
                  placeholder="Detalla la especie, cantidad de cabezas o el volumen mensual requerido..." 
                  className="form-control"
                  style={{ resize: 'vertical', background: '#ffffff', color: 'var(--text-primary)', border: '1px solid var(--border-light)' }}
                />
              </div>

              <button type="submit" className="btn-primary contacto-form-submit" style={{ marginTop: '1rem', alignSelf: 'flex-start' }}>
                <Send size={16} />
                Enviar Solicitud Prioritaria
              </button>
            </form>
          ) : (
            <div style={{ textAlign: 'center', padding: '2rem 0' }}>
              <div className="alert-icon-glow" style={{ background: 'rgba(22, 163, 74, 0.08)', color: '#16a34a', border: '1px solid rgba(22, 163, 74, 0.15)' }}>
                <CheckCircle2 size={36} />
              </div>
              <h3 style={{ color: 'var(--text-primary)', fontSize: '1.5rem', marginBottom: '0.75rem' }}>¡Mensaje Enviado con Éxito!</h3>
              <p className="text-secondary" style={{ fontSize: '1rem', lineHeight: '1.5', marginBottom: '2rem' }}>
                Hemos registrado tu requerimiento comercial. Un ejecutivo de ventas de la planta Tecamachalco se pondrá en contacto contigo en un plazo menor a 2 horas hábiles.
              </p>
              <button 
                onClick={() => setSubmitted(false)} 
                className="btn-primary" 
                style={{ background: 'transparent', border: '1px solid var(--border-light)', color: 'var(--text-primary)', boxShadow: 'none' }}
              >
                Enviar Otro Mensaje
              </button>
            </div>
          )}
        </div>

        {/* Información Corporativa */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="glass-card" style={{ background: '#ffffff' }}>
            <h3 style={{ color: 'var(--text-primary)', fontSize: '1.5rem', marginBottom: '1.5rem' }}>Sedes y Ubicación</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <MapPin className="text-cyan" size={24} style={{ flexShrink: 0, color: 'var(--color-primary)' }} />
                <div>
                  <h4 style={{ color: 'var(--text-primary)', fontSize: '1.1rem', margin: '0 0 0.25rem 0' }}>Planta Central Tecamachalco</h4>
                  <p className="text-secondary" style={{ fontSize: '0.9rem', lineHeight: '1.4', margin: 0 }}>
                    Carretera Federal Puebla-Tehuacán Km. 56.5, Tecamachalco, Puebla, CP 75480.
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <MapPin className="text-cyan" size={24} style={{ flexShrink: 0, color: 'var(--color-primary)' }} />
                <div>
                  <h4 style={{ color: 'var(--text-primary)', fontSize: '1.1rem', margin: '0 0 0.25rem 0' }}>Sucursal Tepeaca</h4>
                  <p className="text-secondary" style={{ fontSize: '0.9rem', lineHeight: '1.4', margin: 0 }}>
                    Av. Francisco I. Madero Oriente, Centro, Tepeaca, Puebla.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card" style={{ background: '#ffffff' }}>
            <h3 style={{ color: 'var(--text-primary)', fontSize: '1.5rem', marginBottom: '1.5rem' }}>Atención Telefónica y Digital</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <a href="tel:+522491031289" className="contact-link" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-secondary)' }}>
                <Phone className="text-cyan" size={20} style={{ color: 'var(--color-primary)' }} />
                <span><strong>Línea Directa Planta:</strong> (249) 103 1289</span>
              </a>
              <a href="mailto:ventas@proinpe.com.mx" className="contact-link" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-secondary)' }}>
                <Mail className="text-cyan" size={20} style={{ color: 'var(--color-primary)' }} />
                <span><strong>Ventas B2B:</strong> ventas@proinpe.com.mx</span>
              </a>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-secondary)' }}>
                <ShieldCheck className="text-cyan" size={20} style={{ color: 'var(--color-primary)' }} />
                <span><strong>Horarios:</strong> Lunes a Viernes (8:00 AM - 6:00 PM) | Sábados (8:00 AM - 2:00 PM)</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactoPage;
