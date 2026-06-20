/**
 * ================================================
 * BOUTON WHATSAPP FLOTTANT - RoFi Website
 * ================================================
 * Bouton vert flottant en bas à droite, visible sur toutes les pages.
 * Ouvre une conversation WhatsApp avec un message pré-rempli.
 */

'use client'

import { useState, useEffect } from 'react'
import { MessageCircle, X } from 'lucide-react'

const NUMERO_WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP || '22870101297'

// Message pré-rempli dans WhatsApp quand l'utilisateur clique
const MESSAGE_WHATSAPP = encodeURIComponent(
  'Bonjour RoFi ! Je suis intéressé(e) par vos produits. Pouvez-vous me renseigner ?'
)

export default function WhatsAppButton() {
  const [visible, setVisible]   = useState(false)  // Bouton visible après 2s
  const [bulle, setBulle]       = useState(true)   // Bulle de texte visible

  // Affiche le bouton après 2 secondes
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  // Masque la bulle de texte après 5 secondes
  useEffect(() => {
    const timer = setTimeout(() => setBulle(false), 7000)
    return () => clearTimeout(timer)
  }, [])

  if (!visible) return null

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">

      {/* Bulle de texte (s'affiche brièvement) */}
      {bulle && (
        <div className="bg-white shadow-lg rounded-2xl px-4 py-3 max-w-[220px] border border-rofi-gris-c/30 animate-fade-in">
          <button
            onClick={() => setBulle(false)}
            className="absolute -top-2 -right-2 bg-rofi-gris-m text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
            aria-label="Fermer"
          >
            <X size={10} />
          </button>
          <p className="text-sm text-rofi-gris-f font-medium">👋 Bonjour !</p>
          <p className="text-xs text-rofi-gris-m mt-1">
            Envoyez-nous un message sur WhatsApp
          </p>
        </div>
      )}

      {/* Bouton WhatsApp principal */}
      <a
        href={`https://wa.me/${NUMERO_WHATSAPP}?text=${MESSAGE_WHATSAPP}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter RoFi sur WhatsApp"
        className="
          w-14 h-14 rounded-full shadow-lg
          flex items-center justify-center
          transition-transform duration-200 hover:scale-110 active:scale-95
          animate-fade-in
        "
        style={{ backgroundColor: '#25D366' }} // Vert WhatsApp officiel
      >
        <MessageCircle size={28} color="white" fill="white" />
      </a>
    </div>
  )
}
