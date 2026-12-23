# 🇺🇸 Parle comme un Américain

Application web d'apprentissage de l'**anglais américain familier**, Designed pour les mobiles (iPhone / Android) et instalable comme une app.

## ✨ Fonctionnalités

- **📚 10 catégories de leçons** — Entre amis, restaurant, travail, téléphone, rendez-vous, voyage, achats, santé, vie quotidienne, expressions US
- **💬 plus de 150 expressions** avec traduction française et notes d'explication
- **🔊 Prononciation vocale américaine** — touchez 🔊 sur n'importe quelle phrase, le téléphone la lit avec une voix US (ralentie pour les apprenants)
- **🎧 Lecture continue** — écoutez toute une leçon d'un coup
- **🎯 Quiz interactifs** — 10 questions aléatoires à chaque partie, avec correction et prononciation
- **🎤 Conversation rapide** — bouton central pour une phrase américaine au hasard
- **📊 Progression sauvegardée** — leçons terminées, expressions apprises, meilleur score, série de jours 🔥
- **📱 Installable** — ajoutée à l'écran d'accueil de l'iPhone comme une vraie app (PWA)
- **🎨 Design moderne** — décor SVG animé, animations fluides, thick mobile-first

## 🚀 Utilisation

### Sur iPhone (Safari)

1. Ouvrez l'adresse de l'application dans Safari
2. Appuyez sur **Partager** → **Sur l'écran d'accueil**
3. L'app s'ouvre comme une application native !

### En local

Ouvrez simplement `index.html` dans n'importe quel navigateur moderne.

> ⚠️ La prononciation vocale nécessite un navigateur avec la synthèse vocale (Safari, Chrome). Sur iPhone, la voix américaine dépend des voix installées sur le téléphone.

## 📁 Structure

```
├── index.html              Page principale
├── css/styles.css          Styles & animations
├── js/data.js              Banque de contenu (catégories & phrases)
├── js/app.js               Logique (navigation, TTS, quiz, progression)
├── assets/logo.svg         Icône de l'app
├── manifest.webmanifest    Configuration PWA
└── README.md
```

## 🎓 Public cible

- Élèves et étudiants souhaitant parler anglais américain naturel
- Professionnels préparant des rendez-vous d'affaires à l'international
- Voyageurs
- Toute personne souhaitant comprendre le slang et les expressions familières américains

## 🔧 Personnalisation

Pour ajouter du contenu, éditez `js/data.js` : chaque catégorie contient un tableau `phrases` avec `en`, `fr` et `note`.
