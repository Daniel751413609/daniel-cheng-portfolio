import Image from 'next/image'
import HeroCanvas from './HeroCanvas'
import profile from '@/data/profile.json'

export default function Hero() {
  const { profile: p, stats } = profile
  return (
    <section id="hero" style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #020617 0%, #0f172a 60%, #1e3a5f 100%)',
      display: 'flex', alignItems: 'center',
      padding: '120px 48px 80px',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Background blurs */}
      <div style={{ position:'absolute', borderRadius:'50%', filter:'blur(80px)', pointerEvents:'none', width:600, height:600, background:'rgba(59,130,246,.08)', top:-200, right:-100 }} />
      <div style={{ position:'absolute', borderRadius:'50%', filter:'blur(80px)', pointerEvents:'none', width:400, height:400, background:'rgba(99,102,241,.06)', bottom:-100, left:-100 }} />
      <div style={{ position:'absolute', borderRadius:'50%', filter:'blur(80px)', pointerEvents:'none', width:200, height:200, background:'rgba(59,130,246,.12)', top:'40%', right:'20%' }} />

      <HeroCanvas />

      <div style={{ maxWidth:1200, margin:'0 auto', width:'100%', display:'grid', gridTemplateColumns:'1fr 380px', gap:80, alignItems:'center', position:'relative', zIndex:1 }}>
        {/* Text */}
        <div>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'6px 16px', borderRadius:999, background:'rgba(59,130,246,.15)', border:'1px solid rgba(59,130,246,.3)', color:'#93c5fd', fontSize:11, fontWeight:700, letterSpacing:'.15em', marginBottom:28 }}>
            <span style={{ width:6, height:6, background:'#60a5fa', borderRadius:'50%', animation:'blink 2s infinite' }} />
            {p.badge}
          </div>
          <h1 style={{ fontSize:'clamp(48px,6vw,80px)', fontWeight:900, color:'#fff', lineHeight:1, letterSpacing:'-.04em', marginBottom:8 }}>{p.name}</h1>
          <div style={{ fontSize:'clamp(20px,2.5vw,28px)', fontWeight:300, color:'rgba(255,255,255,.4)', letterSpacing:'.2em', textTransform:'uppercase', marginBottom:28 }}>{p.nameEn}</div>
          <p style={{ fontSize:'clamp(14px,1.8vw,18px)', color:'#60a5fa', fontWeight:500, marginBottom:32, lineHeight:1.7 }}>
            {p.titles.map((t, i) => (
              <span key={t}>{t}{i < p.titles.length - 1 && <span style={{ opacity:.3, margin:'0 10px' }}>·</span>}</span>
            ))}
          </p>
          <p style={{ fontSize:15, color:'rgba(255,255,255,.55)', lineHeight:1.8, maxWidth:560, marginBottom:48 }}>{p.desc}</p>
          <div style={{ display:'flex', gap:16, flexWrap:'wrap' }}>
            <a href="#about" style={{ padding:'14px 32px', borderRadius:8, background:'var(--blue)', color:'#fff', fontSize:14, fontWeight:700, textDecoration:'none', letterSpacing:'.05em', boxShadow:'0 4px 20px rgba(59,130,246,.4)' }}>了解更多</a>
            <a href="mailto:aa751413609@gmail.com" style={{ padding:'14px 32px', borderRadius:8, border:'1px solid rgba(255,255,255,.2)', color:'rgba(255,255,255,.8)', fontSize:14, fontWeight:600, textDecoration:'none', letterSpacing:'.05em' }}>聯絡我</a>
          </div>
        </div>

        {/* Photo */}
        <div style={{ position:'relative', zIndex:1 }}>
          <div style={{ width:340, height:440, borderRadius:20, overflow:'hidden', border:'3px solid rgba(255,255,255,.1)', boxShadow:'0 40px 80px rgba(0,0,0,.5)', position:'relative' }}>
            <Image src="/photo.jpg" alt="Daniel Cheng" fill style={{ objectFit:'cover', objectPosition:'center top' }} />
          </div>
          <div style={{ position:'absolute', bottom:-20, right:-20, background:'rgba(15,23,42,.9)', backdropFilter:'blur(20px)', border:'1px solid rgba(255,255,255,.1)', borderRadius:12, padding:'16px 20px', minWidth:160 }}>
            <div style={{ fontSize:10, color:'rgba(255,255,255,.4)', textTransform:'uppercase', letterSpacing:'.15em', marginBottom:6 }}>Status</div>
            <div style={{ fontSize:14, fontWeight:700, color:'#fff' }}>Open to Offers</div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div style={{ position:'absolute', bottom:40, left:'50%', transform:'translateX(-50%)', display:'flex', flexDirection:'column', alignItems:'center', gap:8, color:'rgba(255,255,255,.3)', fontSize:11, letterSpacing:'.15em', textTransform:'uppercase', animation:'float 2s ease-in-out infinite' }}>
        <div style={{ width:1, height:40, background:'linear-gradient(to bottom, rgba(255,255,255,.3), transparent)' }} />
        SCROLL
      </div>

      {/* Stats bar */}
      <div style={{ position:'absolute', bottom:0, left:0, right:0, background:'var(--navy)', padding:'20px 48px' }}>
        <div style={{ maxWidth:1100, margin:'0 auto', display:'grid', gridTemplateColumns:`repeat(${stats.length},1fr)`, gap:1, background:'rgba(255,255,255,.08)', borderRadius:12, overflow:'hidden' }}>
          {stats.map(s => (
            <div key={s.label} style={{ background:'var(--navy)', padding:'20px 16px', textAlign:'center' }}>
              <div style={{ fontSize:28, fontWeight:900, color:'#fff', letterSpacing:'-.04em', marginBottom:4 }}>{s.num}</div>
              <div style={{ fontSize:11, color:'rgba(255,255,255,.4)', letterSpacing:'.1em', textTransform:'uppercase', fontWeight:500 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
