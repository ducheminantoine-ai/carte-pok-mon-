🎴 Pokémon Card Tracker
======================

Une application web pour gérer et tracker votre collection de cartes Pokémon !

## 🎯 Fonctionnalités

- ✅ **Ajouter des cartes** - Enregistrez vos cartes avec tous les détails
- 📊 **Trier par série** - Organisez votre collection par série
- 📈 **Suivi des prix** - Suivez l'évolution des prix de vos cartes
- 🎯 **Comptage** - Consultez le nombre total de cartes et leur valeur
- 💾 **Sauvegarde automatique** - Vos données sont sauvegardées localement

## 🚀 Démarrage rapide

### Prérequis
- Node.js (v14+)
- npm

### Installation

```bash
# Cloner le repository
git clone https://github.com/ducheminantoine-ai/carte-pok-mon-.git
cd carte-pok-mon-

# Installer les dépendances
npm install

# Démarrer l'application en développement
npm start
```

L'application s'ouvrira automatiquement sur `http://localhost:3000`

## 📦 Construction pour la production

```bash
# Construire l'application
npm run build

# Déployer sur GitHub Pages
npm run deploy
```

## 📱 Utilisation

### Ajouter une carte
1. Remplissez le formulaire à gauche avec les détails de la carte
2. Cliquez sur "Ajouter la carte"

### Gérer votre collection
- **Filtrer** - Sélectionnez une série pour filtrer
- **Trier** - Triez par série, nom ou prix
- **Modifier** - Cliquez sur ✏️ pour modifier une carte
- **Supprimer** - Cliquez sur 🗑️ pour supprimer une carte
- **Voir l'historique** - Cliquez sur ▶ pour voir l'évolution des prix

### Consulter les statistiques
Les statistiques principales s'affichent en haut :
- Nombre total de cartes
- Valeur totale de la collection
- Prix moyen
- Nombre de séries

## 💾 Données

Les données sont sauvegardées automatiquement dans le `localStorage` de votre navigateur. Aucun compte ou serveur n'est nécessaire !

## 🛠️ Technologie

- React 18
- CSS3
- localStorage API
- Responsive Design

## 📄 Licence

MIT

## 🤝 Contribution

Les contributions sont bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

## 📧 Support

Pour toute question ou suggestion, ouvrez une issue sur le repository.
