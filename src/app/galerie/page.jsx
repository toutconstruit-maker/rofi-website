/**
 * PAGE GALERIE - RoFi Website
 */
'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'
import { supabase } from '@/lib/supabase'

const FILTRES = [
  { val: '',            label: 'Tout'         },
  { val: 'realisation', label: 'Réalisations' },
  { val: 'avant_apres', label: 'Avant/Après'  },
  { val: 'sur_mesure',  label: 'Sur mesure'   },
]

export default function PageGalerie() {
  const [photos, setPhotos]         = useState([])
  const [filtre, setFiltre]         = useState('')
  const [selection, setSelection]   = useState(null) // Photo en plein écran
  const [chargement, setChargement] = useState(true)

  useEffect(() => {
    async function charger() {
      setChargement(true)
      let query = supabase.from('galerie').select('*').order('ordre')
      if (filtre) query = query.eq('type', filtre)
      const { data } = await query
      setPhotos(data || [])
      setChargement(false)
    }
    charger()
  }, [filtre])

  return (
    <div className="pt-24 pb-16 bg-rofi-creme min-h-screen">
      <div className="container-rofi">
        <div className="text-center mb-10">
          <h1 className="titre-section mb-3">Galerie</h1>
          <p className="text-rofi-gris-m">Nos plus belles réalisations artisanales</p>
        </div>

        {/* Filtres */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {FILTRES.map((f) => (
            <button
              key={f.val}
              onClick={() => setFiltre(f.val)}
              className={`px-5 py-2 rounded-full text-sm font-medium border transition-all ${
                filtre === f.val
                  ? 'bg-rofi-rouge text-white border-rofi-rouge'
                  : 'bg-white text-rofi-gris-f border-rofi-gris-c hover:border-rofi-rouge'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Grille masonry */}
        {chargement ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className={`rounded-xl bg-rofi-creme-f animate-pulse ${i % 3 === 0 ? 'aspect-[3/4]' : 'aspect-square'}`} />
            ))}
          </div>
        ) : photos.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {photos.map((photo, i) => (
              <div
                key={photo.id}
                onClick={() => setSelection(photo)}
                className={`relative rounded-xl overflow-hidden cursor-pointer group border border-rofi-gris-c/30
                  hover:shadow-lg hover:scale-[1.02] transition-all duration-300
                  ${i % 5 === 0 ? 'row-span-2 aspect-[3/4]' : 'aspect-square'}
                `}
              >
                <Image
                  src={photo.image_url}
                  alt={photo.titre || 'Réalisation RoFi'}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 50vw, 25vw"
                />
                {/* Overlay au survol */}
                <div className="absolute inset-0 bg-rofi-noir/0 group-hover:bg-rofi-noir/40 transition-all duration-300 flex items-end p-3">
                  {photo.titre && (
                    <p className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      {photo.titre}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-rofi-gris-m">
            <p className="text-lg">La galerie sera bientôt disponible.</p>
          </div>
        )}
      </div>

      {/* Lightbox - plein écran */}
      {selection && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelection(null)}
        >
          <button
            className="absolute top-4 right-4 text-white bg-white/20 rounded-full p-2 hover:bg-white/40"
            aria-label="Fermer"
          >
            <X size={24} />
          </button>
          <div className="relative max-w-2xl max-h-[80vh] w-full" onClick={e => e.stopPropagation()}>
            <Image
              src={selection.image_url}
              alt={selection.titre || 'Réalisation'}
              width={800} height={600}
              className="object-contain rounded-xl"
              style={{ maxHeight: '80vh', width: 'auto', margin: '0 auto' }}
            />
            {selection.titre && (
              <p className="text-white text-center mt-3 font-medium">{selection.titre}</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
