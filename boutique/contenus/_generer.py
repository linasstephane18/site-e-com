#!/usr/bin/env python3
"""Génère les pages vitrine (accueil, à propos, contact) en blocs natifs, d'après la maquette."""
import os, sys
ICI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(ICI, '..', '..', 'scripts'))
from blocs import *

CARTE = '''<!-- wp:woocommerce/product-image {"showSaleBadge":false,"imageSizing":"thumbnail","isDescendentOfQueryLoop":true,"className":"carte-image"} -->
<!-- wp:woocommerce/product-sale-badge {"align":"right","className":"carte-badge"} /-->
<!-- /wp:woocommerce/product-image -->

<!-- wp:group {"className":"carte-infos","layout":{"type":"default"}} -->
<div class="wp-block-group carte-infos"><!-- wp:post-title {"level":3,"isLink":true,"className":"carte-titre","__woocommerceNamespace":"woocommerce/product-collection/product-title"} /-->

<!-- wp:woocommerce/product-price {"isDescendentOfQueryLoop":true,"className":"carte-prix"} /--></div>
<!-- /wp:group -->'''


def rayon(nom, slug, qid):
    return groupe('wrap rayon',
        groupe('rayon-tete',
            titre(nom, 'rayon-titre'),
            para(f'<a href="{{{{lien-categorie:{slug}}}}}">Voir tout</a>', 'voir-tout')),
        collection('by-category', 'collection-rayon', qid, 4, CARTE, perPage=8,
                   taxQuery={'product_cat': ['__CAT__']}, jetons={'__CAT__': f'{{{{categorie:{slug}}}}}'}),
        tag='section')


accueil = suite(
    groupe('wrap univers',
        groupe('univers-lien univers-lien--actif',
            image('univers-bebe', 'Bébé en combinaison ourson', 'univers-vignette'),
            para('<a href="{{lien-categorie:bebe}}">Bébé</a>', 'univers-nom')),
        groupe('univers-lien',
            image('blocs-magnetiques', 'Cubes magnétiques de construction', 'univers-vignette'),
            para('<a href="{{lien-categorie:enfants}}">Enfants</a>', 'univers-nom'))),
    groupe('wrap',
        groupe('banniere',
            groupe('banniere-texte',
                para('zoomieskids', 'badge'),
                titre("Moins d'écrans, plus d'imagination.", 'banniere-titre', 1),
                para('Des jeux de construction qui occupent les mains et éveillent la créativité, et des accessoires pensés pour le quotidien de bébé.', 'banniere-sous-titre'),
                boutons(bouton('Voir la boutique', '{{lien-page:boutique}}'))),
            image('heros', 'Bébé entouré de jouets sur un tapis blanc', 'banniere-photo')),
        tag='section'),
    groupe('wrap',
        boutons(bouton('Tout', '{{lien-page:boutique}}', 'filtre filtre--actif'),
                bouton('Bébé', '{{lien-categorie:bebe}}', 'filtre'),
                bouton('Enfants', '{{lien-categorie:enfants}}', 'filtre'), classe='filtres')),
    rayon('Enfants', 'enfants', 31),
    rayon('Bébé', 'bebe', 32),
)

a_propos = suite(
    groupe('wrap page-vitrine',
        para('À propos', 'badge'),
        titre("Moins d'écrans, plus d'imagination.", 'page-titre', 1),
        groupe('apropos',
            image('a-propos', 'Petite fille souriante, le visage couvert de peinture', 'apropos-photo'),
            groupe('apropos-texte',
                para('zoomieskids propose des jeux de construction qui occupent les mains et éveillent la créativité, et des accessoires pensés pour le quotidien de bébé.'),
                boutons(bouton('Voir la boutique', '{{lien-page:boutique}}'))))),
)

contact = suite(
    groupe('wrap page-vitrine',
        para('Contact', 'badge'),
        titre('Une question ? Écrivez-nous.', 'page-titre', 1),
        groupe('contact',
            groupe('contact-formulaire',
                shortcode('[contact-form-7 id="{{formulaire:zoomieskids — Contact}}" title="zoomieskids — Contact"]')),
            groupe('contact-infos',
                titre('Par e-mail', 'contact-titre', 3),
                para('<a href="mailto:zoomiezkids@gmail.com">zoomiezkids@gmail.com</a>')))),
)

for nom, html in (('accueil', accueil), ('a-propos', a_propos), ('contact', contact)):
    open(os.path.join(ICI, nom + '.html'), 'w', encoding='utf-8').write(html + '\n')
    print(nom, len(html))
