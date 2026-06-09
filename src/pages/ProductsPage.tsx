import { Search, Plus, ArrowUpDown } from 'lucide-react';

const card = { background: 'var(--surface-primary)', borderRadius: 16, boxShadow: '0 1px 2px rgba(0,0,0,0.04)' };

const products = [
  { name:'Merino Wool Sweater',      sku:'APP-0421', category:'Apparel',     price:'$89.00',  stock:142, sold:831,  status:'Active',       sc:'#22C55E', sb:'#DCFCE7' },
  { name:'Noise-Cancel Headphones',  sku:'ELC-0188', category:'Electronics', price:'$149.00', stock:58,  sold:612,  status:'Active',       sc:'#22C55E', sb:'#DCFCE7' },
  { name:'Yoga Mat Pro',             sku:'SPT-0093', category:'Sports',      price:'$45.00',  stock:0,   sold:1204, status:'Out of Stock', sc:'#EF4444', sb:'#FEE2E2' },
  { name:'Ceramic Pour-Over Set',    sku:'HOM-0317', category:'Home',        price:'$64.00',  stock:89,  sold:445,  status:'Active',       sc:'#22C55E', sb:'#DCFCE7' },
  { name:'Vitamin C Serum',          sku:'BTY-0562', category:'Beauty',      price:'$38.00',  stock:211, sold:2103, status:'Active',       sc:'#22C55E', sb:'#DCFCE7' },
  { name:'Trail Running Shoes',      sku:'SPT-0201', category:'Sports',      price:'$120.00', stock:23,  sold:388,  status:'Low Stock',    sc:'#F59E0B', sb:'#FEF3C7' },
];

const categories = ['All', 'Apparel', 'Electronics', 'Home', 'Sports', 'Beauty'];
const cols = ['Product', 'SKU', 'Category', 'Price', 'Stock', 'Sold', 'Status'];
const widths = [280, 120, 130, 100, 100, 100, 130];

export default function ProductsPage() {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 24, padding: '28px 32px', background: 'var(--surface-secondary)', overflowY: 'auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 600, color: 'var(--fg-primary)' }}>Products</h1>
          <p style={{ fontSize: 13, color: 'var(--fg-secondary)', marginTop: 2 }}>48 products across 6 categories</p>
        </div>
        <div style={{ flex: 1 }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 10, background: 'var(--surface-primary)', boxShadow: '0 1px 2px rgba(0,0,0,0.04)' }}>
          <Search size={14} color="var(--fg-muted)" />
          <span style={{ fontSize: 13, color: 'var(--fg-muted)' }}>Search products...</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px', borderRadius: 10, background: 'var(--surface-inverse)', cursor: 'pointer' }}>
          <Plus size={14} color="#fff" />
          <span style={{ fontSize: 13, fontWeight: 500, color: '#fff' }}>Add Product</span>
        </div>
      </div>

      {/* Category filters */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {categories.map((c, i) => (
          <div key={c} style={{ padding: '6px 14px', borderRadius: 9999, background: i === 0 ? 'var(--surface-inverse)' : 'var(--surface-primary)', boxShadow: i === 0 ? undefined : '0 1px 2px rgba(0,0,0,0.04)', cursor: 'pointer' }}>
            <span style={{ fontSize: 12, fontWeight: 500, color: i === 0 ? '#fff' : 'var(--fg-secondary)' }}>{c}</span>
          </div>
        ))}
        <div style={{ flex: 1 }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px', borderRadius: 8, background: 'var(--surface-primary)', boxShadow: '0 1px 2px rgba(0,0,0,0.04)', cursor: 'pointer' }}>
          <ArrowUpDown size={13} color="var(--fg-muted)" />
          <span style={{ fontSize: 12, color: 'var(--fg-secondary)' }}>Sort: Best Selling</span>
        </div>
      </div>

      {/* Table */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
        <div style={{ ...card, display: 'flex', padding: '12px 16px' }}>
          {cols.map((c, i) => (
            <div key={c} style={{ width: widths[i], flexShrink: 0 }}>
              <span style={{ fontSize: 11, fontWeight: 500, color: 'var(--fg-muted)' }}>{c}</span>
            </div>
          ))}
        </div>
        {products.map(p => (
          <div key={p.sku} style={{ ...card, display: 'flex', alignItems: 'center', padding: '12px 16px' }}>
            <div style={{ width: 280, display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--accent-light)', flexShrink: 0 }} />
              <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--fg-primary)' }}>{p.name}</span>
            </div>
            <div style={{ width: 120 }}><span style={{ fontFamily: "'Geist Mono',monospace", fontSize: 11, color: 'var(--fg-muted)' }}>{p.sku}</span></div>
            <div style={{ width: 130 }}><span style={{ fontSize: 12, color: 'var(--fg-secondary)' }}>{p.category}</span></div>
            <div style={{ width: 100 }}><span style={{ fontFamily: "'Geist Mono',monospace", fontSize: 13, fontWeight: 600, color: 'var(--fg-primary)' }}>{p.price}</span></div>
            <div style={{ width: 100 }}><span style={{ fontFamily: "'Geist Mono',monospace", fontSize: 12, color: p.stock === 0 ? '#EF4444' : 'var(--fg-primary)' }}>{p.stock}</span></div>
            <div style={{ width: 100 }}><span style={{ fontFamily: "'Geist Mono',monospace", fontSize: 12, color: 'var(--fg-secondary)' }}>{p.sold}</span></div>
            <div style={{ width: 130 }}><span style={{ padding: '3px 10px', borderRadius: 9999, background: p.sb, fontSize: 11, fontWeight: 500, color: p.sc }}>{p.status}</span></div>
          </div>
        ))}
      </div>
    </div>
  );
}
