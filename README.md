<div align="center">

# 🍛 Rasa Piyasa (Rasa Piya)
### Authentic Sri Lankan Food & Recipe Guide

A modern, responsive web application celebrating traditional Sri Lankan cuisine—featuring real-time search, multi-criteria filtering, a smart ingredient-matching engine, and persistent favorites.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-2ea44f?style=for-the-badge&logo=githubpages&logoColor=white)](https://gayan351.github.io/rasa-piyasa/)
[![Repository](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/gayan351/rasa-piyasa)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#tech-stack)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#tech-stack)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#tech-stack)

</div>

---

## 📌 Overview

**Rasa Piyasa** helps food lovers discover traditional Sri Lankan dishes, explore local ingredients, and follow easy step-by-step instructions. Whether you are looking for a quick *Pol Sambol*, a classic *Chicken Kottu*, or figuring out what to cook with the ingredients already in your kitchen, Rasa Piyasa makes it effortless.

## ✨ Key Features

| Feature | Description |
| :--- | :--- |
| **Category Explorer** | Browse iconic Sri Lankan food categories including *Rice & Curry*, *Hoppers*, *Kottu*, *Sambol*, and *Traditional Sweets*. |
| **Live Search & Multi-Filters** | Instantly filter recipes by keyword, category, food type (*Vegetarian / Non-Vegetarian*), difficulty level, and maximum cooking time. |
| **Smart Ingredient Finder** | Select ingredients you have at home in the *"What Can I Cook Today?"* section to discover matching recipes and see what else you need. |
| **Interactive Recipe View** | Clean detail view displaying preparation time, difficulty, full ingredient list, and step-by-step cooking directions. |
| **Persistent Favorites** | Bookmark your favorite dishes using browser `localStorage` so your saved collection remains available across visits. |
| **Responsive UI** | Mobile-first navigation menu and adaptable card grids designed to work smoothly across desktop, tablet, and mobile devices. |

---

## 🛠️ Tech Stack

* **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+)
* **UI Icons:** Font Awesome 6
* **Client-Side Persistence:** Web Storage API (`localStorage`)
* **Backend Integration (Prepared):** Firebase SDK (`firebase-config.js` configured for Auth & Firestore)
* **Deployment:** GitHub Pages

---

## 📂 Project Structure

```text
rasa-piyasa/
├── index.html                 # Main application markup & layout
├── css/
│   └── style.css              # Responsive styling & theme rules
├── js/
│   ├── recipes.js             # Structured dataset of Sri Lankan recipes
│   ├── app.js                 # Core search, filter, favorites & UI logic
│   ├── ingredient-finder.js   # Smart ingredient-matching engine
│   └── firebase-config.js     # Firebase initialization (Auth & Firestore)
├── images/
│   ├── Logo.png               # Brand logo
│   ├── favicon.png            # Browser tab icon
│   └── ...                    # Dish & category photography
└── README.md                  # Project documentation
```

---

## 🚀 Getting Started

To run this project locally on your machine:

1. **Clone the repository**
   ```bash
   git clone https://github.com/gayan351/rasa-piyasa.git
   ```

2. **Navigate to the project folder**
   ```bash
   cd rasa-piyasa
   ```

3. **Launch the application**
   Open `index.html` directly in your browser, or run it with the **Live Server** extension in Visual Studio Code for the best experience.

---

## 🗺️ Future Enhancements

* [ ] Expand the recipe collection with *Traditional Sweets* (Kavum, Kokis, Aluwa) and regional specialties.
* [ ] Integrate Firebase Authentication and Cloud Firestore to sync user favorites across devices.
* [ ] Add user-submitted recipes, ratings, and comments.
* [ ] Include serving-size scaling and printable recipe cards.

---

## 👤 Author

**Gayan**  
* GitHub: [@gayan351](https://github.com/gayan351)  
* Live Project: [gayan351.github.io/rasa-piyasa](https://gayan351.github.io/rasa-piyasa/)

---

## 📄 License

© 2026 **Rasa Piyasa (Rasa Piya)**. All Rights Reserved.
