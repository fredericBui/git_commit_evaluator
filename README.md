# Git Commit Scoring Script

Ce projet est un script Node.js permettant de **parcourir tous les commits d’un dépôt GitHub**, d’identifier leur **type** (selon une liste prédéfinie inspirée des _conventional commits_), puis de calculer un **score** basé sur la validité de ces types.

---

## 🚀 Fonctionnalités

- Récupère tous les commits d’un dépôt GitHub via l’API.
- Analyse le message de chaque commit pour en extraire un type (`feat`, `fix`, `docs`, etc.).
- Compare le type avec une liste de types valides.
- Incrémente un score pour chaque commit valide.
- Affiche :
  - le numéro du commit,
  - son message,
  - son type détecté,
  - le point obtenu (1 ou 0),
  - puis le score final.

---

## 📦 Installation

Assurez-vous d’avoir **Node.js 18+**.

1. Clonez ou copiez le script dans votre projet.
2. Installez la dépendance :

```bash
npm install node-fetch
```

---

## ⚙️ Configuration

Modifiez en haut du script les valeurs suivantes :

```js
const owner = "NOM_DU_PROPRIETAIRE"; // ex: "octocat"
const repo = "NOM_DU_REPO";          // ex: "Hello-World"
const branch = "main";
```

Les types de commits valides se trouvent ici :

```js
const validTypes = [
  "build", "ci", "feat", "fix", "perf",
  "refactor", "style", "docs", "test"
];
```

---

## ▶️ Utilisation

Exécutez simplement :

```bash
node index.js
```

Le script affichera la liste des commits analysés et un score final.

---

## 📝 Notes

- L’API GitHub est limitée à **60 requêtes/heure sans token**.  
  Pour un usage intensif, pensez à ajouter un **token GitHub** dans les headers.
- Ce script se base uniquement sur la structure :  
  **\`type: message du commit\`**.

---

## 📄 Licence

Libre d’utilisation et de modification.
