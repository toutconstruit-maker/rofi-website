/**
 * ================================================
 * CONNEXION SUPABASE - RoFi Website
 * ================================================
 * Ce fichier crée la connexion à ta base de données Supabase.
 * Il est utilisé dans toutes les pages et composants du site.
 */

import { createClient } from '@supabase/supabase-js'

// Récupère les variables d'environnement depuis .env.local
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// ⚠️ Affiche un avertissement clair si les variables ne sont pas configurées
// (évite un crash brutal et aide à comprendre le problème)
if (!supabaseUrl || supabaseUrl.includes('XXXXXXXXXXXXXXXX')) {
  console.warn(
    '\n🔴 [RoFi] CONFIGURATION MANQUANTE\n' +
    '   → Copie .env.local.example en .env.local\n' +
    '   → Remplis NEXT_PUBLIC_SUPABASE_URL et NEXT_PUBLIC_SUPABASE_ANON_KEY\n' +
    '   → Trouve ces valeurs dans : Supabase → Settings → API\n'
  )
}

// Crée le client Supabase
// Si non configuré, utilise des valeurs neutres pour éviter le crash au démarrage
export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseKey || 'placeholder-anon-key'
)

// ============================================
// FONCTIONS PRODUITS
// ============================================

/** Récupère tous les produits (avec leur catégorie) */
export async function getProduits({ categorie = null, recherche = null } = {}) {
  let query = supabase
    .from('produits')
    .select('*, categories(nom, slug)')
    .order('created_at', { ascending: false })

  if (categorie) {
    query = query.eq('categories.slug', categorie)
  }
  if (recherche) {
    query = query.ilike('nom', `%${recherche}%`)
  }

  const { data, error } = await query
  if (error) console.error('Erreur produits:', error)
  return data || []
}

/** Récupère uniquement les produits phares (mis en avant sur l'accueil) */
export async function getProduitsPhares() {
  const { data, error } = await supabase
    .from('produits')
    .select('*, categories(nom, slug)')
    .eq('est_phare', true)
    .eq('en_stock', true)
    .limit(6)
  if (error) console.error('Erreur produits phares:', error)
  return data || []
}

/** Récupère un seul produit par son identifiant */
export async function getProduitById(id) {
  const { data, error } = await supabase
    .from('produits')
    .select('*, categories(nom, slug)')
    .eq('id', id)
    .single()
  if (error) console.error('Erreur produit:', error)
  return data
}

// ============================================
// FONCTIONS CATÉGORIES
// ============================================

/** Récupère toutes les catégories triées par ordre */
export async function getCategories() {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('ordre', { ascending: true })
  if (error) console.error('Erreur catégories:', error)
  return data || []
}

// ============================================
// FONCTIONS GALERIE
// ============================================

/** Récupère les photos de la galerie */
export async function getGalerie({ type = null } = {}) {
  let query = supabase
    .from('galerie')
    .select('*')
    .order('ordre', { ascending: true })

  if (type) query = query.eq('type', type)

  const { data, error } = await query
  if (error) console.error('Erreur galerie:', error)
  return data || []
}

// ============================================
// FONCTIONS TÉMOIGNAGES
// ============================================

/** Récupère les témoignages validés */
export async function getTemoignages() {
  const { data, error } = await supabase
    .from('temoignages')
    .select('*')
    .eq('est_valide', true)
    .order('created_at', { ascending: false })
  if (error) console.error('Erreur témoignages:', error)
  return data || []
}

// ============================================
// FONCTIONS CONTACT / MESSAGES
// ============================================

/** Envoie un message de contact */
export async function envoyerMessage({ nom, email, telephone, sujet, contenu }) {
  const { data, error } = await supabase
    .from('messages')
    .insert([{ nom, email, telephone, sujet, contenu }])
  if (error) {
    console.error('Erreur envoi message:', error)
    return { success: false, error }
  }
  return { success: true, data }
}

// ============================================
// FONCTIONS PARAMÈTRES DU SITE
// ============================================

/** Récupère tous les paramètres du site */
export async function getParametres() {
  const { data, error } = await supabase
    .from('parametres')
    .select('*')
  if (error) console.error('Erreur paramètres:', error)

  const params = {}
  ;(data || []).forEach(p => { params[p.cle] = p.valeur })
  return params
}

/** Met à jour un paramètre du site (admin uniquement) */
export async function updateParametre(cle, valeur) {
  const { error } = await supabase
    .from('parametres')
    .upsert({ cle, valeur, updated_at: new Date().toISOString() })
  if (error) console.error('Erreur update paramètre:', error)
  return !error
}

// ============================================
// FONCTIONS UPLOAD D'IMAGES
// ============================================

/** Télécharge une image dans Supabase Storage et retourne son URL publique */
export async function uploadImage(fichier, dossier = 'produits') {
  const extension = fichier.name.split('.').pop()
  const nomFichier = `${dossier}/${Date.now()}-${Math.random().toString(36).substr(2, 9)}.${extension}`

  const { data, error } = await supabase.storage
    .from('rofi-images')
    .upload(nomFichier, fichier, { cacheControl: '3600', upsert: false })

  if (error) {
    console.error('Erreur upload:', error)
    return null
  }

  const { data: urlData } = supabase.storage
    .from('rofi-images')
    .getPublicUrl(nomFichier)

  return urlData.publicUrl
}
