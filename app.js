
"use strict";

// =====================================
// RASA PIYA - RECIPE SYSTEM
// =====================================

const recipeContainer = document.getElementById("recipeContainer");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const typeFilter = document.getElementById("typeFilter");
const difficultyFilter = document.getElementById("difficultyFilter");
const timeFilter = document.getElementById("timeFilter");
const filterButtons = document.querySelectorAll(".filter-btn");
const categoryExploreButtons = document.querySelectorAll(".category-explore-btn");
const favoritesContainer = document.getElementById("favoritesContainer");

const findRecipeBtn = document.getElementById("findRecipeBtn");
const clearIngredientsBtn = document.getElementById("clearIngredientsBtn");
const ingredientFinder = document.getElementById("ingredientFinder");

let selectedCategory = "All";
let selectedIngredients = [];
let ingredientFinderReady = false;

// =====================================
// HELPERS
// =====================================

function normalize(value) {
    return String(value ?? "").trim().toLowerCase();
}

function getRecipeImage(recipe) {
    return recipe.image || recipe.imageUrl || recipe.img || "";
}

function getRecipeIngredients(recipe) {
    return Array.isArray(recipe.ingredients) ? recipe.ingredients : [];
}

// =====================================
// FAVORITES
// =====================================

let favoriteIds = [];

try {
    const savedFavorites = JSON.parse(
        localStorage.getItem("rasaPiyaFavorites") || "[]"
    );

    if (Array.isArray(savedFavorites)) {
        favoriteIds = savedFavorites.map(String);
    }
} catch (error) {
    console.error("Could not load favorites:", error);
}

function saveFavorites() {
    try {
        localStorage.setItem(
            "rasaPiyaFavorites",
            JSON.stringify(favoriteIds)
        );
    } catch (error) {
        console.error("Could not save favorites:", error);
    }
}

function toggleFavorite(recipeId) {
    const id = String(recipeId);

    if (favoriteIds.includes(id)) {
        favoriteIds = favoriteIds.filter(item => item !== id);
    } else {
        favoriteIds.push(id);
    }

    saveFavorites();
    filterRecipes();
    displayFavorites();
}

function displayFavorites() {
    if (!favoritesContainer || !Array.isArray(recipes)) return;

    favoritesContainer.replaceChildren();

    const favoriteRecipes = recipes.filter(recipe =>
        favoriteIds.includes(String(recipe.id))
    );

    if (favoriteRecipes.length === 0) {
        const message = document.createElement("p");
        message.textContent = "No favourite recipes saved yet.";
        favoritesContainer.appendChild(message);
        return;
    }

    favoriteRecipes.forEach(recipe => {
        const card = document.createElement("article");
        card.className = "recipe-card";

        const imageWrapper = document.createElement("div");
        imageWrapper.className = "recipe-image";

        const imageUrl = getRecipeImage(recipe);

        if (imageUrl) {
            const image = document.createElement("img");
            image.src = imageUrl;
            image.alt = `${recipe.name || "Sri Lankan food"}`;
            image.loading = "lazy";

            image.addEventListener("error", () => {
                imageWrapper.classList.add("image-missing");
                imageWrapper.replaceChildren();

                const placeholder = document.createElement("span");
                placeholder.textContent = "🍛";
                imageWrapper.appendChild(placeholder);
            }, { once: true });

            imageWrapper.appendChild(image);
        } else {
            imageWrapper.classList.add("image-missing");
            imageWrapper.textContent = "🍛";
        }

        const info = document.createElement("div");
        info.className = "recipe-info";

        const title = document.createElement("h3");
        title.textContent = recipe.name || "Untitled Recipe";

        const category = document.createElement("p");
        category.textContent = recipe.category || "Sri Lankan Food";

        const actions = document.createElement("div");
        actions.className = "recipe-actions";

        const viewButton = document.createElement("button");
        viewButton.type = "button";
        viewButton.className = "view-recipe-btn";
        viewButton.textContent = "View Recipe";
        viewButton.addEventListener("click", () => viewRecipe(recipe.id));

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "favorite-btn";
        removeButton.textContent = "💔 Remove Favorite";
        removeButton.addEventListener("click", () => toggleFavorite(recipe.id));

        actions.append(viewButton, removeButton);
        info.append(category, title, actions);
        card.append(imageWrapper, info);
        favoritesContainer.appendChild(card);
    });
}

// =====================================
// DISPLAY RECIPE CARDS
// =====================================

function displayRecipes(recipeList) {
    if (!recipeContainer) {
        console.error('Missing element "#recipeContainer".');
        return;
    }

    recipeContainer.replaceChildren();

    if (!Array.isArray(recipeList) || recipeList.length === 0) {
        const message = document.createElement("div");
        message.className = "no-results";

        const heading = document.createElement("h3");
        heading.textContent = "😢 No food found";

        const paragraph = document.createElement("p");
        paragraph.textContent =
            "Try another search or choose a different category.";

        const resetButton = document.createElement("button");
        resetButton.type = "button";
        resetButton.textContent = "Show All Recipes";
        resetButton.addEventListener("click", resetFilters);

        message.append(heading, paragraph, resetButton);
        recipeContainer.appendChild(message);
        return;
    }

    recipeList.forEach(recipe => {
        const card = document.createElement("article");
        card.className = "recipe-card";

        const imageWrapper = document.createElement("div");
        imageWrapper.className = "recipe-image";

        const imageUrl = getRecipeImage(recipe);

        if (imageUrl) {
            const image = document.createElement("img");
            image.src = imageUrl;
            image.alt = `${recipe.name || "Sri Lankan food"}`;
            image.loading = "lazy";

            image.addEventListener("error", () => {
                imageWrapper.classList.add("image-missing");
                imageWrapper.replaceChildren();

                const placeholder = document.createElement("span");
                placeholder.textContent = "🍛";
                placeholder.setAttribute("aria-label", "Image unavailable");

                imageWrapper.appendChild(placeholder);
            }, { once: true });

            imageWrapper.appendChild(image);
        } else {
            imageWrapper.classList.add("image-missing");
            imageWrapper.textContent = "🍛";
        }

        const info = document.createElement("div");
        info.className = "recipe-info";

        const category = document.createElement("span");
        category.className = "recipe-category";
        category.textContent = recipe.category || "Sri Lankan Food";

        const name = document.createElement("h3");
        name.textContent = recipe.name || "Untitled Recipe";

        const description = document.createElement("p");
        description.className = "recipe-description";
        description.textContent =
            recipe.description || "Discover this delicious traditional recipe.";

        const cookingTime = document.createElement("p");
        cookingTime.textContent = `⏱ ${recipe.time ?? "?"} minutes`;

        const difficulty = document.createElement("p");
        difficulty.textContent =
            `Difficulty: ${recipe.difficulty || "Not specified"}`;

        const type = document.createElement("p");
        type.textContent = `Food type: ${recipe.type || "Traditional"}`;

        const actions = document.createElement("div");
        actions.className = "recipe-actions";

        const viewButton = document.createElement("button");
        viewButton.type = "button";
        viewButton.className = "view-recipe-btn";
        viewButton.textContent = "View Recipe";
        viewButton.addEventListener("click", () => viewRecipe(recipe.id));

        const favoriteButton = document.createElement("button");
        favoriteButton.type = "button";
        favoriteButton.className = "favorite-btn";

        function updateFavoriteButton() {
            const isFavorite = favoriteIds.includes(String(recipe.id));

            favoriteButton.textContent = isFavorite
                ? "❤️ Remove Favorite"
                : "🤍 Add to Favorites";

            favoriteButton.setAttribute("aria-pressed", String(isFavorite));
        }

        updateFavoriteButton();

        favoriteButton.addEventListener("click", () => {
            toggleFavorite(recipe.id);
        });

        actions.append(viewButton, favoriteButton);
        info.append(category, name, description, cookingTime, difficulty, type, actions);
        card.append(imageWrapper, info);

        recipeContainer.appendChild(card);
    });
}

// =====================================
// SEARCH AND FILTER
// =====================================

function filterRecipes() {
    if (typeof recipes === "undefined" || !Array.isArray(recipes)) {
        console.error("Recipe data is missing. Check js/recipes.js.");
        return;
    }

    const searchText = normalize(searchInput?.value);
    const selectedType = typeFilter?.value || "All";
    const selectedDifficulty = difficultyFilter?.value || "All";
    const selectedTime = timeFilter?.value || "All";

    const filteredRecipes = recipes.filter(recipe => {
        const searchableText = [
            recipe.name,
            recipe.category,
            recipe.description,
            recipe.type,
            ...getRecipeIngredients(recipe)
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            normalize(recipe.category) === normalize(selectedCategory);

        const matchesType =
            selectedType === "All" ||
            normalize(recipe.type) === normalize(selectedType);

        const matchesDifficulty =
            selectedDifficulty === "All" ||
            normalize(recipe.difficulty) === normalize(selectedDifficulty);

        const matchesTime =
            selectedTime === "All" ||
            (
                Number.isFinite(Number(recipe.time)) &&
                Number(recipe.time) <= Number(selectedTime)
            );

        const ingredientNames = getRecipeIngredients(recipe).map(normalize);

        const matchesIngredients =
            selectedIngredients.length === 0 ||
            selectedIngredients.every(selected =>
                ingredientNames.some(ingredient => ingredient.includes(normalize(selected)))
            );

        return (
            matchesSearch &&
            matchesCategory &&
            matchesType &&
            matchesDifficulty &&
            matchesTime &&
            matchesIngredients
        );
    });

    displayRecipes(filteredRecipes);
}

// =====================================
// CATEGORY FILTER BUTTONS
// =====================================

function selectCategory(category, shouldScroll = false) {
    selectedCategory = category || "All";

    filterButtons.forEach(button => {
        const active = normalize(button.dataset.category || "All") ===
            normalize(selectedCategory);

        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
    });

    filterRecipes();

    if (shouldScroll) {
        document.getElementById("search")?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        selectCategory(button.dataset.category || "All");
    });
});

// Category-card Explore Recipes buttons
categoryExploreButtons.forEach(button => {
    button.addEventListener("click", () => {
        const category = button.dataset.category || "All";

        // Clear text and advanced filters so the selected category
        // can be explored without unrelated filter restrictions.
        if (searchInput) searchInput.value = "";
        if (typeFilter) typeFilter.value = "All";
        if (difficultyFilter) difficultyFilter.value = "All";
        if (timeFilter) timeFilter.value = "All";

        selectedIngredients = [];
        updateIngredientCheckboxes();

        selectCategory(category, true);
    });
});

// =====================================
// RESET FILTERS
// =====================================

function resetFilters() {
    if (searchInput) searchInput.value = "";
    if (typeFilter) typeFilter.value = "All";
    if (difficultyFilter) difficultyFilter.value = "All";
    if (timeFilter) timeFilter.value = "All";

    selectedIngredients = [];
    updateIngredientCheckboxes();
    selectCategory("All");
}

// =====================================
// VIEW RECIPE DETAILS
// =====================================

function viewRecipe(id) {
    const recipe = recipes.find(item => String(item.id) === String(id));

    if (!recipe) {
        alert("Recipe not found. Check recipe IDs in recipes.js.");
        return;
    }

    const details = document.getElementById("recipeDetails");
    const name = document.getElementById("detailName");
    const category = document.getElementById("detailCategory");
    const time = document.getElementById("detailTime");
    const difficulty = document.getElementById("detailDifficulty");
    const ingredients = document.getElementById("detailIngredients");
    const steps = document.getElementById("detailSteps");

    if (!details || !name || !category || !time || !difficulty ||
        !ingredients || !steps) {
        alert("Some recipe detail elements are missing from index.html.");
        return;
    }

    name.textContent = recipe.name || "Untitled Recipe";
    category.textContent = recipe.category || "Traditional Food";
    time.textContent = recipe.time ?? "Not specified";
    difficulty.textContent = recipe.difficulty || "Not specified";

    ingredients.replaceChildren();
    steps.replaceChildren();

    getRecipeIngredients(recipe).forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        ingredients.appendChild(li);
    });

    (Array.isArray(recipe.steps) ? recipe.steps : []).forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        steps.appendChild(li);
    });

    details.hidden = false;
    details.scrollIntoView({ behavior: "smooth", block: "start" });
}

document.getElementById("backToRecipes")?.addEventListener("click", () => {
    const details = document.getElementById("recipeDetails");
    if (details) details.hidden = true;

    document.getElementById("recipes")?.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

// =====================================
// INGREDIENT FINDER
// =====================================

function getAllIngredients() {
    if (typeof recipes === "undefined" || !Array.isArray(recipes)) {
        return [];
    }

    const ingredientMap = new Map();

    recipes.forEach(recipe => {
        getRecipeIngredients(recipe).forEach(ingredient => {
            const label = String(ingredient).trim();

            if (label) {
                const key = normalize(label);
                if (!ingredientMap.has(key)) {
                    ingredientMap.set(key, label);
                }
            }
        });
    });

    return [...ingredientMap.values()].sort((a, b) => a.localeCompare(b));
}

function updateIngredientCheckboxes() {
    if (!ingredientFinder) return;

    const allIngredients = getAllIngredients();
    ingredientFinder.replaceChildren();

    if (allIngredients.length === 0) {
        const message = document.createElement("p");
        message.className = "finder-hint";
        message.textContent =
            "No ingredients are available. Check the ingredients in recipes.js.";
        ingredientFinder.appendChild(message);
        return;
    }

    allIngredients.forEach((ingredient, index) => {
        const label = document.createElement("label");
        label.className = "ingredient-option";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.value = ingredient;
        checkbox.id = `ingredient-${index}`;
        checkbox.checked = selectedIngredients.some(
            item => normalize(item) === normalize(ingredient)
        );

        checkbox.addEventListener("change", () => {
            if (checkbox.checked) {
                if (!selectedIngredients.some(
                    item => normalize(item) === normalize(ingredient)
                )) {
                    selectedIngredients.push(ingredient);
                }
            } else {
                selectedIngredients = selectedIngredients.filter(
                    item => normalize(item) !== normalize(ingredient)
                );
            }
        });

        const text = document.createElement("span");
        text.textContent = ingredient;

        label.append(checkbox, text);
        ingredientFinder.appendChild(label);
    });
}

findRecipeBtn?.addEventListener("click", () => {
    if (selectedIngredients.length === 0) {
        alert("Please select at least one ingredient first.");
        return;
    }

    // Remove other restrictions so the finder can search all categories.
    if (searchInput) searchInput.value = "";
    if (typeFilter) typeFilter.value = "All";
    if (difficultyFilter) difficultyFilter.value = "All";
    if (timeFilter) timeFilter.value = "All";

    selectCategory("All");

    document.getElementById("search")?.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

clearIngredientsBtn?.addEventListener("click", () => {
    selectedIngredients = [];
    updateIngredientCheckboxes();
    filterRecipes();
});

// =====================================
// SEARCH EVENT LISTENERS
// =====================================

searchBtn?.addEventListener("click", filterRecipes);

searchInput?.addEventListener("input", filterRecipes);

searchInput?.addEventListener("keydown", event => {
    if (event.key === "Enter") filterRecipes();
});

typeFilter?.addEventListener("change", filterRecipes);
difficultyFilter?.addEventListener("change", filterRecipes);
timeFilter?.addEventListener("change", filterRecipes);

// =====================================
// INITIALIZE
// =====================================

if (typeof recipes !== "undefined" && Array.isArray(recipes)) {
    updateIngredientCheckboxes();
    filterRecipes();
    displayFavorites();
} else {
    console.error(
        "Could not load recipes.js. Check that it loads before app.js."
    );
}

// =================================
// MOBILE NAVIGATION MENU
// =================================

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", function () {
        mainNav.classList.toggle("active");

        const isOpen = mainNav.classList.contains("active");
        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    // Close menu after clicking a navigation link
    document.querySelectorAll("#mainNav .nav-link").forEach(link => {
        link.addEventListener("click", function () {
            mainNav.classList.remove("active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}
