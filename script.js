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

    if (savedFoods === null) {
        foods = [];
        return;
    }

    try {
        const parsedFoods = JSON.parse(savedFoods);

        // Check that the stored value is an array
        if (!Array.isArray(parsedFoods)) {
            throw new Error("Saved food data is not an array.");
        }

        // Check that each record has valid properties
        foods = parsedFoods.filter(food =>
            food &&
            typeof food.id === "string" &&
            typeof food.name === "string" &&
            food.name.trim() !== "" &&
            Number.isFinite(food.calories) &&
            food.calories > 0
        );

    } catch (error) {
        console.error("Could not load saved food records:", error);
        foods = [];
    }
}
// add function save records for food
function saveFoods() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(foods));
}
// calculate total calories
function calculateTotal() {
    const total = foods.reduce((sum, food) => {
        return sum + food.calories;
    }, 0);

    totalCalorieDisplay.textContent = `${total} kcal`;
}

