# 🚀 TP React Débutant – Rapport Complet

---

# 📌 Introduction

Ce TP a pour objectif d’apprendre les bases de **React.js** à travers plusieurs étapes progressives :

* Manipulation des composants
* Gestion des états (useState)
* Gestion des formulaires
* Partage de données entre composants
* Utilisation du Context API

---

# 🧩 Étape 1 – Créer le projet React

Création du projet avec :

```bash
npx create-react-app tp-react-debutant
cd tp-react-debutant
npm start
```

✔️ Résultat : application React lancée sur `localhost:3000`

---

# 🧩 Étape 2 – Formulaire contrôlé

Création d’un formulaire avec `useState`.

✔️ Objectif :

* Stocker les valeurs dans le state
* Mettre à jour en temps réel

```javascript
const [nom, setNom] = useState('');
```

---

# 🧩 Étape 3 – Formulaire non contrôlé

Utilisation de `useRef` pour accéder directement aux champs.

✔️ Objectif :

* Récupérer les valeurs sans state

```javascript
const nomRef = useRef();
```

---

# 🧩 Étape 4 – Afficher les formulaires

Affichage dans `App.js` :

```javascript
<FormulaireControle />
<FormulaireNonControle />
```

✔️ Résultat : les deux formulaires apparaissent

---

# 🧩 Étape 5 – Lifting State Up

Partage de l’état entre composants parent et enfant.

✔️ Objectif :

* Synchroniser les données

---

# 🧩 Étape 6 – Convertisseur de température

Création d’un composant `TemperatureConvertor`.

✔️ Fonction :

* Saisie température
* Affichage résultat

---

# 🧩 Étape 7 – Context API

Création d’un contexte utilisateur :

```javascript
export const UtilisateurContext = createContext();
```

---

# 🧩 Étape 8 – Utilisation du contexte

Utilisation de `useContext` dans `Profil.js`

✔️ Fonction :

* Afficher utilisateur connecté
* Déconnexion

---
![alt text](<Screenshot 2026-03-22 174218.png>)
![alt text](<Screenshot 2026-03-22 174227.png>)

# 🧩 Étape 9 – Exercices (facultatifs)

---

## 🔥 Exercice 1 – Formulaire d’inscription

Ajout d’un formulaire avec :

* Nom
* Email
* Mot de passe

✔️ Utilisation de `useState`

---

## 🔥 Exercice 2 – Température synchronisée

Ajout de 2 champs :

* Celsius
* Fahrenheit

✔️ Conversion automatique :

```javascript
C → F : (c * 9/5) + 32
F → C : (f - 32) * 5/9
```

---

## 🔥 Exercice 3 – Reconnexion utilisateur

Ajout d’un bouton dans `Profil.js` :

✔️ Fonction :

* Déconnecter
* Reconnecter

```javascript
const reconnexion = () => {
  setUtilisateur({ nom: 'Alice', connecte: true });
};
```
![alt text](<Screenshot 2026-03-22 174834.png>)
---

# 📂 Structure du projet

```text
src/
├── App.js
├── FormulaireControle.js
├── FormulaireNonControle.js
├── TemperatureConvertor.js
├── TemperatureInput.js
├── Profil.js
├── UtilisateurContext.js
```
![alt text](image.png)
---

# ⚙️ Installation

```bash
npm install
npm start
```

---

---

# 🧠 Concepts appris

* useState
* useRef
* useContext
* Props
* Lifting State Up

---

# ⚠️ Problèmes rencontrés

* Mauvais import (`Profil` vs `Profile`)
* Projet lancé dans mauvais dossier
* Fichiers non sauvegardés

✔️ Solutions :

* Vérifier les chemins
* Sauvegarder (CTRL+S)
* Organiser les dossiers

---
🚀 Conclusion

Ce TP permet de maîtriser les bases essentielles de React :

✔️ Création de composants
✔️ Gestion des états
✔️ Communication entre composants
✔️ Utilisation du Context API

👉 Projet complet et fonctionnel 💯

👨‍💻 Auteur

Abderrahmane Souaiki