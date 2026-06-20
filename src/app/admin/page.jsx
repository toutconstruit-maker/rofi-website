/**
 * TABLEAU DE BORD ADMIN - RoFi Website
 */
'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { Package, Tag, Image, Mail, TrendingUp, Plus, ArrowRight } from 'lucide-react'

export default function AdminDashboard() {
  const [stats, setStats]   = useState({ produits: 0, categories: 0, galerie: 0, messages: 0, nonLus: 0 })
  const [msgs, setMsgs]     = useState([])

  useEffect(() => {
    async function charger() {
      const [{ count: nbProduits }, { count: nbCats }, { count: nbGalerie }, { count: nbMsgs }] = await Promise.all([
        supabase.from('produits').select('*', { count: 'exact', head: true }),
        supabase.from('categories').select('*', { count: 'exact', head: true }),
        supabase.from('galerie').select('*', { count: 'exact', head: true }),
        supabase.from('messages').select('*', { count: 'exact', head: true }),
      ])
      const { count: nonLus } = await supabase.from('messages').select('*', { count: 'exact', head: true }).eq('est_lu', false)
      const { data: derniersMsgs } = await supabase.from('messages').select('*').order('created_at', { ascending: false }).limit(5)

      setStats({ produits: nbProduits || 0, categories: nbCats || 0, galerie: nbGalerie || 0, messages: nbMsgs || 0, nonLus: nonLus || 0 })
      setMsgs(derniersMsgs || [])
    }
    charger()
  }, [])

  const CARTES = [
    { label: 'Produits',    val: stats.produits,   icone: Package, couleur: 'bg-blue-50 text-blue-600',   href: '/admin/produits'    },
    { label: 'Catégories',  val: stats.categories, icone: Tag,     couleur: 'bg-purple-50 text-purple-600', href: '/admin/categories'  },
    { label: 'Galerie',     val: stats.galerie,    icone: Image,   couleur: 'bg-green-50 text-green-600',  href: '/admin/galerie'     },
    { label: 'Messages',    val: stats.messages,   icone: Mail,    couleur: 'bg-orange-50 text-orange-600', href: '/admin/messages',
      badge: stats.nonLus > 0 ? stats.nonLus : null },
  ]

  return (
    <div className="space-y-6">

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {CARTES.map((c) => {
          const Icone = c.icone
          return (
            <Link key={c.label} href={c.href}
              className="bg-white rounded-2xl border border-gray-200 p-5 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl ${c.couleur} flex items-center justify-center`}>
                  <Icone size={20} />
                </div>
                {c.badge && (
                  <span className="bg-rofi-rouge text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    {c.badge} non lu{c.badge > 1 ? 's' : ''}
                  </span>
                )}
              </div>
              <p className="text-2xl font-bold text-gray-800">{c.val}</p>
              <p className="text-gray-500 text-sm">{c.label}</p>
            </Link>
          )
        })}
      </div>

      {/* Actions rapides */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5">
        <h2 className="font-semibold text-gray-800 mb-4">Actions rapides</h2>
        <div className="flex flex-wrap gap-3">
          <Link href="/admin/produits/nouveau" className="btn-rouge text-sm py-2 px-4">
            <Plus size={15} /> Ajouter un produit
          </Link>
          <Link href="/admin/galerie/nouveau" className="btn-outline text-sm py-2 px-4">
            <Plus size={15} /> Ajouter une photo
          </Link>
          <Link href="/admin/messages" className="btn-outline text-sm py-2 px-4">
            <Mail size={15} /> Voir les messages
          </Link>
        </div>
      </div>

      {/* Derniers messages */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-gray-800">Derniers messages</h2>
          <Link href="/admin/messages" className="text-rofi-rouge text-sm hover:underline flex items-center gap-1">
            Tout voir <ArrowRight size={14} />
          </Link>
        </div>

        {msgs.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-6">Aucun message pour le moment.</p>
        ) : (
          <div className="space-y-3">
            {msgs.map((msg) => (
              <div key={msg.id}
                className={`flex items-start gap-3 p-3 rounded-xl border ${!msg.est_lu ? 'bg-orange-50 border-orange-200' : 'border-gray-100'}`}
              >
                <div className="w-8 h-8 rounded-full bg-rofi-rouge/10 flex items-center justify-center shrink-0">
                  <span className="text-rofi-rouge text-sm font-bold">{msg.nom?.[0]?.toUpperCase()}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-gray-800 text-sm">{msg.nom}</p>
                    {!msg.est_lu && <span className="w-2 h-2 rounded-full bg-rofi-rouge" />}
                  </div>
                  <p className="text-gray-500 text-xs truncate">{msg.contenu}</p>
                </div>
                <p className="text-gray-400 text-xs shrink-0">
                  {new Date(msg.created_at).toLocaleDateString('fr-FR')}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
