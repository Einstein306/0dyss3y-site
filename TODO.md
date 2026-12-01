# TODO — 0dyss3y portfolio

Liste consolidée de tout ce qui reste à compléter après la refonte. Rien de ce qui suit n'a été inventé : chaque point marque une information absente du site actuel, des sources (`_sources/`, ignoré par git) ou du brief.

## Contenu prioritaire

- **CV** : fournir un fichier PDF public, **sans numéro de téléphone**, à placer dans `assets/` et à lier depuis le bouton « Télécharger mon CV » de la sidebar (actuellement désactivé) sur toutes les pages FR et EN.
- **Certifications « Obtenues »** (`certifications.html` / `en/certifications.html`) — organisme et date manquants pour :
  - Cisco Cybersecurity Analyst
  - CCFA
  - CTIGA — Certified Threat Intelligence & Governance Analyst
  - CRTOM — Certified Red Team Operations Management
  - Certified Phishing Prevention Specialist
  - CJCA
  - Certified Ransomware Protection Officer
  - Certified Associate Penetration Tester
  - Certified Cyber Security Analyst
- **Confirmer la classification de RedEye** comme faisant partie du Pro Lab Airways (choix fait dans cette refonte sur la base d'un indice dans le writeup source — à valider définitivement).
- **Clarifier le statut de l'intégration FortiGate** dans le projet Wazuh : le mémoire complet décrit une intégration déjà testée (logs + blocage DoS), mais le site la présente comme une perspective future, à ta demande. À trancher avant une éventuelle soutenance publique du mémoire.

## Images

- `assets/img/og-image.png` (1200×630) — image Open Graph/Twitter, référencée dans le `<head>` de toutes les pages mais pas encore créée.
- Captures d'écran pour les 7 cartes de `projets/homelab.html` et `en/projets/homelab.html`.
- Éventuelles captures pour les pages projet existantes (Wazuh, APAST, Gophish, Active Directory) si tu souhaites illustrer davantage.
- Photos des prises de parole (MasterClass, TCC Hack & Defend) si tu veux les ajouter à `parcours.html`.

## Hébergement

- **Nom de domaine personnalisé** : si tu en achètes un, créer un fichier `CNAME` à la racine (une seule ligne avec le nom de domaine) et mettre à jour les URL absolues (canonical, hreflang, OG, sitemap.xml, JSON-LD) de `https://joelkouvahe50.github.io/0dyss3y-site/` vers la nouvelle URL.

## Vérifications restantes (section 6 du brief)

- **QA visuelle navigateur** : je n'ai pas pu prendre de capture d'écran dans cette session (l'extension Claude in Chrome n'était pas connectée). Le site a été vérifié par de nombreuses requêtes HTTP locales (toutes les pages renvoient 200, toutes les redirections pointent au bon endroit) et une relecture manuelle ligne à ligne, mais **pas encore ouvert dans un vrai navigateur, desktop et mobile**.
- **Audit Lighthouse** (cible ≥ 95) non lancé — nécessite un navigateur.
- **MITRE ATT&CK** : plusieurs étapes des frises RedEye/Handler sont marquées « À vérifier (attack.mitre.org) » car l'ID exact n'a pas pu être confirmé avec certitude à partir du résumé sécurisé des writeups ; à valider toi-même avant publication.

## Vérification anti-secrets

Lancée à plusieurs reprises pendant la construction, résultat vide à chaque fois :

```
grep -rEn "[a-f0-9]{32}|HelloKitty|changeit|S3rv1ce|UfFvV|AirwaysAudit|aad3b435|krb5tgs" --include=*.html --include=*.js --include=*.json .
```

À relancer toi-même avant toute publication, et à chaque modification future des pages writeups.
