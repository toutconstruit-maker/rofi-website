/**
 * PAGE SERVICES - RoFi Website
 */
import { Scissors, Settings, Wrench, GraduationCap, ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'Services — RoFi Lomé',
  description: 'Fabrication sur mesure, personnalisation, réparation et formation en maroquinerie artisanale à Lomé, Togo.',
}

const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP || '22870101297'

const SERVICES = [
  {
    icone: Scissors,
    titre: 'Fabrication sur mesure',
    description: `Nous créons vos pièces selon vos dimensions et vos envies. Sacs, chaussures, ceintures ou chapeaux — chaque article est fabriqué à la main avec des cuirs sélectionnés. Délai moyen : 5 à 10 jours.`,
    items: ['Sacs femme et homme', 'Chaussures sur mesure', 'Ceintures personnalisées', 'Chapeaux artisanaux'],
    couleur: 'bg-rofi-rouge/10 text-rofi-rouge',
  },
  {
    icone: Settings,
    titre: 'Personnalisation',
    description: `Vos initiales, votre couleur préférée, un motif particulier — nous adaptons nos articles à votre identité. Gravure, broderie, teinture sur mesure.`,
    items: ['Initiales et monogrammes', 'Choix des couleurs', 'Motifs décoratifs', 'Teinture personnalisée'],
    couleur: 'bg-blue-100 text-blue-700',
  },
  {
    icone: Wrench,
    titre: 'Réparation',
    description: `Votre sac préféré est abîmé ? Vos chaussures ont besoin d'un coup de jeune ? Nos artisans réparent vos articles en cuir et leur redonnent vie.`,
    items: ['Remplacement de fermetures', 'Couture et renforcement', 'Remplacement de semelles', 'Nettoyage et traitement'],
    couleur: 'bg-amber-100 text-amber-700',
  },
  {
    icone: GraduationCap,
    titre: 'Formation',
    description: `Apprenez la maroquinerie artisanale avec nos ateliers pratiques. Débutants ou confirmés, nous adaptons l'enseignement à votre niveau.`,
    items: ['Ateliers débutants', 'Cours avancés', 'Formation professionnelle', 'Ateliers en groupe'],
    couleur: 'bg-green-100 text-green-700',
  },
]

export default function PageServices() {
  const msgCommande = encodeURIComponent('Bonjour RoFi ! Je voudrais renseignements sur vos services.')

  return (
    <div className="pt-24 pb-16 bg-rofi-creme min-h-screen">
      <div className="container-rofi">
        <div className="text-center mb-12">
          <h1 className="titre-section mb-3">Nos services</h1>
          <p className="text-rofi-gris-m max-w-xl mx-auto">
            Du sur-mesure à la réparation, notre atelier vous accompagne dans tous vos projets cuir.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((service) => {
            const Icone = service.icone
            return (
              <div
                key={service.titre}
                className="bg-white rounded-2xl border border-rofi-gris-c/40 p-6 md:p-8 hover:shadow-md transition-shadow"
              >
                <div className={`w-14 h-14 rounded-2xl ${service.couleur} flex items-center justify-center mb-5`}>
                  <Icone size={28} />
                </div>
                <h2 className="font-display font-semibold text-xl text-rofi-gris-f mb-3">
                  {service.titre}
                </h2>
                <p className="text-rofi-gris-m text-sm leading-relaxed mb-5">
                  {service.description}
                </p>
                <ul className="space-y-1.5 mb-6">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-rofi-gris-f">
                      <span className="w-1.5 h-1.5 rounded-full bg-rofi-rouge shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Bonjour RoFi ! Je suis intéressé(e) par : ${service.titre}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-rouge text-sm py-2.5 px-5"
                >
                  Demander un devis <ArrowRight size={14} />
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
