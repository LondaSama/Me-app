# Me

App perso installable sur iPhone (PWA), reconstruite à partir de `cap.zip` (projet « Cap »).
Design reproduit à l'identique depuis `prototype/index.html` ; données réelles de Theo ; tout est fonctionnel et persistant (localStorage, sur l'appareil).

## Ouvrir / installer MAINTENANT (le plus simple)
1. Sur l'iPhone, ouvre dans **Safari** : https://claude.ai/artifact/1XM4m5CPE6qp3V6LpUZM3R
2. Bouton **Partager** → **« Sur l'écran d'accueil »** → **Ajouter**.
3. Lance **Me** depuis l'écran d'accueil.

> Cet hébergement (artifact) marche tout de suite comme app web. Pour un **plein écran 100 % sans barre Safari** (vraie PWA autonome), déploie le dossier sur un hébergeur statique — voir plus bas.

## Déploiement « propre » (Netlify / Vercel — recommandé par la SPEC)
Le dossier `Me/` est un site statique complet (aucune dépendance, aucun build).
- **Netlify (drag & drop)** : va sur app.netlify.com → *Add new site* → *Deploy manually* → glisse le dossier `Me/`.
- **Vercel** : `vercel` dans le dossier, ou importe-le depuis GitHub.
- **Local** : `python3 -m http.server` puis ouvre `http://localhost:8000`.
Une fois en ligne (HTTPS), Safari → Partager → Sur l'écran d'accueil = app plein écran avec icône, hors-ligne (service worker).

## Ce qui marche (honnête)
- 5 onglets : **Jour / Clients / Focus / Idées / Moi**, + **Bibliothèque** et **Lecteur**.
- Fiches **« blur »** (verre dépoli, ressort, chiffres qui comptent) — l'interaction signature.
- **5 thèmes de fond** (Encre/Ardoise/Chaude/Forêt/Clair), persistés, `theme-color` suivi.
- **Focus** : minuteur + **mode anti-distraction plein écran** (verrouille l'écran sur l'essentiel, parking à distractions), suivi du **temps de focus**.
- **Décompose une tâche** : génère des étapes (montage / réseaux / tournage / générique) avec *pourquoi*, durée, premier geste de 2 min, « je suis bloqué » → micro-gestes, démarrer en focus.
- **Idées** (ajout lien/note), **Clients** (tâches cochables, règles), **Lecture** (progression, taille de texte, carnet de concepts), **profil & réglages** éditables.
- **Notifications** locales (rappel du matin, fin de focus) — fiables surtout app ouverte.
- Tout est **sauvegardé sur l'appareil** (localStorage). Hors-ligne OK une fois installée.

## Limites réelles d'iOS (ce qu'aucune app web ne peut faire)
- **Bloquer tes *autres* applications** et **lire le Temps d'écran du système** : impossible depuis le web.
  Ça exige une **app native** (Swift) avec l'entitlement Apple **Family Controls / Screen Time**, signée dans **Xcode** sur un iPhone branché. Xcode n'est pas installé sur ce Mac, et ça demanderait ton compte Apple + ton téléphone en main.
  → Me t'aide à rester concentré (mode focus), mais ne verrouille pas iOS. Le blocage système se fait dans **Réglages → Temps d'écran** d'Apple.

## Prochaine étape (optionnelle) prévue par la SPEC
Brancher **Supabase** (compte e-mail, synchro multi-appareils, import PDF des livres, récupération des couvertures de Reels côté serveur) et l'**assistant de lecture** via l'API Claude. Le modèle de données est dans `cap/data/model.md` du zip d'origine.

## Fichiers
- `index.html` — l'app complète (police Clash Display intégrée, construite par `build.py`).
- `app_src.html` + `me_app.js` — sources éditables (puis `python3 build.py` régénère `index.html`).
- `manifest.webmanifest`, `sw.js`, `icon-*.png` — PWA.
- `gen_icons.py`, `build.py` — génération icônes + assemblage.
