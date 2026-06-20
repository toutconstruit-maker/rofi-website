/**
 * GESTION DES PRODUITS - Admin RoFi
 */
'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { supabase } from '@/lib/supabase'
import { Plus, Pencil, Trash2, Star, Package } from 'lucide-react'

export default function AdminProduits() {
  const [produits, setProduits]     = useState([])
  const [chargement, setChargement] = useState(true)
  const [suppression, setSuppression] = useState(null)

  const charger = async () => {
    setChargement(true)
    const { data } = await supabase
      .from('produits')
      .select('*, categories(nom)')
      .order('created_at', { ascending: false })
    setProduits(data || [])
    setChargement(false)
  }

  useEffect(() => { charger() }, [])

  const supprimer = async (id) => {
    if (!confirm('Supprimer ce produit définitivement ?')) return
    await supabase.from('produits').delete().eq('id', id)
    charger()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-gray-800">Produits ({produits.length})</h1>
        <Link href="/admin/produits/nouveau" className="btn-rouge text-sm py-2 px-4">
          <Plus size={16} /> Ajouter un produit
        </Link>
      </div>

      {chargement ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-16 bg-gray-100 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : produits.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
          <Package size={40} className="text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 mb-4">Aucun produit pour l'instant.</p>
          <Link href="/admin/produits/nouveau" className="btn-rouge text-sm">
            Ajouter le premier produit
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Photo</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Nom</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase hidden md:table-cell">Catégorie</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase hidden sm:table-cell">Prix</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Statut</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {produits.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                        {p.images?.[0] ? (
                          <Image src={p.images[0]} alt={p.nom} width={48} height={48} className="object-cover w-full h-full" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-300">
                            <Package size={20} />
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-gray-800 text-sm">{p.nom}</span>
                        {p.est_phare && <Star size={12} className="text-amber-500" fill="currentColor" />}
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <span className="badge-categorie">{p.categories?.nom || '-'}</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600 hidden sm:table-cell">
                      {p.prix ? `${parseInt(p.prix).toLocaleString('fr-FR')} FCFA` : '—'}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                        p.en_stock !== false
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {p.en_stock !== false ? 'En stock' : 'Rupture'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/produits/${p.id}`}
                          className="p-2 rounded-lg text-gray-500 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                          aria-label="Modifier"
                        >
                          <Pencil size={16} />
                        </Link>
                        <button
                          onClick={() => supprimer(p.id)}
                          className="p-2 rounded-lg text-gray-500 hover:bg-red-50 hover:text-red-600 transition-colors"
                          aria-label="Supprimer"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
