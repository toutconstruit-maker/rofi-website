/**
 * ================================================
 * FORMULAIRE DE CONTACT - Composant client
 * ================================================
 * Séparé de page.jsx pour éviter le conflit
 * entre 'use client' et export metadata.
 */

'use client'

import { useState } from 'react'
import { Send, CheckCircle } from 'lucide-react'
import { envoyerMessage } from '@/lib/supabase'

export default function FormulaireContact({ whatsapp }) {
  const [formulaire, setFormulaire] = useState({
    nom: '', email: '', telephone: '', sujet: '', contenu: ''
  })
  const [envoi, setEnvoi]   = useState('idle') // 'idle' | 'envoi' | 'succes' | 'erreur'
  const [erreur, setErreur] = useState('')

  const handleChange = (e) => {
    setFormulaire(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formulaire.nom || !formulaire.contenu) {
      setErreur('Veuillez remplir au moins votre nom et votre message.')
      return
    }
    setEnvoi('envoi')
    setErreur('')

    const result = await envoyerMessage(formulaire)
    if (result.success) {
      setEnvoi('succes')
      setFormulaire({ nom: '', email: '', telephone: '', sujet: '', contenu: '' })
    } else {
      setEnvoi('erreur')
      setErreur("Une erreur s'est produite. Essayez via WhatsApp.")
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-rofi-gris-c/40 p-6 md:p-8">
      <h2 className="font-display font-semibold text-xl text-rofi-gris-f mb-6">
        Envoyer un message
      </h2>

      {envoi === 'succes' ? (
        /* Message de succès */
        <div className="text-center py-10">
          <CheckCircle size={48} className="text-green-500 mx-auto mb-4" />
          <h3 className="font-semibold text-lg text-rofi-gris-f mb-2">Message envoyé !</h3>
          <p className="text-rofi-gris-m text-sm">Nous vous répondrons très bientôt.</p>
          <button
            onClick={() => setEnvoi('idle')}
            className="btn-rouge mt-6"
          >
            Envoyer un autre message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>

          {/* Nom */}
          <div>
            <label htmlFor="nom" className="block text-sm font-medium text-rofi-gris-f mb-1">
              Nom complet *
            </label>
            <input
              id="nom" name="nom" type="text"
              value={formulaire.nom} onChange={handleChange}
              placeholder="Votre nom"
              className="input-champ" required
            />
          </div>

          {/* Email + Téléphone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-rofi-gris-f mb-1">
                Email
              </label>
              <input
                id="email" name="email" type="email"
                value={formulaire.email} onChange={handleChange}
                placeholder="email@exemple.com"
                className="input-champ"
              />
            </div>
            <div>
              <label htmlFor="telephone" className="block text-sm font-medium text-rofi-gris-f mb-1">
                Téléphone
              </label>
              <input
                id="telephone" name="telephone" type="tel"
                value={formulaire.telephone} onChange={handleChange}
                placeholder="+228 XX XX XX XX"
                className="input-champ"
              />
            </div>
          </div>

          {/* Sujet */}
          <div>
            <label htmlFor="sujet" className="block text-sm font-medium text-rofi-gris-f mb-1">
              Sujet
            </label>
            <select
              id="sujet" name="sujet"
              value={formulaire.sujet} onChange={handleChange}
              className="input-champ"
            >
              <option value="">Choisir un sujet</option>
              <option value="commande">Passer une commande</option>
              <option value="sur-mesure">Article sur mesure</option>
              <option value="reparation">Réparation</option>
              <option value="formation">Formation</option>
              <option value="autre">Autre</option>
            </select>
          </div>

          {/* Message */}
          <div>
            <label htmlFor="contenu" className="block text-sm font-medium text-rofi-gris-f mb-1">
              Message *
            </label>
            <textarea
              id="contenu" name="contenu"
              value={formulaire.contenu} onChange={handleChange}
              placeholder="Décrivez votre demande..."
              rows={5} className="input-champ resize-none" required
            />
          </div>

          {/* Erreur */}
          {erreur && (
            <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-xl px-4 py-3">
              {erreur}
            </p>
          )}

          {/* Anti-spam honeypot (champ invisible pour piéger les robots) */}
          <input type="text" name="_trap" style={{ display: 'none' }} tabIndex="-1" aria-hidden="true" />

          {/* Bouton envoyer */}
          <button
            type="submit"
            disabled={envoi === 'envoi'}
            className="btn-rouge w-full justify-center py-4"
          >
            {envoi === 'envoi' ? (
              <>
                <span className="animate-spin inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                Envoi en cours...
              </>
            ) : (
              <>
                <Send size={16} />
                Envoyer le message
              </>
            )}
          </button>
        </form>
      )}
    </div>
  )
}
