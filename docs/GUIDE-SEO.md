# 🔍 Guide SEO — Apparaître sur Google
## Conseils pour le site RoFi

---

## 1. Ce qui est déjà fait dans le code

✅ Balises `<title>` et `<description>` sur chaque page
✅ Open Graph (partage sur réseaux sociaux)
✅ Balises `<h1>`, `<h2>`, `<h3>` bien structurées
✅ Images avec attribut `alt` descriptif
✅ URLs propres (`/catalogue`, `/galerie`, etc.)
✅ Site responsive (Google favorise le mobile-first)
✅ Chargement rapide (Next.js optimise automatiquement)
✅ HTTPS automatique via Vercel

---

## 2. Actions à faire après le déploiement

### 2.1 Inscrire le site sur Google Search Console
1. Va sur https://search.google.com/search-console
2. Connecte-toi avec ton compte Google
3. Clique **"Ajouter une propriété"**
4. Entre l'URL de ton site : `https://rofi-website.vercel.app`
5. Vérifie la propriété (méthode recommandée : balise HTML → colle dans `layout.jsx`)
6. Soumet ton sitemap : `https://ton-site.vercel.app/sitemap.xml`

### 2.2 Créer une fiche Google Business (GRATUIT)
C'est le plus important pour apparaître localement à Lomé !

1. Va sur https://business.google.com
2. Clique **"Gérer maintenant"**
3. Cherche "RoFi" → si introuvable, cliquer **"Ajouter votre entreprise"**
4. Remplis :
   - **Nom** : RoFi — Shoes, Bags & Hats
   - **Catégorie** : Maroquinerie / Articles en cuir
   - **Adresse** : Lomé, Togo
   - **Téléphone** : +228 70 10 12 97
   - **Site web** : URL de ton site Vercel
5. Ajoute des photos de tes produits
6. Google t'envoie un code de vérification par courrier ou téléphone

### 2.3 Mots-clés à utiliser dans les descriptions produits

Pour mieux apparaître sur Google, utilise ces mots-clés dans tes textes :

| Produit | Mots-clés à inclure |
|---|---|
| Sacs | "sac cuir Lomé", "sac femme Togo", "maroquinerie Lomé" |
| Chaussures | "chaussures cuir Lomé", "chaussures artisanales Togo" |
| Ceintures | "ceinture cuir Togo", "ceinture sur mesure Lomé" |
| Sur mesure | "sur mesure Lomé", "fabrication cuir Togo" |

---

## 3. Créer un sitemap automatique

Ajoute ce fichier pour que Google découvre toutes tes pages :

Crée `src/app/sitemap.js` :
```javascript
export default function sitemap() {
  return [
    { url: 'https://ton-site.vercel.app',           lastModified: new Date(), changeFrequency: 'weekly',  priority: 1 },
    { url: 'https://ton-site.vercel.app/catalogue',  lastModified: new Date(), changeFrequency: 'daily',   priority: 0.9 },
    { url: 'https://ton-site.vercel.app/galerie',    lastModified: new Date(), changeFrequency: 'weekly',  priority: 0.8 },
    { url: 'https://ton-site.vercel.app/services',   lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://ton-site.vercel.app/apropos',    lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: 'https://ton-site.vercel.app/contact',    lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
  ]
}
```

---

## 4. Conseils pour les photos produits

- **Nom des fichiers** : `sac-femme-cuir-rouge-rofi.jpg` (pas `IMG_001.jpg`)
- **Taille** : idéalement entre 100 Ko et 500 Ko (utilise https://squoosh.app pour compresser)
- **Format** : WebP de préférence (plus léger que JPG)
- **Dimensions** : au moins 800×800 pixels pour les produits

---

## 5. Réseaux sociaux = référencement local

- Crée une page **Instagram** : publie tes produits avec les hashtags
  `#maroquinerielome #sacscuirtogo #rofi #lomecity #togofashion`
- Crée une page **Facebook Business** liée au site
- Partage chaque nouveau produit avec un lien vers ton site

---

## 6. Délai d'indexation Google

Google met **2 à 8 semaines** pour indexer un nouveau site.
Patience ! Les actions suivantes accélèrent le processus :
- Partager le lien du site sur WhatsApp, Facebook, Instagram
- Demander à des amis de visiter le site
- Publier régulièrement de nouveaux produits
