# 🇺🇸 Parle comme un Américain

Application web d'apprentissage de l'**anglais américain familier**, avec modèle
**freemium** (version gratuite + Premium par clé d'activation).

## ✨ Fonctionnalités

- **📚 10 catégories de leçons** — Entre amis, restaurant, travail, téléphone, rendez-vous, voyage, achats, santé, vie quotidienne, expressions US
- **💬 160 expressions** avec traduction française et notes d'explication
- **🔊 Prononciation vocale américaine** — voix US ralentie pour les apprenants
- **🎧 Lecture continue** d'une leçon entière
- **🎯 Quiz interactifs** — 10 questions aléatoires avec correction vocale
- **🎤 Conversation rapide** — phrase américaine au hasard
- **📊 Progression sauvegardée** — leçons, expressions, série de jours 🔥
- **📱 Installable** sur l'écran d'accueil (PWA)

## 👑 Modèle freemium

| Version | Contenu |
|---|---|
| **Gratuit** | 2 catégories : Entre amis + Expressions US (40 phrases), quiz de base |
| **Premium** | Toutes les 10 catégories (160 phrases), tout débloqué |

### Activer le Premium

1. Achetez une clé d'activation au créateur de l'app
2. Dans l'app : **Profil → Activer le Premium**
3. Entrez votre clé (format `AMER-XXXX-XXXX`)
4. Toutes les catégories se débloquent !

> 💡 Les clés sont vérifiées par empreinte SHA-256 : impossible de deviner une clé valide.

## 🚀 Utilisation

Ouvrez `index.html` dans un navigateur moderne, ou hébergez ce dossier sur
n'importe quel hébergeur statique (GitHub Pages, Netlify, Vercel...).

Sur iPhone : Safari → Partager → **Sur l'écran d'accueil** pour installer l'app.

## 📁 Structure

```
├── index.html              Page principale
├── css/styles.css          Styles & animations
├── js/data.js              Banque de contenu (catégories & phrases)
├── js/license.js           Système de licence (hash SHA-256)
├── js/app.js               Logique (navigation, TTS, quiz, progression)
├── assets/logo.svg         Icône de l'app
├── manifest.webmanifest    Configuration PWA
├── tools/generer-cles.js   Générateur de clés (pour le vendeur)
└── README.md
```

## 🔧 Pour le vendeur : générer de nouvelles clés

Avec Node.js installé :

```bash
node tools/generer-cles.js 5
```

Le script affiche 5 nouvelles clés en clair (à vendre) et leurs hash SHA-256
(à coller dans `js/license.js`, tableau `LICENSE_KEY_HASHES`).

## 🎓 Public cible

- Élèves et étudiants (collège, lycée, université)
- Professionnels et voyageurs
- Toute personne souhaitant parler anglais américain naturel
