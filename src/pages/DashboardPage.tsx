import { Calendar, ChevronDown } from 'lucide-react';

const metrics = [
  { label: 'Total Revenue',    value: '$48,295', delta: '+12.5%', up: true },
  { label: 'Total Orders',     value: '1,284',   delta: '+8.1%',  up: true },
  { label: 'Active Customers', value: '9,431',   delta: '+3.2%',  up: true },
  { label: 'Conversion Rate',  value: '3.6%',    delta: '-0.4%',  up: false },
];

const barData = [
  {label:'W1',h:55},{label:'W2',h:70},{label:'W3',h:45},{label:'W4',h:90},
  {label:'W5',h:65},{label:'W6',h:80},{label:'W7',h:72},{label:'W8',h:58},
  {label:'W9',h:95},{label:'W10',h:68},{label:'W11',h:85},{label:'W12',h:100},
];

const orders = [
  {id:'#4821',name:'Sarah K.',   status:'Paid',    amount:'$124.00', sc:'#22C55E', sb:'#DCFCE7'},
  {id:'#4820',name:'Tom R.',     status:'Pending', amount:'$88.50',  sc:'#F59E0B', sb:'#FEF3C7'},
  {id:'#4819',name:'Nina P.',    status:'Paid',    amount:'$239.00', sc:'#22C55E', sb:'#DCFCE7'},
  {id:'#4818',name:'Leo M.',     status:'Refund',  amount:'$54.00',  sc:'#EF4444', sb:'#FEE2E2'},
  {id:'#4817',name:'Anna S.',    status:'Paid',    amount:'$310.00', sc:'#22C55E', sb:'#DCFCE7'},
  {id:'#4816',name:'Jake T.',    status:'Pending', amount:'$67.00',  sc:'#F59E0B', sb:'#FEF3C7'},
];

const card = { background: 'var(--surface-primary)', borderRadius: 16, padding: '20px', boxShadow: '0 1px 2px rgba(0,0,0,0.04)' };

export default function DashboardPage() {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 24, padding: '28px 32px', background: 'var(--surface-secondary)', overflowY: 'auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 600, color: 'var(--fg-primary)' }}>Dashboard</h1>
          <p style={{ fontSize: 13, color: 'var(--fg-secondary)', marginTop: 2 }}>Welcome back, Alex — here's what's happening today.</p>
        </div>
        <div style={{ flex: 1 }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', borderRadius: 10, background: 'var(--surface-primary)', boxShadow: '0 1px 2px rgba(0,0,0,0.04)' }}>
          <Calendar size={14} color='var(--fg-secondary)' />
          <span style={{ fontSize: 12, color: 'var(--fg-secondary)' }}>Last 30 days</span>
          <ChevronDown size={12} color='var(--fg-muted)' />
        </div>
      </div>

      {/* Metrics */}
      <div style={{ display: 'flex', gap: 16 }}>
        {metrics.map(m => (
          <div key={m.label} style={{ ...card, flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span style={{ flex: 1, fontSize: 12, color: 'var(--fg-secondary)' }}>{m.label}</span>
              <span style={{ padding: '3px 8px', borderRadius: 9999, background: m.up ? '#DCFCE7' : '#FEE2E2', fontSize: 11, fontWeight: 500, color: m.up ? '#16A34A' : '#DC2626' }}>{m.delta}</span>
            </div>
            <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 26, fontWeight: 600, color: 'var(--fg-primary)' }}>{m.value}</span>
          </div>
        ))}
      </div>

      {/* Bottom row */}
      <div style={{ display: 'flex', gap: 16, flex: 1, minHeight: 0 }}>
        {/* Bar chart */}
        <div style={{ ...card, flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span style={{ flex: 1, fontSize: 14, fontWeight: 600, color: 'var(--fg-primary)' }}>Revenue Overview</span>
            <span style={{ fontSize: 12, color: 'var(--fg-muted)' }}>Jun 2025</span>
          </div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: 6 }}>
            {barData.map(b => (
              <div key={b.label} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, height: '100%', justifyContent: 'flex-end' }}>
                <div style={{
                  width: '100%', height: b.h * 1.5,
                  borderRadius: '4px 4px 0 0',
                  background: b.h === 100 ? 'var(--accent)' : b.h >= 80 ? '#93C5E8' : 'var(--accent-light)',
                }} />
                <span style={{ fontSize: 9, color: 'var(--fg-muted)' }}>{b.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent orders */}
        <div style={{ ...card, width: 340, display: 'flex', flexDirection: 'column', gap: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', paddingBottom: 16 }}>
            <span style={{ flex: 1, fontSize: 14, fontWeight: 600, color: 'var(--fg-primary)' }}>Recent Orders</span>
            <span style={{ fontSize: 12, color: 'var(--accent)', cursor: 'pointer' }}>View all →</span>
          </div>
          <div style={{ display: 'flex', padding: '8px 0', background: 'var(--surface-secondary)', borderRadius: 8, marginBottom: 4 }}>
            {['Order','Customer','Status','Amount'].map(c => (
              <span key={c} style={{ flex: 1, fontSize: 11, fontWeight: 500, color: 'var(--fg-muted)' }}>{c}</span>
            ))}
          </div>
          {orders.map(o => (
            <div key={o.id} style={{ display: 'flex', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #F3F4F6' }}>
              <span style={{ flex: 1, fontFamily: "'Geist Mono',monospace", fontSize: 12, color: 'var(--fg-primary)' }}>{o.id}</span>
              <span style={{ flex: 1, fontSize: 12, color: 'var(--fg-secondary)' }}>{o.name}</span>
              <div style={{ flex: 1 }}>
                <span style={{ padding: '2px 8px', borderRadius: 9999, background: o.sb, fontSize: 10, fontWeight: 500, color: o.sc }}>{o.status}</span>
              </div>
              <span style={{ flex: 1, fontFamily: "'Geist Mono',monospace", fontSize: 12, fontWeight: 500, color: 'var(--fg-primary)', textAlign: 'right' }}>{o.amount}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
