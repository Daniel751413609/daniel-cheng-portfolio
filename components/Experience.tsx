import profile from '@/data/profile.json'
import ScrollReveal from './ScrollReveal'

export default function Experience() {
  const { experience } = profile
  return (
    <section id="experience" style={{ background: '#fff', padding: '100px 48px' }}>
      <div className="container">
        <ScrollReveal>
          <div className="section-label">Experience</div>
          <h2 className="section-title">工作經歷</h2>
        </ScrollReveal>
        <div style={{ position: 'relative' }}>
          {/* timeline line */}
          <div style={{ position:'absolute', left:20, top:0, bottom:0, width:2, background:'linear-gradient(to bottom, var(--blue), #e2e8f0)' }} />
          {experience.map((exp, i) => (
            <ScrollReveal key={i}>
              <div style={{ position:'relative', paddingLeft:64, marginBottom: i < experience.length-1 ? 64 : 0 }}>
                {/* dot */}
                <div style={{ position:'absolute', left:11, top:6, width:20, height:20, background:'#fff', border:'3px solid var(--blue)', borderRadius:'50%', boxShadow:'0 0 0 4px rgba(59,130,246,.1)' }} />
                <div style={{ fontSize:11, fontWeight:700, color:'var(--blue)', textTransform:'uppercase', letterSpacing:'.15em', marginBottom:8 }}>{exp.period}</div>
                <div style={{ fontSize:22, fontWeight:900, color:'var(--navy)', marginBottom:4, letterSpacing:'-.02em' }}>{exp.role}</div>
                <div style={{ fontSize:14, fontWeight:600, color:'var(--muted)', marginBottom:20, display:'flex', alignItems:'center', gap:8 }}>
                  {exp.company}
                  {exp.tag && <span style={{ fontSize:10, padding:'3px 10px', background:'#eff6ff', color:'var(--blue)', borderRadius:999, fontWeight:700 }}>{exp.tag}</span>}
                </div>
                <ul style={{ listStyle:'none' }}>
                  {exp.points.map((pt, j) => (
                    <li key={j} style={{ display:'flex', gap:12, fontSize:14, color:'#475569', lineHeight:1.75, marginBottom:12 }}>
                      <span style={{ color:'var(--blue)', fontWeight:700, flexShrink:0, marginTop:2 }}>→</span>
                      {pt}
                    </li>
                  ))}
                </ul>
                {exp.award && (
                  <div style={{ marginTop:16, padding:'12px 16px', background:'#eff6ff', borderLeft:'3px solid var(--blue)', borderRadius:'0 8px 8px 0', fontSize:13, fontWeight:700, color:'var(--blue-dark)' }}>
                    {exp.award}
                  </div>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
