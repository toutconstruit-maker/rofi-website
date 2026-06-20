/**
 * FORMULAIRE PRODUIT - Ajouter un nouveau produit
 * Ce même formulaire est réutilisé pour la modification (via /admin/produits/[id])
 */
'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase, uploadImage } from '@/lib/supabase'
import { Save, ArrowLeft, Upload, X, Star } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function NouveauProduit({ params }) {
  const estModification = !!params?.id
  const router = useRouter()

  const [form, setForm] = useState({
    nom: '', description: '', prix: '', category_id: '', est_phare: false, en_stock: true,
  })
  const [categories, setCategories] = useState([])
  const [images, setImages]         = useState([]) // URLs des images existantes
  const [nouveauxFichiers, setNouveauxFichiers] = useState([]) // Nouveaux fichiers à uploader
  const [sauvegarde, setSauvegarde] = useState(false)
  const [erreur, setErreur]         = useState('')

  useEffect(() => {
    // Charge les catégories disponibles
    supabase.from('categories').select('*').order('ordre').then(({ data }) => setCategories(data || []))

    // Si modification, charge les données du produit
    if (estModification) {
      supabase.from('produits').select('*').eq('id', params.id).single().then(({ data }) => {
        if (data) {
          setForm({ nom: data.nom, description: data.description || '', prix: data.prix || '',
            category_id: data.category_id || '', est_phare: data.est_phare || false, en_stock: data.en_stock !== false })
          setImages(data.images || [])
        }
      })
    }
  }, [estModification, params?.id])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleAjouterImages = (e) => {
    const fichiers = Array.from(e.target.files)
    setNouveauxFichiers(prev => [...prev, ...fichiers])
  }

  const supprimerImage = (index, estExistante) => {
    if (estExistante) setImages(prev => prev.filter((_, i) => i !== index))
    else setNouveauxFichiers(prev => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.nom) { setErreur('Le nom du produit est obligatoire.'); return }

    setSauvegarde(true)
    setErreur('')

    try {
      // Upload des nouveaux fichiers images
      const nouvellesUrls = await Promise.all(
        nouveauxFichiers.map(fichier => uploadImage(fichier, 'produits'))
      )
      const toutesImages = [...images, ...nouvellesUrls.filter(Boolean)]

      const donnees = { ...form, images: toutesImages, prix: form.prix ? parseFloat(form.prix) : null, updated_at: new Date().toISOString() }

      if (estModification) {
        await supabase.from('produits').update(donnees).eq('id', params.id)
      } else {
        await supabase.from('produits').insert([donnees])
      }

      router.push('/admin/produits')
    } catch (err) {
      setErreur('Erreur lors de la sauvegarde. Vérifiez votre connexion.')
      setSauvegarde(false)
    }
  }

  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/produits" className="p-2 rounded-lg text-gray-500 hover:bg-gray-100">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-xl font-bold text-gray-800">
          {estModification ? 'Modifier le produit' : 'Ajouter un produit'}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">

        <div className="bg-white rounded-2xl border border-gray-200 p-5 space-y-4">

          {/* Nom */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nom du produit *</label>
            <input name="nom" value={form.nom} onChange={handleChange}
              placeholder="Ex: Sac cabas cuir naturel" className="input-champ" required />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea name="description" value={form.description} onChange={handleChange}
              placeholder="Décrivez le produit, le cuir utilisé, les dimensions..." rows={4} className="input-champ resize-none" />
          </div>

          {/* Prix + Catégorie */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Prix (FCFA)</label>
              <input name="prix" type="number" value={form.prix} onChange={handleChange}
                placeholder="25000" className="input-champ" min="0" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
              <select name="category_id" value={form.category_id} onChange={handleChange} className="input-champ">
                <option value="">Choisir...</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.nom}</option>)}
              </select>
            </div>
          </div>

          {/* Options */}
          <div className="flex gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" name="est_phare" checked={form.est_phare} onChange={handleChange}
                className="w-4 h-4 accent-rofi-rouge rounded" />
              <span className="text-sm text-gray-700 flex items-center gap-1">
                <Star size={14} className="text-amber-500" /> Produit phare
              </span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" name="en_stock" checked={form.en_stock} onChange={handleChange}
                className="w-4 h-4 accent-rofi-rouge rounded" />
              <span className="text-sm text-gray-700">En stock</span>
            </label>
          </div>
        </div>

        {/* Images */}
        <div className="bg-white rounded-2xl border border-gray-200 p-5">
          <h3 className="font-medium text-gray-800 mb-4">Photos du produit</h3>

          {/* Grille d'images */}
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 mb-4">
            {/* Images existantes */}
            {images.map((url, i) => (
              <div key={`ex-${i}`} className="relative aspect-square rounded-xl overflow-hidden bg-gray-100">
                <Image src={url} alt={`Photo ${i + 1}`} fill className="object-cover" />
                <button type="button" onClick={() => supprimerImage(i, true)}
                  className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center">
                  <X size={10} />
                </button>
              </div>
            ))}
            {/* Nouveaux fichiers (aperçu) */}
            {nouveauxFichiers.map((f, i) => (
              <div key={`new-${i}`} className="relative aspect-square rounded-xl overflow-hidden bg-gray-100">
                <img src={URL.createObjectURL(f)} alt="Aperçu" className="object-cover w-full h-full" />
                <button type="button" onClick={() => supprimerImage(i, false)}
                  className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center">
                  <X size={10} />
                </button>
                <span className="absolute bottom-1 left-1 bg-blue-500 text-white text-xs px-1 rounded">Nouveau</span>
              </div>
            ))}
            {/* Bouton ajouter */}
            <label className="aspect-square rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center cursor-pointer hover:border-rofi-rouge hover:bg-rofi-rouge/5 transition-colors">
              <Upload size={20} className="text-gray-400 mb-1" />
              <span className="text-xs text-gray-400">Ajouter</span>
              <input type="file" accept="image/*" multiple onChange={handleAjouterImages} className="hidden" />
            </label>
          </div>
          <p className="text-xs text-gray-400">Formats acceptés : JPG, PNG, WebP. Max 5 MB par image.</p>
        </div>

        {/* Erreur */}
        {erreur && <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-xl px-4 py-3">{erreur}</p>}

        {/* Boutons */}
        <div className="flex gap-3">
          <button type="submit" disabled={sauvegarde} className="btn-rouge flex-1 justify-center py-3">
            {sauvegarde ? <span className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" /> : <><Save size={16} /> Sauvegarder</>}
          </button>
          <Link href="/admin/produits" className="btn-outline py-3 px-6">Annuler</Link>
        </div>
      </form>
    </div>
  )
}
