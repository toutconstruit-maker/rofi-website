-- ================================================
-- BASE DE DONNÉES ROFI - Script SQL Supabase
-- ================================================
-- Copier et coller ce script dans :
-- Supabase → SQL Editor → New query → Run
-- ================================================

-- Active l'extension UUID (déjà activée par défaut sur Supabase)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- TABLE 1 : CATÉGORIES
-- ============================================
CREATE TABLE IF NOT EXISTS categories (
  id          UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  nom         TEXT NOT NULL,
  slug        TEXT NOT NULL UNIQUE,        -- Ex: "sacs-femme"
  description TEXT,
  image_url   TEXT,
  ordre       INTEGER DEFAULT 0,           -- Ordre d'affichage
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Données initiales des catégories RoFi
INSERT INTO categories (nom, slug, ordre) VALUES
  ('Sacs Femme',       'sacs-femme',    1),
  ('Sacs Homme',       'sacs-homme',    2),
  ('Chaussures Femme', 'chaussures-f',  3),
  ('Chaussures Homme', 'chaussures-h',  4),
  ('Portefeuilles',    'portefeuilles', 5),
  ('Ceintures',        'ceintures',     6),
  ('Chapeaux / Hats',  'chapeaux',      7),
  ('Accessoires',      'accessoires',   8);

-- ============================================
-- TABLE 2 : PRODUITS
-- ============================================
CREATE TABLE IF NOT EXISTS produits (
  id          UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  nom         TEXT NOT NULL,
  slug        TEXT,
  description TEXT,
  prix        NUMERIC(10, 0),              -- Prix en FCFA (sans décimales)
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  images      TEXT[] DEFAULT '{}',         -- Tableau d'URLs d'images
  est_phare   BOOLEAN DEFAULT FALSE,       -- Mis en avant sur l'accueil ?
  en_stock    BOOLEAN DEFAULT TRUE,        -- En stock ?
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- TABLE 3 : GALERIE
-- ============================================
CREATE TABLE IF NOT EXISTS galerie (
  id          UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  titre       TEXT,
  description TEXT,
  image_url   TEXT NOT NULL,
  type        TEXT DEFAULT 'realisation'   -- 'realisation' | 'avant_apres' | 'sur_mesure'
              CHECK (type IN ('realisation', 'avant_apres', 'sur_mesure')),
  ordre       INTEGER DEFAULT 0,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- TABLE 4 : TÉMOIGNAGES
-- ============================================
CREATE TABLE IF NOT EXISTS temoignages (
  id          UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  nom_client  TEXT NOT NULL,
  contenu     TEXT NOT NULL,
  note        INTEGER DEFAULT 5 CHECK (note >= 1 AND note <= 5),
  photo_url   TEXT,
  est_valide  BOOLEAN DEFAULT TRUE,        -- Validé par l'admin ?
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Témoignages de démonstration
INSERT INTO temoignages (nom_client, contenu, note, est_valide) VALUES
  ('Akosua M.',  'Qualité exceptionnelle ! Mon sac est magnifique, très bien cousu. Je recommande vivement RoFi.', 5, TRUE),
  ('Kodjo A.',   'Ma ceinture sur mesure est parfaite. Le service est rapide et professionnel. Merci RoFi !',       5, TRUE),
  ('Ewoenam S.', 'Mes chaussures personnalisées sont exactement comme je les voulais. Un vrai artisanat de qualité.', 5, TRUE);

-- ============================================
-- TABLE 5 : MESSAGES DE CONTACT
-- ============================================
CREATE TABLE IF NOT EXISTS messages (
  id         UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  nom        TEXT NOT NULL,
  email      TEXT,
  telephone  TEXT,
  sujet      TEXT,
  contenu    TEXT NOT NULL,
  est_lu     BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- TABLE 6 : PARAMÈTRES DU SITE
-- ============================================
CREATE TABLE IF NOT EXISTS parametres (
  id         UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  cle        TEXT NOT NULL UNIQUE,         -- Identifiant unique du paramètre
  valeur     TEXT,                         -- Valeur du paramètre
  type       TEXT DEFAULT 'text',          -- 'text' | 'image' | 'url'
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Paramètres par défaut du site RoFi
INSERT INTO parametres (cle, valeur, type) VALUES
  ('whatsapp',          '22870101297',                    'text'),
  ('telephone',         '+228 70 10 12 97',               'text'),
  ('email',             'contact@rofi.tg',                'text'),
  ('adresse',           'Lomé, Togo',                     'text'),
  ('instagram',         'https://instagram.com/rofi_tg',  'url'),
  ('facebook',          'https://facebook.com/rofi.tg',   'url'),
  ('banniere_titre',    'L''art du cuir, à votre image',  'text'),
  ('banniere_sous_titre', 'Sacs, chaussures, chapeaux et accessoires en cuir fabriqués à la main avec passion.', 'text');

-- ============================================
-- SÉCURITÉ : Row Level Security (RLS)
-- ============================================
-- Active la sécurité ligne par ligne sur chaque table

ALTER TABLE categories  ENABLE ROW LEVEL SECURITY;
ALTER TABLE produits    ENABLE ROW LEVEL SECURITY;
ALTER TABLE galerie     ENABLE ROW LEVEL SECURITY;
ALTER TABLE temoignages ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages    ENABLE ROW LEVEL SECURITY;
ALTER TABLE parametres  ENABLE ROW LEVEL SECURITY;

-- Lecture publique (tout le monde peut voir le contenu du site)
CREATE POLICY "Lecture publique categories"  ON categories  FOR SELECT USING (TRUE);
CREATE POLICY "Lecture publique produits"    ON produits    FOR SELECT USING (TRUE);
CREATE POLICY "Lecture publique galerie"     ON galerie     FOR SELECT USING (TRUE);
CREATE POLICY "Lecture publique temoignages" ON temoignages FOR SELECT USING (est_valide = TRUE);
CREATE POLICY "Lecture publique parametres"  ON parametres  FOR SELECT USING (TRUE);

-- Insertion publique des messages (formulaire de contact)
CREATE POLICY "Insertion messages publique"  ON messages    FOR INSERT WITH CHECK (TRUE);

-- Lecture des messages réservée aux utilisateurs connectés (admin)
CREATE POLICY "Lecture messages admin"       ON messages    FOR SELECT USING (auth.role() = 'authenticated');

-- Modification/suppression réservées aux admins connectés
CREATE POLICY "Admin categories"   ON categories  FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin produits"     ON produits    FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin galerie"      ON galerie     FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin temoignages"  ON temoignages FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin parametres"   ON parametres  FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin messages del" ON messages    FOR DELETE USING (auth.role() = 'authenticated');
CREATE POLICY "Admin messages upd" ON messages    FOR UPDATE USING (auth.role() = 'authenticated');

-- ============================================
-- STORAGE : Bucket pour les images
-- ============================================
-- À créer manuellement dans Supabase → Storage → New bucket
-- Nom du bucket : rofi-images
-- Accès public : OUI (cocher "Public bucket")
