/**
 * ================================================
 * PAGE CONTACT - RoFi Website
 * ================================================
 * NOTE : On sépare les métadonnées SEO (serveur) du formulaire interactif (client).
 * Next.js interdit d'exporter "metadata" depuis un composant "use client".
 * Solution : ce fichier reste serveur, le formulaire est dans un composant séparé.
 */

import { MapPin, Phone, Mail } from 'lucide-react'
import FormulaireContact from './FormulaireContact'

// ✅ metadata ici = OK (fichier sans 'use client')
export const metadata = {
  title: 'Contact — RoFi Lomé',
  description: 'Contactez RoFi pour vos commandes, sur-mesure et questions. WhatsApp, téléphone, email ou formulaire.',
}

const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP || '22870101297'

export default function PageContact() {
  return (
    <div className="pt-24 pb-16 bg-rofi-creme min-h-screen">
      <div className="container-rofi">

        {/* En-tête */}
        <div className="text-center mb-12">
          <h1 className="titre-section mb-3">Contactez-nous</h1>
          <p className="text-rofi-gris-m max-w-xl mx-auto">
            Disponibles sur WhatsApp tous les jours. Réponse rapide garantie !
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* === INFOS DE CONTACT === */}
          <div>
            {/* WhatsApp (priorité) */}
            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-green-50 border border-green-200 rounded-2xl p-5 mb-4 hover:bg-green-100 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl"
                style={{ backgroundColor: '#25D366' }}>
                💬
              </div>
              <div>
                <p className="font-semibold text-rofi-gris-f">WhatsApp (recommandé)</p>
                <p className="text-rofi-gris-m text-sm">+228 70 10 12 97 · Réponse rapide</p>
              </div>
            </a>

            {/* Téléphone */}
            <a
              href="tel:+22870101297"
              className="flex items-center gap-4 bg-white border border-rofi-gris-c/50 rounded-2xl p-5 mb-4 hover:border-rofi-rouge transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-rofi-rouge/10 flex items-center justify-center">
                <Phone size={22} className="text-rofi-rouge" />
              </div>
              <div>
                <p className="font-semibold text-rofi-gris-f">Téléphone</p>
                <p className="text-rofi-gris-m text-sm">+228 70 10 12 97</p>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:contact@rofi.tg"
              className="flex items-center gap-4 bg-white border border-rofi-gris-c/50 rounded-2xl p-5 mb-4 hover:border-rofi-rouge transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-rofi-rouge/10 flex items-center justify-center">
                <Mail size={22} className="text-rofi-rouge" />
              </div>
              <div>
                <p className="font-semibold text-rofi-gris-f">Email</p>
                <p className="text-rofi-gris-m text-sm">contact@rofi.tg</p>
              </div>
            </a>

            {/* Localisation */}
            <div className="flex items-start gap-4 bg-white border border-rofi-gris-c/50 rounded-2xl p-5 mb-6">
              <div className="w-12 h-12 rounded-xl bg-rofi-rouge/10 flex items-center justify-center shrink-0">
                <MapPin size={22} className="text-rofi-rouge" />
              </div>
              <div>
                <p className="font-semibold text-rofi-gris-f">Notre adresse</p>
                <p className="text-rofi-gris-m text-sm">Lomé, Togo</p>
                <a
                  href="https://maps.google.com/?q=Lome,Togo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-rofi-rouge text-sm hover:underline mt-1 inline-block"
                >
                  Voir sur Google Maps →
                </a>
              </div>
            </div>

            {/* Google Maps embed */}
            <div className="rounded-2xl overflow-hidden border border-rofi-gris-c/40 h-52">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127452.17!2d1.2080!3d6.1375!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1023e1c1131856eb%3A0x3a1f5cf0f53be7b2!2sLom%C3%A9%2C%20Togo!5e0!3m2!1sfr!2sfr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localisation RoFi à Lomé"
              />
            </div>
          </div>

          {/* === FORMULAIRE (composant client séparé) === */}
          <FormulaireContact whatsapp={WHATSAPP} />
        </div>
      </div>
    </div>
  )
}
