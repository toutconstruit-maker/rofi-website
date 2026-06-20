# 🚀 Guide d'installation — Site RoFi
## Pour débutants, étape par étape

---

## ÉTAPE 1 — Installer les outils nécessaires

### 1.1 Installer Node.js
1. Va sur https://nodejs.org
2. Clique sur **"LTS"** (version recommandée)
3. Télécharge et installe → suivre les étapes (tout laisser par défaut)
4. Vérifier l'installation : ouvre le **Terminal** (Windows : Invite de commandes) et tape :
   ```
   node --version
   ```
   Tu dois voir quelque chose comme : `v20.x.x` ✅

### 1.2 Installer Git
1. Va sur https://git-scm.com
2. Télécharge et installe Git
3. Vérifier : `git --version` → `git version 2.x.x` ✅

---

## ÉTAPE 2 — Créer un compte Supabase (base de données gratuite)

1. Va sur **https://supabase.com** → Cliquer **"Start your project"**
2. Crée un compte (avec Google ou email)
3. Clique **"New Project"**
4. Remplis :
   - **Name** : `rofi-website`
   - **Database Password** : choisis un mot de passe fort (note-le !)
   - **Region** : `West EU (Ireland)` (le plus proche du Togo)
5. Clique **"Create new project"** → attendre ~2 minutes ⏳

### 2.1 Créer la base de données
1. Dans Supabase, clique sur **"SQL Editor"** (menu gauche)
2. Clique **"New query"**
3. Copie tout le contenu du fichier `docs/supabase-schema.sql`
4. Colle-le dans l'éditeur
5. Clique **"Run"** (ou Ctrl+Entrée)
6. Tu dois voir : `Success. No rows returned` ✅

### 2.2 Créer le bucket pour les images
1. Dans Supabase, clique sur **"Storage"** (menu gauche)
2. Clique **"New bucket"**
3. **Bucket name** : `rofi-images`
4. ✅ Cocher **"Public bucket"** (important !)
5. Cliquer **"Save"**

### 2.3 Récupérer tes clés API
1. Dans Supabase, clique sur **"Settings"** (roue dentée, menu gauche)
2. Clique sur **"API"**
3. Note ces deux valeurs :
   - **Project URL** : `https://XXXXXX.supabase.co`
   - **anon public** (sous "Project API keys")

---

## ÉTAPE 3 — Créer un compte GitHub (pour héberger le code)

1. Va sur **https://github.com** → Créer un compte gratuit
2. Connecte-toi

---

## ÉTAPE 4 — Installer et configurer le projet

### 4.1 Télécharger le projet
1. Ouvre le **Terminal** (ou Invite de commandes)
2. Va dans ton dossier de travail :
   ```bash
   cd Bureau    # ou : cd Documents
   ```
3. Copie le dossier du projet `rofi-website` dans ce répertoire

### 4.2 Installer les dépendances
```bash
cd rofi-website
npm install
```
⏳ Attends ~2 minutes, ça télécharge les bibliothèques.

### 4.3 Configurer les variables d'environnement
1. Dans le dossier du projet, copie le fichier `.env.local.example`
2. Renomme la copie en `.env.local`
3. Ouvre `.env.local` avec un éditeur de texte (ex: Notepad)
4. Remplace les valeurs :
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://TON-URL.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=ta-cle-anon-ici
   NEXT_PUBLIC_WHATSAPP=22870101297
   NEXT_PUBLIC_SITE_URL=https://rofi.vercel.app
   ```
5. Sauvegarde le fichier

### 4.4 Lancer le site en local (test)
```bash
npm run dev
```
Ouvre ton navigateur sur **http://localhost:3000** 🎉

---

## ÉTAPE 5 — Créer le compte administrateur

1. Dans Supabase → **Authentication** → **Users**
2. Clique **"Invite user"**
3. Entre ton email admin (ex: `admin@rofi.tg`)
4. Supabase t'envoie un email → clique le lien pour définir ton mot de passe
5. Tu peux maintenant te connecter sur **http://localhost:3000/admin**

---

## ÉTAPE 6 — Déployer sur Vercel (mise en ligne gratuite)

### 6.1 Mettre le code sur GitHub
```bash
# Dans le dossier rofi-website
git init
git add .
git commit -m "Premier déploiement RoFi"
```
1. Sur GitHub → **"New repository"** → Nom : `rofi-website` → Public
2. Copie les commandes affichées par GitHub pour connecter et pousser

### 6.2 Déployer sur Vercel
1. Va sur **https://vercel.com** → Crée un compte (avec GitHub)
2. Clique **"Add New Project"**
3. Sélectionne ton repository `rofi-website`
4. Clique **"Configure Project"** → Ajoute les variables d'environnement :
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_WHATSAPP`
   - `NEXT_PUBLIC_SITE_URL`
5. Clique **"Deploy"**
6. ⏳ Attends ~3 minutes → ton site est en ligne ! 🎉

**URL de ton site** : `https://rofi-website.vercel.app` (ou personnalisé)

---

## ÉTAPE 7 — Utiliser l'interface d'administration

1. Va sur `https://ton-site.vercel.app/admin`
2. Connecte-toi avec ton email + mot de passe Supabase
3. **Tableau de bord** → Vue d'ensemble des statistiques
4. **Produits** → Ajouter/modifier/supprimer des produits
5. **Catégories** → Gérer les catégories
6. **Galerie** → Ajouter des photos de réalisations
7. **Témoignages** → Valider/ajouter des avis clients
8. **Messages** → Lire et répondre aux messages du formulaire de contact

---

## ❓ Problèmes fréquents

| Problème | Solution |
|---|---|
| `npm: command not found` | Réinstaller Node.js depuis nodejs.org |
| Page blanche | Vérifier `.env.local` (clés Supabase correctes ?) |
| Images qui ne s'affichent pas | Vérifier que le bucket `rofi-images` est public |
| Connexion admin impossible | Recréer l'utilisateur dans Supabase → Authentication |
| Erreur 500 | Vérifier la console (F12 dans le navigateur) |

---

## 📞 Support

En cas de problème, contactez votre développeur via WhatsApp.
