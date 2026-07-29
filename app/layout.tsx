import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Fraunces, Inter } from 'next/font/google'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: '台北夜生活指南 | nightlife.taipei',
  description:
    '精選台北信義區與大安區頂級酒吧、餐酒館與夜店。質感選店、營業資訊、消費與服裝指南，帶你探索台北深夜的迷人風景。',
  generator: 'v0.app',
  openGraph: {
    title: '台北夜生活指南 | nightlife.taipei',
    description: '精選台北信義與大安區頂級酒吧與夜店。',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#26221c',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-TW" className={`${fraunces.variable} ${inter.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
