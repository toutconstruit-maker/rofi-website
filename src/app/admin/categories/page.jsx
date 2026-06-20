/**
 * GESTION DES CATÉGORIES - Admin RoFi
 */
'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { Plus, Pencil, Trash2, Save, X, Tag } from 'lucide-react'

const SLUG = (nom) => nom.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')

export default function AdminCategories() {
  const [categories, setCategories] = useState([])
  const [chargement, setChargement] = useState(true)
  const [form, setForm]             = useState({ nom: '', description: '', ordre: 0 })
  const [edition, setEdition]       = useState(null) // ID en cours d'édition
  const [ajout, setAjout]           = useState(false)

  const charger = async () => {
    setChargement(true)
    const { data } = await supabase.from('categories').select('*').order('ordre')
    setCategories(data || [])
    setChargement(false)
  }

  useEffect(() => { charger() }, [])

  const ajouter = async (e) => {
    e.preventDefault()
    if (!form.nom) return
    await supabase.from('categories').insert([{ ...form, slug: SLUG(form.nom) }])
    setForm({ nom: '', description: '', ordre: 0 })
    setAjout(false)
    charger()
  }

  const sauvegarderEdition = async (id) => {
    const cat = categories.find(c => c.id === id)
    await supabase.from('categories').update({ nom: cat.nom, description: cat.description, ordre: cat.ordre, slug: SLUG(cat.nom) }).eq('id', id)
    setEdition(null)
    charger()
  }

  const supprimer = async (id) => {
    if (!confirm('Supprimer cette catégorie ? Les produits associés perdront leur catégorie.')) return
    await supabase.from('categories').delete().eq('id', id)
    charger()
  }

  const modifierLocalement = (id, champ, valeur) => {
    setCategories(prev => prev.map(c => c.id === id ? { ...c, [champ]: valeur } : c))
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-gray-800">Catégories ({categories.length})</h1>
        <button onClick={() => setAjout(!ajout)} className="btn-rouge text-sm py-2 px-4">
          <Plus size={16} /> Ajouter
        </button>
      </div>

      {/* Formulaire ajout */}
      {ajout && (
        <div className="bg-white rounded-2xl border border-rofi-rouge/30 p-5 mb-5">
          <h3 className="font-semibold text-gray-800 mb-4">Nouvelle catégorie</h3>
          <form onSubmit={ajouter} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <input value={form.nom} onChange={e => setForm(p => ({ ...p, nom: e.target.value }))}
                placeholder="Nom de la catégorie *" className="input-champ" required />
              <input type="number" value={form.ordre} onChange={e => setForm(p => ({ ...p, ordre: parseInt(e.target.value) }))}
                placeholder="Ordre d'affichage" className="input-champ" min="0" />
            </div>
            <input value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
              placeholder="Description (optionnel)" className="input-champ" />
            <div className="flex gap-3">
              <button type="submit" className="btn-rouge text-sm py-2 px-4"><Save size={15} /> Enregistrer</button>
              <button type="button" onClick={() => setAjout(false)} className="btn-outline text-sm py-2 px-4">Annuler</button>
            </div>
          </form>
        </div>
      )}

      {/* Liste */}
      {chargement ? (
        <div className="space-y-3">{Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-16 bg-gray-100 rounded-xl animate-pulse" />)}</div>
      ) : categories.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center">
          <Tag size={36} className="text-gray-300 mx-auto mb-3" />
          <p className="text-gray-400 mb-4">Aucune catégorie. Créez-en une !</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Nom</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase hidden sm:table-cell">Slug</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase hidden md:table-cell">Ordre</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {categories.map((cat) => (
                <tr key={cat.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    {edition === cat.id ? (
                      <input value={cat.nom} onChange={e => modifierLocalement(cat.id, 'nom', e.target.value)}
                        className="input-champ py-1.5 text-sm" />
                    ) : (
                      <span className="font-medium text-gray-800 text-sm">{cat.nom}</span>
                    )}
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell">
                    <code className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-500">{cat.slug}</code>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    {edition === cat.id ? (
                      <input type="number" value={cat.ordre} onChange={e => modifierLocalement(cat.id, 'ordre', parseInt(e.target.value))}
                        className="input-champ py-1.5 text-sm w-20" min="0" />
                    ) : (
                      <span className="text-sm text-gray-500">{cat.ordre}</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      {edition === cat.id ? (
                        <>
                          <button onClick={() => sauvegarderEdition(cat.id)} className="p-2 rounded-lg text-green-600 hover:bg-green-50"><Save size={16} /></button>
                          <button onClick={() => { setEdition(null); charger() }} className="p-2 rounded-lg text-gray-400 hover:bg-gray-100"><X size={16} /></button>
                        </>
                      ) : (
                        <>
                          <button onClick={() => setEdition(cat.id)} className="p-2 rounded-lg text-gray-400 hover:bg-blue-50 hover:text-blue-600"><Pencil size={16} /></button>
                          <button onClick={() => supprimer(cat.id)} className="p-2 rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-600"><Trash2 size={16} /></button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
