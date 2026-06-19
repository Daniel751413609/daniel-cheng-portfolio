import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import { Analytics } from '@vercel/analytics/react'

export const metadata: Metadata = {
  title: '鄭嘉雄 · Daniel Cheng — Portfolio',
  description: '商業分析 · AI 協作專家 · 業務流程自動化',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-TW">
      <body>
        <Navbar />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
