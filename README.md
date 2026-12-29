<div align="center">

# 🍳 Food Recipes

**Search it. Explore it. Cook it. 😋**


</div>

---

## 📖 About

A React app to browse, search and explore delicious recipes, powered by the [DummyJSON Recipes API](https://dummyjson.com/docs/recipes). 🍕🥗🍜

## 📑 Contents

- [Features](#-features)
- [How It Works](#-how-it-works)
- [Getting Started](#-getting-started)
- [What I Learned](#-what-i-learned)

## ✨ Features

- 📡 **Fetch recipes** from the API using Axios
- 🃏 **Recipe cards** to show each dish
- ➕ **Load More** button to see more recipes
- 📖 **Recipe details**: click any food to see extra information
- 🔍 **Search** for a particular food
- ⏳ **Loading screen** while recipes are fetched
- 🚫 **Not Found page** for wrong URLs

## 🔄 How It Works

1. 🏠 Open the home page and the first 6 recipes load.
2. 🔍 Type a dish name and press **Search**.
3. ➕ Press **Load More** for the next 6 results.
4. 👆 Click a recipe to see its details.

## 🛠️ Tech Stack

- ⚛️ React
- ⚡ Vite
- 🧭 React Router DOM
- 📡 Axios
- 🎨 Tailwind CSS

## 📂 Folder Structure

```
Food_recipes/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── Recipes_card.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Recipes.jsx
│   │   └── Notfound.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## 🚀 Getting Started

```bash
# 1. Go to the project folder
cd Food_recipes

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open the local URL shown in your terminal. 🌐

## 🔗 API Endpoints Used

| Purpose | Endpoint |
|---|---|
| 🍽️ All recipes | `https://dummyjson.com/recipes?limit=6&skip=0` |
| 🔍 Search | `https://dummyjson.com/recipes/search?q=pizza` |
| 📖 Single recipe | `https://dummyjson.com/recipes/{id}` |

## 📚 What I Learned

- 🧭 Routing with React Router DOM
- ❓ Query parameters
- 🆔 URL parameters with `useParams`
- 🔗 Navigation with `Link` and `useNavigate`
- 📝 Form handling with `FormData`
- 🪝 `useState` and `useEffect`
- ⚠️ Loading and error handling in API calls

## 🔮 Future Improvements

- ❤️ Save favourite recipes
- 🏷️ Filter by cuisine or meal type
- ⌛ Search while typing (debouncing)

## 👨‍💻 Author

**Sunny** ❤️

⭐ If you like this project, give it a star!