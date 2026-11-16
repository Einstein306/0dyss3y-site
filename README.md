# 0dyss3y — portfolio cybersécurité de Joël Ekoué Kouvahe

Site personnel statique (HTML/CSS/JS, sans dépendance ni build) hébergé sur GitHub Pages.

**En ligne :** https://joelkouvahe50.github.io/0dyss3y-site/

## À propos

Portfolio de Joël Ekoué Kouvahe (0dyss3y) — Administrateur Réseau & Système Junior, SOC Analyst Junior et Network Pentester basé à Lomé, Togo. Le site documente mes expériences professionnelles, ma formation, mes certifications et mes projets techniques en cybersécurité (Active Directory, SIEM/détection d'intrusion, phishing, réseau, pentest web), avec une approche transparente qui inclut aussi les limites et ce qui a échoué.

Le site est disponible en français (racine) et en anglais (`/en/`), via le sélecteur de langue présent dans la barre latérale de chaque page.

## Structure

```
index.html                       Accueil : présentation, compteurs, journal des projets
projets.html                     Liste complète des projets documentés
achievements.html                Parcours : expériences, formation, certifications, CTF
about.html                       À propos : identité, compétences, formation

projet-gophish-phishing.html     Simulation de phishing avec Gophish
projet-apast-siem.html           APAST : détection d'intrusion (Suricata, ELK, Telegram)
projet-active-directory.html     Déploiement Active Directory pour un client fictif
projet-lab-cisco.html            Lab Cisco : VLAN, Trunk, STP, EtherChannel, OSPF, ACL
projet-siem-bruteforce.html      Déploiement SIEM et détection d'attaques par force brute
projet-ad-pentest-logs.html      Lab AD : tests d'intrusion et analyse des journaux Windows
projet-mitre-attack.html         Analyse d'événements et mapping MITRE ATT&CK
projet-ids-ioc.html              Analyse d'alertes IDS, extraction d'IOC, règles de détection
projet-pentest-web-owasp.html    Pentest web : OWASP Top 10 (DVWA, WebGoat, OWASP ZAP)

en/                               Miroir anglais de toutes les pages ci-dessus

style.css                        Feuille de style unique (thème sombre, IBM Plex Mono/Sans)
app.js                           Menu mobile (ouverture/fermeture de la sidebar)
```

Certaines pages projet contiennent des sections marquées **« À COMPLÉTER »** : il s'agit d'informations réelles (dates précises, architecture, résultats chiffrés, captures d'écran) qui restent à fournir avant publication définitive — le contenu n'est jamais inventé.

## Déploiement

Site statique, aucune étape de build. GitHub Pages sert directement les fichiers depuis la branche publiée. Tous les chemins sont relatifs pour fonctionner sous le sous-répertoire `/0dyss3y-site/`.

## Contact

- Email : kouvahejoel4@gmail.com
- GitHub : [@joelkouvahe50](https://github.com/joelkouvahe50)
- LinkedIn : voir le lien sur le site
