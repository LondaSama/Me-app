# Me

App perso de Theo pour garder le cap : journée, clients, focus anti-distraction, idées, lecture immersive.
Reconstruite à partir de `cap.zip` (projet « Cap »). Tes données restent sur tes appareils : la synchro entre
l'iPhone et le Mac est chiffrée de bout en bout.

Elle existe en trois versions, à partir du même code :
- **App iPhone native** (Capacitor) : vraies notifications, vibrations, plein écran, hors-ligne.
- **App Mac native** (Swift + WebKit) : grande fenêtre avec barre latérale, menus et raccourcis, compte à rebours
  du focus dans la barre des menus, synchronisée avec l'iPhone.
- **Version web / PWA** : la même app dans Safari (dépannage, aperçu).

---

## Installer l'app sur l'iPhone (gratuit, sans Xcode)

Le Mac n'a pas besoin de Xcode : l'app est compilée dans le cloud par GitHub, puis **Sideloadly** la signe avec ton Apple ID gratuit et l'installe par câble.

1. **Télécharge `Me.ipa`** : https://github.com/LondaSama/Me-app/releases/latest → fichier `Me.ipa`.
2. **Installe Sideloadly** sur le Mac : https://sideloadly.io (version macOS).
3. **Branche l'iPhone** au Mac avec un câble, déverrouille-le et touche « Se fier à cet ordinateur ».
4. Ouvre Sideloadly, **glisse `Me.ipa`** dans la fenêtre, choisis ton iPhone, tape **ton Apple ID**, clique **Start**.
   Saisis le mot de passe et le code de double authentification quand Apple les demande (ils vont à Apple, pas dans le code de l'app).
   Tu peux utiliser un Apple ID secondaire si tu préfères.
5. Sur l'iPhone : **Réglages › Confidentialité et sécurité › Mode développeur** → active-le, redémarre, confirme.
6. **Réglages › Général › VPN et gestion de l'appareil** → ton Apple ID → **Faire confiance**.
7. Ouvre **Me** → autorise les notifications.

### Tous les 7 jours
Avec un Apple ID gratuit, la signature dure **7 jours**. Ensuite l'app ne s'ouvre plus tant qu'elle n'est pas re-signée.
- Me te prévient **la veille** (et 3 h avant), et affiche le compte à rebours dans **Moi › Ton app iPhone**.
- Pour prolonger : refais l'étape 4 (même `Me.ipa` ou une plus récente). **Tes données sont conservées.**
- Limites Apple ID gratuit : 3 apps installées ainsi au maximum, 10 identifiants d'app par semaine.

### Mettre à jour l'app
Chaque modification poussée sur `main` relance la compilation (onglet **Actions** du dépôt, ~10 min) et publie une nouvelle `Me.ipa` dans **Releases**. Réinstalle-la avec Sideloadly : les données restent.

---

## L'app Mac

### Installer ou mettre à jour
Il suffit des outils de ligne de commande d'Apple (`xcode-select --install`), pas de Xcode. Dans le Terminal :

```bash
cd ~/Desktop/Me && ./mac/build.sh --install
```

Le script compile l'app (Intel + Apple Silicon), l'installe dans **Applications** et la relance. Si Me était
ouverte, elle se ferme proprement avant : **tes données sont gardées**. macOS 13 ou plus récent.

### Ce qu'elle ajoute
- **Fenêtre façon Notion** : barre latérale jusqu'en haut avec les boutons de fenêtre intégrés, fil d'Ariane
  et état de la synchro en haut, fiches en fenêtres centrées. La bande du haut déplace la fenêtre (double-clic :
  ton réglage macOS). Fenêtre étroite : la barre latérale se réduit aux icônes.
- **Barre des menus** : l'icône de Me affiche le compte à rebours du focus (même fenêtre fermée), l'état de la
  synchro et « Synchroniser maintenant ». Me reste active quand tu fermes la fenêtre (⌘Q pour quitter).
- **Raccourcis** : ⌘1 à ⌘7 (Jour, Clients, Focus, Idées, Lecture, Moi, Synchro), ⌘N nouvelle idée,
  ⇧⌘N nouveau client, ⇧⌘F démarrer un focus, ⌘R synchroniser, Échap ferme une fiche ou le lecteur.
- **Notifications du Mac** : rappel du matin, fin de focus, et la veille de l'expiration de l'app iPhone
  (c'est le Mac qui la renouvelle avec Sideloadly).
- **Ouvrir Me à la connexion** : dans Synchro.
- Données : `~/Library/Application Support/Me/donnees.json`, une sauvegarde par jour dans `Sauvegardes/`
  (14 jours gardés) et un journal de fonctionnement dans `journal.txt`.

## Synchro iPhone ↔ Mac

### Jumeler (une seule fois)
1. Sur le Mac, ouvre **Me › Synchro** (⌘7) : un QR code s'affiche.
2. Sur l'iPhone, ouvre l'**appareil photo**, vise le QR code, touche **« Ouvrir dans Me »**.
3. Au premier échange, iOS demande l'accès au **réseau local** : touche **Autoriser**.

Le QR code contient la clé de chiffrement : ne le partage pas. Sans appareil photo, « Copier le lien » sur le
Mac puis, sur l'iPhone, **Moi › Synchronisation › Coller un lien de jumelage**.

### Comment ça se synchronise
- **Wi-Fi local** : quand l'iPhone et le Mac sont sur le même réseau, l'iPhone se synchronise à chaque ouverture
  de Me, après chaque modification et toutes les 45 s. Il parle directement à l'app Mac (port 47470) : rien ne
  passe par Internet. L'app Mac doit être ouverte (la fenêtre peut être fermée).
- **Cloud (optionnel, gratuit)** : pour synchroniser partout, même en 4G. Sur le Mac, **Synchro › Cloud** :
  crée un projet sur supabase.com, colle le script (bouton « Copier le script ») dans **SQL Editor › Run**,
  puis colle l'**URL du projet** et la clé **publishable** (ou *anon*) dans Me. Jamais la clé secrète.
  L'iPhone reçoit le réglage à la synchro Wi-Fi suivante (ou en re-scannant le QR code).
- **Chiffrement de bout en bout** (AES-GCM 256 bits) : le réseau et Supabase ne voient qu'un bloc illisible.
- **Fusion sans perte** : chaque client, tâche, idée, livre ou réglage garde sa date de modification ; la plus
  récente l'emporte, élément par élément. Les minutes de focus et de lecture de chaque appareil s'additionnent.
- Un Mac tout neuf (listes d'exemple sans ajout ni suppression) **reprend les listes de l'iPhone** au premier
  jumelage, sans doublons. Le **thème** (Clair, Sombre ou Système) reste propre à chaque appareil.

---

## Ce que fait l'app
- **Aujourd'hui** : blocs de la journée (« Nouveau bloc » pour en ajouter), progression, série, et le prochain bloc
  à lancer en focus d'un clic.
- **Clients** : tâches cochables, règles et priorité (un clic sur la propriété) ; vue en tableau sur le Mac.
- **Focus** : minuteur plein écran anti-distraction, parking à distractions, « Décompose une tâche ».
  Le minuteur reste juste même si l'iPhone se verrouille ; une notification annonce la fin.
  Le temps de focus est réellement suivi (par jour, semaine, série).
- **Lecture immersive** (livres et articles) : texte plein écran, typographie soignée (serif, césure, lettrine),
  thèmes Nuit / Sépia / Papier, taille réglable, position mémorisée. Seuls restent **deux boutons en verre flou** :
  sortir (ou glisser depuis le bord gauche) et l'**assistant** (garder un passage sélectionné dans ton carnet,
  résumé express, temps restant). Un toucher sur le texte affiche le titre, la progression et le bouton Aa.
- **Articles** : dans Idées, ajoute un lien de type « À lire » (ou colle le texte). Dans l'app iPhone, Me récupère
  l'article, le nettoie et le garde pour le lire hors-ligne.
- **Notifications** : rappel du matin (heure réglable), fin de focus, expiration de la signature.
- **Design façon Notion**, épuré pour mettre de l'ordre dans ses idées : pages avec icône emoji, propriétés,
  listes et encadrés sobres, étiquettes aux couleurs Notion, icônes au trait, police du système.
- Thèmes **Clair**, **Sombre** ou **Système** (suit l'iPhone ou le Mac), vibrations, barre d'état assortie.

## Limites réelles d'iOS
- **Bloquer tes autres apps / lire le Temps d'écran du système** : réservé aux apps qui ont l'autorisation
  Apple « Family Controls » (compte développeur payant + demande spéciale à Apple). Pour bloquer des apps :
  **Réglages › Temps d'écran › Limites d'apps**. Me t'aide à te concentrer, il ne verrouille pas iOS.
- Les livres affichent pour l'instant un texte d'exemple : l'import de tes propres livres (EPUB) est la prochaine étape.
- L'assistant ne répond pas encore aux questions (branchement à Claude prévu).

---

## Version web (PWA)
Le dossier est un site statique. En ligne (HTTPS), Safari › Partager › « Sur l'écran d'accueil ».
Aperçu déjà publié : https://claude.ai/artifact/1XM4m5CPE6qp3V6LpUZM3R

## Développement
- `app_src.html` (HTML + CSS), `me_app.js` (logique) et `me_sync.js` (synchro, chiffrement) sont les sources.
- `python3 build.py` produit `index.html` (web), `www/index.html` (app iPhone, avec le runtime Capacitor intégré)
  et `mac/web/index.html` (app Mac).
- `node tests/sync_test.js` : tests du moteur de synchro (fusion, conflits, chiffrement, Wi-Fi local, cloud).
- `mac/` : app Mac (Swift : fenêtre WebKit plein cadre façon Notion — `Chrome.swift` —, serveur Wi-Fi local,
  barre des menus, notifications) ; `./mac/build.sh`.
- `supabase/me_sync.sql` : table et fonctions du cloud (copiées par le bouton « Copier le script » de l'app).
- `python3 gen_icons.py .` régénère les icônes web, l'icône iOS 1024 et l'écran de lancement ;
  `python3 gen_icons.py --mac` régénère l'icône de l'app Mac.
- `npx cap sync ios` copie `www/` dans `ios/` (CocoaPods/Xcode requis : c'est fait par GitHub Actions).
- Compilation cloud : `.github/workflows/ios-build.yml` (Mac GitHub, IPA non signée → Releases).
- Code natif ajouté : `ios/App/App/AppDelegate.swift` (`MeSigning`) lit la date d'expiration de la signature.
