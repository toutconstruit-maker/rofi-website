/**
 * GESTION DES TÉMOIGNAGES - Admin RoFi
 */
'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { Plus, Trash2, Star, Check, X, MessageSquare } from 'lucide-react'

export default function AdminTemoignages() {
  const [temoignages, setTemoignages] = useState([])
  const [chargement, setChargement]   = useState(true)
  const [ajout, setAjout]             = useState(false)
  const [form, setForm]               = useState({ nom_client: '', contenu: '', note: 5, est_valide: true })

  const charger = async () => {
    setChargement(true)
    const { data } = await supabase.from('temoignages').select('*').order('created_at', { ascending: false })
    setTemoignages(data || [])
    setChargement(false)
  }

  useEffect(() => { charger() }, [])

  const basculerValidation = async (id, valeur) => {
    await supabase.from('temoignages').update({ est_valide: valeur }).eq('id', id)
    setTemoignages(prev => prev.map(t => t.id === id ? { ...t, est_valide: valeur } : t))
  }

  const supprimer = async (id) => {
    if (!confirm('Supprimer ce témoignage ?')) return
    await supabase.from('temoignages').delete().eq('id', id)
    setTemoignages(prev => prev.filter(t => t.id !== id))
  }

  const ajouter = async (e) => {
    e.preventDefault()
    if (!form.nom_client || !form.contenu) return
    await supabase.from('temoignages').insert([form])
    setForm({ nom_client: '', contenu: '', note: 5, est_valide: true })
    setAjout(false)
    charger()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-gray-800">Témoignages ({temoignages.length})</h1>
        <button onClick={() => setAjout(!ajout)} className="btn-rouge text-sm py-2 px-4">
          <Plus size={16} /> Ajouter
        </button>
      </div>

      {/* Formulaire d'ajout */}
      {ajout && (
        <div className="bg-white rounded-2xl border border-rofi-rouge/30 p-5 mb-5">
          <h3 className="font-semibold text-gray-800 mb-4">Nouveau témoignage</h3>
          <form onSubmit={ajouter} className="space-y-3">
            <input value={form.nom_client} onChange={e => setForm(p => ({ ...p, nom_client: e.target.value }))}
              placeholder="Nom du client *" className="input-champ" required />
            <textarea value={form.contenu} onChange={e => setForm(p => ({ ...p, contenu: e.target.value }))}
              placeholder="Témoignage *" rows={3} className="input-champ resize-none" required />
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Note :</span>
                {[1,2,3,4,5].map(n => (
                  <button key={n} type="button" onClick={() => setForm(p => ({ ...p, note: n }))}>
                    <Star size={20} className={n <= form.note ? 'text-amber-400 fill-amber-400' : 'text-gray-200'} />
                  </button>
                ))}
              </div>
              <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                <input type="checkbox" checked={form.est_valide} onChange={e => setForm(p => ({ ...p, est_valide: e.target.checked }))}
                  className="accent-rofi-rouge" />
                Visible sur le site
              </label>
            </div>
            <div className="flex gap-3">
              <button type="submit" className="btn-rouge text-sm py-2 px-4"><Check size={15} /> Enregistrer</button>
              <button type="button" onClick={() => setAjout(false)} className="btn-outline text-sm py-2 px-4">Annuler</button>
            </div>
          </form>
        </div>
      )}

      {/* Liste */}
      {chargement ? (
        <div className="space-y-3">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-24 bg-gray-100 rounded-xl animate-pulse" />)}</div>
      ) : temoignages.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center">
          <MessageSquare size={36} className="text-gray-300 mx-auto mb-3" />
          <p className="text-gray-400">Aucun témoignage. Ajoutez-en un !</p>
        </div>
      ) : (
        <div className="space-y-3">
          {temoignages.map((t) => (
            <div key={t.id} className={`bg-white rounded-2xl border p-5 flex gap-4 ${t.est_valide ? 'border-gray-200' : 'border-dashed border-gray-300 opacity-60'}`}>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-semibold text-gray-800">{t.nom_client}</p>
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.note || 5 }).map((_, i) => <Star key={i} size={12} className="text-amber-400 fill-amber-400" />)}
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${t.est_valide ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                    {t.est_valide ? 'Visible' : 'Masqué'}
                  </span>
                </div>
                <p className="text-gray-600 text-sm italic">"{t.contenu}"</p>
              </div>
              <div className="flex flex-col gap-2 shrink-0">
                <button onClick={() => basculerValidation(t.id, !t.est_valide)}
                  className={`p-2 rounded-lg transition-colors text-sm ${t.est_valide ? 'bg-gray-100 hover:bg-orange-50 text-gray-500 hover:text-orange-600' : 'bg-green-50 hover:bg-green-100 text-green-600'}`}
                  aria-label={t.est_valide ? 'Masquer' : 'Afficher'}>
                  {t.est_valide ? <X size={16} /> : <Check size={16} />}
                </button>
                <button onClick={() => supprimer(t.id)} className="p-2 rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors" aria-label="Supprimer">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
