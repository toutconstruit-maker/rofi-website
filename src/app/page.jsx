/**
 * ================================================
 * PAGE D'ACCUEIL - RoFi Website
 * ================================================
 * La première page que voit le visiteur.
 * Sections : Hero → Catégories → Produits phares → Services → Témoignages → CTA
 */

import Link from 'next/link'
import { ArrowRight, Star, Scissors, Settings, Wrench, GraduationCap, MapPin, Phone } from 'lucide-react'
import CarteProduit from '@/components/produits/CarteProduit'
import { getProduitsPhares, getTemoignages } from '@/lib/supabase'

// Métadonnées SEO spécifiques à l'accueil
export const metadata = {
  title: 'RoFi — Shoes, Bags & Hats | Maroquinerie artisanale Lomé Togo',
  description: 'Découvrez RoFi, votre maroquinier artisanal à Lomé. Sacs, chaussures, chapeaux, ceintures et accessoires en cuir de qualité supérieure. Commandez sur WhatsApp.',
}

// Liste des catégories de produits avec icônes
const CATEGORIES = [
  { slug: 'sacs-femme',    nom: 'Sacs Femme',       emoji: '👜' },
  { slug: 'sacs-homme',    nom: 'Sacs Homme',        emoji: '💼' },
  { slug: 'chaussures-f',  nom: 'Chaussures Femme',  emoji: '👠' },
  { slug: 'chaussures-h',  nom: 'Chaussures Homme',  emoji: '👞' },
  { slug: 'portefeuilles', nom: 'Portefeuilles',      emoji: '👛' },
  { slug: 'ceintures',     nom: 'Ceintures',          emoji: '🏷️' },
  { slug: 'chapeaux',      nom: 'Chapeaux / Hats',   emoji: '🎩' },
  { slug: 'accessoires',   nom: 'Accessoires',        emoji: '✂️' },
]

// Services proposés par RoFi
const SERVICES = [
  { icone: Scissors,    titre: 'Fabrication',      desc: 'Création de pièces uniques sur mesure avec les meilleurs cuirs.' },
  { icone: Settings,    titre: 'Personnalisation', desc: 'Initiales, couleurs, motifs — exprimez votre style unique.' },
  { icone: Wrench,      titre: 'Réparation',       desc: 'Donnez une seconde vie à vos articles en cuir préférés.' },
  { icone: GraduationCap, titre: 'Formation',      desc: 'Apprenez la maroquinerie artisanale avec nos ateliers.' },
]

export default async function PageAccueil() {
  // Récupère les données depuis Supabase (produits phares + témoignages)
  const [produitsPhares, temoignages] = await Promise.all([
    getProduitsPhares(),
    getTemoignages(),
  ])

  const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP || '22870101297'
  const msgWhatsApp = encodeURIComponent('Bonjour RoFi ! Je voudrais en savoir plus sur vos produits.')

  return (
    <>
      {/* ========================================
          SECTION HERO - Bannière principale
          ======================================== */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{ paddingTop: '80px' }}
      >
        {/* Fond texturé crème avec accent rouge */}
        <div className="absolute inset-0 bg-rofi-creme">
          {/* Cercle décoratif rouge en haut à droite */}
          <div
            className="absolute -top-20 -right-20 w-96 h-96 rounded-full opacity-5"
            style={{ backgroundColor: '#A01515' }}
          />
          {/* Cercle décoratif en bas à gauche */}
          <div
            className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full opacity-5"
            style={{ backgroundColor: '#A01515' }}
          />
        </div>

        <div className="container-rofi relative z-10 text-center py-20">

          {/* Badge supérieur */}
          <div className="inline-flex items-center gap-2 bg-rofi-rouge/10 text-rofi-rouge rounded-full px-4 py-2 text-sm font-medium mb-6 animate-fade-in-up">
            <Star size={14} fill="currentColor" />
            Maroquinerie artisanale · Lomé, Togo
          </div>

          {/* Titre principal */}
          <h1 className="font-display font-bold text-5xl md:text-7xl text-rofi-gris-f leading-tight mb-6 animate-fade-in-up delay-100">
            L'art du cuir,<br />
            <span className="text-rofi-rouge italic">à votre image</span>
          </h1>

          {/* Sous-titre */}
          <p className="text-rofi-gris-m text-lg md:text-xl max-w-2xl mx-auto mb-8 animate-fade-in-up delay-200">
            Sacs, chaussures, chapeaux et accessoires en cuir fabriqués à la main
            avec passion. Chaque pièce raconte une histoire.
          </p>

          {/* Boutons d'action */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-300">
            <Link href="/catalogue" className="btn-rouge text-base px-8 py-4">
              Voir le catalogue
              <ArrowRight size={18} />
            </Link>
            <a
              href={`https://wa.me/${WHATSAPP}?text=${msgWhatsApp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline text-base px-8 py-4"
            >
              📱 Commander sur WhatsApp
            </a>
          </div>

          {/* Statistiques */}
          <div className="flex flex-wrap justify-center gap-8 mt-16 animate-fade-in-up delay-400">
            {[
              { val: '500+', label: 'Pièces créées' },
              { val: '100%', label: 'Artisanal' },
              { val: '8',    label: 'Catégories' },
              { val: '5★',   label: 'Satisfaction' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-display font-bold text-3xl text-rofi-rouge">{stat.val}</p>
                <p className="text-rofi-gris-m text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Flèche de défilement */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-rofi-gris-m/40 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-rofi-rouge rounded-full" />
          </div>
        </div>
      </section>

      {/* ========================================
          SECTION CATÉGORIES
          ======================================== */}
      <section className="bg-rofi-creme-f py-16">
        <div className="container-rofi">
          <div className="text-center mb-10">
            <h2 className="titre-section">Nos catégories</h2>
            <p className="text-rofi-gris-m mt-3">Explorez notre collection complète</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-3">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/catalogue?categorie=${cat.slug}`}
                className="
                  flex flex-col items-center gap-2 p-4 rounded-2xl
                  bg-white border border-rofi-gris-c/50
                  hover:border-rofi-rouge hover:shadow-md hover:-translate-y-1
                  transition-all duration-200 group text-center
                "
              >
                <span className="text-2xl">{cat.emoji}</span>
                <span className="text-xs font-medium text-rofi-gris-f group-hover:text-rofi-rouge transition-colors leading-tight">
                  {cat.nom}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          SECTION PRODUITS PHARES
          ======================================== */}
      <section className="py-16 bg-rofi-creme">
        <div className="container-rofi">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-rofi-rouge text-sm font-medium tracking-wider uppercase mb-2">
                Sélection
              </p>
              <h2 className="titre-section">Produits phares</h2>
            </div>
            <Link href="/catalogue" className="btn-outline text-sm py-2 px-5 hidden sm:inline-flex">
              Tout voir <ArrowRight size={14} />
            </Link>
          </div>

          {produitsPhares.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {produitsPhares.map((produit) => (
                <CarteProduit key={produit.id} produit={produit} />
              ))}
            </div>
          ) : (
            /* Message si pas encore de produits dans la base de données */
            <div className="text-center py-16 text-rofi-gris-m">
              <p className="text-lg">Les produits arrivent bientôt !</p>
              <p className="text-sm mt-2">Contactez-nous sur WhatsApp pour voir notre catalogue.</p>
              <a
                href={`https://wa.me/${WHATSAPP}?text=${msgWhatsApp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-rouge mt-6 inline-flex"
              >
                Contacter RoFi
              </a>
            </div>
          )}

          <div className="text-center mt-8 sm:hidden">
            <Link href="/catalogue" className="btn-outline">
              Voir tout le catalogue <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================
          SECTION SERVICES
          ======================================== */}
      <section className="py-16 bg-rofi-noir text-white">
        <div className="container-rofi">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white leading-tight mb-3">
              Ce que nous faisons
            </h2>
            <p className="text-gray-400">Un savoir-faire artisanal à votre service</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service) => {
              const Icone = service.icone
              return (
                <div
                  key={service.titre}
                  className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-rofi-rouge/20 flex items-center justify-center mb-4">
                    <Icone size={24} className="text-rofi-rouge" />
                  </div>
                  <h3 className="font-display font-semibold text-lg mb-2">{service.titre}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{service.desc}</p>
                </div>
              )
            })}
          </div>

          <div className="text-center mt-10">
            <Link href="/services" className="btn-rouge">
              En savoir plus <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================
          SECTION TÉMOIGNAGES
          ======================================== */}
      {temoignages.length > 0 && (
        <section className="py-16 bg-rofi-creme-f">
          <div className="container-rofi">
            <div className="text-center mb-10">
              <h2 className="titre-section">Ce que disent nos clients</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {temoignages.slice(0, 3).map((t) => (
                <div
                  key={t.id}
                  className="bg-white rounded-2xl p-6 border border-rofi-gris-c/40 shadow-sm"
                >
                  {/* Étoiles */}
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: t.note || 5 }).map((_, i) => (
                      <Star key={i} size={14} className="text-rofi-or" fill="currentColor" />
                    ))}
                  </div>
                  {/* Texte du témoignage */}
                  <p className="text-rofi-gris-f text-sm leading-relaxed mb-4 italic">
                    "{t.contenu}"
                  </p>
                  {/* Nom du client */}
                  <p className="font-semibold text-rofi-gris-f text-sm">— {t.nom_client}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ========================================
          SECTION CTA FINAL - Appel à l'action
          ======================================== */}
      <section className="py-16 bg-rofi-rouge text-white">
        <div className="container-rofi text-center">
          <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
            Votre pièce sur mesure vous attend
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            Contactez-nous sur WhatsApp pour discuter de votre projet ou passer commande.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`https://wa.me/${WHATSAPP}?text=${msgWhatsApp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-rofi-rouge font-semibold px-8 py-4 rounded-full hover:bg-gray-100 transition-colors inline-flex items-center gap-2"
            >
              📱 +228 70 10 12 97
            </a>
            <Link
              href="/contact"
              className="border-2 border-white text-white font-semibold px-8 py-4 rounded-full hover:bg-white/10 transition-colors"
            >
              Nous trouver <MapPin size={16} className="inline ml-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
