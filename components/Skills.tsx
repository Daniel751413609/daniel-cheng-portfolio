import profile from '@/data/profile.json'
import ScrollReveal from './ScrollReveal'

const iconColors: Record<string, { bg: string; stroke: string }> = {
  blue:   { bg: '#eff6ff', stroke: 'var(--blue)' },
  purple: { bg: '#f5f3ff', stroke: '#7c3aed' },
  green:  { bg: '#f0fdf4', stroke: '#16a34a' },
  orange: { bg: '#fff7ed', stroke: '#ea580c' },
}

export default function Skills() {
  const { skills } = profile
  return (
    <section id="skills" style={{ background: 'var(--light)', padding: '100px 48px' }}>
      <div className="container">
        <ScrollReveal>
          <div className="section-label">Skills</div>
          <h2 className="section-title">技能與工具</h2>
        </ScrollReveal>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 32 }}>
          {skills.map((skill, i) => {
            const colors = iconColors[skill.iconColor] ?? iconColors.blue
            return (
              <ScrollReveal key={i}>
                <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 16, padding: 32 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24 }}>
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: colors.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={colors.stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                      </svg>
                    </div>
                    <div style={{ fontSize: 16, fontWeight: 900, color: 'var(--navy)' }}>{skill.title}</div>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {skill.tags.map(tag => (
                      <span key={tag} style={{ padding: '6px 14px', background: 'var(--light)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12, fontWeight: 700, color: '#374151' }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
