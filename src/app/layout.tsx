import type { Metadata, Viewport } from 'next'
import { Inter, Manrope } from 'next/font/google'
import '../index.css'
import '../App.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

// oxlint-disable-next-line react/only-export-components
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'Abdul Rahman | SEO Specialist',
    template: '%s | Abdul Rahman',
  },
  description: 'Abdul Rahman is an SEO Specialist, Digital Marketer and WordPress Developer helping businesses improve search visibility and digital growth.',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: 'Abdul Rahman | SEO Specialist',
    description: 'SEO, digital marketing and WordPress development for stronger online visibility.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Abdul Rahman',
    images: [
      {
        url: '/abdul-rahman.jpg',
        width: 768,
        height: 1152,
        alt: 'Abdul Rahman',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abdul Rahman | SEO Specialist',
    description: 'SEO, digital marketing and WordPress development for stronger online visibility.',
    images: ['/abdul-rahman.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

// oxlint-disable-next-line react/only-export-components
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#F7F7F4',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  )
}
