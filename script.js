const foodForm = document.getElementById("food-form");
const inputCalorie = document.getElementById("food-calories");
const addButton = document.getElementById("add-btn");
const totalCalorieDisplay = document.getElementById("total-calories");
const foodList = document.getElementById("food-list");
const resetButton = document.getElementById("reset-btn");
const inputFood = document.getElementById("food-name");
const lookupButton = document.getElementById("lookup-btn");
const lookupStatus = document.getElementById("lookup-status");


const STORAGE_KEY = "calorieFoods";
let foods = [];

// add a function load foods 
function loadFoods() {
    const savedFoods = localStorage.getItem(STORAGE_KEY);

    if (savedFoods !== null) {
        try {
        foods = JSON.parse(savedFoods);
          if (!Array.isArray(foods)) {
                foods = [];
            }

        }
        
      catch (error) {
        foods = [];
            console.log("Unable to load saved foods:", error);

      }
    }

   
}
// add function save records for food
function saveFoods() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(foods));
}
// calculate total calories
function calculateTotal() {
    let total = 0
    for (let i = 0; i < foods.length; i++) {
      total = total + foods[i].calories
    };

    totalCalorieDisplay.textContent = `${total} kcal`;
}
// display food records 
function displayFoods() {
    foodList.innerHTML = "";

    for (let i = 0; i < foods.length; i++) {
        let foodItem = document.createElement("li");
        let foodName = document.createElement("span");
        let foodCalories = document.createElement("span");
        let removeButton = document.createElement("button");
         //apply styling 
         foodItem.className = "flex justify-between items-center gap-4 bg-slate-800 p-4 rounded-lg";
        foodName.className = "font-medium text-white flex-1";
        foodCalories.className = "text-green-400 font-semibold";
        removeButton.className = " bg-red -900 text-red-400 px-3 py-2 rounded-lg hover:bg-red-900";



        foodName.textContent = foods[i].name;
        foodCalories.textContent = `${foods[i].calories} kcal`;

        removeButton.textContent = "Remove";
        removeButton.setAttribute("data-id", foods[i].id);

        foodItem.appendChild(foodName);
        foodItem.appendChild(foodCalories);
        foodItem.appendChild(removeButton);

        foodList.appendChild(foodItem);
    }

    calculateTotal();
}
// add new food
function addFood(name, calories) {
    let food = {
        id: Date.now().toString(),
        name: name,
        calories: calories
    };

    foods.push(food);

    saveFoods();
    displayFoods();
}
// listen for form submission
foodForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let foodName = inputFood.value.trim();
    let calories = Number(inputCalorie.value);

    if (foodName === "" || calories <= 0 || !Number.isFinite(calories)) {
        alert("Please enter a valid food name and calorie amount.");
        return;
    }

    addFood(foodName, calories);

    foodForm.reset();
    lookupStatus.textContent = "";
});

 // remove a food item
foodList.addEventListener("click", function(event) {
    if (event.target.tagName === "BUTTON") {
        let foodId = event.target.getAttribute("data-id");

        foods = foods.filter(function(food) {
            return food.id !== foodId;
        });

        saveFoods();
        displayFoods();
    }
});

 // Fetch food calorie information
async function lookupFood() {
    let foodName = inputFood.value.trim().toLowerCase();

    if (foodName === "") {
        lookupStatus.textContent = "Enter a food name first.";
        return;
    }

    try {
        let response = await fetch("foods.json");

        if (!response.ok) {
            throw new Error("Could not retrieve food data.");
        }

        let data = await response.json();

        let foundFood = null;

        for (let i = 0; i < data.length; i++) {
            if (data[i].name.toLowerCase() === foodName) {
                foundFood = data[i];
                break;
            }
        }

        if (foundFood !== null) {
            inputCalorie.value = foundFood.calories;
            lookupStatus.textContent = "Calorie information found!";
        } else {
            lookupStatus.textContent = "Food not found. Enter calories manually.";
        }

    } catch (error) {
        lookupStatus.textContent = "Unable to retrieve food information.";
        console.log(error);
    }
}




// reset all food records
resetButton.addEventListener("click", function() {
     let confirmReset = confirm("Are you sure you want to reset your food records?");

     if (confirmReset) {
        foods = [];

        saveFoods();
        displayFoods();
    }

});

lookupButton.addEventListener("click", lookupFood);
// load user saved foods when page opens
loadFoods();
displayFoods();