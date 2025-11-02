import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/context/LanguageContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Huanfu Li - AI/Machine Learning Engineer',
  description: 'Personal portfolio of Huanfu Li, AI/ML Engineer and Backend Developer',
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
    <html lang="en">
      <body className={inter.className}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}