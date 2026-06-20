/**
 * LAYOUT ADMIN - Protège les pages d'administration
 * Vérifie que l'utilisateur est connecté avant d'afficher le contenu.
 */
'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import {
  LayoutDashboard, Package, Tag, Image, MessageSquare,
  Mail, Home, Phone, LogOut, Menu, X, ChevronRight
} from 'lucide-react'

const LIENS_ADMIN = [
  { href: '/admin',              label: 'Tableau de bord', icone: LayoutDashboard },
  { href: '/admin/produits',     label: 'Produits',        icone: Package         },
  { href: '/admin/categories',   label: 'Catégories',      icone: Tag             },
  { href: '/admin/galerie',      label: 'Galerie',         icone: Image           },
  { href: '/admin/temoignages',  label: 'Témoignages',     icone: MessageSquare   },
  { href: '/admin/messages',     label: 'Messages',        icone: Mail            },
]

export default function AdminLayout({ children }) {
  const [utilisateur, setUtilisateur] = useState(null)
  const [chargement, setChargement]   = useState(true)
  const [sidebarOuverte, setSidebar]  = useState(false)
  const router   = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session && pathname !== '/admin/login') {
        router.push('/admin/login')
      } else {
        setUtilisateur(session?.user || null)
      }
      setChargement(false)
    })
  }, [pathname, router])

  const seDeconnecter = async () => {
    await supabase.auth.signOut()
    router.push('/admin/login')
  }

  if (chargement) {
    return (
      <div className="min-h-screen bg-rofi-creme flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-rofi-rouge border-t-transparent rounded-full" />
      </div>
    )
  }

  if (pathname === '/admin/login') return <>{children}</>

  return (
    <div className="min-h-screen bg-gray-50 flex">

      {/* === SIDEBAR === */}
      <aside className={`
        fixed top-0 left-0 h-full w-64 bg-rofi-noir text-white z-40
        transition-transform duration-300
        ${sidebarOuverte ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:z-auto
      `}>
        {/* Logo */}
        <div className="p-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-rofi-rouge flex items-center justify-center">
              <span className="font-display font-bold">R</span>
            </div>
            <div>
              <p className="font-display font-bold">RoFi Admin</p>
              <p className="text-gray-400 text-xs">{utilisateur?.email}</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-3 flex-1">
          {LIENS_ADMIN.map(({ href, label, icone: Icone }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setSidebar(false)}
              className={`
                flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium mb-1
                transition-colors duration-200
                ${pathname === href
                  ? 'bg-rofi-rouge text-white'
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }
              `}
            >
              <Icone size={18} />
              {label}
            </Link>
          ))}
        </nav>

        {/* Liens bas de sidebar */}
        <div className="p-3 border-t border-white/10">
          <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/5 mb-1">
            <Home size={18} /> Voir le site
          </Link>
          <button
            onClick={seDeconnecter}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-gray-400 hover:text-red-400 hover:bg-white/5 transition-colors"
          >
            <LogOut size={18} /> Déconnexion
          </button>
        </div>
      </aside>

      {/* Overlay mobile */}
      {sidebarOuverte && (
        <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebar(false)} />
      )}

      {/* === ZONE PRINCIPALE === */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3 lg:px-6">
          <button
            onClick={() => setSidebar(true)}
            className="lg:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100"
          >
            <Menu size={20} />
          </button>
          <h1 className="font-semibold text-gray-800 text-sm">
            {LIENS_ADMIN.find(l => l.href === pathname)?.label || 'Administration'}
          </h1>
        </header>

        {/* Contenu */}
        <main className="flex-1 p-4 lg:p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
