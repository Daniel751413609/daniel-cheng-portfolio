import profile from '@/data/profile.json'
import ScrollReveal from './ScrollReveal'

export default function About() {
  const { about, contact } = profile
  return (
    <section id="about" style={{ background: 'var(--light)', padding: '100px 48px' }}>
      <div className="container">
        <ScrollReveal>
          <div className="section-label">About Me</div>
          <h2 className="section-title">背景與理念</h2>
        </ScrollReveal>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'start' }}>
          {/* Left: text + values */}
          <ScrollReveal>
            <div>
              {about.paragraphs.map((p, i) => (
                <p key={i} style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.85, marginBottom: 20 }}
                  dangerouslySetInnerHTML={{ __html: p.replace(/(中國金融期貨交易所|廈門銀行)/g, '<strong style="color:var(--navy)">$1</strong>') }}
                />
              ))}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 40 }}>
                {about.values.map(v => (
                  <div key={v.title} style={{ padding: 20, background: '#fff', border: '1px solid var(--border)', borderRadius: 12 }}>
                    <div style={{ width: 36, height: 36, background: '#eff6ff', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--blue)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--navy)', marginBottom: 4 }}>{v.title}</div>
                    <div style={{ fontSize: 11, color: 'var(--muted)', lineHeight: 1.6 }}>{v.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
          {/* Right: contact */}
          <ScrollReveal>
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 16, padding: 32 }}>
              <h3 style={{ fontSize: 14, fontWeight: 900, color: 'var(--navy)', textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: 20 }}>聯絡資訊</h3>
              {[
                { icon: '✉', label: contact.email },
                { icon: '📞', label: contact.phone },
                { icon: '📍', label: contact.location },
              ].filter(r => r.label).map(r => (
                <div key={r.label} style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16, fontSize: 14, color: 'var(--muted)' }}>
                  <div style={{ width: 36, height: 36, background: 'var(--light)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: 16 }}>{r.icon}</div>
                  {r.label}
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
