/**
 * ================================================
 * PAGE CATALOGUE - RoFi Website
 * ================================================
 * Affiche tous les produits avec filtres par catégorie et recherche.
 */

'use client'

import { useState, useEffect } from 'react'
import { Search, Filter, X } from 'lucide-react'
import CarteProduit from '@/components/produits/CarteProduit'
import { supabase } from '@/lib/supabase'

const CATEGORIES = [
  { slug: '',              nom: 'Tout voir'          },
  { slug: 'sacs-femme',   nom: 'Sacs Femme'         },
  { slug: 'sacs-homme',   nom: 'Sacs Homme'         },
  { slug: 'chaussures-f', nom: 'Chaussures Femme'   },
  { slug: 'chaussures-h', nom: 'Chaussures Homme'   },
  { slug: 'portefeuilles',nom: 'Portefeuilles'       },
  { slug: 'ceintures',    nom: 'Ceintures'           },
  { slug: 'chapeaux',     nom: 'Chapeaux / Hats'    },
  { slug: 'accessoires',  nom: 'Accessoires'         },
]

export default function PageCatalogue() {
  const [produits, setProduits]         = useState([])
  const [chargement, setChargement]     = useState(true)
  const [recherche, setRecherche]       = useState('')
  const [categorie, setCategorie]       = useState('')
  const [filtresOuverts, setFiltresOuverts] = useState(false)

  // Charge les produits depuis Supabase selon les filtres
  useEffect(() => {
    async function chargerProduits() {
      setChargement(true)
      let query = supabase
        .from('produits')
        .select('*, categories(nom, slug)')
        .order('created_at', { ascending: false })

      // Filtre par catégorie
      if (categorie) {
        const { data: cat } = await supabase
          .from('categories')
          .select('id')
          .eq('slug', categorie)
          .single()
        if (cat) query = query.eq('category_id', cat.id)
      }

      // Filtre par recherche (insensible à la casse)
      if (recherche.trim()) {
        query = query.ilike('nom', `%${recherche.trim()}%`)
      }

      const { data } = await query
      setProduits(data || [])
      setChargement(false)
    }

    // Petite attente avant de relancer la recherche (évite trop de requêtes)
    const delai = setTimeout(chargerProduits, 300)
    return () => clearTimeout(delai)
  }, [categorie, recherche])

  // Réinitialise les filtres
  const reinitialiserFiltres = () => {
    setRecherche('')
    setCategorie('')
  }

  const aDesFilteres = recherche || categorie

  return (
    <div className="pt-24 pb-16 bg-rofi-creme min-h-screen">
      <div className="container-rofi">

        {/* === EN-TÊTE === */}
        <div className="mb-10 text-center">
          <h1 className="titre-section mb-3">Notre catalogue</h1>
          <p className="text-rofi-gris-m">
            {chargement ? 'Chargement...' : `${produits.length} produit${produits.length > 1 ? 's' : ''} disponible${produits.length > 1 ? 's' : ''}`}
          </p>
        </div>

        {/* === BARRE DE RECHERCHE === */}
        <div className="flex gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-rofi-gris-m" />
            <input
              type="search"
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              placeholder="Rechercher un produit..."
              className="input-champ pl-11"
            />
          </div>
          {aDesFilteres && (
            <button
              onClick={reinitialiserFiltres}
              className="flex items-center gap-2 px-4 py-3 rounded-xl border border-rofi-rouge text-rofi-rouge hover:bg-rofi-rouge hover:text-white transition-colors text-sm"
            >
              <X size={16} /> Effacer
            </button>
          )}
        </div>

        {/* === FILTRES PAR CATÉGORIE === */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setCategorie(cat.slug)}
              className={`
                px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200
                ${categorie === cat.slug
                  ? 'bg-rofi-rouge text-white border-rofi-rouge'          // Filtre actif
                  : 'bg-white text-rofi-gris-f border-rofi-gris-c hover:border-rofi-rouge hover:text-rofi-rouge'
                }
              `}
            >
              {cat.nom}
            </button>
          ))}
        </div>

        {/* === GRILLE DE PRODUITS === */}
        {chargement ? (
          /* Squelettes de chargement */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="rounded-2xl overflow-hidden border border-rofi-gris-c/40">
                <div className="aspect-square bg-rofi-creme-f animate-pulse" />
                <div className="p-4 space-y-2">
                  <div className="h-3 bg-rofi-creme-f rounded animate-pulse w-1/3" />
                  <div className="h-5 bg-rofi-creme-f rounded animate-pulse" />
                  <div className="h-4 bg-rofi-creme-f rounded animate-pulse w-2/3" />
                </div>
              </div>
            ))}
          </div>
        ) : produits.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {produits.map((produit) => (
              <CarteProduit key={produit.id} produit={produit} />
            ))}
          </div>
        ) : (
          /* Aucun résultat */
          <div className="text-center py-20">
            <p className="text-4xl mb-4">🔍</p>
            <p className="titre-section text-2xl mb-3">Aucun produit trouvé</p>
            <p className="text-rofi-gris-m mb-6">
              {recherche
                ? `Aucun résultat pour "${recherche}"`
                : 'Aucun produit dans cette catégorie pour le moment.'
              }
            </p>
            <button onClick={reinitialiserFiltres} className="btn-outline">
              Voir tous les produits
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
