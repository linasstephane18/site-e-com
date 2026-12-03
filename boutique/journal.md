# Journal — zoomieskids

Site : https://zoomieskids.shop (WordPress + WooCommerce chez Hostinger)
Contact boutique : zoomiezkids@gmail.com

## État au 3 décembre 2026

**Le site est installé et testé.**
- Il est encore en mode « Bientôt disponible » : invisible pour les visiteurs non connectés.
- Le mettre en ligne est la décision de la cliente : WooCommerce → Réglages → Visibilité du site → En ligne.

| Sujet | État |
|---|---|
| Thème | `zoomieskids` 1.0.1 (dossier `theme/zoomieskids`) |
| Pages | Accueil, À propos, Contact, Mentions légales, Livraison et retours, CGV, Confidentialité, Panier, Commande, Mon compte |
| Catégories | Bébé, Enfants |
| Produits | Cubes magnétiques (59 €), Mini briques, Kit mortier, Siège de bain, Culottes d'apprentissage, Biberon (39 €) |
| Prix | TTC, identiques pour tous les pays |
| TVA | 20 %, calculée sur l'adresse de la boutique (France) pour toutes les commandes |
| Livraison | Forfait 4,90 € TTC, **toujours payante** (livraison offerte désactivée, choix de la cliente) |
| Pays | Vente à tous les pays ; zone de livraison « France » étendue à l'Europe par la cliente |
| Paiement | Stripe (carte + Link) en mode réel, puis virement bancaire |
| WooPayments | Désactivé (doublon de Stripe) |
| Formulaire de contact | Contact Form 7 → zoomiezkids@gmail.com |

## Reste à faire par la cliente

1. **Stripe** : terminer l'activation du compte sur dashboard.stripe.com.
   - Pour l'instant, la commande affiche « You do not have the capabilities required for payment method transfers ».
   - L'erreur disparaîtra quand Stripe aura validé le compte.
2. **Virement** : renseigner l'IBAN dans WooCommerce → Réglages → Paiements → Virement bancaire.
3. **Prix et photos** : mettre les vrais prix et ses photos dans WooCommerce → Produits.
4. **Pages légales** : compléter les mentions « [À compléter] » (Mentions légales, CGV, Confidentialité).
5. **Mise en ligne**, quand tout est prêt.

## Après validation de Stripe (à faire avec Claude)

- Vérifier la page de commande : le champ carte doit s'afficher.
- Passer une commande réelle de test, puis la rembourser.

## Accès de Claude au site

- Claude agit sur le site par l'extension **Novamira** (version 2.0.0).
- Le dossier d'accès est stocké hors du dépôt, et aucun secret n'est dans ce dépôt.
- Novamira 2 demande une fiche de relecture pour chaque appel. `scripts/wp.sh` la fournit avec les variables suivantes :

  ```bash
  ACCES=… RESUME='phrase claire' ATTENTION=0..10 DEMANDE=code scripts/wp.sh novamira/execute-php '{"code":"…"}'
  ```

- Certaines lectures peuvent attendre l'accord de la cliente dans WordPress → Novamira → Activité IA.
- Si Novamira répond « AI Abilities are disabled », il faut réactiver l'accès IA dans les réglages de Novamira.

## Contenu du dossier `boutique/`

| Dossier ou fichier | Contenu |
|---|---|
| `plan.md` | Plan de départ. |
| `deploiement.json` | Description complète de la boutique, rejouable avec `scripts/boutique.php`. |
| `contenus/` | Pages en blocs WordPress. `_generer.py` régénère l'accueil, À propos et Contact. |
| `theme/zoomieskids/` | Thème WordPress installé sur le site. |
| `site/` | Maquette HTML validée de l'accueil. |
| `reference/` | Inspirations. Le sous-dossier `envois-client/` contient les images envoyées par la cliente. |
| `captures/` | Captures de l'atelier local. Le sous-dossier `en-ligne/` contient celles du site réel. |
| `resultats/installation-production.json` | Compte rendu de l'installation sur zoomieskids.shop (identifiants des médias, avertissements). |
| `outils/` | Scripts de vérification Playwright (captures, menu mobile, commande test, page de paiement) et lectures d'état Novamira. |
