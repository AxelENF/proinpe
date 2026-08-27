import React, { useState } from 'react';
import { Send, CheckCircle2, ChevronRight, User, MapPin, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';

function EmbudoCalificacion() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    businessName: '',
    ownerName: '',
    phone: '',
    email: '',
    location: '',
    hasWarehouse: 'no',
    hasTransport: 'no',
    estimatedVolume: '1-5',
    currentBrands: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="embudo-calificacion fade-in" style={{ maxWidth: '650px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <span className="badge-premium" style={{ background: 'rgba(30, 64, 175, 0.08)', color: 'var(--color-primary)' }}>
          Programa de Distribuidores Autorizados
        </span>
        <h2 style={{ fontSize: '2rem', marginTop: '0.75rem', color: 'var(--text-primary)' }}>Solicitud de Distribución</h2>
        <p className="text-secondary" style={{ fontSize: '0.95rem', marginTop: '0.5rem' }}>
          Califica en 3 simples pasos para acceder a precios de fábrica y exclusividad territorial.
        </p>
      </div>

      {!submitted ? (
        <div className="glass-card" style={{ padding: '2.5rem', background: '#ffffff' }}>
          {/* Indicador de pasos */}
          <div className="steps-indicator">
            <div className={`step-node ${step >= 1 ? 'completed' : ''} ${step === 1 ? 'active' : ''}`}>1</div>
            <div className={`step-node ${step >= 2 ? 'completed' : ''} ${step === 2 ? 'active' : ''}`}>2</div>
            <div className={`step-node ${step >= 3 ? 'completed' : ''} ${step === 3 ? 'active' : ''}`}>3</div>
          </div>

          <form onSubmit={handleSubmit}>
            {step === 1 && (
              <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0 0 0.5rem 0' }}>
                  <User size={18} className="text-cyan" style={{ color: 'var(--color-primary)' }} /> Datos de la Empresa y Contacto
                </h3>
                
                <div className="form-group">
                  <label>Razón Social o Nombre Comercial:</label>
                  <input 
                    type="text" 
                    name="businessName" 
                    required 
                    value={formData.businessName} 
                    onChange={handleInputChange} 
                    placeholder="Ej. Forrajera El Ganadero" 
                    className="form-control"
                    style={{ background: '#ffffff', color: 'var(--text-primary)', border: '1px solid var(--border-light)' }}
                  />
                </div>

                <div className="form-group">
                  <label>Nombre del Propietario / Representante:</label>
                  <input 
                    type="text" 
                    name="ownerName" 
                    required 
                    value={formData.ownerName} 
                    onChange={handleInputChange} 
                    placeholder="Ej. Sr. Juan Pérez" 
                    className="form-control"
                    style={{ background: '#ffffff', color: 'var(--text-primary)', border: '1px solid var(--border-light)' }}
                  />
                </div>

                <div className="grid-2" style={{ margin: 0, gap: '1.25rem' }}>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label>Teléfono (WhatsApp):</label>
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
                  <div className="form-group" style={{ margin: 0 }}>
                    <label>Correo Electrónico:</label>
                    <input 
                      type="email" 
                      name="email" 
                      required 
                      value={formData.email} 
                      onChange={handleInputChange} 
                      placeholder="contacto@empresa.com" 
                      className="form-control"
                      style={{ background: '#ffffff', color: 'var(--text-primary)', border: '1px solid var(--border-light)' }}
                    />
                  </div>
                </div>

                <button type="button" onClick={nextStep} className="btn-primary" style={{ alignSelf: 'flex-end', marginTop: '1rem' }}>
                  Siguiente paso
                  <ChevronRight size={16} />
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0 0 0.5rem 0' }}>
                  <MapPin size={18} className="text-cyan" style={{ color: 'var(--color-primary)' }} /> Capacidad e Infraestructura
                </h3>

                <div className="form-group">
                  <label>Ubicación / Ciudad y Estado:</label>
                  <input 
                    type="text" 
                    name="location" 
                    required 
                    value={formData.location} 
                    onChange={handleInputChange} 
                    placeholder="Ej. Tecamachalco, Puebla" 
                    className="form-control"
                    style={{ background: '#ffffff', color: 'var(--text-primary)', border: '1px solid var(--border-light)' }}
                  />
                </div>

                <div className="grid-2" style={{ margin: 0, gap: '1.25rem' }}>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label>¿Cuenta con bodega o almacén?</label>
                    <select 
                      name="hasWarehouse" 
                      value={formData.hasWarehouse} 
                      onChange={handleInputChange} 
                      className="form-control"
                      style={{ background: '#ffffff', color: 'var(--text-primary)', border: '1px solid var(--border-light)' }}
                    >
                      <option value="no">No cuento con almacén físico</option>
                      <option value="si-menor-50">Sí, menor a 50 m²</option>
                      <option value="si-mayor-50">Sí, mayor a 50 m²</option>
                    </select>
                  </div>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label>¿Tiene vehículo de reparto propio?</label>
                    <select 
                      name="hasTransport" 
                      value={formData.hasTransport} 
                      onChange={handleInputChange} 
                      className="form-control"
                      style={{ background: '#ffffff', color: 'var(--text-primary)', border: '1px solid var(--border-light)' }}
                    >
                      <option value="no">No (el cliente recoge en planta)</option>
                      <option value="si-camioneta">Sí, camioneta de 1.5 a 3.5 Tons</option>
                      <option value="si-rabon">Sí, camión Torton o Rabón</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
                  <button type="button" onClick={prevStep} className="btn-secondary">Atrás</button>
                  <button type="button" onClick={nextStep} className="btn-primary">
                    Siguiente paso
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0 0 0.5rem 0' }}>
                  <Truck size={18} className="text-cyan" style={{ color: 'var(--color-primary)' }} /> Proyección Comercial
                </h3>

                <div className="form-group">
                  <label>Volumen estimado de compra mensual (Toneladas):</label>
                  <select 
                    name="estimatedVolume" 
                    value={formData.estimatedVolume} 
                    onChange={handleInputChange} 
                    className="form-control"
                    style={{ background: '#ffffff', color: 'var(--text-primary)', border: '1px solid var(--border-light)' }}
                  >
                    <option value="1-5">De 1 a 5 Toneladas al mes</option>
                    <option value="5-15">De 5 a 15 Toneladas al mes</option>
                    <option value="15-50">De 15 a 50 Toneladas al mes</option>
                    <option value="50+">Más de 50 Toneladas al mes</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Marcas de alimento que comercializa actualmente (opcional):</label>
                  <input 
                    type="text" 
                    name="currentBrands" 
                    value={formData.currentBrands} 
                    onChange={handleInputChange} 
                    placeholder="Ej. Purina, Vimifos, Forrajes locales..." 
                    className="form-control"
                    style={{ background: '#ffffff', color: 'var(--text-primary)', border: '1px solid var(--border-light)' }}
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
                  <button type="button" onClick={prevStep} className="btn-secondary">Atrás</button>
                  <button type="submit" className="btn-success">
                    <Send size={16} />
                    Enviar Solicitud de Calificación
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      ) : (
        <div className="glass-card text-center" style={{ padding: '3rem', background: '#ffffff' }}>
          <div className="alert-icon-glow" style={{ background: 'rgba(22, 163, 74, 0.08)', color: '#16a34a', border: '1px solid rgba(22, 163, 74, 0.15)', margin: '0 auto 1.5rem' }}>
            <CheckCircle2 size={36} />
          </div>
          <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '0.75rem' }}>¡Solicitud Recibida Correctamente!</h3>
          <p className="text-secondary" style={{ fontSize: '1rem', lineHeight: '1.5', marginBottom: '2rem' }}>
            Hemos registrado el perfil comercial de <strong>{formData.businessName}</strong>. Un gerente regional de desarrollo de canales evaluará tu infraestructura y te contactará vía telefónica en un plazo menor a 24 horas hábiles para coordinar la apertura de cuenta y exclusividad territorial.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/" className="btn-primary">Regresar al Inicio</Link>
            <Link to="/intranet" className="btn-secondary">Probar Demo Intranet B2B</Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default EmbudoCalificacion;
