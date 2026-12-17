
(function () {
    "use strict";

    // Available ingredient choices
    const ingredientsList = [
        "Chicken",
        "Godamba Roti",
        "Onion",
        "Carrot",
        "Leek",
        "Egg",
        "Soy Sauce",
        "Rice Flour",
        "Coconut Milk",
        "Sugar",
        "Salt",
        "Water",
        "Grated Coconut",
        "Red Chillies",
        "Lime",
        "Chilli Powder",
        "Red Lentils",
        "Curry Leaves",
        "Turmeric Powder",
        "Curry Powder",
        "Tomatoes",
        "Cinnamon"
    ];

    const ingredientFinder =
        document.getElementById("ingredientFinder");

    const findButton =
        document.getElementById("findRecipeBtn");

    const clearButton =
        document.getElementById("clearIngredientsBtn");

    if (!ingredientFinder || !findButton || !clearButton) {
        console.error("Ingredient finder HTML elements are missing.");
        return;
    }

    // Get recipes from recipes.js
    function getRecipes() {
        if (typeof recipes !== "undefined" && Array.isArray(recipes)) {
            return recipes;
        }

        return window.recipes || [];
    }

    // Normalize text for ingredient comparison
    function normalize(value) {
        return String(value)
            .toLowerCase()
            .replace(/[^a-z0-9\s]/g, " ")
            .replace(/\s+/g, " ")
            .trim();
    }

    // Generate ingredient checkboxes
    ingredientFinder.innerHTML = `
        <div class="ingredient-options">
            ${ingredientsList.map(ingredient => `
                <label class="ingredient-option">
                    <input
                        type="checkbox"
                        class="ingredient-checkbox"
                        value="${ingredient}"
                    >
                    <span>${ingredient}</span>
                </label>
            `).join("")}
        </div>
    `;

    // Create an area for matching recipes
    const resultsContainer = document.createElement("div");

    resultsContainer.id = "finderResults";
    resultsContainer.setAttribute("aria-live", "polite");

    document.querySelector(".finder-content")
        .appendChild(resultsContainer);

    // Find selected ingredients
    function getSelectedIngredients() {
        return Array.from(
            ingredientFinder.querySelectorAll(
                ".ingredient-checkbox:checked"
            )
        ).map(input => input.value);
    }

    // Display matching recipes
    function findMyRecipes() {
        const selected = getSelectedIngredients();

        if (selected.length === 0) {
            resultsContainer.innerHTML = `
                <p class="finder-message">
                    Please select at least one ingredient first.
                </p>
            `;
            return;
        }

        const allRecipes = getRecipes();

        if (allRecipes.length === 0) {
            resultsContainer.innerHTML = `
                <p class="finder-message">
                    No recipe data is available.
                </p>
            `;
            return;
        }

        const matchingRecipes = allRecipes.map(recipe => {
            const recipeIngredients = recipe.ingredients || [];

            const matched = selected.filter(selectedItem =>
                recipeIngredients.some(item =>
                    normalize(item).includes(normalize(selectedItem))
                )
            );

            const missing = recipeIngredients.filter(item =>
                !selected.some(selectedItem =>
                    normalize(item).includes(normalize(selectedItem))
                )
            );

            return {
                recipe,
                matched,
                missing
            };
        })
        .filter(result => result.matched.length > 0)
        .sort((a, b) => b.matched.length - a.matched.length);

        if (matchingRecipes.length === 0) {
            resultsContainer.innerHTML = `
                <p class="finder-message">
                    No matching recipes found. Try selecting different ingredients.
                </p>
            `;
            return;
        }

        resultsContainer.innerHTML = `
            <h3 class="finder-results-title">
                🍛 We found ${matchingRecipes.length} recipe(s) for you!
            </h3>

            <div class="finder-results-grid">
                ${matchingRecipes.map(result => `
                    <article class="finder-recipe-card">

                        ${result.recipe.image
                            ? `<img src="${result.recipe.image}"
                                alt="${result.recipe.name}"
                                class="finder-recipe-image"
                                loading="lazy">`
                            : ""
                        }

                        <div class="finder-recipe-info">

                            <h3>${result.recipe.name}</h3>

                            <p>
                                Category: ${result.recipe.category}
                            </p>

                            <p>
                                Cooking Time: ${result.recipe.time || result.recipe.cookingTime} minutes
                            </p>

                            <p class="matched-ingredients">
                                ✅ Matching ingredients:
                                ${result.matched.join(", ")}
                            </p>

                            <p class="missing-ingredients">
                                Other ingredients needed:
                                ${result.missing.length
                                    ? result.missing.slice(0, 5).join(", ")
                                    : "None listed"
                                }
                            </p>

                            <button
                                type="button"
                                class="finder-view-btn"
                                data-recipe-id="${result.recipe.id}">
                                View Recipe
                            </button>

                        </div>
                    </article>
                `).join("")}
            </div>
        `;

        resultsContainer.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });
    }

    // Find button
    findButton.addEventListener("click", findMyRecipes);

    // Clear button
    clearButton.addEventListener("click", function () {

        ingredientFinder
            .querySelectorAll(".ingredient-checkbox")
            .forEach(input => {
                input.checked = false;
            });

        resultsContainer.innerHTML = "";

    });

    // View recipe using the existing recipe details feature
    resultsContainer.addEventListener("click", function (event) {

        const button = event.target.closest(".finder-view-btn");

        if (!button) return;

        const recipeId = Number(button.dataset.recipeId);

        if (typeof viewRecipe === "function") {
            viewRecipe(recipeId);

            const details = document.getElementById("recipeDetails");

            if (details) {
                details.hidden = false;
                details.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        } else {
            alert("Recipe details function was not found. Please check app.js.");
        }

    });

    console.log("Rasa Piya Ingredient Finder loaded successfully.");

})();
