const card = { background: 'var(--surface-primary)', borderRadius: 16, padding: '20px', boxShadow: '0 1px 2px rgba(0,0,0,0.04)' };

const kpis = [
  { label: 'Page Views',       value: '284,912', delta: '+18.3%', up: true },
  { label: 'Unique Visitors',  value: '91,445',  delta: '+11.7%', up: true },
  { label: 'Bounce Rate',      value: '38.2%',   delta: '-2.1%',  up: true },
  { label: 'Avg. Session',     value: '4m 12s',  delta: '+0.8%',  up: true },
];

const sources = [
  { label: 'Organic Search', pct: 42, color: 'var(--accent)' },
  { label: 'Direct',         pct: 27, color: '#22C55E' },
  { label: 'Social Media',   pct: 18, color: '#F59E0B' },
  { label: 'Referral',       pct: 13, color: '#A78BFA' },
];

const pages = [
  { path: '/home',          views: '84,201', change: '+5.2%',  up: true },
  { path: '/pricing',       views: '41,882', change: '+12.8%', up: true },
  { path: '/features',      views: '29,441', change: '-1.3%',  up: false },
  { path: '/blog/seo-guide',views: '18,230', change: '+33.1%', up: true },
  { path: '/about',         views: '9,871',  change: '+2.0%',  up: true },
];

export default function AnalyticsPage() {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 24, padding: '28px 32px', background: 'var(--surface-secondary)', overflowY: 'auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 600, color: 'var(--fg-primary)' }}>Analytics</h1>
          <p style={{ fontSize: 13, color: 'var(--fg-secondary)', marginTop: 2 }}>Track performance trends and key metrics over time.</p>
        </div>
        <div style={{ flex: 1 }} />
        <div style={{ display: 'flex', gap: 4, padding: 4, borderRadius: 10, background: 'var(--surface-primary)', boxShadow: '0 1px 2px rgba(0,0,0,0.04)' }}>
          {[['7D',false],['30D',true],['90D',false],['1Y',false]].map(([t, active]) => (
            <div key={String(t)} style={{ padding: '6px 12px', borderRadius: 8, background: active ? 'var(--accent)' : 'transparent', cursor: 'pointer' }}>
              <span style={{ fontSize: 12, fontWeight: active ? 500 : 400, color: active ? '#fff' : 'var(--fg-secondary)' }}>{t}</span>
            </div>
          ))}
        </div>
      </div>

      {/* KPIs */}
      <div style={{ display: 'flex', gap: 16 }}>
        {kpis.map(k => (
          <div key={k.label} style={{ ...card, flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span style={{ flex: 1, fontSize: 12, color: 'var(--fg-secondary)' }}>{k.label}</span>
              <span style={{ padding: '3px 8px', borderRadius: 9999, background: k.up ? '#DCFCE7' : '#FEE2E2', fontSize: 11, fontWeight: 500, color: k.up ? '#16A34A' : '#DC2626' }}>{k.delta}</span>
            </div>
            <span style={{ fontFamily: "'Geist Mono',monospace", fontSize: 24, fontWeight: 600, color: 'var(--fg-primary)' }}>{k.value}</span>
          </div>
        ))}
      </div>

      {/* Bottom */}
      <div style={{ display: 'flex', gap: 16, flex: 1, minHeight: 0 }}>
        {/* Traffic sources */}
        <div style={{ ...card, flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--fg-primary)' }}>Traffic Sources</span>
          {sources.map(s => (
            <div key={s.label} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <span style={{ flex: 1, fontSize: 12, color: 'var(--fg-secondary)' }}>{s.label}</span>
                <span style={{ fontFamily: "'Geist Mono',monospace", fontSize: 12, fontWeight: 600, color: 'var(--fg-primary)' }}>{s.pct}%</span>
              </div>
              <div style={{ width: '100%', height: 6, borderRadius: 9999, background: '#F3F4F6' }}>
                <div style={{ width: `${s.pct}%`, height: 6, borderRadius: 9999, background: s.color }} />
              </div>
            </div>
          ))}
        </div>

        {/* Top pages */}
        <div style={{ ...card, flex: 1, display: 'flex', flexDirection: 'column', gap: 0 }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--fg-primary)', paddingBottom: 16, display: 'block' }}>Top Pages</span>
          {pages.map(p => (
            <div key={p.path} style={{ display: 'flex', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #F3F4F6' }}>
              <span style={{ flex: 1, fontFamily: "'Geist Mono',monospace", fontSize: 12, color: 'var(--fg-primary)' }}>{p.path}</span>
              <span style={{ fontFamily: "'Geist Mono',monospace", fontSize: 12, color: 'var(--fg-secondary)', marginRight: 12 }}>{p.views}</span>
              <span style={{ padding: '2px 8px', borderRadius: 9999, background: p.up ? '#DCFCE7' : '#FEE2E2', fontSize: 10, fontWeight: 500, color: p.up ? '#16A34A' : '#DC2626' }}>{p.change}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
