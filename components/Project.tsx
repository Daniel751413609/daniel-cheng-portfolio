import profile from '@/data/profile.json'
import ScrollReveal from './ScrollReveal'

export default function Project() {
  const { projects } = profile
  const proj = projects[0]
  return (
    <section id="project" style={{ background: 'var(--light)', padding: '100px 48px' }}>
      <div className="container">
        <ScrollReveal>
          <div className="section-label">Project</div>
          <h2 className="section-title">代表作品</h2>
        </ScrollReveal>
        <ScrollReveal>
          <div style={{
            background: 'var(--navy)', borderRadius: 24, padding: '48px 56px',
            display: 'grid', gridTemplateColumns: '1fr auto', gap: 48, alignItems: 'center',
            position: 'relative', overflow: 'hidden',
          }}>
            <div style={{ position:'absolute', width:300, height:300, background:'rgba(59,130,246,.08)', borderRadius:'50%', filter:'blur(60px)', top:-50, right:-50, pointerEvents:'none' }} />
            <div>
              <div style={{ fontSize:10, fontWeight:900, color:'var(--blue)', letterSpacing:'.2em', textTransform:'uppercase', marginBottom:16 }}>{proj.label}</div>
              <h3 style={{ fontSize:'clamp(24px,3vw,36px)', fontWeight:900, color:'#fff', letterSpacing:'-.03em', marginBottom:20 }}>{proj.title}</h3>
              <p style={{ fontSize:15, color:'rgba(255,255,255,.55)', lineHeight:1.8, maxWidth:560 }}>{proj.desc}</p>
            </div>
            <div style={{ background:'rgba(59,130,246,.15)', border:'1px solid rgba(59,130,246,.3)', borderRadius:12, padding:'20px 24px', textAlign:'center', flexShrink:0, minWidth:140 }}>
              <div style={{ fontSize:13, fontWeight:900, color:'#60a5fa', marginBottom:4 }}>{proj.badge.val}</div>
              <div style={{ fontSize:10, color:'rgba(255,255,255,.3)', textTransform:'uppercase', letterSpacing:'.1em' }}>{proj.badge.label}</div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
