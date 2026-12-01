import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Commissioner, Inter_Tight } from 'next/font/google'
import 'lenis/dist/lenis.css'
import './globals.css'

import { ScrollProgress } from '@/components/motion/scroll-progress'
import { SmoothScroll } from '@/components/motion/smooth-scroll'

const interTight = Inter_Tight({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-inter-tight',
  display: 'swap',
})

const commissioner = Commissioner({
  subsets: ['latin'],
  axes: ['FLAR'],
  variable: '--font-commissioner',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.gymzi.in'),
  title: 'Gymzi — Fitness, coached.',
  description:
    'A verified trainer at your door. A live class in your bedroom. One coach split between you and your friends. And a nutritionist who works off what you actually eat.',
  generator: 'v0.app',
  openGraph: {
    title: 'Gymzi — Fitness without the friction.',
    description:
      'Verified trainers at home, online or in a group. No membership and no lock-in. You pay for the session you book.',
    url: 'https://www.gymzi.in',
    siteName: 'Gymzi',
    images: ['/images/hero.jpg'],
    locale: 'en_IN',
    type: 'website',
  },
  icons: {
    icon: '/images/gymzi-mark.png',
    apple: '/images/gymzi-mark.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#000000',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-IN" className={`${interTight.variable} ${commissioner.variable}`}>
      <body className="font-sans antialiased">
        <SmoothScroll />
        <ScrollProgress />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
