import { LayoutDashboard, BarChart3, ShoppingBag, Users, Package } from 'lucide-react';

const nav = [
  { icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard' },
  { icon: BarChart3,       label: 'Analytics',  id: 'analytics' },
  { icon: ShoppingBag,     label: 'Orders',     id: 'orders' },
  { icon: Users,           label: 'Customers',  id: 'customers' },
  { icon: Package,         label: 'Products',   id: 'products' },
];

interface SidebarProps {
  active: string;
  onNavigate: (id: string) => void;
}

export default function Sidebar({ active, onNavigate }: SidebarProps) {
  return (
    <aside style={{ width: 220, minWidth: 220, background: 'var(--surface-inverse)', height: '100vh', display: 'flex', flexDirection: 'column', gap: 4, padding: '24px 16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingBottom: 20 }}>
        <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--accent)' }} />
        <span style={{ color: 'var(--fg-inverse)', fontWeight: 600, fontSize: 15 }}>Metrics</span>
      </div>

      {nav.map(({ icon: Icon, label, id }) => {
        const isActive = active === id;
        return (
          <button
            key={id}
            onClick={() => onNavigate(id)}
            style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '8px 12px', borderRadius: 10, border: 'none', cursor: 'pointer',
              background: isActive ? 'rgba(255,255,255,0.08)' : 'transparent',
              width: '100%', textAlign: 'left',
            }}
          >
            <Icon size={16} color={isActive ? '#fff' : 'rgba(255,255,255,0.4)'} />
            <span style={{ color: isActive ? '#fff' : 'rgba(255,255,255,0.4)', fontSize: 13, fontWeight: isActive ? 500 : 400 }}>
              {label}
            </span>
          </button>
        );
      })}

      <div style={{ flex: 1 }} />

      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(255,255,255,0.13)' }} />
        <div>
          <div style={{ color: '#fff', fontSize: 12, fontWeight: 500 }}>Alex Morgan</div>
          <div style={{ color: 'rgba(255,255,255,0.33)', fontSize: 11 }}>Admin</div>
        </div>
      </div>
    </aside>
  );
}
