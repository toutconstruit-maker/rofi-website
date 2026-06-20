/**
 * GESTION DE LA GALERIE - Admin RoFi
 */
'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import { supabase, uploadImage } from '@/lib/supabase'
import { Plus, Trash2, Upload, Image as ImageIcon, Save, X } from 'lucide-react'

const TYPES = [
  { val: 'realisation', label: 'Réalisation'  },
  { val: 'avant_apres', label: 'Avant / Après' },
  { val: 'sur_mesure',  label: 'Sur mesure'   },
]

export default function AdminGalerie() {
  const [photos, setPhotos]         = useState([])
  const [chargement, setChargement] = useState(true)
  const [ajout, setAjout]           = useState(false)
  const [form, setForm]             = useState({ titre: '', description: '', type: 'realisation', ordre: 0 })
  const [fichier, setFichier]       = useState(null)
  const [apercu, setApercu]         = useState(null)
  const [sauvegarde, setSauvegarde] = useState(false)

  const charger = async () => {
    setChargement(true)
    const { data } = await supabase.from('galerie').select('*').order('ordre')
    setPhotos(data || [])
    setChargement(false)
  }

  useEffect(() => { charger() }, [])

  const choisirFichier = (e) => {
    const f = e.target.files[0]
    if (!f) return
    setFichier(f)
    setApercu(URL.createObjectURL(f))
  }

  const ajouter = async (e) => {
    e.preventDefault()
    if (!fichier) return
    setSauvegarde(true)
    const url = await uploadImage(fichier, 'galerie')
    if (url) {
      await supabase.from('galerie').insert([{ ...form, image_url: url }])
      setForm({ titre: '', description: '', type: 'realisation', ordre: 0 })
      setFichier(null)
      setApercu(null)
      setAjout(false)
      charger()
    }
    setSauvegarde(false)
  }

  const supprimer = async (id) => {
    if (!confirm('Supprimer cette photo ?')) return
    await supabase.from('galerie').delete().eq('id', id)
    setPhotos(prev => prev.filter(p => p.id !== id))
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-gray-800">Galerie ({photos.length} photos)</h1>
        <button onClick={() => setAjout(!ajout)} className="btn-rouge text-sm py-2 px-4">
          <Plus size={16} /> Ajouter une photo
        </button>
      </div>

      {/* Formulaire ajout */}
      {ajout && (
        <div className="bg-white rounded-2xl border border-rofi-rouge/30 p-5 mb-5">
          <h3 className="font-semibold text-gray-800 mb-4">Nouvelle photo</h3>
          <form onSubmit={ajouter} className="space-y-4">

            {/* Zone de dépôt image */}
            <label className={`block border-2 border-dashed rounded-xl cursor-pointer transition-colors text-center
              ${apercu ? 'border-rofi-rouge' : 'border-gray-300 hover:border-rofi-rouge'}`}>
              {apercu ? (
                <div className="relative h-48 rounded-xl overflow-hidden">
                  <Image src={apercu} alt="Aperçu" fill className="object-cover" />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <p className="text-white text-sm">Cliquer pour changer</p>
                  </div>
                </div>
              ) : (
                <div className="py-10">
                  <Upload size={28} className="text-gray-300 mx-auto mb-2" />
                  <p className="text-gray-400 text-sm">Cliquez pour choisir une image *</p>
                  <p className="text-gray-300 text-xs mt-1">JPG, PNG, WebP — Max 5 MB</p>
                </div>
              )}
              <input type="file" accept="image/*" onChange={choisirFichier} className="hidden" required />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <input value={form.titre} onChange={e => setForm(p => ({ ...p, titre: e.target.value }))}
                placeholder="Titre de la photo" className="input-champ" />
              <select value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))} className="input-champ">
                {TYPES.map(t => <option key={t.val} value={t.val}>{t.label}</option>)}
              </select>
            </div>

            <input value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
              placeholder="Description (optionnel)" className="input-champ" />

            <div className="flex gap-3">
              <button type="submit" disabled={sauvegarde || !fichier} className="btn-rouge text-sm py-2 px-4">
                {sauvegarde ? <span className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" /> : <><Save size={15} /> Enregistrer</>}
              </button>
              <button type="button" onClick={() => { setAjout(false); setFichier(null); setApercu(null) }} className="btn-outline text-sm py-2 px-4">Annuler</button>
            </div>
          </form>
        </div>
      )}

      {/* Grille photos */}
      {chargement ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => <div key={i} className="aspect-square bg-gray-100 rounded-xl animate-pulse" />)}
        </div>
      ) : photos.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center">
          <ImageIcon size={36} className="text-gray-300 mx-auto mb-3" />
          <p className="text-gray-400">Aucune photo dans la galerie.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {photos.map((photo) => (
            <div key={photo.id} className="relative aspect-square rounded-xl overflow-hidden group border border-gray-200">
              <Image src={photo.image_url} alt={photo.titre || 'Photo galerie'} fill className="object-cover" />
              {/* Overlay au survol */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                {photo.titre && <p className="text-white text-xs font-medium px-2 text-center">{photo.titre}</p>}
                <span className="bg-white/20 text-white text-xs px-2 py-0.5 rounded-full">
                  {TYPES.find(t => t.val === photo.type)?.label}
                </span>
                <button onClick={() => supprimer(photo.id)}
                  className="bg-red-500 text-white rounded-full p-2 hover:bg-red-600 transition-colors mt-1">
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
