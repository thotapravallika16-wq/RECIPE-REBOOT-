const API_KEY = "51317454-70a3e581bac61856bdc90b80a";
const groceryItems = [
    "Tomato", "Potato", "Onion", "Rice", "Egg",
    "Milk", "Bread", "Oil", "Chilli", "Butter",
    "Cheese", "Salt", "Sugar", "Carrot", "Capsicum"
  ];
  
  window.onload = async function () {
    const container = document.getElementById("grocery-list");
    container.innerHTML = "";
  
    for (let item of groceryItems) {
      const imageUrl = await fetchImage(`${item} food ingredient`);
      const itemHTML = document.createElement("div");
      itemHTML.classList.add("item");
      itemHTML.innerHTML = `
        <img src="${imageUrl}" alt="${item}" />
        <label><input type="checkbox" value="${item}"> ${item}</label>
      `;
  
      // ✅ Make entire card clickable
      itemHTML.addEventListener("click", () => {
        const checkbox = itemHTML.querySelector("input[type='checkbox']");
        checkbox.checked = !checkbox.checked;
        itemHTML.classList.toggle("selected", checkbox.checked);
      });
  
      container.appendChild(itemHTML);
    }
  };
  

async function fetchImage(keyword) {
  try {
    const res = await fetch(`https://pixabay.com/api/?key=${API_KEY}&q=${keyword}&image_type=photo&per_page=3`);
    const data = await res.json();
    return data.hits[0]?.webformatURL || `https://placehold.co/100x100?text=${keyword}`;
  } catch (err) {
    return `https://placehold.co/100x100?text=${keyword}`;
  }
}

function filterItems() {
    const search = document.getElementById("search").value.toLowerCase();
    const items = document.querySelectorAll(".item");
  
    items.forEach(item => {
      const labelText = item.querySelector("label").textContent.toLowerCase();
      item.style.display = labelText.includes(search) ? "block" : "none";
    });
  }

  
  async function findRecipe() {
    const selectedItems = Array.from(document.querySelectorAll('input[type="checkbox"]:checked'))
      .map(cb => cb.value.toLowerCase())
      .sort();
  
    const recipeBox = document.getElementById("recipe-result");
    recipeBox.innerText = "🍽️ Searching for a recipe...";
  
    try {
      const res = await fetch("./recipes.json");
      const recipes = await res.json();
  
      let foundRecipe = null;
  
      for (const recipe of recipes) {
        const ingredients = [...recipe.ingredients].sort();
        if (JSON.stringify(ingredients) === JSON.stringify(selectedItems)) {
          foundRecipe = recipe;
          break;
        }
      }
  
      if (foundRecipe) {
        const recipeIndex = recipes.indexOf(foundRecipe);
        window.location.href = `detailed-recipe.html?recipe=${recipeIndex}`;
      } else {
        recipeBox.innerText = "❌ No recipe found. Try selecting different ingredients.";
      }
    } catch (err) {
      recipeBox.innerText = "❌ Failed to load recipes.";
      console.error(err);
    }
  }
  
  
  
  
  
  
