# 🔴 À LIRE EN PREMIER — Configuration requise

## Le site affiche une erreur ? Voici pourquoi et comment résoudre.

---

## PROBLÈME 1 : "supabaseUrl is required" ou page blanche

**Cause :** Le fichier `.env.local` n'est pas encore configuré.

**Solution en 3 étapes :**

### Étape A — Créer le fichier .env.local
Dans le dossier `rofi-website`, crée un fichier nommé exactement `.env.local`
(avec le point devant, sans extension).

**Windows :** Ouvre Notepad, Fichier → Enregistrer sous → nomme-le `.env.local`
(dans la liste déroulante "Type", choisis "Tous les fichiers")

### Étape B — Coller ce contenu dans .env.local

```
NEXT_PUBLIC_SUPABASE_URL=https://TON-URL-ICI.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=ta-cle-anon-ici
NEXT_PUBLIC_WHATSAPP=22870101297
NEXT_PUBLIC_SITE_URL=https://rofi.vercel.app
```

### Étape C — Remplir avec tes vraies valeurs Supabase
1. Va sur https://supabase.com → ouvre ton projet
2. Clique sur **Settings** (roue dentée, menu gauche)
3. Clique sur **API**
4. Copie :
   - **Project URL** → colle après `NEXT_PUBLIC_SUPABASE_URL=`
   - **anon public** (sous "Project API Keys") → colle après `NEXT_PUBLIC_SUPABASE_ANON_KEY=`

### Étape D — Redémarrer le serveur
```bash
# Arrêter avec Ctrl+C puis relancer :
npm run dev
```

---

## PROBLÈME 2 : Erreur "ENOTFOUND xxxxxxxx.supabase.co"

Même cause que le problème 1. Ton `.env.local` contient encore les valeurs
d'exemple (`XXXXXXXXXXXXXXXX`). Refais les étapes A à D ci-dessus.

---

## PROBLÈME 3 : Page Contact → erreur 500

✅ Corrigé dans cette version. Aucune action nécessaire.

---

## ✅ Comment savoir si c'est bien configuré ?

Quand tu lances `npm run dev`, le terminal doit afficher :
```
✓ Ready in 2.7s
GET / 200
```
Sans aucune ligne rouge commençant par `⨯`.

