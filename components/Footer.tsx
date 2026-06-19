export default function Footer() {
  return (
    <footer style={{ background: 'var(--navy)', padding: '60px 48px', textAlign: 'center' }}>
      <div style={{ fontSize: 28, fontWeight: 900, color: '#fff', letterSpacing: '-.03em', marginBottom: 8 }}>鄭嘉雄 · Daniel Cheng</div>
      <div style={{ fontSize: 13, color: 'rgba(255,255,255,.4)', letterSpacing: '.15em', textTransform: 'uppercase', marginBottom: 32 }}>商業分析 · AI 協作專家 · 業務流程自動化</div>
      <div style={{ width: 48, height: 2, background: 'var(--blue)', margin: '0 auto 32px' }} />
      <div style={{ fontSize: 12, color: 'rgba(255,255,255,.25)' }}>© {new Date().getFullYear()} Daniel Cheng · Built with Next.js</div>
    </footer>
  )
}
