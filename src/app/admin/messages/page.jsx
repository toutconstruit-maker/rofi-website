/**
 * GESTION DES MESSAGES - Admin RoFi
 */
'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { Mail, MailOpen, Trash2, Phone, AtSign } from 'lucide-react'

export default function AdminMessages() {
  const [messages, setMessages]     = useState([])
  const [chargement, setChargement] = useState(true)
  const [ouvert, setOuvert]         = useState(null)

  const charger = async () => {
    setChargement(true)
    const { data } = await supabase.from('messages').select('*').order('created_at', { ascending: false })
    setMessages(data || [])
    setChargement(false)
  }

  useEffect(() => { charger() }, [])

  const marquerLu = async (id) => {
    await supabase.from('messages').update({ est_lu: true }).eq('id', id)
    setMessages(prev => prev.map(m => m.id === id ? { ...m, est_lu: true } : m))
  }

  const supprimer = async (id) => {
    if (!confirm('Supprimer ce message ?')) return
    await supabase.from('messages').delete().eq('id', id)
    setMessages(prev => prev.filter(m => m.id !== id))
    if (ouvert?.id === id) setOuvert(null)
  }

  const ouvrir = (msg) => {
    setOuvert(msg)
    if (!msg.est_lu) marquerLu(msg.id)
  }

  const nonLus = messages.filter(m => !m.est_lu).length

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-gray-800">
          Messages {nonLus > 0 && <span className="ml-2 bg-rofi-rouge text-white text-xs px-2 py-0.5 rounded-full">{nonLus} non lu{nonLus > 1 ? 's' : ''}</span>}
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Liste des messages */}
        <div className="space-y-2">
          {chargement ? (
            Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-20 bg-gray-100 rounded-xl animate-pulse" />
            ))
          ) : messages.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center">
              <Mail size={36} className="text-gray-300 mx-auto mb-3" />
              <p className="text-gray-400">Aucun message pour le moment.</p>
            </div>
          ) : messages.map((msg) => (
            <div
              key={msg.id}
              onClick={() => ouvrir(msg)}
              className={`
                flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all
                ${ouvert?.id === msg.id ? 'border-rofi-rouge bg-rofi-rouge/5' : 'bg-white border-gray-200 hover:border-gray-300'}
                ${!msg.est_lu ? 'border-l-4 border-l-rofi-rouge' : ''}
              `}
            >
              <div className="w-9 h-9 rounded-full bg-rofi-rouge/10 flex items-center justify-center shrink-0">
                <span className="text-rofi-rouge text-sm font-bold">{msg.nom?.[0]?.toUpperCase()}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className={`text-sm ${!msg.est_lu ? 'font-semibold text-gray-900' : 'font-medium text-gray-700'}`}>{msg.nom}</p>
                  <p className="text-xs text-gray-400 shrink-0">{new Date(msg.created_at).toLocaleDateString('fr-FR')}</p>
                </div>
                {msg.sujet && <p className="text-xs text-rofi-rouge font-medium">{msg.sujet}</p>}
                <p className="text-xs text-gray-500 truncate mt-0.5">{msg.contenu}</p>
              </div>
              {!msg.est_lu ? <Mail size={14} className="text-rofi-rouge shrink-0 mt-1" /> : <MailOpen size={14} className="text-gray-300 shrink-0 mt-1" />}
            </div>
          ))}
        </div>

        {/* Détail du message sélectionné */}
        <div className="lg:sticky lg:top-4">
          {ouvert ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <div className="flex items-start justify-between mb-5">
                <div>
                  <h2 className="font-semibold text-gray-900 text-lg">{ouvert.nom}</h2>
                  {ouvert.sujet && <p className="text-rofi-rouge text-sm font-medium">{ouvert.sujet}</p>}
                  <p className="text-gray-400 text-xs mt-1">{new Date(ouvert.created_at).toLocaleString('fr-FR')}</p>
                </div>
                <button onClick={() => supprimer(ouvert.id)} className="p-2 rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>

              {/* Coordonnées */}
              <div className="bg-gray-50 rounded-xl p-4 mb-5 space-y-2">
                {ouvert.email && (
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <AtSign size={14} className="text-gray-400" />
                    <a href={`mailto:${ouvert.email}`} className="hover:text-rofi-rouge transition-colors">{ouvert.email}</a>
                  </div>
                )}
                {ouvert.telephone && (
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Phone size={14} className="text-gray-400" />
                    <a href={`tel:${ouvert.telephone}`} className="hover:text-rofi-rouge transition-colors">{ouvert.telephone}</a>
                  </div>
                )}
              </div>

              {/* Contenu du message */}
              <div className="bg-gray-50 rounded-xl p-4 mb-5">
                <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">{ouvert.contenu}</p>
              </div>

              {/* Réponses rapides */}
              <div className="flex flex-wrap gap-2">
                {ouvert.telephone && (
                  <a
                    href={`https://wa.me/${ouvert.telephone.replace(/\D/g, '')}?text=${encodeURIComponent(`Bonjour ${ouvert.nom} ! Merci pour votre message. `)}`}
                    target="_blank" rel="noopener noreferrer"
                    className="btn-rouge text-sm py-2 px-4"
                  >
                    📱 Répondre WhatsApp
                  </a>
                )}
                {ouvert.email && (
                  <a href={`mailto:${ouvert.email}?subject=Re: ${ouvert.sujet || 'Votre message RoFi'}`}
                    className="btn-outline text-sm py-2 px-4">
                    ✉ Répondre par email
                  </a>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center hidden lg:block">
              <MailOpen size={36} className="text-gray-200 mx-auto mb-3" />
              <p className="text-gray-400 text-sm">Cliquez sur un message pour le lire</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
