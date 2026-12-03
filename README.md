# Me

App perso de Theo pour garder le cap : journée, clients, focus anti-distraction, idées, lecture immersive.
Reconstruite à partir de `cap.zip` (projet « Cap »). Toutes les données restent sur le téléphone.

Elle existe en deux versions, à partir du même code :
- **App iPhone native** (Capacitor) : vraies notifications, vibrations, plein écran, hors-ligne. ← à utiliser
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

## Ce que fait l'app
- **Jour** : blocs de la journée, priorité, progression ; fiches « verre dépoli » avec chiffres qui comptent.
- **Clients** : tâches cochables et règles par client.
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
- **5 thèmes** de fond, vibrations, barre d'état assortie.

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
- `app_src.html` (HTML + CSS) et `me_app.js` (logique) sont les sources.
- `python3 build.py` produit `index.html` (web) et `www/index.html` (app iPhone, avec le runtime Capacitor intégré).
- `python3 gen_icons.py .` régénère les icônes web, l'icône iOS 1024 et l'écran de lancement.
- `npx cap sync ios` copie `www/` dans `ios/` (CocoaPods/Xcode requis : c'est fait par GitHub Actions).
- Compilation cloud : `.github/workflows/ios-build.yml` (Mac GitHub, IPA non signée → Releases).
- Code natif ajouté : `ios/App/App/AppDelegate.swift` (`MeSigning`) lit la date d'expiration de la signature.
