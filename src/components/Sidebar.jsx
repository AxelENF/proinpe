import React from 'react';
import { 
  TrendingUp, 
  ShoppingCart, 
  UserCheck, 
  Activity, 
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

function Sidebar({ activeTab, setActiveTab }) {
  const menuItems = [
    {
      id: 'simulador',
      label: 'Simulador de Fórmulas',
      sublabel: 'Dashboard del Productor',
      icon: TrendingUp
    },
    {
      id: 'b2b',
      label: 'Portal de Pedidos B2B',
      sublabel: 'Intranet Distribuidor',
      icon: ShoppingCart
    },
    {
      id: 'calificacion',
      label: 'Calificación de Leads',
      sublabel: 'Embudo de Distribuidores',
      icon: UserCheck
    },
    {
      id: 'modelo',
      label: 'Modelo Operativo',
      sublabel: 'Plan Estratégico 2026',
      icon: Activity
    }
  ];

  return (
    <aside className="sidebar">
      <div className="brand-section">
        <h1 className="brand-title">
          <ShieldCheck className="text-primary" size={28} />
          PROINPE
        </h1>
        <span className="brand-subtitle">Alimentos Balanceados</span>
        <span className="brand-tagline">Calidad que trasciende. Energía en crecimiento.</span>
      </div>

      <nav className="nav-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`nav-item ${isActive ? 'active' : ''}`}
            >
              <Icon size={20} className={isActive ? 'text-primary' : 'text-secondary'} />
              <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{item.label}</span>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{item.sublabel}</span>
              </div>
              <ChevronRight size={14} className="text-muted" style={{ opacity: isActive ? 1 : 0.3 }} />
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="avatar" style={{ 
          width: '38px', 
          height: '38px', 
          borderRadius: '50%', 
          background: 'var(--color-accent-g)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 'bold',
          color: '#fff',
          fontSize: '0.9rem'
        }}>
          DH
        </div>
        <div className="user-info">
          <span className="user-name">Dist. Huixcolotla</span>
          <span className="user-role">Distribuidor Premium</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
