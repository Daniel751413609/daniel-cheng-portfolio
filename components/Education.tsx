import profile from '@/data/profile.json'
import ScrollReveal from './ScrollReveal'

export default function Education() {
  const { education: edu } = profile
  return (
    <section id="education" style={{ background: '#fff', padding: '100px 48px' }}>
      <div className="container">
        <ScrollReveal>
          <div className="section-label">Education</div>
          <h2 className="section-title">學歷背景</h2>
        </ScrollReveal>
        <ScrollReveal>
          <div style={{
            background: 'var(--navy)', borderRadius: 24, padding: 48,
            display: 'flex', gap: 48, alignItems: 'center',
            position: 'relative', overflow: 'hidden',
          }}>
            {/* glow */}
            <div style={{ position:'absolute', width:400, height:400, background:'rgba(59,130,246,.06)', borderRadius:'50%', filter:'blur(80px)', top:-100, right:-100, pointerEvents:'none' }} />
            <div style={{ flex: 1 }}>
              <span style={{ fontSize:11, fontWeight:900, color:'var(--blue)', background:'rgba(59,130,246,.1)', border:'1px solid rgba(59,130,246,.2)', padding:'4px 12px', borderRadius:999, letterSpacing:'.1em', textTransform:'uppercase', display:'inline-block', marginBottom:16 }}>
                {edu.badge}
              </span>
              <div style={{ fontSize:32, fontWeight:900, color:'#fff', letterSpacing:'-.03em', marginBottom:8 }}>{edu.school}</div>
              <div style={{ fontSize:16, color:'rgba(255,255,255,.6)', marginBottom:24 }}>{edu.dept}</div>
              <div style={{ fontSize:13, fontWeight:700, color:'var(--blue)', marginBottom:24 }}>{edu.period}</div>
              <div style={{ fontSize:13, color:'rgba(255,255,255,.5)', lineHeight:1.8 }}>{edu.notes}</div>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, flexShrink:0, minWidth:220 }}>
              {edu.stats.map(s => (
                <div key={s.label} style={{ background:'rgba(255,255,255,.05)', border:'1px solid rgba(255,255,255,.08)', borderRadius:12, padding:20, textAlign:'center' }}>
                  <div style={{ fontSize:22, fontWeight:900, color:'#fff', marginBottom:4 }}>{s.val}</div>
                  <div style={{ fontSize:10, color:'rgba(255,255,255,.4)', letterSpacing:'.1em', textTransform:'uppercase' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
