/**
 * ================================================
 * COMPOSANT FOOTER - Pied de page RoFi
 * ================================================
 */

import Link from 'next/link'
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react'

const NUMERO_WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP || '22870101297'

export default function Footer() {
  const annee = new Date().getFullYear()

  return (
    <footer className="bg-rofi-noir text-white">
      <div className="container-rofi py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* === COLONNE 1 : MARQUE === */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-rofi-rouge flex items-center justify-center">
                <span className="font-display font-bold text-lg">R</span>
              </div>
              <div>
                <p className="font-display font-bold text-xl">RoFi</p>
                <p className="text-xs tracking-widest uppercase text-gray-400">
                  Shoes · Bags · Hats
                </p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Maroquinerie artisanale de qualité supérieure.
              Chaque pièce est fabriquée avec passion et savoir-faire
              à Lomé, Togo.
            </p>
          </div>

          {/* === COLONNE 2 : NAVIGATION === */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Navigation</h3>
            <ul className="space-y-2">
              {[
                { href: '/',          label: 'Accueil'   },
                { href: '/catalogue', label: 'Catalogue' },
                { href: '/galerie',   label: 'Galerie'   },
                { href: '/services',  label: 'Services'  },
                { href: '/apropos',   label: 'À propos'  },
                { href: '/contact',   label: 'Contact'   },
              ].map((lien) => (
                <li key={lien.href}>
                  <Link
                    href={lien.href}
                    className="text-gray-400 hover:text-rofi-rouge transition-colors text-sm"
                  >
                    {lien.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* === COLONNE 3 : CONTACT === */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Nous contacter</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin size={16} className="text-rofi-rouge mt-0.5 shrink-0" />
                <span>Lomé, Togo</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Phone size={16} className="text-rofi-rouge shrink-0" />
                <a href={`tel:+${NUMERO_WHATSAPP}`} className="hover:text-rofi-rouge transition-colors">
                  +228 70 10 12 97
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Mail size={16} className="text-rofi-rouge shrink-0" />
                <a href="mailto:contact@rofi.tg" className="hover:text-rofi-rouge transition-colors">
                  contact@rofi.tg
                </a>
              </li>
            </ul>

            {/* Réseaux sociaux */}
            <div className="flex gap-3 mt-5">
              <a
                href="https://instagram.com/rofi_tg"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram RoFi"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-rofi-rouge transition-colors"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://facebook.com/rofi.tg"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook RoFi"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-rofi-rouge transition-colors"
              >
                <Facebook size={16} />
              </a>
              <a
                href={`https://wa.me/${NUMERO_WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp RoFi"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-rofi-rouge transition-colors text-sm font-bold"
              >
                W
              </a>
            </div>
          </div>
        </div>

        {/* === BARRE DU BAS === */}
        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-xs">
            © {annee} RoFi — Shoes, Bags & Hats. Tous droits réservés.
          </p>
          <Link
            href="/admin"
            className="text-gray-600 hover:text-gray-400 text-xs transition-colors"
          >
            Administration
          </Link>
        </div>
      </div>
    </footer>
  )
}
