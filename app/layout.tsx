import type { Metadata } from 'next'
import { IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/context/LanguageContext'

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-plex-mono',
})

const plexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-plex-sans',
})

export const metadata: Metadata = {
  title: 'Huanfu Li - Local-First AI Systems Engineer',
  description: 'Personal portfolio of Huanfu Li, local-first AI systems engineer building XR clients, AI companions, learning engines, and policy simulations',
  icons: {
    icon: [
      { url: '/images/icons/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/images/icons/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/images/icons/favicon.ico' },
    ],
    apple: [
      { url: '/images/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      { rel: 'android-chrome-192x192', url: '/images/icons/android-chrome-192x192.png' },
      { rel: 'android-chrome-512x512', url: '/images/icons/android-chrome-512x512.png' },
    ],
  },
  manifest: '/images/icons/site.webmanifest',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${plexMono.variable} ${plexSans.variable}`}>
      <body className="font-sans">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}
