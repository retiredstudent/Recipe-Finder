const apiKey = "Hjsi/CFvAGtZAyykcLzntQ==j6OeSgjKTqzGzVhz"; // Replace with your actual key
const apiKeyPixabay = "52272297-eb6c26215e47e6c3e8f50edcb";

document.getElementById("search-button").addEventListener("click", getRecipe);

async function getRecipe() {
  const query = document.getElementById("search").value.trim();
  if (!query) return;

  document.getElementById("loader").style.display = "block";

  try {
    // Step 1: Fetch recipe from API Ninjas
    const ninjaURL = `https://api.api-ninjas.com/v1/recipe?query=${query}`;
    const ninjaResponse = await fetch(ninjaURL, {
      headers: { 'X-Api-Key': apiKey }
    });
    const ninjaData = await ninjaResponse.json();

    if (!ninjaData || ninjaData.length === 0) {
      document.getElementById("loader").style.display = "none";
      showNoRecipe();
      return;
    }

    const recipe = ninjaData[0];

    // Step 2: Fetch image from Pixabay
    const imageURL = await fetchPixabayImage(query);

    // Step 3: Display recipe
    document.getElementById("loader").style.display = "none";
    showRecipe(recipe, imageURL);

  } catch (error) {
    console.error("Error fetching recipe:", error);
    document.getElementById("loader").style.display = "none";
    showNoRecipe();
  }
}

async function fetchPixabayImage(query) {
  const url = `https://pixabay.com/api/?key=${apiKeyPixabay}&q=${encodeURIComponent(query)}&image_type=photo&category=food`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.hits && data.hits.length > 0) {
      return data.hits[0].webformatURL;
    } else {
      return "recipe finder/picture/placeholder.webp"; // fallback image
    }
  } catch (error) {
    console.error("Pixabay image fetch failed:", error);
    return "recipe finder/picture/placeholder.webp";
  }
}

function showRecipe(recipe, imageURL) {
  document.getElementById("recipe-container").style.display = "flex";
  document.getElementById("recipe-title").innerText = recipe.title;
  document.getElementById("meal-img").src = imageURL;

  // Instructions
  const instructionsContainer = document.getElementById("instructions");
  instructionsContainer.innerHTML = "";
  const steps = recipe.instructions.split(/[\r\n]+/).filter(s => s.trim());
  steps.forEach((step) => {
    const li = document.createElement("li");
    li.innerText = step.trim();
    instructionsContainer.appendChild(li);
  });

  // Ingredients
  const ingredientsList = document.getElementById("ingredients");
  ingredientsList.innerHTML = "";
  const items = recipe.ingredients.split("|").map(i => i.trim());
  items.forEach((item) => {
    const li = document.createElement("li");
    li.innerText = item;
    ingredientsList.appendChild(li);
  });
}

function showNoRecipe() {
  document.getElementById("recipe-container").style.display = "none";
  document.getElementById("recipe-title").innerText = "No recipe found!";
  document.getElementById("meal-img").src = "";
  document.getElementById("instructions").innerHTML = "";
  document.getElementById("ingredients").innerHTML = "";
}
window.addEventListener("DOMContentLoaded", () => {
  document.getElementById("search-button").addEventListener("click", getRecipe);
});
document.getElementById("dark-toggle").addEventListener("click", toggleDarkMode);

function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}
