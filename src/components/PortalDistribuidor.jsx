import React, { useState } from 'react';
import { ShoppingCart, Plus, Minus, Send, CheckCircle2, TrendingUp, AlertCircle } from 'lucide-react';

const PRODUCTS_CATALOG = [
  { id: 'pig-ini', name: 'Cerdo Iniciador Premium (Saco 40kg)', priceTon: 9400, bagPrice: 376 },
  { id: 'pig-grow', name: 'Cerdo Crecimiento (Saco 40kg)', priceTon: 8900, bagPrice: 356 },
  { id: 'ave-post', name: 'Ave Postura Concentrado (Saco 40kg)', priceTon: 9800, bagPrice: 392 },
  { id: 'cow-lech', name: 'Vaca Lechera Rumen Plus (Saco 40kg)', priceTon: 8900, bagPrice: 356 }
];

function PortalDistribuidor() {
  const [orderItems, setOrderItems] = useState(
    PRODUCTS_CATALOG.reduce((acc, p) => ({ ...acc, [p.id]: 0 }), {})
  );
  const [creditLimit] = useState(120000);
  const [usedCredit, setUsedCredit] = useState(48500);
  const [submitted, setSubmitted] = useState(false);

  const updateQuantity = (id, delta) => {
    setOrderItems(prev => ({
      ...prev,
      [id]: Math.max(0, prev[id] + delta)
    }));
  };

  const calculateTotal = () => {
    return PRODUCTS_CATALOG.reduce((sum, p) => sum + orderItems[p.id] * p.bagPrice, 0);
  };

  const calculateTotalWeight = () => {
    // Each item is a 40kg bag, weight in tons
    const totalBags = PRODUCTS_CATALOG.reduce((sum, p) => sum + orderItems[p.id], 0);
    return Math.round((totalBags * 40 / 1000) * 100) / 100;
  };

  const totalCost = calculateTotal();
  const totalWeight = calculateTotalWeight();
  const availableCredit = creditLimit - usedCredit;
  const projectedCredit = availableCredit - totalCost;
  const isCreditExceeded = totalCost > availableCredit;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (totalCost === 0 || isCreditExceeded) return;
    setSubmitted(true);
  };

  return (
    <div className="portal-distribuidor fade-in">
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <span className="badge-premium" style={{ background: 'rgba(30, 64, 175, 0.08)', color: 'var(--color-primary)' }}>
          Intranet del Distribuidor Autorizado
        </span>
        <h2 style={{ fontSize: '2rem', marginTop: '0.75rem', color: 'var(--text-primary)' }}>Portal de Pedidos Rápidos B2B</h2>
        <p className="text-secondary" style={{ fontSize: '0.95rem', marginTop: '0.5rem' }}>
          Realiza tus pedidos directo a planta, consulta tu línea de crédito asignada y monitorea tus despachos.
        </p>
      </div>

      <div className="grid-3" style={{ gap: '2rem', alignItems: 'flex-start' }}>
        {/* Panel Izquierdo: Formulario de Pedido */}
        <div className="glass-card" style={{ gridColumn: 'span 2', background: '#ffffff' }}>
          <h3 style={{ color: 'var(--text-primary)', fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShoppingCart size={20} className="text-cyan" style={{ color: 'var(--color-primary)' }} /> Selecciona tus Productos
          </h3>

          {!submitted ? (
            <form onSubmit={handlePlaceOrder}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {PRODUCTS_CATALOG.map((prod) => (
                  <div key={prod.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1.25rem', borderBottom: '1px solid var(--border-light)', flexWrap: 'wrap', gap: '1rem' }}>
                    <div style={{ flex: 1, minWidth: '200px' }}>
                      <h4 style={{ color: 'var(--text-primary)', fontSize: '1.05rem', margin: '0 0 0.25rem 0' }}>{prod.name}</h4>
                      <span className="text-secondary" style={{ fontSize: '0.85rem' }}>
                        Precio Sugerido: <strong>${prod.bagPrice} MXN</strong> / saco (equiv. a ${prod.priceTon.toLocaleString()} / Ton)
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border-light)', borderRadius: '8px', overflow: 'hidden' }}>
                        <button type="button" onClick={() => updateQuantity(prod.id, -1)} style={{ background: '#f8fafc', border: 'none', padding: '0.5rem 0.75rem', cursor: 'pointer', color: 'var(--text-secondary)' }}><Minus size={14} /></button>
                        <span style={{ width: '40px', textAlign: 'center', fontWeight: 'bold', fontSize: '0.95rem', color: 'var(--text-primary)' }}>{orderItems[prod.id]}</span>
                        <button type="button" onClick={() => updateQuantity(prod.id, 1)} style={{ background: '#f8fafc', border: 'none', padding: '0.5rem 0.75rem', cursor: 'pointer', color: 'var(--text-secondary)' }}><Plus size={14} /></button>
                      </div>
                      <span style={{ width: '80px', textAlign: 'right', fontWeight: 'bold', color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                        ${(orderItems[prod.id] * prod.bagPrice).toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
                <button 
                  type="submit" 
                  disabled={totalCost === 0 || isCreditExceeded}
                  className="btn-primary"
                  style={{ opacity: (totalCost === 0 || isCreditExceeded) ? 0.5 : 1, cursor: (totalCost === 0 || isCreditExceeded) ? 'not-allowed' : 'pointer' }}
                >
                  <Send size={16} />
                  Enviar Pedido a Planta
                </button>
              </div>
            </form>
          ) : (
            <div style={{ textAlign: 'center', padding: '2.5rem 0' }}>
              <div className="alert-icon-glow" style={{ background: 'rgba(22, 163, 74, 0.08)', color: '#16a34a', border: '1px solid rgba(22, 163, 74, 0.15)', margin: '0 auto 1.5rem' }}>
                <CheckCircle2 size={36} />
              </div>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '0.75rem' }}>¡Pedido Recibido con Éxito!</h3>
              <p className="text-secondary" style={{ fontSize: '1rem', lineHeight: '1.5', marginBottom: '2rem' }}>
                El despacho ha sido asignado a la cola de embarque prioritario en la Planta Tecamachalco. ID de seguimiento: <strong>#PR-{Math.floor(1000 + Math.random() * 9000)}</strong>.
              </p>
              <button onClick={() => {
                setSubmitted(false);
                setOrderItems(PRODUCTS_CATALOG.reduce((acc, p) => ({ ...acc, [p.id]: 0 }), {}));
                setUsedCredit(prev => prev + totalCost);
              }} className="btn-primary">
                Realizar Nuevo Pedido
              </button>
            </div>
          )}
        </div>

        {/* Panel Derecho: Estado de Cuenta y Resumen */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Resumen del Pedido Activo */}
          <div className="glass-card" style={{ background: '#ffffff', border: '1px solid var(--border-light)' }}>
            <h3 style={{ color: 'var(--text-primary)', fontSize: '1.2rem', marginBottom: '1.25rem' }}>Resumen de Pedido</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                <span>Peso Estimado:</span>
                <strong style={{ color: 'var(--text-primary)' }}>{totalWeight} Toneladas</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                <span>Costo de Alimento:</span>
                <strong style={{ color: 'var(--text-primary)' }}>${totalCost.toLocaleString()} MXN</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', borderTop: '1px solid var(--border-light)', paddingTop: '0.85rem' }}>
                <span style={{ fontSize: '1rem', fontWeight: 'bold' }}>Total a Cargar:</span>
                <strong style={{ fontSize: '1.1rem', color: 'var(--color-primary)' }}>${totalCost.toLocaleString()} MXN</strong>
              </div>
            </div>
          </div>

          {/* Línea de Crédito */}
          <div className="glass-card" style={{ background: '#ffffff', border: '1px solid var(--border-light)' }}>
            <h3 style={{ color: 'var(--text-primary)', fontSize: '1.2rem', marginBottom: '1.25rem' }}>Línea de Crédito</h3>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <span>Crédito Utilizado</span>
              <span>Límite de Crédito</span>
            </div>
            
            <div className="credit-line-bar" style={{ position: 'relative', height: '12px', background: '#e2e8f0', borderRadius: '6px', overflow: 'hidden', marginBottom: '1rem' }}>
              {/* Barra de uso proyectado */}
              {totalCost > 0 && (
                <div className="credit-line-fill-projected" style={{ 
                  position: 'absolute', 
                  left: 0, 
                  top: 0, 
                  height: '100%', 
                  backgroundColor: projectedCredit < 0 ? '#ef4444' : '#3b82f6', 
                  opacity: 0.4, 
                  width: `${Math.min(100, ((usedCredit + totalCost) / creditLimit) * 100)}%`,
                  transition: 'width 0.3s ease'
                }} />
              )}
              {/* Barra de uso actual */}
              <div className="credit-line-fill" style={{ 
                position: 'absolute',
                left: 0,
                top: 0,
                height: '100%',
                backgroundColor: 'var(--color-primary)',
                width: `${Math.min(100, (usedCredit / creditLimit) * 100)}%`,
                transition: 'width 0.3s ease'
              }} />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '1rem' }}>
              <strong style={{ color: 'var(--text-primary)' }}>${usedCredit.toLocaleString()} MXN</strong>
              <strong style={{ color: 'var(--text-primary)' }}>${creditLimit.toLocaleString()} MXN</strong>
            </div>

            <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {totalCost > 0 ? 'Crédito Proyectado Restante' : 'Crédito Disponible'}
                </span>
                <strong style={{ fontSize: '1.1rem', color: projectedCredit < 0 ? '#dc2626' : '#16a34a' }}>
                  ${projectedCredit.toLocaleString()} MXN
                </strong>
              </div>
              <span className="status-badge sent">Activa</span>
            </div>

            {isCreditExceeded && (
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', background: 'rgba(217, 119, 6, 0.08)', color: '#d97706', padding: '0.85rem', borderRadius: '8px', border: '1px solid rgba(217, 119, 6, 0.15)', fontSize: '0.8rem', lineHeight: '1.4' }}>
                <AlertCircle size={18} style={{ flexShrink: 0 }} />
                <span>Su pedido excede el crédito disponible en su cuenta. Por favor realice un abono a su factura para proceder.</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Historial de Despachos */}
      <div className="glass-card" style={{ marginTop: '2.5rem', background: '#ffffff' }}>
        <h3 style={{ color: 'var(--text-primary)', fontSize: '1.25rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <TrendingUp size={20} className="text-cyan" style={{ color: 'var(--color-primary)' }} /> Estado de Despacho de Lotes Recientes
        </h3>

        <div style={{ overflowX: 'auto' }}>
          <table className="b2b-table">
            <thead>
              <tr>
                <th>Lote ID</th>
                <th>Producto / Detalle</th>
                <th>Volumen</th>
                <th>Monto</th>
                <th>Estado del Embarque</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ fontWeight: 600 }}>#L-9842</td>
                <td>Cerdo Iniciador Premium</td>
                <td>12.0 Tons (300 sacos)</td>
                <td>$112,800 MXN</td>
                <td><span className="status-badge sent">En Tránsito (Ruta Puebla-Veracruz)</span></td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600 }}>#L-9811</td>
                <td>Ave Postura Concentrado</td>
                <td>8.0 Tons (200 sacos)</td>
                <td>$78,400 MXN</td>
                <td><span className="status-badge processing">En Ensacado / Planta Tecamachalco</span></td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600 }}>#L-9785</td>
                <td>Vaca Lechera Rumen Plus</td>
                <td>16.0 Tons (400 sacos)</td>
                <td>$142,400 MXN</td>
                <td><span className="status-badge pending">Pendiente de Acreditación</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default PortalDistribuidor;
