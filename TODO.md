# TODO — 0dyss3y portfolio

Liste consolidée de tout ce qui reste à compléter après la refonte. Rien de ce qui suit n'a été inventé : chaque point marque une information absente du site actuel, des sources (`_sources/`, ignoré par git) ou du brief.

## Contenu prioritaire

- **CV** : fournir un fichier PDF public, **sans numéro de téléphone**, à placer dans `assets/` et à lier depuis le bouton « Télécharger mon CV » de la sidebar (actuellement désactivé) sur toutes les pages FR et EN.
- **Établissement audité** (`projets/audit-securite-externe.html` / EN) : confirmer si l'établissement d'enseignement supérieur peut être nommé publiquement. Tant que ce n'est pas confirmé, le nom n'apparaît nulle part sur le site (y compris dans les noms de fichiers/URL — volontairement neutres).
- **Writeup Takeoff** : difficulté officielle Hack The Box (Easy/Medium/Hard/Insane) absente du document source — à compléter dans `writeups/takeoff.html` et `en/writeups/takeoff.html`.
- **Liens Credly publics** pour les 3 certificats Cisco Networking Academy (Ethical Hacker, Introduction to Cybersecurity, Cybersecurity Defense Analyst) — en attendant, leurs cartes sur `certifications.html` affichent le PDF téléchargeable et l'ID à la place du bouton « Vérifier ».
- **Autres CTF** : seul kBxAc CTF 2026 est documenté (`parcours.html#ctf`) ; d'autres participations (date, équipe, classement) restent à fournir.
- **Certifications citées mais NON affichées** tant qu'un certificat + un moyen de vérification ne sont pas fournis : CCFA, CTIGA, CRTOM, Certified Phishing Prevention Specialist, CJCA, Certified Ransomware Protection Officer, Certified Associate Penetration Tester, Certified Cyber Security Analyst, Cisco Cybersecurity Analyst.
- **Confirmer la classification de RedEye** comme faisant partie du Pro Lab Airways (choix fait dans cette refonte sur la base d'un indice dans le writeup source — à valider définitivement).
- **Clarifier le statut de l'intégration FortiGate** dans le projet Wazuh : le mémoire complet décrit une intégration déjà testée (logs + blocage DoS), mais le site la présente comme une perspective future, à ta demande.

## Writeups CTF

- **`writeups/ctf/agb3tikor.html`** : le préfixe de flag masqué (`IPNET{`) a été déduit par cohérence avec tes autres challenges Ipnet, la source Notion ne donnait le flag que dans une image non fournie au texte — à confirmer, corriger si le vrai préfixe diffère.
- **`writeups/ctf/rien-de-simple.html`** : aucune valeur de flag n'était présente dans le texte source (uniquement dans une capture d'écran exclue de la publication) — la page ne mentionne donc pas de flag précis. Donne-moi la valeur si tu veux la publier en version masquée.
- **Pages exclues de la publication à ta demande** : « PICO CTF MEDIUM », « PICO CTF DIFFICILE » et « categorie generale » (pages de ta base Notion « Documentation technique ») n'ont pas été récupérées ni publiées — dis-moi si tu veux qu'elles soient finalement intégrées.
- **Dates précises** manquantes pour la plupart des writeups du catalogue CTF (seules quelques-unes avaient une date explicite dans Notion) — la frise « Ma progression » reste donc volontairement large (par trimestre), sans date exacte inventée par writeup.
- **Images exclues de la publication** parce qu'elles révélaient un flag en clair (capture terminal, QR code scannable, spectrogramme avec le flag dessiné, etc.) : certaines pages de `writeups/ctf/` n'ont donc aucune image alors que la source Notion en contenait — volontaire, pas un oubli.

## Images

- `assets/img/og-image.png` (1200×630) — image Open Graph/Twitter, référencée dans le `<head>` de toutes les pages mais pas encore créée.
- Captures d'écran pour les 7 cartes de `projets/homelab.html` et `en/projets/homelab.html`.
- Photos des prises de parole (MasterClass, TCC Hack & Defend) si tu veux les ajouter à `parcours.html`.

## Hébergement

- Le site est désormais hébergé sous le compte GitHub **Einstein306** (dépôt `Einstein306/0dyss3y-site`), suite à ta demande — toutes les URLs (canonical, hreflang, OG, sitemap.xml, JSON-LD, lien GitHub affiché) ont été mises à jour en conséquence.
- **Compte `joelkouvahe50`** : à vérifier de ton côté s'il contient autre chose avant toute suppression — je ne peux pas le supprimer moi-même (aucune API GitHub ne le permet), seul toi peux le faire depuis Settings → Account → Delete account, connecté avec ce compte.
- **Nom de domaine personnalisé** : si tu en achètes un, créer un fichier `CNAME` à la racine et mettre à jour toutes les URL absolues en conséquence.

## Vérifications restantes (section 6 du brief)

- **QA visuelle navigateur** (desktop + mobile) et **audit Lighthouse** (cible ≥ 95) non faits dans cette session — nécessitent un vrai navigateur.
- **MITRE ATT&CK** : plusieurs étapes des frises RedEye/Handler/Takeoff sont marquées « À vérifier (attack.mitre.org) » car l'ID exact n'a pas pu être confirmé avec certitude à partir du résumé sécurisé des writeups ; à valider toi-même avant publication.

## Vérification anti-secrets

Lancée à plusieurs reprises pendant la construction (y compris sur le nouveau contenu Takeoff et les certificats), résultat vide à chaque fois :

```
grep -rEn "[a-f0-9]{32}|HelloKitty|changeit|S3rv1ce|UfFvV|AirwaysAudit|aad3b435|krb5tgs|ucao-uut\.tg|kouvahejoel4-gmail" --include=*.html --include=*.js --include=*.json .
```

À relancer toi-même avant toute publication, et à chaque modification future des pages writeups ou du projet audit.
