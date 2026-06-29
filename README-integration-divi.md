# Automobile Visétoise — V2 moderne

Maquette HTML/CSS responsive (6 pages) prête à intégrer dans **WordPress + Divi**.

## Contenu du dossier

```
autovise-v2/
├── index.html          → Accueil
├── occasions.html      → Occasions (avec filtres visuels)
├── services.html       → Entretien & services
├── carrosserie.html    → Carrosserie & Car-wash CARVISA
├── equipe.html         → Équipe & histoire
├── contact.html        → Contact (2 sites, formulaire, carte Google)
└── assets/
    ├── css/style.css   → tout le design (couleurs/typo centralisées)
    └── js/main.js      → header sticky, menu mobile, animations
```

Pour prévisualiser : double-cliquez sur `index.html`.

## Personnaliser rapidement

- **Couleurs / typo** : tout est en variables CSS en haut de `assets/css/style.css` (`:root { --green: ... }`).
- **Photos** : les images pointent vers Unsplash (placeholders). Remplacez les `src="https://images.unsplash.com/..."` par vos vraies photos (showroom, atelier, véhicules, équipe).
- **Occasions** : les véhicules sont des exemples. À remplacer par le vrai stock (ou à brancher sur un plugin de catalogue auto).
- **Horaires** : à compléter sur `contact.html` (marqués « à confirmer »).
- **Logo** : le bloc `AV` (`.brand__mark`) peut être remplacé par une vraie image `<img>`.

## Intégration dans Divi (3 options)

### Option A — la plus rapide : modules « Code »
1. Dans WordPress : **Divi → Theme Builder** pour créer un **en-tête global** et un **pied de page global** (reprenez le `<header>` et le `<footer>` du HTML).
2. Pour chaque page, créez une page Divi vierge → ajoutez un module **Code** par grande section (`<section>...</section>`), collez le HTML.
3. Chargez le CSS : **Divi → Options du thème → Intégration / CSS personnalisé**, ou un plugin type *Code Snippets*. Collez le contenu de `style.css`.
4. Le JS (`main.js`) : ajoutez-le dans **Intégration → corps `</body>`** (entouré de `<script>...</script>`), ou via *Code Snippets*.

### Option B — reconstruire en modules Divi natifs (plus éditable)
Utilisez la maquette comme référence visuelle et recréez les sections avec les modules Divi équivalents :
- Hero → section pleine largeur + module **Slider** ou **Fullwidth Header**
- Cartes services → **Blurb** dans des colonnes
- Occasions → **Blog**/**Portfolio** ou un plugin catalogue
- Témoignages/stats → **Number Counter**
- Contact → module **Formulaire de contact** + **Carte Google**
Reportez les couleurs (`#4ba82e`, `#0e1a14`…) dans les réglages Divi.

### Option C — hébergement statique
Le site fonctionne tel quel sans WordPress (hébergement statique : Netlify, OVH, etc.). Utile pour validation avant intégration.

## À brancher côté WordPress
- **Formulaire de contact** : remplacez le `onsubmit` de démo par un vrai module (Divi Contact Form, WPForms, Contact Form 7).
- **Carte** : l'iframe Google Maps fonctionne déjà ; ajustez l'adresse si besoin.
- **SEO** : les `<title>` et `<meta description>` sont déjà rédigés par page.

## Notes
- Couleur verte = clin d'œil à Škoda. Vérifiez les règles de charte du réseau Škoda avant mise en ligne officielle.
- Contenu factuel (adresses, téléphones, TVA, historique) repris du site existant — à revalider avant publication.
