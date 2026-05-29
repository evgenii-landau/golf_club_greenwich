import type { Metadata } from 'next'
import { Anton, Spectral, Archivo } from 'next/font/google'
import './globals.css'

const anton = Anton({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-anton',
  display: 'swap',
})

const spectral = Spectral({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-spectral',
  display: 'swap',
})

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Greenwich Private Golf Club',
  description:
    '18-hole championship course, an exclusive member community, and a private cigar lounge 30 minutes from the city.',
  openGraph: {
    title: 'Greenwich Private Golf Club',
    description: 'The art of winning without the fuss.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${spectral.variable} ${archivo.variable}`}
      suppressHydrationWarning
    >
      <body>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        {children}
      </body>
    </html>
  )
}
