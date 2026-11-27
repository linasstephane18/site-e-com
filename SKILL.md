---
name: claude-to-woocommerce
description: Construit une boutique WooCommerce sur mesure et l'installe sur le WordPress du client : maquette HTML locale, pages marchandes dessinées dans un WordPress local (l'atelier), thème bloc 100 % éditable (catalogue en un seul template, fiche produit, panier, commande, Mon compte ; couleurs, polices, logo et favicon dans Styles), puis déploiement via Novamira et recette. Déclenche cette compétence dès qu'il s'agit de créer, refondre ou moderniser une boutique en ligne, un site e-commerce ou WooCommerce, de vendre des produits sur WordPress, ou de dessiner un catalogue, une fiche produit, un panier ou un tunnel de commande — même sans le mot « thème » — et quand il est question de remplacer Storefront, Astra, Elementor ou un thème WooCommerce du commerce. Se déclenche immédiatement quand un message commence par « Détail de la boutique : » avec une image et un connecteur .mcpb joints : ce brief suffit, tout le reste est décidé par la compétence. Pour un site vitrine sans vente en ligne, c'est claude-to-wordpress.
---

# Claude to WooCommerce

## Pourquoi cette méthode existe

Un agent produit un design médiocre quand sa boucle de retour est lente. Écrire la mise en page directement dans WordPress impose une boucle de trois à cinq minutes par itération. En local, la même boucle prend cinq secondes. La qualité d'un design est à peu près proportionnelle au nombre d'itérations.

Une boutique ajoute une difficulté que le site vitrine n'a pas : **une partie des pages ne nous appartient pas.** Le catalogue, la fiche produit, le panier, la commande et Mon compte sont générés par WooCommerce — son HTML, ses blocs, son JavaScript. Dessiner ces pages librement puis « convertir » ne marche pas : le panier et la commande sont rendus en React par WooCommerce, aucune maquette libre ne s'y reproduit au pixel près.

D'où la pièce centrale de cette méthode : **l'atelier**, un vrai WordPress + WooCommerce qui tourne en local (WordPress Playground), avec le thème du projet monté dedans. On y dessine les pages marchandes sur le DOM réel, avec la même boucle de cinq secondes. Et on y joue tout le déploiement à blanc avant de toucher au site du client.

La seconde moitié du principe ne change pas : le site doit rester modifiable par quelqu'un qui n'écrit pas de code — ses contenus, ses produits, **et ses couleurs, ses polices, son logo, son favicon, son en-tête et son pied de page**.

> **En une ligne :** le design vit dans des fichiers, les produits vivent dans WooCommerce, et tout ce qui est global se règle dans Styles.

Cette version a été rodée de bout en bout sur une boutique réelle — de la maquette à la commande de recette sur un hébergement Hostinger (WordPress 7.1, WooCommerce 11.1.2). Chaque piège rencontré est corrigé dans les scripts ou le squelette, et consigné dans `references/pieges.md`.

## Deux familles de pages

| Famille | Pages | Qui possède la structure | Où elles se dessinent |
|---|---|---|---|
| **Vitrine** | Accueil + les pages listées au brief (À propos, Notre histoire, Contact…), pages légales | Nous | En HTML local, librement (phases 2, 3a) |
| **Marchandes** | Catalogue (boutique, catégories, étiquettes, attributs), recherche, fiche produit, mini-panier, panier, commande, confirmation, Mon compte | WooCommerce | Dans l'atelier, sur le vrai DOM (phase 3b) |

**Le brief ne liste que les pages vitrine.** Les pages marchandes et les trames légales sont produites d'office, quoi qu'il arrive — elles ne se demandent pas et ne se discutent pas.

Les règles 0 et 0′ s'appliquent aux pages vitrine exactement comme dans la méthode vitrine. Les pages marchandes ont leur propre règle, la 0″. La règle de sobriété et « s'inspirer, jamais décalquer » valent pour toutes.

## La règle 0

> **Règle 0 — Dessiner la phase 2 comme si la phase 4 n'existait pas.**
>
> Aucune contrainte de conversion n'entre dans la maquette. « Pas de `core/html` », « blocs natifs », « éditable par le client » sont des problèmes de phase 4. Les anticiper en phase 2 fait disparaître, une par une et sans qu'on s'en aperçoive, la profondeur, les superpositions, les débordements, l'objet central. Le résultat se convertit parfaitement et ne plaît à personne.
>
> Si un composant s'avère trop riche à convertir, c'est un arbitrage de phase 4, pris devant un design fini et, s'il le faut, devant le client. Jamais un renoncement de phase 2.

Elle ne produit pas de panne visible : elle produit un site fade — et un site fade passe toutes les portes. Elle ne couvre pas les **fonctionnalités** : ce qu'on ajoute relève de la règle de sobriété, pas de la liberté de composition.

## La règle 0′ — le registre appartient à la référence

Règle 0 libère la main sur la **technique**. Elle ne la libère pas sur le **registre**.

> **Règle 0′ — Aucune liberté esthétique ne sort de la référence.**
>
> Sans référence, un modèle dérive vers le centre statistique de ses données : police neutre, dégradé violet, fond blanc. **Avec une référence, il dérive vers sa propre maison** : beige chaud là où la référence est en blanc froid, serif à caractère là où elle n'a qu'une sans-serif, un accent terreux là où elle n'a aucun accent. Le résultat est souvent *plus joli* — et c'est exactement pour ça qu'il passe. Le client, lui, le voit en une seconde.

### Les sept invariants de registre

Ils se **relèvent** sur la référence — **sur la page seule, jamais sur son cadre de présentation** (voir plus bas) — et se reproduisent. Ils ne s'interprètent pas et ne comptent jamais comme un écart volontaire.

| Invariant | Ce qu'on relève sur la référence |
|---|---|
| 1 · Classe typographique | Serif ou sans-serif ? Combien de familles ? Des italiques, ou aucune ? |
| 2 · Système de couleur | Combien de couleurs non neutres ? **« Aucun accent » est une réponse fréquente, et c'est une contrainte, pas un manque.** |
| 3 · Température du fond clair | Blanc froid, gris, blanc cassé, beige ? |
| 4 · Découpe de la page | Bandes pleine largeur bord à bord, ou blocs arrondis encartés avec de la marge autour ? |
| 5 · Géométrie | Rayon des angles. Présence ou absence de rotation, de diagonale, de forme non rectangulaire. |
| 6 · Alignement dominant | Titres de section centrés ou à gauche ? Grilles symétriques ou asymétriques ? |
| 7 · Densité et échelle | Beaucoup de petits éléments, ou peu de grands ? Rapport entre le corps de texte et les titres. |

Changer l'un des sept, c'est livrer un autre site. Si un invariant paraît mal convenir à la boutique, on le reproduit quand même, et on le signale **en une ligne en montrant la maquette** : le client tranche sur pièce, jamais sur un plan.

La référence donne le **registre**, pas la **liste des fonctionnalités** : un cœur « favoris », un carrousel ou un bouton « prendre rendez-vous » visibles sur l'image ne se reproduisent pas pour autant (règle de sobriété). On en reprend la surface — typographie, couleurs, géométrie — sur des composants sobres.

Les six exigences de parti pris de la phase 2 (dominante, couleur, poids des sections, profondeur, typographie, concept) **ne sont pas des consignes quand une référence existe : ce sont six questions posées à la référence, et sa réponse est la consigne.**

### La page, pas sa présentation

Une capture trouvée sur Pinterest, Dribbble, Behance ou une galerie de sites est souvent **mise en scène** pour être jolie à regarder : une bande unie autour de la page (sombre, colorée ou grise), des coins arrondis, une ombre, un appareil (téléphone, ordinateur), une fenêtre de navigateur, plusieurs écrans inclinés en perspective, un fond derrière, une légende ou un filigrane. **Rien de tout cela n'appartient au design.** Relevé par erreur, le cadre fausse quatre invariants d'un coup : sa couleur entre dans la palette (2, 3), sa marge fait croire à des blocs encartés (4), ses coins arrondis deviennent le rayon du site et son inclinaison une rotation (5).

La référence s'isole dès réception, avant tout relevé :

```bash
python3 SKILL/scripts/reference.py "<image jointe>" PROJET/reference
# → reference/originale.<ext> et reference/page.png (la page seule), plus un rapport : cadre retiré, coins, échelle
```

**`reference/page.png` devient LA référence** : c'est elle qu'on relève, qu'on rouvre à chaque porte de registre et qu'on pose à côté des captures. Le script ne retire qu'un cadre uni qui tranche nettement avec la page ; il signale sans rien retirer une bande proche du fond de la page (cadre clair ou vraies marges ?) et une mise en scène qu'il ne sait pas découper (collage, appareil, perspective). Ces cas se tranchent à l'œil, selon `references/phases.md`, et le relevé dit en une ligne ce qui a été écarté (« cadre brun foncé de présentation, ignoré »).

## S'inspirer fortement, jamais décalquer

> **La référence donne une famille, pas une page.** On en reprend le registre — les sept invariants, le registre photographique, le niveau de finition — et on dessine **la page de cette boutique-ci**. Quelqu'un qui connaît la référence doit reconnaître la même famille ; jamais la même page.

Règle 0′ protège contre la dérive vers « plus joli ». Cette règle protège contre l'excès inverse : le copier-coller, qui livre au client le site d'un autre — et parfois une contrefaçon.

| Se reprend | Se réinterprète | Ne se reprend jamais |
|---|---|---|
| Les sept invariants (classe typographique, système de couleur, température du fond, découpe, géométrie, alignement, densité) · le registre des photos (lumière, tonalité, sujets) · le soin des détails | Un **procédé** de la référence — photo plein cadre sous le titre, alternance de bandes claires et sombres, nom de la marque en très grand dans le pied de page, section image et texte en deux colonnes — **au service de cette boutique** : autre place dans la page, autre disposition, autres proportions, autre contenu | **L'ordre de ses sections** · **la disposition exacte d'une section** (même grille, même nombre d'éléments, mêmes positions du titre, du texte, de l'image) · ses textes, titres, slogans et libellés, **même traduits** · son nom, son logo, ses icônes et illustrations dessinées · ses photos, ou une photo au même sujet et au même cadrage · ses chiffres, ses avis, ses noms |

Le plan de l'accueil vient de **la mission de l'accueil et du catalogue** (phase 1), pas de la liste des sections de la référence : on décide d'abord ce que la page doit accomplir pour cette boutique, puis on habille chaque section dans le registre de la référence. La **porte du décalque** (phase 2) le vérifie section par section.

## La règle 0″ — la structure est à WooCommerce, la surface est à nous

> **Règle 0″ — Sur les pages marchandes, on ne redessine pas WooCommerce : on l'habite.**
>
> Le DOM du panier, de la commande, de la galerie, du sélecteur de variations appartient à WooCommerce. On ne le recopie pas dans une maquette et on ne l'imite pas : on le prend tel qu'il est rendu dans l'atelier, et on dessine **par-dessus** — composition du template (ordre, regroupements, colonnes, sections ajoutées en blocs natifs), surface (typo, couleurs, rayons, espacements, états), et tout ce que WooCommerce laisse régler (libellés, blocs facultatifs, réagencement).
>
> La liberté qui reste est grande, et elle doit être prise entièrement. La panne de cette famille de pages a un nom : **WooCommerce par défaut, repeint aux couleurs de la marque.** Une grille de stock avec des boutons de la bonne teinte. Elle passe toutes les portes techniques. Le client la reconnaît pour ce qu'elle est.

Les sept invariants s'appliquent aux pages marchandes, mesurés **contre l'accueil validé** : la carte produit du catalogue est celle de l'accueil, le bouton « Ajouter au panier » est le bouton de la maquette, le panier parle la même langue typographique que le héros. Le squelette fournit une composition éprouvée pour chaque page marchande (`references/blocs-woocommerce.md`) : on la prend, et on la dessine aux couleurs, à l'échelle et aux boutons de la maquette.

## La règle de sobriété — rien d'inventé, rien de superflu

> **Ce qui n'est ni demandé au brief, ni natif de WooCommerce, n'existe pas.**
>
> Une boutique chargée de fonctionnalités que le client n'a pas demandées lui coûte : il doit les comprendre, les maintenir, ou les démentir auprès de ses clients. Et une promesse inventée (un service, une garantie) devient un engagement commercial qu'il n'a jamais pris.

Concrètement, sauf demande explicite du brief :

- **Aucune page inventée.** Les pages vitrine sont celles du brief, pas une de plus (ni « Sur-mesure », ni « FAQ », ni « Blog ») ; les pages marchandes et légales sont celles de la méthode. Une **section** FAQ factuelle dans une page, oui (voir « Des pages de la longueur d'une vraie boutique ») ; une **page** FAQ, non.
- **Aucune fonctionnalité hors WooCommerce natif** : pas de cœur « favoris » (liste d'envies), de comparateur, de compte à rebours, de badge de rareté, de fenêtre newsletter, de chat, de programme de fidélité, d'avis ou de témoignages inventés, de personne nommée.
- **Aucun service ni mode de livraison inventé** : pas de retrait en magasin (click & collect, retrait à l'atelier), de prise de rendez-vous ni de bouton « prendre rendez-vous », d'emballage cadeau, de gravure, de sur-mesure, d'entretien à vie.
- **Les engagements affichés sont des faits** : le seuil de livraison offerte des réglages, le droit de rétractation légal de 14 jours, le paiement sécurisé. Rien d'autre sans source dans le brief. Pour la même raison, jamais d'argument de fabrication ou de provenance (« fait main », « recyclé », « local ») qui ne figure pas au brief.
- **Pas de carrousel ni de diaporama sur ordinateur.** Gutenberg les gère mal (variantes invisibles dans l'éditeur, glisser inutilisable) : héros à un seul message, sections produits en grilles statiques. En mobile, une grille de deux colonnes — au plus un défilement horizontal en CSS pur (`scroll-snap`), sans script.
- **Jamais la loupe de recherche par défaut dans l'en-tête** (`core/search`). L'en-tête porte le compte et le mini-panier.

Ce que la référence montre et qui n'est pas repris pour ces raisons se consigne dans `plan.md` (« Ce que je ne reprends pas ») et figure au **compte rendu de fin**, une ligne par élément.

### Le menu mène au catalogue

- Le menu principal contient **toujours** le lien vers la page catalogue (la page Boutique de WooCommerce), nommée selon la niche : « Nos bijoux », « Catalogue », « Tous les produits »… Le même libellé titre la page.
- **2 à 4 catégories** qui tiennent dans l'en-tête : à plat dans le menu, à côté du catalogue. **Au-delà**, ou si la place manque, elles passent en **sous-menu du catalogue** (`core/navigation-submenu`).
- Puis les pages vitrine du brief (À propos, Contact…). Rien d'autre.
- **En mobile et en tablette (≤ 1024 px), le menu est replié** : bouton à gauche du logo (ou à droite des actions, jamais seul au milieu), panneau opaque aux marges de la page, liens lisibles, croix de 44 px dégagée de la barre d'admin, fermeture à la croix et à Échap, et tout ce que l'en-tête masque y figure. **Il se contrôle par `scripts/menu-mobile.js`, jamais à l'œil** : c'est la première chose que le client touche sur son téléphone, et sa panne ne se voit pas en ordinateur.

### Des pages de la longueur d'une vraie boutique

> **Une boutique en ligne se parcourt.** La pente naturelle de l'agent est la page trop courte — héros, une grille, un bandeau, le pied — qui passe toutes les portes et paraît vide au client (vécu : « tu as tendance à les faire vraiment très très courtes »). L'accueil porte **les sections de base d'un site e-commerce** ; les pages secondaires gagnent **une ou deux sections** de plus que le strict minimum. Pas de page-fleuve pour autant : chaque section a un rôle.

**L'accueil — les sections de base d'un site e-commerce**, dans l'ordre que dicte la mission (jamais celui de la référence) :

- le **héros** (un message, un bouton vers le catalogue) ;
- l'**entrée par catégories** ;
- les **produits phares** (vedettes) ;
- une **deuxième grille avec un autre angle** : une catégorie mise en avant (`by-category`), ou par matière / attribut (tuiles vers les archives `/metal/or/`) ;
- un **produit à la une** (un vrai produit du brief, prix et ajout dynamiques) ;
- le **récit de marque** (photo et texte, vers À propos ou L'atelier) ;
- une **FAQ factuelle** (`core/details`) : livraison et seuil, rétractation de 14 jours, tailles disponibles, lieu de fabrication donné au brief, paiement sécurisé — des faits des réglages, rien d'autre ;
- les **engagements** (faits seulement), puis le pied de page.

Selon le registre de la référence : une bande typographique géante, un appel final vers le catalogue.

**Les pages secondaires** (À propos, Notre histoire, L'atelier…) : la tête de page, la grande photo, le récit, **plus une ou deux sections** prises dans : un bloc photo et texte, une galerie, les matières travaillées, une petite sélection de produits (`hand-picked`), un appel final. **Contact** : formulaire et coordonnées, plus une FAQ factuelle et les engagements.

Ne rallongent jamais une page : avis ou témoignages, compteurs, logos de presse, Instagram (hors brief), newsletter, « nos valeurs » inventées, personnes nommées. Deux sections voisines ne partagent pas le même gabarit.

## Les quatorze règles

Chacune vient d'une erreur réellement commise, ou vérifiée dans le code de WooCommerce 11.1, dans l'atelier ou sur le site d'un client. Les enfreindre ne casse pas la boutique tout de suite : ça produit un livrable que le client ne peut pas utiliser.

1. **Exiger une référence visuelle.** Sans direction imposée, un modèle échantillonne le centre statistique de ses données. Une capture ou une URL suffit à faire basculer le résultat en une passe.
2. **Images produit : le placeholder. Toutes les autres : Unsplash.** Les photos des produits appartiennent au client : chaque image produit — grilles, fiche produit, panier, mini-panier — est le placeholder de la méthode (`assets/placeholders/`), déclaré comme image par défaut de WooCommerce ; le client ajoute les siennes dans chaque fiche. **Toutes les autres images** — héros, bandeaux, sections vitrine, À propos, Contact — sont de **vraies photos Unsplash**, choisies dans le registre photographique de la référence, recadrées au format de leur emplacement, importées en médiathèque et remplaçables en un clic. Jamais une image Unsplash+ (payante), jamais un aplat gris nu. Un texte posé sur une photo a un voile (pseudo-élément), réglé sur la photo la plus claire du lot.
3. **Un seul point de validation : la maquette de l'accueil — et rien ne part sur le site avant la répétition générale.** Pas de plan à valider après le brief, pas de seconde validation sur les pages marchandes : l'accueil validé, tout s'enchaîne, se vérifie et se joue à blanc dans l'atelier avant la moindre écriture sur le site du client.
4. **L'accueil est une page, jamais un template.** Catalogue et fiche produit, eux, sont des templates par nature : **un seul `archive-product.html` sert la boutique, toutes les catégories, étiquettes, attributs et marques** — sa grille hérite de la requête de la page (`inherit: true`), sinon chaque catégorie affiche tout le catalogue. Panier, commande et Mon compte sont des pages : leur bloc vit dans leur contenu, le template ne fait que le cadre.
5. **Zéro `core/html`, zéro rendu hérité.** Liste blanche : `core/*` et `woocommerce/*`. Zéro `woocommerce/legacy-template`. `core/shortcode` pour deux usages seulement : `[woocommerce_my_account]` et Contact Form 7.
6. **Images en médiathèque, avec identifiant.** Placeholders, logo et favicon compris. Les produits n'ont **pas** d'image : le placeholder produit est l'image par défaut de WooCommerce, partout — grilles, fiche, panier, mini-panier, e-mails.
7. **Les variantes interactives vivent dans la page.** Toutes les variantes sont présentes, le script bascule une classe ; aucune n'est injectée. Pour une FAQ ou des détails dépliables, `core/details` fait le travail sans script.
8. **Pas de thème tiers sous le design.** Ni Storefront, ni Astra, ni aucun thème « compatible WooCommerce ».
9. **Recette dans l'éditeur, pas en façade — pages ET templates.** Un template WooCommerce peut s'afficher parfaitement et contenir des blocs invalides. Le balisage des blocs WooCommerce composites se **génère dans l'éditeur de l'atelier** ; celui des pages vitrine sort de `scripts/blocs.py`, dont la sortie est identique au sérialiseur. Tout se valide (porte 2).
10. **Le pixel perfect se mesure, il ne se regarde pas.** Pages vitrine : maquette contre site. Pages marchandes : atelier contre site. Position et hauteur de chaque section à ±2 px, sur ordinateur et à 390 px.
11. **Tout ce qui est global se règle dans Styles.** Couleurs par **rôle** (fond, surface, texte, texte secondaire, traits, accent, texte sur l'accent, promo, alertes), deux polices (titres, texte) hébergées dans le thème, en-tête et pied de page en parties de modèle, logo dans le bloc Logo du site, favicon en icône du site. `style.css` n'emploie que des variables : **aucune couleur ni police en dur**.
12. **Aucune donnée produit en dur.** Titres, prix, descriptions, catégories, stocks viennent de WooCommerce par ses blocs dynamiques.
13. **Le paiement réel se branche par le client.** L'agent ne saisit jamais de clé Stripe, PayPal ou autre. Il teste la commande par virement, et laisse la connexion du prestataire — et les coordonnées bancaires du virement — au client.
14. **Le connecteur reste au chaud jusqu'à la phase 5.** Le `.mcpb` Novamira arrive avec le brief ; il est rangé aussitôt hors du projet (`scripts/connecteur.py`), et le site du client n'est pas contacté avant le déploiement. Son mot de passe applicatif, les jetons de téléversement et d'accès administrateur ne s'affichent jamais — les scripts les masquent.

## Déroulé

Sept phases. Chacune a une porte de sortie : tant qu'elle n'est pas franchie, ne pas passer à la suivante.

| Phase | Qui | Durée | Sortie |
|---|---|---|---|
| 0 · Préparation | Agent | 5 min | Dossier de travail, Node ≥ 20.18, Python 3, **connecteur rangé** |
| 1 · Brief | Agent | 5 min | Décisions consignées dans `plan.md` — **rien à valider, on enchaîne** |
| 2 · Maquette | Itératif | 30-60 min | Accueil HTML montré au client : **le seul point de validation** |
| 3 · Déclinaison | Agent | 60-90 min | 3a pages vitrine en HTML · 3b pages marchandes dans l'atelier, porte de registre marchande passée |
| 4 · Thème bloc | Agent | 45-60 min | Thème complet, **déploiement joué à blanc dans l'atelier**, portes 1, 2, 3, 4 et 7 |
| 5 · Déploiement | Agent | 20 min | Boutique en place chez le client, **tout le site** encore invisible du public |
| 6 · Recette | Agent | 20 min | Sept portes passées sur le site, compte rendu, mise en ligne sur accord du client |

Le détail de chaque phase, avec les commandes exactes, est dans `references/phases.md`. Le lire avant de commencer la phase 2.

## Ce que le client voit

La méthode est **pour l'agent**. Le client envoie un brief et reçoit un site ; il ne relit ni plan, ni tableau, ni palette. Toute la conversation tient en quatre moments :

| Moment | Ce que l'agent écrit | Jamais |
|---|---|---|
| Brief reçu | Une ligne : « Brief reçu : je construis l'accueil de <Marque>. » — puis il travaille | Le relevé, le plan de l'accueil, la palette, les polices, le catalogue, « Si tu valides, je lance… » |
| Maquette prête | Une capture pleine page (ordinateur et mobile) et l'adresse locale ; trois lignes au plus : la direction prise, ce qui mérite un regard (un invariant qui convient mal, un contenu provisoire) ; puis « Je continue sur toutes les pages et l'installation, ou tu veux changer quelque chose ? » | Les tableaux des portes, le détail des décisions |
| Retours | Il corrige, remontre, redemande ; puis, au « go », enchaîne **jusqu'au site installé**, sans autre validation | Une seconde validation des pages marchandes, un point d'étape qui attend une réponse |
| Fin | Le compte rendu de fin | — |

Seuls deux arrêts sont légitimes en dehors de la maquette : **il manque l'image de référence** (on la demande avant de coder), ou **il manque le connecteur** en arrivant à la phase 5. Tout le reste se décide.

## Phase 1 : obtenir un brief exploitable

Le brief tient en un message, avec **deux pièces jointes** — l'image de référence et le connecteur Novamira du site. Le client installe WordPress et l'extension Novamira, télécharge le connecteur, puis envoie tout d'un coup : aucun aller-retour ensuite.

```
Détail de la boutique :
[Nom]
[Ce que vous vendez]
[Description]
[Contact]

Catalogue :
[Catégories]
[Quelques exemples de produits et une fourchette de prix]

Pages du site :
Accueil
[Pages vitrine : À propos, Notre histoire, Contact…]

Référence :
Image en pièce jointe

Connecteur :
Fichier .mcpb de Novamira en pièce jointe
```

**Le connecteur se range dès réception, et on n'y touche plus** jusqu'à la phase 5 :

```bash
python3 SKILL/scripts/connecteur.py "<chemin du .mcpb>" <slug-du-projet>
```

Sans connecteur, rien ne bloque : on le demande en arrivant à la phase 5.

**La référence s'isole dès réception** (`scripts/reference.py`, voir « La page, pas sa présentation ») : tout le relevé se fait sur `reference/page.png`.

Tout ce que le gabarit ne dit pas est un défaut de la méthode, jamais une question à poser :

- l'image jointe **est** la référence visuelle — **une inspiration, pas un modèle** : on en reprend le registre, jamais la page ; son cadre de présentation ne compte pas ; sans image, la demander avant d'écrire du code ;
- le contenu est rédigé à partir de l'activité et de la description ; ce qui est fourni (nom, contact, catégories, exemples) est repris tel quel ; **aucune promesse, aucun service, aucune personne inventés** (règle de sobriété) ;
- **le catalogue de démonstration** : les catégories fournies, 3 ou 4 produits chacune, dont **au moins un produit à variations, un en promotion, un en rupture** — pour dessiner tous les états ;
- **les images** : le placeholder pour toute image produit, des photos Unsplash pour toutes les autres (règle 2) ; le logo provisoire est le nom de la marque dans la police des titres ; le **favicon** est son initiale ;
- **la vente** : euros, prix TTC avec TVA à 20 %, livraison en France avec un forfait et un seuil de gratuité cohérents avec les prix, paiement de test par virement ; aucun autre mode de livraison ;
- **les pages** : celles du brief pour la vitrine ; les pages marchandes et **les pages légales** (CGV, mentions légales, confidentialité, livraison et retours) d'office — les légales sont des **trames à compléter**, jamais présentées comme conformes ;
- rien ne part sur WordPress avant la validation de l'accueil et la répétition générale (règle 3) ; les sept portes de la recette sont passées d'office.

**Aucune question, aucun plan à valider.** Le brief reçu, l'agent enchaîne jusqu'à la maquette de l'accueil sans rien soumettre. Les huit décisions ci-dessous sont **ses consignes de travail, pas un livrable** : elles s'écrivent dans `PROJET/plan.md` — que la porte de registre, la porte du décalque et le compte rendu de fin viennent relire — et **ne s'affichent pas dans la conversation**. Au client : une ligne (« Brief reçu : je construis l'accueil de <Marque>. »), puis la maquette.

Avant de coder, décider et consigner dans `plan.md`, dans cet ordre :

1. **Relevé de la référence** — ce qui a été écarté comme présentation (cadre, appareil, perspective), en une ligne ; puis les sept invariants, lus sur la page isolée. De l'observation, aucun choix.
2. **Sujet concret** — boutique, clientèle, mission unique de l'accueil.
3. **Plan de l'accueil** — **les sections de base d'un site e-commerce** (voir « Des pages de la longueur d'une vraie boutique »), dans l'ordre, chacune avec son rôle pour cette boutique, et ce qu'elle doit à la référence : un procédé réinterprété (et ce qui change), ou une composition propre. Jamais la suite de sections de la référence.
4. **Palette par rôle** — fond, surface, texte, texte secondaire, traits, accent, texte sur l'accent, promo, *prélevés sur la référence*. Une référence sans accent donne un accent égal au texte.
5. **Typographies** — la classe vient du relevé ; seule la famille exacte est un choix.
6. **Plan de catalogue et menu** — catégories, produits (nom, prix), lequel à variations, lequel en promo, lequel en rupture ; réglages de vente ; libellé de la page catalogue selon la niche ; catégories à plat ou en sous-menu.
7. **Ce que j'ajoute** — la liste exhaustive de ce qui, **dans le registre**, ne figure pas dans la référence : une couleur, une police, un effet, une forme, une découpe. Sa bonne valeur est souvent zéro. Si un invariant y apparaît, c'est une dérive : le retirer. (La composition, elle, est la nôtre : elle se déclare au point 3.)
8. **Ce que je ne reprends pas** — les fonctionnalités visibles sur la référence et écartées par la règle de sobriété (favoris, carrousel, rendez-vous…), une ligne chacune.

Quatre points de contrôle, pour soi : s'il manque au plan de l'accueil une des sections de base d'un site e-commerce, il est trop court ; si le plan ressemble à ce qu'on produirait pour n'importe quelle boutique du secteur, le refaire ; si « Ce que j'ajoute » dépasse deux lignes, c'est un autre site qui se prépare ; **si le plan de l'accueil suit celui de la référence section après section, c'est un décalque** — repartir de la mission de l'accueil.

## Phase 2 : la maquette, où se joue la qualité

Une seule page — l'accueil — en HTML et CSS, en local, avec `scripts/serve.js`. Tout ce qui fait la méthode vitrine vaut ici : parti pris décidé, porte de registre (`reference/page.png` et capture **dans le même message**, tableau des sept invariants rempli avant de montrer), **porte du décalque** (chaque section de la maquette face à la référence : même famille, jamais la même disposition ni le même ordre), un tour de design avant de montrer, deux à trois tours. Spécificités boutique :

- **Images réglées avant la première capture** : placeholder dans chaque carte produit ; photo Unsplash recadrée au format exact de l'emplacement partout ailleurs.
- **L'en-tête** : logo (le nom de la marque, en texte dans la police des titres), le menu du catalogue (règle ci-dessus), le compte, le panier avec compteur. Pas de loupe.
- **La carte produit se dessine ici** : image, étiquette éventuelle, titre, prix (y compris barré), bouton. C'est elle que la phase 3b reproduit sur le DOM de WooCommerce, partout. Pas de cœur.
- **Sections produits en grilles, héros à un message** — aucun carrousel ni diaporama (règle de sobriété).
- **Variables par rôle dès la première ligne** : `--fond --surface --texte --sourdine --trait --accent --sur-accent --promo --alerte --police-titres --police-texte`. Aucune couleur en dur hors de `:root`.

## Phase 3b : l'atelier, où se dessinent les pages marchandes

```bash
cd /tmp && nohup bash SKILL/scripts/atelier.sh PROJET 9400 > /tmp/atelier.log 2>&1 &
```

L'atelier lance WordPress + WooCommerce en français (WordPress Playground, sans Docker ni hébergement), monte `projet/theme/<slug>/`, et rejoue `projet/deploiement.json` avec `scripts/boutique.php` — réglages, catalogue de démonstration, formulaire, pages. Il affiche un **lien de connexion sans mot de passe**, et `scripts/atelier-php.sh` exécute du PHP dedans. La base repart de zéro à chaque lancement : **ce qui compte vit dans des fichiers**.

1. **Thème minimal** — copier `assets/theme-squelette/`, renommer (`mon-theme`, `mon_theme`, « Mon Thème »), poser la palette par rôle, les polices (`scripts/polices.py`), le logo provisoire, le **favicon** et la vignette (`scripts/visuels.py`), l'en-tête (menu du catalogue) et le pied de page de la maquette dans `parts/`. Dès que l'en-tête est posé : **`scripts/menu-mobile.js` à 390, 768 et 1440 px**, `ok: true` avant d'aller plus loin.
2. **Catalogue** — `deploiement.json` d'après `assets/deploiement-exemple.json`.
3. **Dessiner chaque page marchande sur le DOM réel**, dans cet ordre : carte produit, catalogue et catégories (vérifier qu'une catégorie ne montre que ses produits), fiche produit (simple, à variations, promo, rupture), mini-panier, panier (rempli et vide), commande (erreurs de validation), confirmation, Mon compte (déconnecté et connecté), messages. Le squelette donne la composition ; la maquette donne la surface.
4. **Porte de registre marchande** — capture de chaque page à côté de celle de l'accueil validé. Pas de seconde validation client : l'accueil validé fait foi, et les captures accompagnent le compte rendu de fin.

## Phase 4 : convertir en thème bloc

Pages vitrine : la maquette devient des blocs natifs dans `contenus/<page>.html`, générés par un script de projet qui s'appuie sur `scripts/blocs.py` (classes posées via `className`, groupes en `layout: default`, images liées, jetons de déploiement). Le CSS de la maquette s'adapte au DOM des blocs (liste de contrôle dans `references/blocs-gutenberg.md`), `assets/editor.css` rend le canevas fidèle. Contact : Contact Form 7, créé par le déploiement depuis `deploiement.json`.

Pages marchandes : déjà dans le thème depuis la phase 3b. Restent :

- **Les Styles globaux** : alias de palette, pont de polices, contrôle « aucune couleur ni police en dur ».
- **La mesure** : chaque section de chaque page vitrine, maquette contre atelier, ±2 px, ordinateur et 390 px.
- **Le déploiement joué à blanc** : relancer l'atelier depuis zéro, qui rejoue `deploiement.json` en entier, puis les portes 1, 2, 3, 4 et 7 dans l'atelier.

## Phase 5 : déployer

Le connecteur rangé en phase 0 sert maintenant, par quatre commandes qui ne montrent jamais un secret : `wp.sh`, `envoyer.sh` (PHP + `boutique.php`), `televerser.sh`, `lien-admin.sh`. Dans l'ordre (`references/phases.md`) : état des lieux ; **préparation** (`c2woo_preparer()` : site en français, WooCommerce et Contact Form 7 depuis le dépôt officiel, aux versions de l'atelier) ; thème téléversé et activé ; paquet téléversé ; `c2woo_deployer()` ; purge des caches (LiteSpeed compris) ; **`menu-mobile.js` sur le site, connecté, à 390 et 768 px** (l'hébergeur ajoute ses couches : barre d'admin, widget) ; nettoyage. **Tout le site** reste en « Bientôt disponible » : **la mise en ligne est une décision du client.**

## Phase 6 : la recette, sept portes

Aucune ne remplace les autres, et elles se passent d'office — dans l'atelier en phase 4, puis sur le site. Le code exact est dans `references/phases.md`.

**Porte 1, côté serveur.** `c2woo_porte1()` : `core/html` = 0, `legacy-template` = 0, aucun bloc hors `core/` et `woocommerce/`, shortcodes seulement sur Mon compte et Contact.

**Porte 2, dans l'éditeur.** Le validateur de fichiers sur tous les templates, parties et pages : 0 bloc invalide, images liées. Puis l'ouverture réelle de l'accueil et de la fiche produit.

**Porte 3, rendu.** Images en HTTP 200, polices appliquées, `scrollWidth` ≤ 390 à 390 px sur toutes les pages, **déconnecté**. Et le **menu mobile**, par `scripts/menu-mobile.js` à 390, 768 et 1440 px, déconnecté et connecté, sur l'accueil, la boutique et le panier : `ok: true` partout (il s'ouvre, ses liens sont décollés du bord, la croix est dégagée, il se ferme à la croix et à Échap, tout ce que l'en-tête masque y figure), plus une capture du panneau ouvert.

**Porte 4, fidélité au pixel.** Maquette contre site pour les pages vitrine, atelier contre site pour les pages marchandes.

**Porte 5, fidélité de l'éditeur — pages ET modèles.** Ce que le client ouvre par « Modifier le site » : l'accueil, et les modèles fiche produit, catalogue, confirmation. Couches sorties du flux restées sorties, rien de collant, chaque variante éditable, aucune grille WooCommerce effondrée ni « Termes introuvables » — contrôle par script et capture de chaque vue.

**Porte 6, parcours d'achat.** Catalogue → catégorie → filtre → fiche → variation (dont une en rupture) → mini-panier → panier (livraison offerte présélectionnée au-dessus du seuil) → commande (erreurs, puis virement) → confirmation → Mon compte. Sur le site : une commande de recette avec une adresse `@example.com`, annulée puis supprimée (`c2woo_annuler_commande_test()`).

**Porte 7, conformité de base.** `c2woo_porte7()` : trames légales, case CGV, bouton « Commander avec obligation de paiement », prix TTC. Une liste de contrôles, pas un avis juridique.

## Le compte rendu de fin

Court, et toujours dans cet ordre : l'adresse du site et son état (« Bientôt disponible » sur tout le site) ; ce qui a été fait et vérifié, **avec les captures des pages** et le contrôle du menu mobile sur le site ; **ce que le client doit faire avant la mise en ligne** — photos produits, trames légales, coordonnées du virement ou prestataire de paiement, contenus provisoires à confirmer (réseaux, textes) ; ce qui n'a pas été repris de la référence (règle de sobriété) ; la mise en ligne, qui est sa décision. Le détail est dans `references/phases.md`.

## Quand ça part de travers

`references/pieges.md` recense les pannes rencontrées, avec symptôme, cause et correctif. Les plus coûteuses côté boutique :

- **« Ça ressemble à WooCommerce »** — la surface a été repeinte, la composition est restée celle de stock. Règle 0″.
- **Des pages de trois écrans** — l'accueil tient en héros + une grille + un bandeau. Lui donner les sections de base d'un site e-commerce (deuxième grille, produit à la une, récit, FAQ factuelle, engagements) ; une ou deux sections de plus sur les pages secondaires.
- **Un plan à valider au lieu d'une maquette** — après le brief, l'agent publie relevé, palette et catalogue, puis attend un « go ». Les consignes sont pour lui : `plan.md`, une ligne au client, et la maquette.
- **« C'est le site de la référence »** — même ordre de sections, mêmes dispositions, textes traduits. S'inspirer, jamais décalquer.
- **Une couleur ou une marge sorties de nulle part** — le cadre de présentation de la capture (Pinterest, Dribbble) a été relevé comme du design. `scripts/reference.py`.
- **Chaque catégorie affiche tout le catalogue** — la grille de l'archive n'hérite pas de la requête (`inherit: false`).
- **Accueil public alors que la boutique est « Bientôt disponible »** — WooCommerce ne masque que ses propres pages par défaut.
- **Frais de port affichés au-dessus du seuil de gratuité** — WooCommerce présélectionne la première méthode de la zone.
- **Nom de l'hébergeur dans l'onglet** — le nom du site n'était posé que dans l'atelier.
- **Menu mobile impossible à fermer, liens collés à gauche** — le panneau hérite de marges absentes et la croix passe sous la barre d'admin ; vu seulement sur le site, en mobile. `scripts/menu-mobile.js` à chaque étape.
- **Blocs invalides dans un template « officiel »** — le balisage a été copié, pas généré dans l'éditeur de l'atelier.
- **Mon compte en désordre** — les clearfix de la feuille classique de WooCommerce deviennent des cellules de grille.
- **« Modifier le site » en vrac** — le site est parfait, mais la fiche produit s'affiche en colonnes de 87 px dans l'éditeur de site : les blocs WooCommerce composites emballent leurs enfants. `editor.css` §5-7 et la porte 5 sur les modèles.
- **Galerie écrasée avec de vraies photos** — la recette n'a que le placeholder ; dessiner la fiche avec un produit à trois photos.

## Ce que la méthode ne couvre pas

Le dire au client plutôt que de le laisser le découvrir en production.

- **Paiement réel** — le client connecte Stripe, PayPal ou WooPayments, ou renseigne ses coordonnées bancaires pour le virement (règle 13).
- **E-mails** — le rendu par défaut de WooCommerce ; pour la délivrabilité (formulaire de contact, commandes), un envoi SMTP est recommandé.
- **Textes légaux** — des trames structurées ; le fond est au client ou à son conseil.
- **Photos** — placeholders sur les produits, photos Unsplash ailleurs ; compression et formats modernes quand le client ajoute les siennes.
- **Catalogue réel volumineux** — l'import CSV natif de WooCommerce.
- **Fonctionnalités hors WooCommerce natif** — favoris, retrait en magasin, réservations, multilingue, abonnements : des extensions à trancher avec le client, jamais ajoutées d'office.

## Fichiers fournis

| Fichier | Quand le lire |
|---|---|
| `references/phases.md` | Avant la phase 2, puis à chaque phase |
| `references/blocs-gutenberg.md` | Phase 4, pages vitrine, systématiquement |
| `references/blocs-woocommerce.md` | Phase 3b et 4, pages marchandes, systématiquement |
| `references/pieges.md` | Dès qu'un symptôme inattendu apparaît |
| `scripts/connecteur.py` | Phase 0 : ranger le connecteur Novamira du brief, hors du projet |
| `scripts/reference.py` | Phase 1 : isoler la page de la référence (cadre de présentation retiré) → `reference/page.png` |
| `scripts/serve.js` | Phase 2, serveur de la maquette |
| `scripts/atelier.sh`, `scripts/atelier-php.sh` | Phases 3b à 6, l'atelier WordPress + WooCommerce local |
| `scripts/boutique.php` | Phases 3b à 6 : préparation, déploiement (atelier ET production), outils de recette |
| `scripts/paquet.py` | Assembler `deploiement.json` et ses contenus en un seul paquet |
| `scripts/blocs.py` | Phase 4 : balisage de blocs des pages vitrine, conforme au sérialiseur |
| `scripts/polices.py` | Phase 3b : polices de la maquette → thème |
| `scripts/visuels.py` | Vignette du thème, logo provisoire, favicon, placeholders |
| `scripts/menu-mobile.js` | Phases 3b à 6 : contrôle du menu mobile (390, 768, 1440 px), verdict `ok` + défauts en clair |
| `scripts/wp.sh`, `envoyer.sh`, `televerser.sh`, `lien-admin.sh` | Phases 5 et 6 : Novamira, sans jamais afficher un secret |
| `assets/theme-squelette/` | Phase 3b, point de départ du thème — pages marchandes composées, validées dans l'éditeur de WooCommerce 11.1 |
| `assets/contenus/` | Contenus par défaut : panier, commande, Mon compte, formulaire de contact, trames légales |
| `assets/deploiement-exemple.json` | Modèle de `deploiement.json` |
| `assets/placeholders/` | Le placeholder des images produit, décliné en huit formats |
| `assets/vignette/` | Inter Display (OFL), pour la vignette du thème |
| `assets/methode.html` | Document lisible à transmettre au client |
