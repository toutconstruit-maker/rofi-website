/** @type {import('next').NextConfig} */
const nextConfig = {
  // Next.js 14 détecte automatiquement src/app/ — aucune config spéciale nécessaire

  // Permet de charger des images depuis Supabase Storage
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
}

module.exports = nextConfig
