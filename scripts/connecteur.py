#!/usr/bin/env python3
"""
Range le connecteur Novamira (.mcpb) fourni AU BRIEF — sans jamais s'en servir
avant la phase 5.

  python3 connecteur.py <fichier.mcpb> <projet>

Crée ~/.config/claude-to-woocommerce/<projet>/ (droits 700) :
  bundle/        le contenu du .mcpb (manifest compris, droits 600)
  acces.env      WP_API_URL, WP_API_USERNAME, WP_API_PASSWORD (droits 600)

N'affiche que l'adresse du site et l'identifiant — jamais le mot de passe
applicatif. Aucun appel réseau : le site n'est pas contacté ici. Le dossier est
hors du projet : il ne part ni dans un zip, ni dans un dépôt, ni chez le client.

Ensuite, en phase 5 seulement :
  ACCES=~/.config/claude-to-woocommerce/<projet> scripts/wp.sh <ability> '{…}'
"""
import json
import os
import sys
import zipfile


def ranger(mcpb, projet):
    if not zipfile.is_zipfile(mcpb):
        sys.exit('Ce fichier n\'est pas un bundle .mcpb (archive zip) : ' + mcpb)
    racine = os.path.expanduser('~/.config/claude-to-woocommerce')
    dossier = os.path.join(racine, projet)
    for d in (racine, dossier):
        os.makedirs(d, exist_ok=True)
        os.chmod(d, 0o700)
    with zipfile.ZipFile(mcpb) as z:
        z.extractall(os.path.join(dossier, 'bundle'))
    manifeste = os.path.join(dossier, 'bundle', 'manifest.json')
    if not os.path.exists(manifeste):
        sys.exit('manifest.json absent du bundle : est-ce bien le connecteur Novamira ?')
    os.chmod(manifeste, 0o600)
    m = json.load(open(manifeste, encoding='utf-8'))
    env = ((m.get('server') or {}).get('mcp_config') or {}).get('env') or {}
    url = env.get('WP_API_URL', '')
    user = env.get('WP_API_USERNAME', '')
    mdp = env.get('WP_API_PASSWORD', '')
    if not (url and user and mdp):
        sys.exit('Le manifest ne contient pas WP_API_URL / WP_API_USERNAME / WP_API_PASSWORD. Clés : ' + ', '.join(env))
    acces = os.path.join(dossier, 'acces.env')
    with open(acces, 'w', encoding='utf-8') as f:
        f.write('export WP_API_URL=%s\nexport WP_API_USERNAME=%s\nexport WP_API_PASSWORD=%s\n'
                % (json.dumps(url), json.dumps(user), json.dumps(mdp)))
    os.chmod(acces, 0o600)
    site = url.split('/wp-json')[0]
    print('Connecteur rangé :', dossier)
    print('Site :', site, '· utilisateur :', user, '· mot de passe applicatif : masqué (%d car.)' % len(mdp))
    print('Il ne sert qu\'en phase 5 : ACCES=%s' % dossier)


if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    ranger(sys.argv[1], sys.argv[2])
