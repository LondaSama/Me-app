# Point stable — à ne pas dégrader

**Tag git :** `stable-2026-12-12-build37` (commit `54ecaf5`, release GitHub `build-37`)
Version confirmée OK par Theo le 12/12/2026.

## Revenir à cette version si une modif casse quelque chose

```bash
cd /Users/7maksacodpc/Desktop/Me
git checkout stable-2026-12-12-build37 -- .   # récupère tous les fichiers de ce point
# ou, pour tout remettre exactement :
git reset --hard stable-2026-12-12-build37
```

Le `.ipa` correspondant : release `build-37` sur GitHub (LondaSama/Me-app).

## Fonctions validées — NE PAS supprimer les boutons ni les données associées

- **Livres / Lecture**
  - Import de livre (PDF) — le livre est enregistré AVANT le stockage du PDF (ne jamais réinverser).
  - Lecteur **Livre** (texte + illustrations intégrées, se synchronise) ET lecteur **PDF** (bascule via Aa).
  - PDF servi du Mac à l'iPhone sur le Wi-Fi local (serveur port 47470, `/me/pdf/<id>`), mis en cache sur l'iPhone.
  - Carnet (passages sauvegardés), bouton Carte (chapitres + aller à la page).
- **Synchro**
  - Fusion sans perte : l'« adoption » (appareil neuf) n'efface JAMAIS une donnée réellement créée localement. Un livre/idée ajouté sur l'iPhone survit à la synchro.
  - Flux News : toujours conserver les sources lors d'une mise à jour (règle permanente).
- **Autres écrans** : Accueil, Planning, Focus (+ fenêtre flottante Pip sur Mac), Tournages, Idées (kanban sans encadré), News, Clients, Matrice (Urgent/Important/Anticiper/Peaufiner).

## Règle de travail

Avant toute modif : reproduire le problème, corriger le strict nécessaire, tester (build Mac + test Node pour la synchro), puis ne retirer un bouton/une donnée QUE si Theo le demande explicitement.
