import { Search, Plus, MoreHorizontal } from 'lucide-react';

const card = { background: 'var(--surface-primary)', borderRadius: 16, boxShadow: '0 1px 2px rgba(0,0,0,0.04)' };

const orders = [
  { id:'#4821', customer:'Sarah Kim',       date:'Jun 8, 2026',  items:3, total:'$124.00', status:'Paid',     sc:'#22C55E', sb:'#DCFCE7' },
  { id:'#4820', customer:'Tom Richards',    date:'Jun 8, 2026',  items:1, total:'$88.50',  status:'Pending',  sc:'#F59E0B', sb:'#FEF3C7' },
  { id:'#4819', customer:'Nina Petrova',    date:'Jun 7, 2026',  items:5, total:'$239.00', status:'Paid',     sc:'#22C55E', sb:'#DCFCE7' },
  { id:'#4818', customer:'Leo Martinez',    date:'Jun 7, 2026',  items:2, total:'$54.00',  status:'Refunded', sc:'#EF4444', sb:'#FEE2E2' },
  { id:'#4817', customer:'Anna Schmidt',    date:'Jun 6, 2026',  items:4, total:'$310.00', status:'Paid',     sc:'#22C55E', sb:'#DCFCE7' },
  { id:'#4816', customer:'Jake Thompson',   date:'Jun 6, 2026',  items:1, total:'$67.00',  status:'Pending',  sc:'#F59E0B', sb:'#FEF3C7' },
  { id:'#4815', customer:'Maria Chen',      date:'Jun 5, 2026',  items:2, total:'$198.00', status:'Paid',     sc:'#22C55E', sb:'#DCFCE7' },
  { id:'#4814', customer:'Dan Foster',      date:'Jun 5, 2026',  items:6, total:'$421.50', status:'Paid',     sc:'#22C55E', sb:'#DCFCE7' },
];

const filters = ['All', 'Paid', 'Pending', 'Refunded'];
const cols = ['Order ID', 'Customer', 'Date', 'Items', 'Total', 'Status', ''];

export default function OrdersPage() {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 24, padding: '28px 32px', background: 'var(--surface-secondary)', overflowY: 'auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 600, color: 'var(--fg-primary)' }}>Orders</h1>
          <p style={{ fontSize: 13, color: 'var(--fg-secondary)', marginTop: 2 }}>1,284 orders this month</p>
        </div>
        <div style={{ flex: 1 }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px', borderRadius: 10, background: 'var(--surface-inverse)', cursor: 'pointer' }}>
          <Plus size={14} color="#fff" />
          <span style={{ fontSize: 13, fontWeight: 500, color: '#fff' }}>New Order</span>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 10, background: 'var(--surface-primary)', boxShadow: '0 1px 2px rgba(0,0,0,0.04)' }}>
          <Search size={14} color="var(--fg-muted)" />
          <span style={{ fontSize: 13, color: 'var(--fg-muted)' }}>Search orders...</span>
        </div>
        <div style={{ flex: 1 }} />
        {filters.map((f, i) => (
          <div key={f} style={{ padding: '6px 14px', borderRadius: 9999, background: i === 0 ? 'var(--surface-inverse)' : 'var(--surface-primary)', boxShadow: i === 0 ? undefined : '0 1px 2px rgba(0,0,0,0.04)', cursor: 'pointer' }}>
            <span style={{ fontSize: 12, fontWeight: 500, color: i === 0 ? '#fff' : 'var(--fg-secondary)' }}>{f}</span>
          </div>
        ))}
      </div>

      {/* Table */}
      <div style={{ ...card, flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', padding: '14px 20px', background: 'var(--surface-secondary)' }}>
          {cols.map((c, i) => (
            <div key={i} style={{ width: [120,180,130,80,110,120,60][i], flexShrink: 0 }}>
              <span style={{ fontSize: 11, fontWeight: 500, color: 'var(--fg-muted)' }}>{c}</span>
            </div>
          ))}
        </div>
        <div style={{ overflowY: 'auto' }}>
          {orders.map(o => (
            <div key={o.id} style={{ display: 'flex', alignItems: 'center', padding: '14px 20px', borderBottom: '1px solid #F3F4F6' }}>
              <div style={{ width: 120 }}><span style={{ fontFamily: "'Geist Mono',monospace", fontSize: 12, color: 'var(--fg-primary)' }}>{o.id}</span></div>
              <div style={{ width: 180 }}><span style={{ fontSize: 13, color: 'var(--fg-primary)' }}>{o.customer}</span></div>
              <div style={{ width: 130 }}><span style={{ fontSize: 12, color: 'var(--fg-secondary)' }}>{o.date}</span></div>
              <div style={{ width: 80 }}><span style={{ fontFamily: "'Geist Mono',monospace", fontSize: 12, color: 'var(--fg-secondary)' }}>{o.items}</span></div>
              <div style={{ width: 110 }}><span style={{ fontFamily: "'Geist Mono',monospace", fontSize: 13, fontWeight: 600, color: 'var(--fg-primary)' }}>{o.total}</span></div>
              <div style={{ width: 120 }}><span style={{ padding: '3px 10px', borderRadius: 9999, background: o.sb, fontSize: 11, fontWeight: 500, color: o.sc }}>{o.status}</span></div>
              <div style={{ width: 60, display: 'flex', justifyContent: 'flex-end' }}><MoreHorizontal size={16} color="var(--fg-muted)" style={{ cursor: 'pointer' }} /></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
