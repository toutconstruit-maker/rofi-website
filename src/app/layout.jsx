/**
 * ================================================
 * LAYOUT PRINCIPAL - RoFi Website
 * ================================================
 * Ce fichier enveloppe TOUTES les pages du site.
 * Il définit les métadonnées SEO et la structure HTML de base.
 */

import '../styles/globals.css' // ← Import des styles globaux
import { Inter, Playfair_Display } from 'next/font/google'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/layout/WhatsAppButton'

// Configuration des polices Google (optimisées par Next.js)
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '600', '700'],
  style: ['normal', 'italic'],
})

// === MÉTADONNÉES SEO (apparaissent dans Google) ===
export const metadata = {
  title: {
    default: 'RoFi — Shoes, Bags & Hats | Maroquinerie artisanale à Lomé',
    template: '%s | RoFi Lomé',
  },
  description:
    'RoFi propose des chaussures, sacs et chapeaux artisanaux de qualité supérieure à Lomé, Togo. Fabrication sur mesure, personnalisation et réparation.',
  keywords: [
    'maroquinerie Lomé', 'sacs cuir Togo', 'chaussures artisanales Lomé',
    'RoFi', 'sacs femme Lomé', 'sacs homme Togo', 'maroquinier Lomé',
    'chapeaux artisanaux Togo', 'cuir sur mesure Lomé',
  ],
  openGraph: {
    title:       'RoFi — Shoes, Bags & Hats',
    description: 'Maroquinerie artisanale de qualité supérieure à Lomé, Togo.',
    url:         process.env.NEXT_PUBLIC_SITE_URL || 'https://rofi.vercel.app',
    siteName:    'RoFi',
    locale:      'fr_TG',
    type:        'website',
  },
  robots: {
    index:  true,
    follow: true,
  },
  // Favicon (place ton logo dans /public/favicon.ico)
  icons: {
    icon:  '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-rofi-creme font-sans antialiased">

        {/* En-tête avec navigation */}
        <Header />

        {/* Contenu principal de chaque page */}
        <main className="min-h-screen">
          {children}
        </main>

        {/* Pied de page */}
        <Footer />

        {/* Bouton WhatsApp flottant (visible sur toutes les pages) */}
        <WhatsAppButton />

      </body>
    </html>
  )
}
