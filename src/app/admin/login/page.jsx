/**
 * PAGE DE CONNEXION ADMIN - RoFi Website
 */
'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { LogIn, Eye, EyeOff } from 'lucide-react'

export default function PageLogin() {
  const [email, setEmail]           = useState('')
  const [mdp, setMdp]               = useState('')
  const [voirMdp, setVoirMdp]       = useState(false)
  const [chargement, setChargement] = useState(false)
  const [erreur, setErreur]         = useState('')
  const router = useRouter()

  const handleConnexion = async (e) => {
    e.preventDefault()
    setChargement(true)
    setErreur('')

    const { error } = await supabase.auth.signInWithPassword({ email, password: mdp })

    if (error) {
      setErreur('Email ou mot de passe incorrect.')
      setChargement(false)
    } else {
      router.push('/admin')
    }
  }

  return (
    <div className="min-h-screen bg-rofi-creme flex items-center justify-center p-4" style={{ paddingTop: 0 }}>
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-rofi-noir flex items-center justify-center mx-auto mb-4">
            <span className="font-display font-bold text-rofi-rouge text-2xl">R</span>
          </div>
          <h1 className="font-display font-bold text-2xl text-rofi-gris-f">RoFi Admin</h1>
          <p className="text-rofi-gris-m text-sm mt-1">Connectez-vous pour gérer votre site</p>
        </div>

        {/* Formulaire */}
        <div className="bg-white rounded-2xl border border-rofi-gris-c/40 p-6 md:p-8 shadow-sm">
          <form onSubmit={handleConnexion} className="space-y-4">

            <div>
              <label className="block text-sm font-medium text-rofi-gris-f mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="admin@rofi.tg"
                className="input-champ"
                required
                autoComplete="email"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-rofi-gris-f mb-1">Mot de passe</label>
              <div className="relative">
                <input
                  type={voirMdp ? 'text' : 'password'}
                  value={mdp}
                  onChange={e => setMdp(e.target.value)}
                  placeholder="••••••••"
                  className="input-champ pr-12"
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setVoirMdp(!voirMdp)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-rofi-gris-m"
                  aria-label={voirMdp ? 'Masquer' : 'Voir le mot de passe'}
                >
                  {voirMdp ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {erreur && (
              <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                {erreur}
              </p>
            )}

            <button
              type="submit"
              disabled={chargement}
              className="btn-rouge w-full justify-center py-4"
            >
              {chargement ? (
                <span className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
              ) : (
                <><LogIn size={16} /> Se connecter</>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
