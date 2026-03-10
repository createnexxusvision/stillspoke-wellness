import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, DM_Sans, DM_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-dm-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://stillspokewellness.com'),
  title: {
    default: 'StillSpoke Wellness — Grounded World',
    template: '%s | StillSpoke Wellness',
  },
  description:
    'A parasympathetic sanctuary. Enter nature. Regulate your nervous system. Arrive and feel your shoulders drop. Restorative yoga, sound healing, and an immersive digital nature world by Danny.',
  keywords: [
    'wellness',
    'nervous system',
    'parasympathetic',
    'grounding',
    'sound healing',
    'restorative yoga',
    'trauma-informed',
    'digital nature',
    'metaverse wellness',
    'StillSpoke',
  ],
  authors: [{ name: 'StillSpoke Wellness LLC' }],
  creator: 'StillSpoke Wellness LLC',
  publisher: 'StillSpoke Wellness LLC',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://stillspokewellness.com',
    siteName: 'StillSpoke Wellness',
    title: 'StillSpoke Wellness — Grounded World',
    description:
      'Enter a parasympathetic sanctuary. Nature-immersive digital wellness. Your shoulders drop. Your jaw unclenches.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'StillSpoke Wellness — Grounded World',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'StillSpoke Wellness — Grounded World',
    description:
      'Enter a parasympathetic sanctuary. Nature-immersive digital wellness.',
    images: ['/og-image.jpg'],
  },
  icons: {
    icon: '/favicon.svg',
    apple: '/apple-touch-icon.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1a1208',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} ${dmMono.variable}`}
    >
      <body className="font-body bg-soil text-cream antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
