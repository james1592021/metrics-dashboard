import { Search } from 'lucide-react';

const card = { background: 'var(--surface-primary)', borderRadius: 16, boxShadow: '0 1px 2px rgba(0,0,0,0.04)' };

const stats = [
  { label: 'New this month', value: '284',   color: 'var(--accent)' },
  { label: 'Active',         value: '7,812', color: '#22C55E' },
  { label: 'At-risk',        value: '391',   color: '#F59E0B' },
  { label: 'Churned',        value: '944',   color: '#EF4444' },
];

const customers = [
  { name:'Sarah Kim',      email:'sarah.kim@email.com',  joined:'Jan 2024', orders:14, ltv:'$1,840', status:'Active',  sc:'#22C55E', sb:'#DCFCE7' },
  { name:'Tom Richards',   email:'tom.r@email.com',      joined:'Mar 2024', orders:7,  ltv:'$620',   status:'Active',  sc:'#22C55E', sb:'#DCFCE7' },
  { name:'Nina Petrova',   email:'nina.p@email.com',     joined:'Nov 2023', orders:22, ltv:'$3,210', status:'Active',  sc:'#22C55E', sb:'#DCFCE7' },
  { name:'Leo Martinez',   email:'leo.m@email.com',      joined:'Feb 2025', orders:2,  ltv:'$142',   status:'At-risk', sc:'#F59E0B', sb:'#FEF3C7' },
  { name:'Anna Schmidt',   email:'anna.s@email.com',     joined:'Jun 2023', orders:31, ltv:'$5,490', status:'Active',  sc:'#22C55E', sb:'#DCFCE7' },
  { name:'Jake Thompson',  email:'jake.t@email.com',     joined:'Apr 2025', orders:1,  ltv:'$67',    status:'At-risk', sc:'#F59E0B', sb:'#FEF3C7' },
  { name:'Maria Chen',     email:'maria.c@email.com',    joined:'Sep 2023', orders:18, ltv:'$2,780', status:'Active',  sc:'#22C55E', sb:'#DCFCE7' },
];

const cols = ['Customer', 'Email', 'Joined', 'Orders', 'LTV', 'Status'];
const widths = [220, 230, 120, 90, 110, 120];

export default function CustomersPage() {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 24, padding: '28px 32px', background: 'var(--surface-secondary)', overflowY: 'auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 600, color: 'var(--fg-primary)' }}>Customers</h1>
          <p style={{ fontSize: 13, color: 'var(--fg-secondary)', marginTop: 2 }}>9,431 registered customers</p>
        </div>
        <div style={{ flex: 1 }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 10, background: 'var(--surface-primary)', boxShadow: '0 1px 2px rgba(0,0,0,0.04)' }}>
          <Search size={14} color="var(--fg-muted)" />
          <span style={{ fontSize: 13, color: 'var(--fg-muted)' }}>Search customers...</span>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'flex', gap: 16 }}>
        {stats.map(s => (
          <div key={s.label} style={{ ...card, flex: 1, padding: '18px', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <span style={{ fontSize: 12, color: 'var(--fg-secondary)' }}>{s.label}</span>
            <span style={{ fontFamily: "'Geist Mono',monospace", fontSize: 26, fontWeight: 600, color: s.color }}>{s.value}</span>
          </div>
        ))}
      </div>

      {/* Table */}
      <div style={{ ...card, flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', padding: '14px 20px', background: 'var(--surface-secondary)' }}>
          {cols.map((c, i) => (
            <div key={c} style={{ width: widths[i], flexShrink: 0 }}>
              <span style={{ fontSize: 11, fontWeight: 500, color: 'var(--fg-muted)' }}>{c}</span>
            </div>
          ))}
        </div>
        <div style={{ overflowY: 'auto' }}>
          {customers.map(c => (
            <div key={c.name} style={{ display: 'flex', alignItems: 'center', padding: '12px 20px', borderBottom: '1px solid #F3F4F6' }}>
              <div style={{ width: 220, display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--accent-light)', flexShrink: 0 }} />
                <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--fg-primary)' }}>{c.name}</span>
              </div>
              <div style={{ width: 230 }}><span style={{ fontSize: 12, color: 'var(--fg-secondary)' }}>{c.email}</span></div>
              <div style={{ width: 120 }}><span style={{ fontSize: 12, color: 'var(--fg-secondary)' }}>{c.joined}</span></div>
              <div style={{ width: 90 }}><span style={{ fontFamily: "'Geist Mono',monospace", fontSize: 12, color: 'var(--fg-primary)' }}>{c.orders}</span></div>
              <div style={{ width: 110 }}><span style={{ fontFamily: "'Geist Mono',monospace", fontSize: 13, fontWeight: 600, color: 'var(--fg-primary)' }}>{c.ltv}</span></div>
              <div style={{ width: 120 }}><span style={{ padding: '3px 10px', borderRadius: 9999, background: c.sb, fontSize: 11, fontWeight: 500, color: c.sc }}>{c.status}</span></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
