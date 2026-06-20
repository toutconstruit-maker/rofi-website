/**
 * ================================================
 * COMPOSANT HEADER - Navigation principale RoFi
 * ================================================
 * Navigation responsive avec menu hamburger sur mobile.
 * Se cache légèrement en scrollant vers le bas, réapparaît en scrollant vers le haut.
 */

'use client' // ← Ce composant utilise des interactions (useState, useEffect)

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'

// Liens de navigation du site
const LIENS_NAV = [
  { href: '/',           label: 'Accueil'   },
  { href: '/catalogue',  label: 'Catalogue' },
  { href: '/galerie',    label: 'Galerie'   },
  { href: '/services',   label: 'Services'  },
  { href: '/apropos',    label: 'À propos'  },
  { href: '/contact',    label: 'Contact'   },
]

export default function Header() {
  const [menuOuvert, setMenuOuvert]   = useState(false) // État du menu mobile
  const [defileVers, setDefileVers]   = useState(0)     // Position de scroll
  const [cache, setCache]             = useState(false)  // Header caché ?
  const pathname = usePathname()                         // Page active

  // Masque/affiche le header selon la direction du scroll
  useEffect(() => {
    let dernierScroll = 0
    const handleScroll = () => {
      const scrollActuel = window.scrollY
      setCache(scrollActuel > 80 && scrollActuel > dernierScroll)
      dernierScroll = scrollActuel
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Ferme le menu mobile quand on change de page
  useEffect(() => { setMenuOuvert(false) }, [pathname])

  return (
    <header
      className={`
        fixed top-0 left-0 right-0 z-50
        bg-rofi-creme/95 backdrop-blur-sm
        border-b border-rofi-gris-c/50
        transition-transform duration-300
        ${cache && !menuOuvert ? '-translate-y-full' : 'translate-y-0'}
      `}
    >
      <div className="container-rofi">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* === LOGO === */}
          <Link href="/" className="flex items-center gap-3 group">
            {/* Logo image (place ton logo PNG dans /public/logo.png) */}
            <div className="w-10 h-10 rounded-full bg-rofi-noir flex items-center justify-center">
              <span className="text-rofi-rouge font-display font-bold text-lg">R</span>
            </div>
            <div className="hidden sm:block">
              <p className="font-display font-bold text-rofi-gris-f text-lg leading-none group-hover:text-rofi-rouge transition-colors">
                RoFi
              </p>
              <p className="text-rofi-gris-m text-xs tracking-widest uppercase">
                Shoes · Bags · Hats
              </p>
            </div>
          </Link>

          {/* === NAVIGATION DESKTOP (masquée sur mobile) === */}
          <nav className="hidden md:flex items-center gap-1">
            {LIENS_NAV.map((lien) => (
              <Link
                key={lien.href}
                href={lien.href}
                className={`
                  px-4 py-2 rounded-full text-sm font-medium transition-all duration-200
                  ${pathname === lien.href
                    ? 'bg-rofi-rouge text-white'                             // Page active
                    : 'text-rofi-gris-f hover:text-rofi-rouge hover:bg-rofi-creme-f' // Autres pages
                  }
                `}
              >
                {lien.label}
              </Link>
            ))}
          </nav>

          {/* === BOUTON COMMANDER (desktop) + HAMBURGER (mobile) === */}
          <div className="flex items-center gap-3">
            {/* Bouton Commander sur desktop */}
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP || '22870101297'}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex btn-rouge text-sm py-2 px-5"
            >
              Commander
            </a>

            {/* Bouton menu hamburger (mobile uniquement) */}
            <button
              onClick={() => setMenuOuvert(!menuOuvert)}
              className="md:hidden p-2 rounded-lg text-rofi-gris-f hover:bg-rofi-creme-f transition-colors"
              aria-label={menuOuvert ? 'Fermer le menu' : 'Ouvrir le menu'}
            >
              {menuOuvert ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* === MENU MOBILE (s'ouvre en dessous du header) === */}
      {menuOuvert && (
        <div className="md:hidden bg-rofi-creme border-t border-rofi-gris-c/50 pb-4">
          <nav className="container-rofi flex flex-col gap-1 pt-3">
            {LIENS_NAV.map((lien) => (
              <Link
                key={lien.href}
                href={lien.href}
                className={`
                  px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
                  ${pathname === lien.href
                    ? 'bg-rofi-rouge text-white'
                    : 'text-rofi-gris-f hover:bg-rofi-creme-f'
                  }
                `}
              >
                {lien.label}
              </Link>
            ))}
            {/* Bouton Commander mobile */}
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP || '22870101297'}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-rouge mt-2 justify-center"
            >
              📱 Commander sur WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
