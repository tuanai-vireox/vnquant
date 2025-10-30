import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'VNQuant - Retro Financial Analysis Tool',
  description: 'A retro-style financial analysis and visualization tool',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="scan-line"></div>
        {children}
      </body>
    </html>
  )
}
