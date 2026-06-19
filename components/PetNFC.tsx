import profile from '@/data/profile.json'
import ScrollReveal from './ScrollReveal'

export default function PetNFC() {
  const { petNFC } = profile
  return (
    <section id="petnfc" style={{ background: '#fff', padding: '100px 48px' }}>
      <div className="container">
        <ScrollReveal>
          <div className="section-label">Startup</div>
          <h2 className="section-title">創業計畫</h2>
        </ScrollReveal>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: 64, alignItems: 'start' }}>
          {/* Left: main card */}
          <ScrollReveal>
            <div style={{
              background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
              borderRadius: 24, padding: 48, position: 'relative', overflow: 'hidden',
              border: '1px solid rgba(255,255,255,.06)',
              boxShadow: '0 40px 80px rgba(0,0,0,.2)',
            }}>
              <div style={{ position:'absolute', width:400, height:400, background:'rgba(99,102,241,.08)', borderRadius:'50%', filter:'blur(80px)', top:-100, right:-100, pointerEvents:'none' }} />
              <div style={{ position:'absolute', width:400, height:400, background:'rgba(16,185,129,.06)', borderRadius:'50%', filter:'blur(80px)', bottom:-100, left:-100, pointerEvents:'none' }} />
              <div style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'5px 14px', borderRadius:999, background:'rgba(99,102,241,.15)', border:'1px solid rgba(99,102,241,.3)', color:'#a5b4fc', fontSize:10, fontWeight:900, letterSpacing:'.2em', textTransform:'uppercase', marginBottom:20 }}>
                <span style={{ width:6, height:6, background:'#818cf8', borderRadius:'50%', animation:'blink 2s infinite' }} />
                {petNFC.tag}
              </div>
              <h3 style={{ fontSize:'clamp(26px,3.2vw,38px)', fontWeight:900, color:'#fff', letterSpacing:'-.03em', marginBottom:6, lineHeight:1.1 }}>{petNFC.title}</h3>
              <div style={{ fontSize:14, color:'rgba(255,255,255,.4)', letterSpacing:'.15em', textTransform:'uppercase', marginBottom:24 }}>{petNFC.subtitle}</div>
              <p style={{ fontSize:14, color:'rgba(255,255,255,.55)', lineHeight:1.85, marginBottom:32 }}>{petNFC.desc}</p>
              {/* Metrics */}
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:32 }}>
                {petNFC.metrics.map(m => (
                  <div key={m.label} style={{ background:'rgba(255,255,255,.04)', border:'1px solid rgba(255,255,255,.08)', borderRadius:12, padding:16 }}>
                    <div style={{ fontSize:20, fontWeight:900, color:'#fff', marginBottom:3 }}>{m.val}</div>
                    <div style={{ fontSize:10, color:'rgba(255,255,255,.35)', letterSpacing:'.1em', textTransform:'uppercase' }}>{m.label}</div>
                  </div>
                ))}
              </div>
              {/* CTA */}
              <div style={{ background:'rgba(99,102,241,.12)', border:'1px solid rgba(99,102,241,.3)', borderRadius:16, padding:24 }}>
                <div style={{ fontSize:12, fontWeight:900, color:'#a5b4fc', letterSpacing:'.15em', textTransform:'uppercase', marginBottom:16 }}>{petNFC.ctaTitle}</div>
                <div style={{ display:'flex', gap:12, flexWrap:'wrap' }}>
                  <a href="mailto:aa751413609@gmail.com" style={{ padding:'12px 24px', borderRadius:8, fontSize:13, fontWeight:700, letterSpacing:'.05em', textDecoration:'none', background:'#6366f1', color:'#fff', boxShadow:'0 4px 16px rgba(99,102,241,.4)', display:'inline-flex', alignItems:'center', gap:8 }}>💼 投資夥伴</a>
                  <a href="mailto:aa751413609@gmail.com" style={{ padding:'12px 24px', borderRadius:8, fontSize:13, fontWeight:700, letterSpacing:'.05em', textDecoration:'none', border:'1px solid rgba(255,255,255,.2)', color:'rgba(255,255,255,.8)' }}>🤝 共同創辦</a>
                </div>
              </div>
            </div>
          </ScrollReveal>
          {/* Right: features */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {petNFC.features.map(f => (
              <ScrollReveal key={f.title}>
                <div style={{ background:'var(--light)', border:'1px solid var(--border)', borderRadius:16, padding:24 }}>
                  <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:12 }}>
                    <div style={{ width:40, height:40, borderRadius:10, background:'#fff', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, fontSize:18 }}>{f.icon}</div>
                    <div style={{ fontSize:14, fontWeight:900, color:'var(--navy)' }}>{f.title}</div>
                  </div>
                  <div style={{ fontSize:12, color:'var(--muted)', lineHeight:1.7 }}>{f.body}</div>
                </div>
              </ScrollReveal>
            ))}
            {/* Revenue */}
            <ScrollReveal>
              <div style={{ background:'var(--navy)', borderRadius:16, padding:24 }}>
                <div style={{ fontSize:11, fontWeight:900, color:'#818cf8', letterSpacing:'.15em', textTransform:'uppercase', marginBottom:16 }}>營收模式</div>
                {petNFC.revenue.map((r, i) => (
                  <div key={r.name} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 0', borderBottom: i < petNFC.revenue.length-1 ? '1px solid rgba(255,255,255,.06)' : 'none', fontSize:13 }}>
                    <span style={{ color:'rgba(255,255,255,.65)' }}>{r.name}</span>
                    <span style={{ fontWeight:700, color:'#fff' }}>{r.amt}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
