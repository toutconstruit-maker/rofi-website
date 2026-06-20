import { ArrowRight, Heart, Award, Users } from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: 'À propos — RoFi Lomé',
  description: 'Découvrez l\'histoire de RoFi, maroquinerie artisanale à Lomé, Togo.',
}

export default function PageAPropos() {
  return (
    <div className="pt-24 pb-16 bg-rofi-creme min-h-screen">
      <div className="container-rofi">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="titre-section mb-6">L'histoire de RoFi</h1>
          <p className="text-rofi-gris-m text-lg leading-relaxed">
            RoFi est née d'une passion profonde pour la maroquinerie artisanale et le cuir de qualité.
            Fondée à Lomé, Togo, notre atelier crée des pièces uniques alliant tradition africaine
            et esthétique contemporaine.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            { icone: Heart,  titre: 'Passion',   desc: 'Chaque pièce est fabriquée avec amour et attention extrême aux détails.' },
            { icone: Award,  titre: 'Qualité',   desc: 'Nous utilisons les meilleurs cuirs pour garantir la durabilité.' },
            { icone: Users,  titre: 'Proximité', desc: 'Nous privilégions la relation client et l\'écoute de vos besoins uniques.' },
          ].map(({ icone: Icone, titre, desc }) => (
            <div key={titre} className="bg-white rounded-2xl border border-rofi-gris-c/40 p-6 text-center">
              <div className="w-12 h-12 rounded-xl bg-rofi-rouge/10 flex items-center justify-center mx-auto mb-4">
                <Icone size={24} className="text-rofi-rouge" />
              </div>
              <h3 className="font-display font-semibold text-lg text-rofi-gris-f mb-2">{titre}</h3>
              <p className="text-rofi-gris-m text-sm">{desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/contact" className="btn-rouge">
            Nous contacter <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  )
}
