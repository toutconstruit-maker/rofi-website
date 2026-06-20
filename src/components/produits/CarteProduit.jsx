/**
 * ================================================
 * COMPOSANT CARTE PRODUIT - RoFi Website
 * ================================================
 * Affiche un produit sous forme de carte avec photo, nom, prix et bouton Commander.
 * Utilisé dans la page Catalogue et sur l'Accueil (produits phares).
 *
 * UTILISATION :
 * <CarteProduit produit={produit} />
 */

'use client'

import Image from 'next/image'
import { ShoppingBag, Star } from 'lucide-react'

const NUMERO_WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP || '22870101297'

export default function CarteProduit({ produit }) {
  if (!produit) return null

  const {
    nom,
    description,
    prix,
    images,       // Tableau d'URLs d'images
    categories,   // Objet { nom, slug }
    est_phare,    // Boolean : est-il mis en avant ?
    en_stock,     // Boolean : en stock ?
  } = produit

  // Première image du produit (ou image par défaut)
  const imageUrl = images?.[0] || '/images/placeholder-produit.jpg'

  // Message WhatsApp pré-rempli pour commander ce produit
  const messageCommande = encodeURIComponent(
    `Bonjour RoFi ! Je souhaite commander : *${nom}*. Pouvez-vous me donner plus d'informations ?`
  )

  return (
    <article className="carte-produit group">

      {/* === IMAGE DU PRODUIT === */}
      <div className="relative aspect-square overflow-hidden bg-rofi-creme-f">

        {/* Image du produit */}
        <Image
          src={imageUrl}
          alt={nom}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Badge "Phare" si le produit est mis en avant */}
        {est_phare && (
          <div className="absolute top-3 left-3 bg-rofi-or text-rofi-noir text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1">
            <Star size={10} fill="currentColor" />
            Phare
          </div>
        )}

        {/* Badge "Rupture de stock" si indisponible */}
        {!en_stock && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-white text-rofi-gris-f text-sm font-medium px-4 py-2 rounded-full">
              Rupture de stock
            </span>
          </div>
        )}
      </div>

      {/* === INFOS DU PRODUIT === */}
      <div className="p-4">

        {/* Catégorie */}
        {categories?.nom && (
          <span className="badge-categorie mb-2 inline-block">
            {categories.nom}
          </span>
        )}

        {/* Nom du produit */}
        <h3 className="font-display font-semibold text-rofi-gris-f text-lg leading-tight mt-1 mb-1 line-clamp-2">
          {nom}
        </h3>

        {/* Description courte */}
        {description && (
          <p className="text-rofi-gris-m text-sm line-clamp-2 mb-3">
            {description}
          </p>
        )}

        {/* Prix + Bouton Commander */}
        <div className="flex items-center justify-between mt-auto pt-2 border-t border-rofi-gris-c/40">

          {/* Prix */}
          <div>
            {prix ? (
              <p className="font-semibold text-rofi-gris-f">
                {parseInt(prix).toLocaleString('fr-FR')}
                <span className="text-xs text-rofi-gris-m ml-1">FCFA</span>
              </p>
            ) : (
              <p className="text-sm text-rofi-gris-m italic">Prix sur demande</p>
            )}
          </div>

          {/* Bouton Commander (WhatsApp) */}
          {en_stock !== false && (
            <a
              href={`https://wa.me/${NUMERO_WHATSAPP}?text=${messageCommande}`}
              target="_blank"
              rel="noopener noreferrer"
              className="
                flex items-center gap-1.5 text-sm font-medium text-rofi-rouge
                hover:bg-rofi-rouge hover:text-white
                border border-rofi-rouge rounded-full px-3 py-1.5
                transition-all duration-200 active:scale-95
              "
              aria-label={`Commander ${nom} sur WhatsApp`}
            >
              <ShoppingBag size={14} />
              Commander
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
