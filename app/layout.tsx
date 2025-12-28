import type { Metadata } from 'next'
import { DM_Serif_Display, Inter } from 'next/font/google'
import './globals.css'
import './styles/theme.css'

const dmSerifDisplay = DM_Serif_Display({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const inter = Inter({
  weight: ['400', '500'],
  subsets: ['latin'],
  variable: '--font-ui',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'PostWriter - Éditeur de posts LinkedIn/Facebook',
  description: 'Créez et publiez vos posts LinkedIn et Facebook avec style',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${dmSerifDisplay.variable} ${inter.variable}`}>
      <body className="font-ui">{children}</body>
    </html>
  )
}

